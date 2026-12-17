import {
  postman_endpoints_io_default
} from "./chunk-A7HPAACX.js";
import {
  isBiometricsEndpoint
} from "./chunk-XIXZSXTO.js";
import {
  FuseHighlightService
} from "./chunk-RAYBYQDA.js";
import {
  mergeParamsFromDocs
} from "./chunk-E4MEGONP.js";
import {
  MarkdownPipe
} from "./chunk-VYYTDJUV.js";
import {
  attachColombiaCedulaPremiumPricing
} from "./chunk-K44MFE5O.js";
import {
  getAppFeatureCatalogCopy,
  resolveAboutOverview,
  resolveAboutParamsColumnVisibility
} from "./chunk-NSB6KM7L.js";
import {
  areSamePostmanCountry,
  canonicalPostmanCountryName,
  countryNameToIso,
  expandPostmanCountryQueryVariants
} from "./chunk-OP3KD47S.js";
import {
  isClientVisibleBatchDependencyField
} from "./chunk-G5UUZJ6Q.js";
import {
  AgentWalletService
} from "./chunk-4Q7HN5DF.js";
import {
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  AccountEnvironmentService
} from "./chunk-HPXEVPSN.js";
import {
  TranslocoPipe,
  TranslocoService,
  toSignal
} from "./chunk-6OLU52GS.js";
import {
  AuthService
} from "./chunk-PGNMFAPX.js";
import {
  UserService
} from "./chunk-26JZGUXI.js";
import {
  AuthUtils,
  SessionService
} from "./chunk-P3KVGDMC.js";
import {
  isSafeRasterImageDataUrl,
  isTrustedApiUrl
} from "./chunk-M3252ONK.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  DomSanitizer,
  HttpClient,
  HttpParams,
  Injectable,
  Input,
  NgForOf,
  NgIf,
  SecurityContext,
  catchError,
  computed,
  distinctUntilChanged,
  finalize,
  forkJoin,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  skip,
  switchMap,
  tap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/postman/postman-catalog.util.ts
var DEFAULT_POSTMAN_COUNTRY = "Colombia";
var WORLD_CATALOG_COUNTRY = "world";
var isWorldCountry = (value) => {
  const country = value?.trim().toLowerCase();
  return country === WORLD_CATALOG_COUNTRY || country === "global";
};
var catalogCountryScope = (selected) => {
  const country = selected?.trim();
  if (!country) {
    return [DEFAULT_POSTMAN_COUNTRY];
  }
  if (isWorldCountry(country)) {
    return [WORLD_CATALOG_COUNTRY];
  }
  return [canonicalPostmanCountryName(country)];
};
var countryCacheKey = (countries) => [...new Set(countries.filter(Boolean))].sort((a, b) => a.localeCompare(b, "en")).join("|");
var catalogCountryScopeForCountries = (countries) => {
  const named = [...new Set((countries ?? []).map((value) => value.trim()).filter(Boolean))];
  if (!named.length) {
    return [DEFAULT_POSTMAN_COUNTRY, WORLD_CATALOG_COUNTRY];
  }
  if (named.every((value) => isWorldCountry(value))) {
    return [WORLD_CATALOG_COUNTRY];
  }
  const scoped = named.map((value) => isWorldCountry(value) ? WORLD_CATALOG_COUNTRY : canonicalPostmanCountryName(value));
  return [.../* @__PURE__ */ new Set([...scoped, WORLD_CATALOG_COUNTRY])];
};
var endpointMatchesCountryFilter = (endpointCountry, selected) => {
  if (!selected)
    return true;
  if (isWorldCountry(selected))
    return isWorldCountry(endpointCountry);
  if (isWorldCountry(endpointCountry))
    return false;
  return areSamePostmanCountry(endpointCountry, selected);
};
var catalogNeedsDetailHydration = (endpoint) => !endpoint?.docs || !Object.keys(endpoint.docs).length;
var isCatalogTransportFailure = (err) => !err || err.status === 0;
var extractFeatureRows = (payload) => {
  if (Array.isArray(payload))
    return payload;
  if (!payload || typeof payload !== "object")
    return [];
  const data = payload.data;
  if (Array.isArray(data))
    return data;
  if (data && typeof data === "object" && Array.isArray(data.docs)) {
    return data.docs;
  }
  return [];
};
var extractCountryRows = (payload) => {
  const rows = extractFeatureRows(payload);
  const countsByCanonical = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const rawCountry = String(row?.country || "").trim();
    if (!rawCountry)
      continue;
    const canonical = isWorldCountry(rawCountry) ? WORLD_CATALOG_COUNTRY : canonicalPostmanCountryName(rawCountry);
    if (!canonical)
      continue;
    const count = Number(row?.count) || 0;
    countsByCanonical.set(canonical, (countsByCanonical.get(canonical) ?? 0) + count);
  }
  return [...countsByCanonical.entries()].map(([country, count]) => ({ country, count }));
};

// src/app/modules/postman/human-authn-postman.catalog.ts
var HUMAN_AUTHN_DEMO_ROUTES = {
  "human-ids": "/smart-enroll/demos/humanid-create",
  "human-id-liveness-one-time": "/smart-enroll/demos/humanid-create",
  "human-id-liveness-active-user": "/smart-enroll/demos/humanid-create",
  "human-id-encrypt-qr": "/smart-enroll/demos/humanid-create-qr",
  "human-id-decrypt": "/smart-enroll/demos/humanid-decrypt",
  "human-id-preview": "/smart-enroll/demos/humanid-preview",
  "zelf-proofs": "/smart-enroll/demos/humanid-create",
  "zelf-proof-liveness-active-user": "/smart-enroll/demos/humanid-create",
  "zelf-proof-encrypt-qr": "/smart-enroll/demos/humanid-create-qr",
  "zelf-proof-decrypt": "/smart-enroll/demos/humanid-decrypt",
  "zelf-proof-preview": "/smart-enroll/demos/humanid-preview",
  face_recognition_liveness: "/smart-enroll/demos/liveness"
};
var ENCRYPT_DEPENDENCIES = [
  {
    field: "publicData",
    type: "Object",
    required: true,
    default: { name: "Jane Doe", documentNumber: "12345678" },
    description: "Public metadata stored with the HumanID (string key-value pairs)"
  },
  {
    field: "metadata",
    type: "Object",
    required: true,
    default: { secretKey: "example-secret" },
    description: "Private metadata encrypted into the HumanID (string key-value pairs)"
  },
  {
    field: "faceBase64",
    type: "String",
    required: true,
    description: "Base64 encoded facial image"
  },
  {
    field: "os",
    type: "String",
    required: true,
    enum: ["DESKTOP", "ANDROID", "IOS"],
    default: "DESKTOP",
    description: "Client operating system"
  },
  {
    field: "identifier",
    type: "String",
    required: true,
    default: "usr88421",
    description: "Alphanumeric identifier only (no spaces or special characters)"
  },
  {
    field: "requireLiveness",
    type: "Boolean",
    required: true,
    default: true,
    description: "Require a live face when decrypting later"
  },
  {
    field: "livenessDetectionPriorCreation",
    type: "Boolean",
    required: false,
    default: false,
    description: "Require a live face when creating the HumanID"
  },
  {
    field: "storageProvider",
    type: "String",
    required: false,
    enum: ["ipfs", "none"],
    default: "ipfs",
    description: "Store the encrypted output in IPFS, or return it without Verifik persistence"
  },
  {
    field: "tolerance",
    type: "String",
    required: false,
    enum: ["SOFT", "REGULAR", "HARDENED", "REGULAR_HARD", "REGULAR_SOFT"],
    default: "HARDENED",
    description: "Liveness anti-spoof strictness (not forwarded as livenessLevel)"
  },
  {
    field: "password",
    type: "String",
    required: false,
    description: "Optional password for additional security"
  },
  {
    field: "referenceFaceBase64",
    type: "String",
    required: false,
    description: "Optional reference face image"
  },
  {
    field: "verifierKey",
    type: "String",
    required: false,
    description: "Optional verifier key"
  }
];
var DECRYPT_DEPENDENCIES = [
  {
    field: "faceBase64",
    type: "String",
    required: true,
    description: "Base64 encoded facial image of the HumanID owner"
  },
  {
    field: "os",
    type: "String",
    required: true,
    enum: ["DESKTOP", "ANDROID", "IOS"],
    default: "DESKTOP",
    description: "Client operating system"
  },
  {
    field: "humanID",
    type: "String",
    required: true,
    description: "HumanID token returned by encrypt"
  },
  {
    field: "password",
    type: "String",
    required: false,
    description: "Password if one was set at encrypt time"
  },
  {
    field: "verifierKey",
    type: "String",
    required: false,
    description: "Optional verifier key"
  }
];
var PREVIEW_DEPENDENCIES = [
  {
    field: "humanID",
    type: "String",
    required: true,
    description: "HumanID token returned by encrypt"
  },
  {
    field: "verifierKey",
    type: "String",
    required: false,
    description: "Optional verifier key"
  }
];
var HUMAN_AUTHN_OPERATION_DEPENDENCIES = {
  "human-ids": ENCRYPT_DEPENDENCIES,
  "human-id-liveness-one-time": ENCRYPT_DEPENDENCIES,
  "human-id-liveness-active-user": ENCRYPT_DEPENDENCIES,
  "human-id-encrypt-qr": ENCRYPT_DEPENDENCIES,
  "human-id-decrypt": DECRYPT_DEPENDENCIES,
  "human-id-preview": PREVIEW_DEPENDENCIES,
  "zelf-proofs": ENCRYPT_DEPENDENCIES,
  "zelf-proof-liveness-active-user": ENCRYPT_DEPENDENCIES,
  "zelf-proof-encrypt-qr": ENCRYPT_DEPENDENCIES,
  "zelf-proof-decrypt": DECRYPT_DEPENDENCIES,
  "zelf-proof-preview": PREVIEW_DEPENDENCIES
};
var resolveHumanAuthnDependencies = (code, catalogDeps) => {
  const raw = Array.isArray(catalogDeps) ? catalogDeps : [];
  const catalog = raw.filter((dep) => !!dep && typeof dep.field === "string" && dep.field.length > 0);
  if (catalog.length) {
    return catalog;
  }
  return code ? HUMAN_AUTHN_OPERATION_DEPENDENCIES[code] ?? [] : [];
};
var getHumanAuthnDemoRoute = (code) => code ? HUMAN_AUTHN_DEMO_ROUTES[code] ?? null : null;
var shouldListHumanAuthnParams = (code) => !!code && code in HUMAN_AUTHN_DEMO_ROUTES;
var defaultValueForDependency = (dep) => {
  if (dep.default !== void 0 && dep.default !== null) {
    return dep.default;
  }
  if (Array.isArray(dep.enum) && dep.enum.length) {
    return dep.enum[0];
  }
  if (dep.type === "Object") {
    return {};
  }
  if (dep.type === "Boolean") {
    return false;
  }
  return "";
};
var paramValueForDependency = (dep) => {
  const value = defaultValueForDependency(dep);
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  return value === void 0 || value === null ? "" : String(value);
};

// src/app/modules/postman/postman-explorer-scope.util.ts
var SMARTENROLL_SECTIONS = {
  HUMAN_ID: {
    id: "HUMAN_ID",
    label: "HumanID (Zero-Knowledge)",
    order: 1
  },
  DOCUMENT_LIVENESS: {
    id: "DOCUMENT_LIVENESS",
    label: "Document Liveness",
    order: 2
  },
  DOCUMENT_OCR: {
    id: "DOCUMENT_OCR",
    label: "Document OCR (SmartScan)",
    order: 3
  },
  FACE_BIOMETRICS: {
    id: "FACE_BIOMETRICS",
    label: "Face Biometrics (Stateless)",
    order: 4
  },
  OTP_MESSAGING: {
    id: "OTP_MESSAGING",
    label: "OTP & Messaging",
    order: 5
  },
  SMART_ENROLL_CHECKS: {
    id: "SMART_ENROLL_CHECKS",
    label: "SmartEnroll Checks",
    order: 6
  },
  LEGACY_FACE_STORAGE: {
    id: "LEGACY_FACE_STORAGE",
    label: "Legacy Face Storage (Opt-In)",
    order: 7,
    defaultCollapsed: true
  }
};
var EXPLORER_QUICK_STARTS = {
  smartenroll: [
    {
      title: "Encrypt HumanID",
      subtitle: "Zero-knowledge biometric proof with optional liveness",
      badge: "Zero Storage",
      codeCandidates: ["human-ids", "zelf-proofs", "human-id-liveness-active-user", "zelf-proof-liveness-active-user"],
      urlPattern: /\/(human-id|zelf-proof)\/encrypt/i
    },
    {
      title: "Scan Agent OCR",
      subtitle: "AI document extraction across passports & national IDs",
      badge: "Recommended",
      codeCandidates: ["ocr_scan_gpt", "ocr_scan_agent"],
      urlPattern: /\/ocr\/scan-gpt/i
    },
    {
      title: "Document Liveness",
      subtitle: "AI forensic anti-spoofing (screen, print, tamper)",
      badge: "AI Forensic",
      codeCandidates: ["document-liveness"],
      urlPattern: /document-liveness/i
    },
    {
      title: "Face Compare 1:1",
      subtitle: "Stateless selfie vs. ID portrait comparison",
      codeCandidates: ["face_recognition_compare", "face_recognition_compare_live"],
      urlPattern: /face-recognition\/compare/i
    }
  ],
  "human-id": [
    {
      title: "Encrypt HumanID",
      subtitle: "Create a zero-knowledge encrypted biometric proof",
      badge: "Zero Storage",
      codeCandidates: ["human-ids", "zelf-proofs"],
      urlPattern: /\/(human-id|zelf-proof)\/encrypt$/i
    },
    {
      title: "Encrypt HumanID QR",
      subtitle: "Generate a scannable HumanID QR proof",
      codeCandidates: ["human-id-encrypt-qr", "zelf-proof-encrypt-qr"],
      urlPattern: /\/(human-id|zelf-proof)\/encrypt-qr/i
    },
    {
      title: "Decrypt HumanID",
      subtitle: "Verify a live face and unlock private metadata",
      codeCandidates: ["human-id-decrypt", "zelf-proof-decrypt"],
      urlPattern: /\/(human-id|zelf-proof)\/decrypt/i
    },
    {
      title: "Preview HumanID",
      subtitle: "Inspect public metadata without face decryption",
      codeCandidates: ["human-id-preview", "zelf-proof-preview"],
      urlPattern: /\/(human-id|zelf-proof)\/preview/i
    }
  ]
};
var isHumanIdEndpoint = (ep) => {
  const code = (ep.code || "").toLowerCase();
  const url = (ep.url || "").toLowerCase();
  const cat = (ep.category || "").toLowerCase();
  return code === "human-ids" || code.startsWith("human-id-") || code === "zelf-proofs" || code.startsWith("zelf-proof-") || url.includes("/human-id/") || url.includes("/zelf-proof/") || cat === "zelf";
};
var isDocumentLivenessEndpoint = (ep) => {
  const code = (ep.code || "").toLowerCase();
  const url = (ep.url || "").toLowerCase();
  return code === "document-liveness" || code === "document_liveness" || url.includes("document-liveness");
};
var isOcrEndpoint = (ep) => {
  const code = (ep.code || "").toLowerCase();
  const url = (ep.url || "").toLowerCase();
  const cat = (ep.category || "").toLowerCase();
  return code.startsWith("ocr_") || url.includes("/ocr/") || cat === "ocr";
};
var isLegacyFaceStorageEndpoint = (ep) => {
  const code = (ep.code || "").toLowerCase();
  const url = (ep.url || "").toLowerCase();
  return code.startsWith("face_recognition_search") || code.startsWith("face_recognition_persons") || code.startsWith("face_recognition_collections") || code === "face_recognition_verify" || code === "biometric_face_storage_gb" || url.includes("/face-recognition/search") || url.includes("/face-recognition/persons") || url.includes("/face-recognition/collections") || url.includes("/face-recognition/verify");
};
var isStatelessFaceBiometricsEndpoint = (ep) => {
  if (isLegacyFaceStorageEndpoint(ep))
    return false;
  const code = (ep.code || "").toLowerCase();
  const url = (ep.url || "").toLowerCase();
  return code.startsWith("face_recognition_") || url.includes("/face-recognition/liveness") || url.includes("/face-recognition/compare") || url.includes("/face-recognition/detect") || url.includes("/face-recognition/face-validation");
};
var isGlobalOtpEndpoint = (ep) => {
  const code = (ep.code || "").toLowerCase();
  const url = (ep.url || "").toLowerCase();
  const country = (ep.country || "").trim().toLowerCase();
  if (country && country !== "world" && country !== "global")
    return false;
  return code === "communication_global_email_otp" || code === "communication_messaging_sms" || code === "communication_global_messaging_whatsapp" || /^\/?v2\/communication\/(email|sms|whatsapp)$/.test(url);
};
var isSmartEnrollCheckEndpoint = (ep) => {
  const code = (ep.code || "").toLowerCase();
  const url = (ep.url || "").toLowerCase();
  return code.startsWith("smart_enroll_") || url.includes("/smart/enroll/");
};
function resolveExplorerSection(ep, mode) {
  if (mode === "smartcheck")
    return null;
  if (mode === "human-id") {
    if (isHumanIdEndpoint(ep))
      return SMARTENROLL_SECTIONS["HUMAN_ID"];
    const code = (ep.code || "").toLowerCase();
    if (code === "face_recognition_liveness")
      return SMARTENROLL_SECTIONS["FACE_BIOMETRICS"];
    return null;
  }
  if (isHumanIdEndpoint(ep))
    return SMARTENROLL_SECTIONS["HUMAN_ID"];
  if (isDocumentLivenessEndpoint(ep))
    return SMARTENROLL_SECTIONS["DOCUMENT_LIVENESS"];
  if (isOcrEndpoint(ep))
    return SMARTENROLL_SECTIONS["DOCUMENT_OCR"];
  if (isStatelessFaceBiometricsEndpoint(ep))
    return SMARTENROLL_SECTIONS["FACE_BIOMETRICS"];
  if (isGlobalOtpEndpoint(ep))
    return SMARTENROLL_SECTIONS["OTP_MESSAGING"];
  if (isSmartEnrollCheckEndpoint(ep))
    return SMARTENROLL_SECTIONS["SMART_ENROLL_CHECKS"];
  if (isLegacyFaceStorageEndpoint(ep))
    return SMARTENROLL_SECTIONS["LEGACY_FACE_STORAGE"];
  return null;
}
function endpointMatchesExplorerMode(ep, mode) {
  if (mode === "smartcheck")
    return true;
  return resolveExplorerSection(ep, mode) !== null;
}
function explorerEndpointRank(ep) {
  const code = (ep.code || "").toLowerCase();
  if (code === "human-ids" || code === "zelf-proofs")
    return 1;
  if (code === "human-id-liveness-one-time")
    return 2;
  if (code === "human-id-liveness-active-user" || code === "zelf-proof-liveness-active-user")
    return 3;
  if (code === "human-id-encrypt-qr" || code === "zelf-proof-encrypt-qr")
    return 4;
  if (code === "human-id-decrypt" || code === "zelf-proof-decrypt")
    return 5;
  if (code === "human-id-preview" || code === "zelf-proof-preview")
    return 6;
  if (code === "ocr_scan_gpt" || code === "ocr_scan_agent")
    return 1;
  if (code === "ocr_scan_studio")
    return 2;
  if (code === "ocr_scan_pro")
    return 3;
  if (code === "face_recognition_liveness")
    return 1;
  if (code === "face_recognition_compare")
    return 2;
  if (code === "face_recognition_compare_live")
    return 3;
  return 50;
}
function explorerSectionSortOrder(sectionLabel) {
  const match = Object.values(SMARTENROLL_SECTIONS).find((s) => s.label === sectionLabel);
  return match ? match.order : 99;
}
function findQuickStartEndpoint(endpoints, card) {
  for (const code of card.codeCandidates) {
    const hit = endpoints.find((ep) => (ep.code || "").toLowerCase() === code.toLowerCase());
    if (hit)
      return hit;
  }
  return endpoints.find((ep) => card.urlPattern.test(ep.url || "")) ?? null;
}

// src/app/modules/postman/postman-include-cost.util.ts
var POSTMAN_INCLUDE_COST_KEY = "includeCost";
function isPostmanIncludeCostEnabled(value) {
  return value === true || value === "true";
}
function getPostmanIncludeCostValue(endpoint) {
  const row = endpoint.params?.find((p) => p.key === POSTMAN_INCLUDE_COST_KEY);
  return row ? row.value ?? "true" : null;
}
function ensurePostmanIncludeCostParam(endpoint) {
  const already = endpoint.params?.some((p) => p.key === POSTMAN_INCLUDE_COST_KEY);
  if (already)
    return endpoint;
  const newRow = {
    key: POSTMAN_INCLUDE_COST_KEY,
    value: "true",
    type: "boolean",
    required: false,
    description: "",
    enum: ["true", "false"],
    system: "includeCost",
    readonlyKey: true
  };
  return __spreadProps(__spreadValues({}, endpoint), { params: [...endpoint.params ?? [], newRow] });
}
function removePostmanIncludeCostParam(endpoint) {
  if (!endpoint.params?.some((p) => p.key === POSTMAN_INCLUDE_COST_KEY)) {
    return endpoint;
  }
  return __spreadProps(__spreadValues({}, endpoint), {
    params: endpoint.params.filter((p) => p.key !== POSTMAN_INCLUDE_COST_KEY)
  });
}
function syncPostmanIncludeCostParam(endpoint, paymentMethod) {
  return paymentMethod === "credits" ? ensurePostmanIncludeCostParam(endpoint) : removePostmanIncludeCostParam(endpoint);
}
function resolvePostmanIncludeCostForSend(endpoint, method) {
  const value = getPostmanIncludeCostValue(endpoint);
  if (!isPostmanIncludeCostEnabled(value))
    return {};
  const isBodyMethod = method === "POST" || method === "PUT" || method === "PATCH";
  return isBodyMethod ? { body: true } : { query: "true" };
}

// src/app/modules/postman/postman-date-format.util.ts
var normalizeFormat = (format) => format.replace(/\s+/g, "").toLowerCase();
var isValidCalendarDate = (y, mo, d) => {
  if (y < 1800 || y > 2200 || mo < 1 || mo > 12 || d < 1 || d > 31)
    return false;
  const dt = new Date(y, mo - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
};
var parseIsoPickerValue = (value) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m)
    return null;
  const y = parseInt(m[1], 10);
  const mo = parseInt(m[2], 10);
  const d = parseInt(m[3], 10);
  if (!isValidCalendarDate(y, mo, d))
    return null;
  return { y: m[1], mo: m[2], d: m[3] };
};
var parseDdMmYyyyWireValue = (value) => {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim());
  if (!m)
    return null;
  const d = parseInt(m[1], 10);
  const mo = parseInt(m[2], 10);
  const y = parseInt(m[3], 10);
  if (!isValidCalendarDate(y, mo, d))
    return null;
  return {
    d: m[1].padStart(2, "0"),
    mo: m[2].padStart(2, "0"),
    y: m[3]
  };
};
var isPostmanDateParam = (param) => !!param.dateFormat?.trim();
var todayLocalIsoDate = (now = /* @__PURE__ */ new Date()) => {
  const y = String(now.getFullYear()).padStart(4, "0");
  const mo = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${mo}-${d}`;
};
var FUTURE_ALLOWED_FIELD_HINTS = ["expir", "vencim"];
var FUTURE_DISALLOWED_FIELDS = /* @__PURE__ */ new Set([
  "date",
  "fecha",
  "expeditiondate",
  "expedition_date",
  "fechaexpedicion",
  "fecha_expedicion",
  "dateofbirth",
  "date_of_birth",
  "birthdate",
  "birth_date",
  "fechanacimiento",
  "fecha_nacimiento"
]);
var isPostmanFutureDateRestricted = (param) => {
  if (param.allowFutureDate === true)
    return false;
  if (param.maxDate === "today")
    return true;
  const normalizedKey = String(param.key ?? param.field ?? "").trim().toLowerCase();
  if (!normalizedKey)
    return false;
  if (FUTURE_ALLOWED_FIELD_HINTS.some((hint) => normalizedKey.includes(hint))) {
    return false;
  }
  return FUTURE_DISALLOWED_FIELDS.has(normalizedKey);
};
var parsePostmanWireDate = (raw, format) => {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed)
    return null;
  const norm = normalizeFormat(format);
  if (norm === "dd/mm/yyyy") {
    const parts = parseDdMmYyyyWireValue(trimmed);
    return parts ? { y: parseInt(parts.y, 10), mo: parseInt(parts.mo, 10), d: parseInt(parts.d, 10) } : null;
  }
  if (norm === "yyyy-mm-dd") {
    const parts = parseIsoPickerValue(trimmed);
    return parts ? { y: parseInt(parts.y, 10), mo: parseInt(parts.mo, 10), d: parseInt(parts.d, 10) } : null;
  }
  const iso = parseIsoPickerValue(trimmed);
  if (iso)
    return { y: parseInt(iso.y, 10), mo: parseInt(iso.mo, 10), d: parseInt(iso.d, 10) };
  const ddmm = parseDdMmYyyyWireValue(trimmed);
  return ddmm ? { y: parseInt(ddmm.y, 10), mo: parseInt(ddmm.mo, 10), d: parseInt(ddmm.d, 10) } : null;
};
var isPostmanWireDateInFuture = (raw, format, now = /* @__PURE__ */ new Date()) => {
  const parts = parsePostmanWireDate(raw, format);
  if (!parts)
    return false;
  const candidateOrd = parts.y * 1e4 + parts.mo * 100 + parts.d;
  const todayOrd = now.getFullYear() * 1e4 + (now.getMonth() + 1) * 100 + now.getDate();
  return candidateOrd > todayOrd;
};
var sanitizePostmanDateTextInput = (raw, format) => {
  const norm = normalizeFormat(format);
  if (norm === "yyyy-mm-dd") {
    return raw.replace(/[^\d-]/g, "").slice(0, 10);
  }
  return raw.replace(/[^\d/]/g, "").slice(0, 10);
};
var wireDateToPickerValue = (wire, format) => {
  const trimmed = (wire ?? "").trim();
  if (!trimmed)
    return "";
  const norm = normalizeFormat(format);
  if (norm === "dd/mm/yyyy") {
    const parts = parseDdMmYyyyWireValue(trimmed);
    return parts ? `${parts.y}-${parts.mo}-${parts.d}` : "";
  }
  if (norm === "yyyy-mm-dd") {
    return parseIsoPickerValue(trimmed) ? trimmed : "";
  }
  const iso = parseIsoPickerValue(trimmed);
  if (iso)
    return `${iso.y}-${iso.mo}-${iso.d}`;
  const ddmm = parseDdMmYyyyWireValue(trimmed);
  return ddmm ? `${ddmm.y}-${ddmm.mo}-${ddmm.d}` : "";
};
var pickerValueToWireDate = (picker, format) => {
  const trimmed = (picker ?? "").trim();
  if (!trimmed)
    return "";
  const iso = parseIsoPickerValue(trimmed);
  if (!iso)
    return trimmed;
  const norm = normalizeFormat(format);
  if (norm === "dd/mm/yyyy") {
    return `${iso.d}/${iso.mo}/${iso.y}`;
  }
  if (norm === "yyyy-mm-dd") {
    return `${iso.y}-${iso.mo}-${iso.d}`;
  }
  return trimmed;
};
var collectHintRows = (entry) => {
  if (!entry || typeof entry !== "object")
    return [];
  const rows = [];
  if (Array.isArray(entry.dependencies))
    rows.push(...entry.dependencies);
  if (Array.isArray(entry.input?.dependencies))
    rows.push(...entry.input.dependencies);
  if (entry.docs && typeof entry.docs === "object") {
    for (const locale of Object.values(entry.docs)) {
      if (Array.isArray(locale?.params))
        rows.push(...locale.params);
    }
  }
  return rows;
};
var extractStaticDateMetadataMap = (staticEntry) => {
  const hints = /* @__PURE__ */ new Map();
  for (const row of collectHintRows(staticEntry)) {
    const field = String(row?.field ?? row?.key ?? "").trim();
    if (!field)
      continue;
    const prev = hints.get(field) ?? {};
    const dateFormat = prev.dateFormat ?? (typeof row.dateFormat === "string" && row.dateFormat.trim() ? row.dateFormat.trim() : void 0);
    const allowFutureDate = prev.allowFutureDate !== void 0 ? prev.allowFutureDate : typeof row.allowFutureDate === "boolean" ? row.allowFutureDate : void 0;
    const maxDate = prev.maxDate ?? (typeof row.maxDate === "string" && row.maxDate.trim() ? row.maxDate.trim() : void 0);
    if (dateFormat !== void 0 || allowFutureDate !== void 0 || maxDate !== void 0) {
      hints.set(field, __spreadValues(__spreadValues(__spreadValues({}, dateFormat !== void 0 ? { dateFormat } : {}), allowFutureDate !== void 0 ? { allowFutureDate } : {}), maxDate !== void 0 ? { maxDate } : {}));
    }
  }
  return hints;
};
var mergeStaticDateMetadata = (rows, staticEntry) => {
  if (!rows?.length)
    return rows ?? [];
  const hints = extractStaticDateMetadataMap(staticEntry);
  if (!hints.size)
    return rows;
  return rows.map((row) => {
    const key = String(row.field ?? row.key ?? "").trim();
    const meta = hints.get(key);
    if (!meta)
      return row;
    return __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, row), row.dateFormat ? {} : meta.dateFormat ? { dateFormat: meta.dateFormat } : {}), row.allowFutureDate !== void 0 ? {} : meta.allowFutureDate !== void 0 ? { allowFutureDate: meta.allowFutureDate } : {}), row.maxDate ? {} : meta.maxDate ? { maxDate: meta.maxDate } : {});
  });
};

// src/app/modules/postman/postman-mexico-license-input.util.ts
var MEXICO_LICENSE_TRIPLE_INPUT_ENDPOINT_CODES = /* @__PURE__ */ new Set([
  "mexico_api_cedula_profesional",
  "mexico_api_health_worker"
]);
var isMexicoLicenseTripleInputEndpoint = (code) => !!code && MEXICO_LICENSE_TRIPLE_INPUT_ENDPOINT_CODES.has(code);
var DOCUMENT_TYPE_FIELD = "documentType";
var DOCUMENT_NUMBER_FIELD = "documentNumber";
var FIRST_NAME_FIELD = "firstName";
var LAST_NAME_FIELD = "lastName";
var PAIR_VALUE_PLACEHOLDERS = /* @__PURE__ */ new Set(["-", "n/a", "na"]);
var isEffectivelyEmpty = (value) => {
  if (value === null || value === void 0)
    return true;
  const normalized = String(value).trim();
  if (!normalized)
    return true;
  return PAIR_VALUE_PLACEHOLDERS.has(normalized.toLowerCase());
};
var paramValue = (endpoint, key) => {
  const row = endpoint?.params?.find((p) => p.key === key);
  return String(row?.value ?? "").trim();
};
var normalizeDocumentType = (value) => String(value ?? "").trim().toUpperCase();
var emptyMexicoLicenseUi = () => ({
  curpDocumentNumber: "",
  cedulaDocumentNumber: ""
});
var resolveMexicoLicenseUi = (endpoint) => {
  if (endpoint.mexicoLicenseUi) {
    return {
      curpDocumentNumber: endpoint.mexicoLicenseUi.curpDocumentNumber ?? "",
      cedulaDocumentNumber: endpoint.mexicoLicenseUi.cedulaDocumentNumber ?? ""
    };
  }
  const documentType = normalizeDocumentType(paramValue(endpoint, DOCUMENT_TYPE_FIELD));
  const documentNumber = paramValue(endpoint, DOCUMENT_NUMBER_FIELD);
  if (documentType === "CEDULA" && documentNumber) {
    return { curpDocumentNumber: "", cedulaDocumentNumber: documentNumber };
  }
  if (documentNumber) {
    return { curpDocumentNumber: documentNumber, cedulaDocumentNumber: "" };
  }
  return emptyMexicoLicenseUi();
};
var rowValue = (row, field) => {
  const lower = field.toLowerCase();
  const key = Object.keys(row).find((k) => k.toLowerCase() === lower);
  return key ? row[key] : void 0;
};
var MEXICO_LICENSE_TRIPLE_INPUT_DEPENDENCIES = [
  {
    field: DOCUMENT_TYPE_FIELD,
    type: "String",
    required: false,
    dependencyGroup: "1",
    enum: ["CURP", "CEDULA"],
    description: "Document type for the active document group."
  },
  {
    field: DOCUMENT_NUMBER_FIELD,
    type: "String",
    required: false,
    dependencyGroup: "1",
    description: "CURP or professional license number for the active document group."
  },
  {
    field: FIRST_NAME_FIELD,
    type: "String",
    required: false,
    dependencyGroup: "3",
    description: "Given name. Required together with lastName."
  },
  {
    field: LAST_NAME_FIELD,
    type: "String",
    required: false,
    dependencyGroup: "3",
    description: "Surnames. Required together with firstName."
  }
];
var getMexicoLicenseActiveMode = (endpoint) => {
  const ui = resolveMexicoLicenseUi(endpoint);
  const firstName = paramValue(endpoint, FIRST_NAME_FIELD);
  const lastName = paramValue(endpoint, LAST_NAME_FIELD);
  const nameActive = !isEffectivelyEmpty(firstName) || !isEffectivelyEmpty(lastName);
  const curpActive = !isEffectivelyEmpty(ui.curpDocumentNumber);
  const cedulaActive = !isEffectivelyEmpty(ui.cedulaDocumentNumber);
  if (nameActive)
    return "name";
  if (curpActive && cedulaActive)
    return "none";
  if (curpActive)
    return "curp";
  if (cedulaActive)
    return "cedula";
  return "none";
};
var prepareMexicoLicenseEndpoint = (endpoint) => {
  if (!isMexicoLicenseTripleInputEndpoint(endpoint.code) || !endpoint.params?.length) {
    return endpoint;
  }
  const ui = resolveMexicoLicenseUi(endpoint);
  const mode = getMexicoLicenseActiveMode(endpoint);
  const params = endpoint.params.map((param) => __spreadValues({}, param));
  const setValue = (key, value) => {
    const row = params.find((p) => p.key === key);
    if (row)
      row.value = value;
  };
  if (mode === "name") {
    setValue(DOCUMENT_TYPE_FIELD, "");
    setValue(DOCUMENT_NUMBER_FIELD, "");
  } else if (mode === "curp") {
    setValue(DOCUMENT_TYPE_FIELD, "CURP");
    setValue(DOCUMENT_NUMBER_FIELD, ui.curpDocumentNumber);
  } else if (mode === "cedula") {
    setValue(DOCUMENT_TYPE_FIELD, "CEDULA");
    setValue(DOCUMENT_NUMBER_FIELD, ui.cedulaDocumentNumber);
  } else {
    setValue(DOCUMENT_TYPE_FIELD, "");
    setValue(DOCUMENT_NUMBER_FIELD, "");
  }
  return __spreadProps(__spreadValues({}, endpoint), {
    mexicoLicenseUi: ui,
    params
  });
};
var applyMexicoLicenseTripleInputToEndpoint = (endpoint) => {
  if (!isMexicoLicenseTripleInputEndpoint(endpoint.code)) {
    return endpoint;
  }
  const dependencies = MEXICO_LICENSE_TRIPLE_INPUT_DEPENDENCIES;
  const params = endpoint.params?.length ? endpoint.params.map((param) => {
    const meta = dependencies.find((d) => d.field === param.key);
    if (!meta)
      return param;
    return __spreadProps(__spreadValues({}, param), {
      dependencyGroup: meta.dependencyGroup,
      enum: meta.enum ?? param.enum,
      description: param.description || meta.description
    });
  }) : [];
  const withMeta = __spreadProps(__spreadValues({}, endpoint), {
    dependencies,
    params,
    mexicoLicenseUi: endpoint.mexicoLicenseUi ?? resolveMexicoLicenseUi(__spreadProps(__spreadValues({}, endpoint), { params }))
  });
  return prepareMexicoLicenseEndpoint(withMeta);
};
var detectMexicoLicenseInputMode = (row) => {
  const firstName = rowValue(row, FIRST_NAME_FIELD);
  const lastName = rowValue(row, LAST_NAME_FIELD);
  const documentNumber = rowValue(row, DOCUMENT_NUMBER_FIELD);
  const documentType = normalizeDocumentType(rowValue(row, DOCUMENT_TYPE_FIELD));
  const nameActive = !isEffectivelyEmpty(firstName) || !isEffectivelyEmpty(lastName);
  const documentNumberActive = !isEffectivelyEmpty(documentNumber);
  if (nameActive)
    return "name";
  if (!documentNumberActive)
    return "none";
  if (documentType === "CEDULA")
    return "cedula";
  return "curp";
};
var getMexicoLicenseTripleParamLayout = (endpoint) => {
  const allRows = (endpoint?.params ?? []).map((param, index) => ({
    index,
    param
  }));
  const findRow = (key) => allRows.find((row) => row.param.key === key);
  const firstNameRow = findRow(FIRST_NAME_FIELD);
  const lastNameRow = findRow(LAST_NAME_FIELD);
  const nameRows = [firstNameRow, lastNameRow].filter((row) => !!row);
  const hiddenKeys = /* @__PURE__ */ new Set([
    DOCUMENT_TYPE_FIELD,
    DOCUMENT_NUMBER_FIELD,
    FIRST_NAME_FIELD,
    LAST_NAME_FIELD
  ]);
  const otherRows = allRows.filter((row) => !hiddenKeys.has(row.param.key));
  return {
    kind: "mexicoLicenseTriple",
    curpRows: [],
    cedulaRows: [],
    nameRows,
    otherRows
  };
};
var getMexicoLicenseTripleValidationIssues = (endpoint, stepLabel) => {
  const prepared = prepareMexicoLicenseEndpoint(endpoint);
  const ui = resolveMexicoLicenseUi(prepared);
  const row = {};
  for (const param of prepared.params ?? []) {
    if (param.key)
      row[param.key] = param.value;
  }
  const issues = [];
  const curpFilled = !isEffectivelyEmpty(ui.curpDocumentNumber);
  const cedulaFilled = !isEffectivelyEmpty(ui.cedulaDocumentNumber);
  const firstName = rowValue(row, FIRST_NAME_FIELD);
  const lastName = rowValue(row, LAST_NAME_FIELD);
  const nameFilled = !isEffectivelyEmpty(firstName) || !isEffectivelyEmpty(lastName);
  if (curpFilled && cedulaFilled) {
    issues.push({
      field: DOCUMENT_NUMBER_FIELD,
      translationKey: "createBatch.validationXorBothModes",
      translationParams: { step: stepLabel }
    });
    return issues;
  }
  if (nameFilled && (curpFilled || cedulaFilled)) {
    issues.push({
      field: DOCUMENT_NUMBER_FIELD,
      translationKey: "createBatch.validationXorBothModes",
      translationParams: { step: stepLabel }
    });
    return issues;
  }
  const mode = detectMexicoLicenseInputMode(row);
  if (mode === "none") {
    issues.push({
      field: FIRST_NAME_FIELD,
      translationKey: "createBatch.validationXorNeitherMode",
      translationParams: { step: stepLabel }
    });
    return issues;
  }
  if (mode === "name") {
    if (isEffectivelyEmpty(firstName)) {
      issues.push({
        field: FIRST_NAME_FIELD,
        translationKey: "postman.requestEditor.validation.fieldRequired",
        translationParams: { field: FIRST_NAME_FIELD, step: stepLabel }
      });
    }
    if (isEffectivelyEmpty(lastName)) {
      issues.push({
        field: LAST_NAME_FIELD,
        translationKey: "postman.requestEditor.validation.fieldRequired",
        translationParams: { field: LAST_NAME_FIELD, step: stepLabel }
      });
    }
    return issues;
  }
  if (mode === "curp" || mode === "cedula") {
    const documentNumber = rowValue(row, DOCUMENT_NUMBER_FIELD);
    if (isEffectivelyEmpty(documentNumber)) {
      issues.push({
        field: DOCUMENT_NUMBER_FIELD,
        translationKey: "postman.requestEditor.validation.fieldRequired",
        translationParams: { field: DOCUMENT_NUMBER_FIELD, step: stepLabel }
      });
    }
  }
  return issues;
};
var setMexicoLicenseCurpNumber = (endpoint, value) => {
  const ui = {
    curpDocumentNumber: value,
    cedulaDocumentNumber: ""
  };
  const params = (endpoint.params ?? []).map((param) => {
    if (param.key === FIRST_NAME_FIELD || param.key === LAST_NAME_FIELD) {
      return __spreadProps(__spreadValues({}, param), { value: "" });
    }
    return param;
  });
  return prepareMexicoLicenseEndpoint(__spreadProps(__spreadValues({}, endpoint), { params, mexicoLicenseUi: ui }));
};
var setMexicoLicenseCedulaNumber = (endpoint, value) => {
  const ui = {
    curpDocumentNumber: "",
    cedulaDocumentNumber: value
  };
  const params = (endpoint.params ?? []).map((param) => {
    if (param.key === FIRST_NAME_FIELD || param.key === LAST_NAME_FIELD) {
      return __spreadProps(__spreadValues({}, param), { value: "" });
    }
    return param;
  });
  return prepareMexicoLicenseEndpoint(__spreadProps(__spreadValues({}, endpoint), { params, mexicoLicenseUi: ui }));
};
var clearMexicoLicenseInputMode = (endpoint, mode) => {
  const ui = resolveMexicoLicenseUi(endpoint);
  if (mode === "curp") {
    ui.curpDocumentNumber = "";
  } else if (mode === "cedula") {
    ui.cedulaDocumentNumber = "";
  } else if (mode === "name") {
    const params = (endpoint.params ?? []).map((param) => {
      if (param.key === FIRST_NAME_FIELD || param.key === LAST_NAME_FIELD) {
        return __spreadProps(__spreadValues({}, param), { value: "" });
      }
      return param;
    });
    return prepareMexicoLicenseEndpoint(__spreadProps(__spreadValues({}, endpoint), { params, mexicoLicenseUi: ui }));
  }
  return prepareMexicoLicenseEndpoint(__spreadProps(__spreadValues({}, endpoint), { mexicoLicenseUi: ui }));
};
var mexicoLicenseGroupIsInactive = (endpoint, group) => {
  if (!endpoint || group === "none")
    return false;
  const active = getMexicoLicenseActiveMode(endpoint);
  return active !== "none" && active !== group;
};

// src/app/modules/postman/postman-sexo.util.ts
var FEMALE_ALIASES = /* @__PURE__ */ new Set(["F", "FEMENINO", "FEMALE", "MUJER", "FEMININO"]);
var MALE_ALIASES = /* @__PURE__ */ new Set(["M", "MASCULINO", "MALE", "HOMBRE", "MASCULINE"]);
var normalizePostmanSexoValue = (value) => {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) {
    return "";
  }
  const upper = trimmed.toUpperCase();
  if (FEMALE_ALIASES.has(upper)) {
    return "FEMENINO";
  }
  if (MALE_ALIASES.has(upper)) {
    return "MASCULINO";
  }
  return trimmed;
};
var isPostmanSexoEnumMatch = (raw, enums) => {
  if (!enums?.length) {
    return false;
  }
  const canonical = normalizePostmanSexoValue(raw).toLowerCase();
  const valid = enums.map((v) => String(v).toLowerCase());
  if (valid.includes(canonical)) {
    return true;
  }
  if (canonical === "femenino" && (valid.includes("f") || valid.includes("femenino"))) {
    return true;
  }
  if (canonical === "masculino" && (valid.includes("m") || valid.includes("masculino"))) {
    return true;
  }
  return valid.includes(String(raw ?? "").trim().toLowerCase());
};
var filterPostmanSexoEnumOptions = (enums) => {
  const list = enums.map(String);
  const upper = new Set(list.map((v) => v.toUpperCase()));
  const hasLong = upper.has("FEMENINO") || upper.has("MASCULINO");
  if (!hasLong) {
    return [...list];
  }
  return list.filter((value) => {
    const key = value.toUpperCase();
    return key !== "M" && key !== "F";
  });
};
var getPostmanSexoLabelKey = (value) => {
  const canonical = normalizePostmanSexoValue(value);
  if (canonical === "FEMENINO") {
    return "postman.requestEditor.params.sexoFemale";
  }
  if (canonical === "MASCULINO") {
    return "postman.requestEditor.params.sexoMale";
  }
  return null;
};

// src/app/modules/postman/postman-url.util.ts
var POSTMAN_PATH_PARAM_KEYS_BY_CODE = {
  co_bogota_taxi_plate: ["plate"],
  co_bogota_taxi_driver_card: ["card"]
};
function buildPostmanEffectiveUrl(endpoint) {
  let url = endpoint.url;
  const pathKeys = endpoint.code ? POSTMAN_PATH_PARAM_KEYS_BY_CODE[endpoint.code] : void 0;
  if (!pathKeys?.length || !endpoint.params?.length) {
    return url;
  }
  const segments = [];
  for (const key of pathKeys) {
    const row = endpoint.params.find((p) => p.key === key);
    const v = row?.value?.trim();
    if (v) {
      segments.push(encodeURIComponent(v));
    }
  }
  if (segments.length === pathKeys.length) {
    url = `${url.replace(/\/+$/, "")}/${segments.join("/")}`;
  }
  return url;
}
function getPostmanPathParamKeysForEndpoint(endpoint) {
  return endpoint.code ? POSTMAN_PATH_PARAM_KEYS_BY_CODE[endpoint.code] : void 0;
}

// src/app/modules/postman/postman-request-validation.ts
var DOCUMENT_NUMBER_FIELD2 = "documentNumber";
var DOCUMENT_TYPE_FIELD2 = "documentType";
var FIELD_REQUIRED_TRANSLATION_KEY = "postman.requestEditor.validation.fieldRequired";
var PAIR_NUMBER_WHEN_TYPE_KEY = "createBatch.pairDocumentNumberRequiredWhenType";
var PAIR_TYPE_WHEN_NUMBER_KEY = "createBatch.pairDocumentTypeRequiredWhenNumber";
var PAIR_VALUE_PLACEHOLDERS2 = /* @__PURE__ */ new Set(["-", "n/a", "na"]);
var normalizeDependencyGroup = (d) => {
  if (d.dependencyGroup == null)
    return null;
  const s = String(d.dependencyGroup).trim();
  return s.length ? s : null;
};
var isEmptyValue = (value) => {
  if (value === null || value === void 0)
    return true;
  if (typeof value === "string" && value.trim() === "")
    return true;
  return false;
};
var isEffectivelyEmptyForMode = (value) => {
  if (value === null || value === void 0)
    return true;
  const normalized = String(value).trim();
  if (!normalized)
    return true;
  return PAIR_VALUE_PLACEHOLDERS2.has(normalized.toLowerCase());
};
var findColumnKey = (row, fieldName) => {
  const lowerField = fieldName.toLowerCase();
  const keys = Object.keys(row);
  const match = keys.find((k) => k.toLowerCase() === lowerField);
  return match || null;
};
var getRowCellRaw = (row, field) => {
  const k = findColumnKey(row, field);
  return k ? row[k] : void 0;
};
var NAME_MODE_TRIGGER_FIELDS = /* @__PURE__ */ new Set([
  "fullName",
  "primerNombre",
  "primerApellido",
  "firstName",
  "lastName"
]);
var NAME_MODE_REQUIRED_FIELDS = [
  "fullName",
  "primerNombre",
  "primerApellido",
  "fecha",
  "firstName",
  "lastName"
];
var SEXO_FIELD = "sexo";
var SERIAL_FIELD = "serial";
var NAME_MODE_REQUIRED_FIELD_SET = new Set(NAME_MODE_REQUIRED_FIELDS);
var getPostmanXorGroupMetadata = (deps) => {
  const grouped = /* @__PURE__ */ new Map();
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    if (g === null)
      continue;
    if (!grouped.has(g))
      grouped.set(g, []);
    grouped.get(g).push(d);
  }
  if (grouped.size < 2)
    return null;
  const docGroupIds = /* @__PURE__ */ new Set();
  const nameGroupIds = /* @__PURE__ */ new Set();
  const serialGroupIds = /* @__PURE__ */ new Set();
  for (const [gid, list] of grouped) {
    if (list.some((x) => x.field === "documentType" || x.field === "documentNumber")) {
      docGroupIds.add(gid);
    }
    if (list.some((x) => NAME_MODE_TRIGGER_FIELDS.has(x.field))) {
      nameGroupIds.add(gid);
    }
    if (list.some((x) => x.field === SERIAL_FIELD)) {
      serialGroupIds.add(gid);
    }
  }
  if (docGroupIds.size === 0 || nameGroupIds.size === 0)
    return null;
  return { docGroupIds, nameGroupIds, serialGroupIds };
};
var isDocumentSearchModeActive = (row, deps, docGroupIds) => {
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    if (g === null || !docGroupIds.has(g))
      continue;
    if (d.field !== "documentType" && d.field !== "documentNumber")
      continue;
    if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field)))
      return true;
  }
  return false;
};
var isFullNameModeActive = (row, deps, nameGroupIds) => {
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    if (g === null || !nameGroupIds.has(g))
      continue;
    if (!NAME_MODE_TRIGGER_FIELDS.has(d.field))
      continue;
    if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field)))
      return true;
  }
  return false;
};
var isSerialSearchModeActive = (row, deps, serialGroupIds) => {
  if (serialGroupIds.size === 0)
    return false;
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    if (g === null || !serialGroupIds.has(g))
      continue;
    if (d.field !== SERIAL_FIELD)
      continue;
    if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field)))
      return true;
  }
  return false;
};
var requiredWhenPredicateMatches = (row, when) => {
  if (!when?.field || !when.in?.length)
    return false;
  const v = getRowCellRaw(row, when.field);
  if (isEffectivelyEmptyForMode(v))
    return false;
  const norm = String(v).trim().toLowerCase();
  return when.in.some((x) => String(x).trim().toLowerCase() === norm);
};
var allXorGroupDependencyFieldsEmpty = (row, deps, xorMeta) => {
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    if (g === null)
      continue;
    if (!xorMeta.docGroupIds.has(g) && !xorMeta.nameGroupIds.has(g) && !xorMeta.serialGroupIds.has(g)) {
      continue;
    }
    if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field)))
      return false;
  }
  return true;
};
var appendSharedSexoRequiredIfNeeded = (row, deps, stepLabel, issues) => {
  const hasSexoDep = deps.some((d) => d.field === SEXO_FIELD);
  if (!hasSexoDep)
    return;
  if (!isEffectivelyEmptyForMode(getRowCellRaw(row, SEXO_FIELD)))
    return;
  issues.push({
    field: SEXO_FIELD,
    translationKey: FIELD_REQUIRED_TRANSLATION_KEY,
    translationParams: { field: SEXO_FIELD, step: stepLabel }
  });
};
var appendNameModeRequiredFields = (row, deps, nameGroupIds, stepLabel, issues) => {
  const nameFields = new Set(deps.filter((d) => {
    const g = normalizeDependencyGroup(d);
    return g !== null && nameGroupIds.has(g);
  }).map((d) => d.field));
  for (const field of NAME_MODE_REQUIRED_FIELDS) {
    if (!nameFields.has(field))
      continue;
    if (!isEffectivelyEmptyForMode(getRowCellRaw(row, field)))
      continue;
    issues.push({
      field,
      translationKey: FIELD_REQUIRED_TRANSLATION_KEY,
      translationParams: { field, step: stepLabel }
    });
  }
};
var appendLeakIssuesForGroups = (row, deps, leakGroupIds, translationKey, stepLabel, issues) => {
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    if (g === null || !leakGroupIds.has(g))
      continue;
    if (!isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) {
      issues.push({
        field: d.field,
        translationKey,
        translationParams: { step: stepLabel, field: d.field }
      });
    }
  }
};
var isCalendarDdMmYyyy = (value) => {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
  if (!m)
    return false;
  const d = parseInt(m[1], 10);
  const mo = parseInt(m[2], 10);
  const y = parseInt(m[3], 10);
  if (mo < 1 || mo > 12 || d < 1 || d > 31)
    return false;
  const dt = new Date(y, mo - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
};
var valueMatchesDependencyDateFormat = (raw, format) => {
  const s = String(raw ?? "").trim();
  if (!s)
    return true;
  const norm = format.replace(/\s+/g, "").toLowerCase();
  if (norm === "dd/mm/yyyy") {
    return isCalendarDdMmYyyy(s);
  }
  if (norm === "yyyy-mm-dd") {
    return parsePostmanWireDate(s, format) !== null;
  }
  return true;
};
var appendDocumentTypeNumberPairErrorsForDeps = (row, deps, docGroupIds, issues, stepLabel) => {
  const inDocGroup = (d) => {
    const g = normalizeDependencyGroup(d);
    if (docGroupIds) {
      return g !== null && docGroupIds.has(g);
    }
    return true;
  };
  const hasType = deps.some((d) => d.field === "documentType" && inDocGroup(d));
  const hasNum = deps.some((d) => d.field === "documentNumber" && inDocGroup(d));
  if (!hasType || !hasNum)
    return;
  const numKey = findColumnKey(row, DOCUMENT_NUMBER_FIELD2);
  const typeKey = findColumnKey(row, DOCUMENT_TYPE_FIELD2);
  const numRaw = numKey ? row[numKey] : void 0;
  const typeRaw = typeKey ? row[typeKey] : void 0;
  const numEmpty = isEffectivelyEmptyForMode(numRaw);
  const typeEmpty = isEffectivelyEmptyForMode(typeRaw);
  if (numEmpty === typeEmpty)
    return;
  const hasPairIssueFor = (field) => issues.some((iss) => iss.field === field && (iss.translationKey === "createBatch.pairDocumentTypeRequiredWhenNumber" || iss.translationKey === "createBatch.pairDocumentNumberRequiredWhenType"));
  if (!numEmpty && typeEmpty) {
    if (!hasPairIssueFor(DOCUMENT_TYPE_FIELD2)) {
      issues.push({
        field: DOCUMENT_TYPE_FIELD2,
        translationKey: "createBatch.pairDocumentTypeRequiredWhenNumber",
        translationParams: { step: stepLabel }
      });
    }
  } else if (numEmpty && !typeEmpty) {
    if (!hasPairIssueFor(DOCUMENT_NUMBER_FIELD2)) {
      issues.push({
        field: DOCUMENT_NUMBER_FIELD2,
        translationKey: "createBatch.pairDocumentNumberRequiredWhenType",
        translationParams: { step: stepLabel }
      });
    }
  }
};
var appendEnumIssueIfAny = (d, raw, issues) => {
  const enums = d.enum;
  if (!enums || !Array.isArray(enums) || enums.length === 0)
    return;
  if (isEmptyValue(raw))
    return;
  if (d.field === SEXO_FIELD) {
    if (!isPostmanSexoEnumMatch(raw, enums.map(String))) {
      issues.push({
        field: d.field,
        translationKey: "postman.requestEditor.validation.invalidEnum",
        translationParams: {
          field: d.field,
          value: String(raw),
          expected: enums.join(", ")
        }
      });
    }
    return;
  }
  const normalizedValue = String(raw).trim().toLowerCase();
  const validValues = enums.map((v) => String(v).toLowerCase());
  if (!validValues.includes(normalizedValue)) {
    issues.push({
      field: d.field,
      translationKey: "postman.requestEditor.validation.invalidEnum",
      translationParams: {
        field: d.field,
        value: String(raw),
        expected: enums.join(", ")
      }
    });
  }
};
var FUTURE_DATE_NOT_ALLOWED_KEY = "postman.requestEditor.validation.futureDateNotAllowed";
var appendDateFormatIssueIfAny = (d, raw, issues) => {
  if (!d.dateFormat || isEmptyValue(raw))
    return;
  if (!valueMatchesDependencyDateFormat(raw, d.dateFormat)) {
    issues.push({
      field: d.field,
      translationKey: "createBatch.invalidDateFormat",
      translationParams: { field: d.field, format: d.dateFormat }
    });
    return;
  }
  if (isPostmanFutureDateRestricted({
    field: d.field,
    allowFutureDate: d.allowFutureDate,
    maxDate: d.maxDate
  }) && isPostmanWireDateInFuture(raw, d.dateFormat)) {
    issues.push({
      field: d.field,
      translationKey: FUTURE_DATE_NOT_ALLOWED_KEY,
      translationParams: { field: d.field }
    });
  }
};
var dedupeFieldRequiredWhenDocumentPairIssue = (issues) => {
  const pairFields = /* @__PURE__ */ new Set();
  for (const i of issues) {
    if (i.translationKey === PAIR_NUMBER_WHEN_TYPE_KEY || i.translationKey === PAIR_TYPE_WHEN_NUMBER_KEY) {
      if (i.field) {
        pairFields.add(i.field);
      }
    }
  }
  if (pairFields.size === 0) {
    return issues;
  }
  return issues.filter((i) => !(i.translationKey === FIELD_REQUIRED_TRANSLATION_KEY && i.field && pairFields.has(i.field)));
};
var appendLegacyDependencyIssues = (row, deps, stepLabel, issues) => {
  for (const d of deps) {
    const raw = getRowCellRaw(row, d.field);
    if (d.required && isEmptyValue(raw)) {
      issues.push({
        field: d.field,
        translationKey: "postman.requestEditor.validation.fieldRequired",
        translationParams: { field: d.field, step: stepLabel }
      });
    }
    appendEnumIssueIfAny(d, raw, issues);
    appendDateFormatIssueIfAny(d, raw, issues);
  }
  const hasType = deps.some((d) => d.field === "documentType");
  const hasNum = deps.some((d) => d.field === "documentNumber");
  if (hasType && hasNum) {
    appendDocumentTypeNumberPairErrorsForDeps(row, deps, null, issues, stepLabel);
  }
};
var appendGroupedDependencyIssues = (row, deps, stepLabel, issues, options) => {
  const xorMeta = getPostmanXorGroupMetadata(deps);
  if (!xorMeta) {
    appendLegacyDependencyIssues(row, deps, stepLabel, issues);
    return;
  }
  const { docGroupIds, nameGroupIds, serialGroupIds } = xorMeta;
  const mode1Active = isDocumentSearchModeActive(row, deps, docGroupIds);
  const mode2Active = isFullNameModeActive(row, deps, nameGroupIds);
  const mode3Active = isSerialSearchModeActive(row, deps, serialGroupIds);
  const activeModeCount = Number(mode1Active) + Number(mode2Active) + Number(mode3Active);
  if (activeModeCount > 1) {
    issues.push({
      field: mode2Active ? "fullName" : mode3Active ? SERIAL_FIELD : DOCUMENT_NUMBER_FIELD2,
      translationKey: "createBatch.validationXorBothModes",
      translationParams: { step: stepLabel }
    });
    return;
  }
  if (activeModeCount === 0) {
    const skipNeither = options?.lenientEmptyXor && allXorGroupDependencyFieldsEmpty(row, deps, xorMeta);
    if (!skipNeither) {
      issues.push({
        field: "fullName",
        translationKey: "createBatch.validationXorNeitherMode",
        translationParams: { step: stepLabel }
      });
      return;
    }
  }
  if (mode2Active) {
    appendLeakIssuesForGroups(row, deps, /* @__PURE__ */ new Set([...docGroupIds, ...serialGroupIds]), "createBatch.validationLeakDocumentWhenFullName", stepLabel, issues);
    appendNameModeRequiredFields(row, deps, nameGroupIds, stepLabel, issues);
    appendSharedSexoRequiredIfNeeded(row, deps, stepLabel, issues);
  }
  if (mode1Active) {
    appendLeakIssuesForGroups(row, deps, /* @__PURE__ */ new Set([...nameGroupIds, ...serialGroupIds]), "createBatch.validationLeakFullNameWhenDocument", stepLabel, issues);
    appendDocumentTypeNumberPairErrorsForDeps(row, deps, docGroupIds, issues, stepLabel);
    for (const d of deps) {
      const g = normalizeDependencyGroup(d);
      if (g === null || !docGroupIds.has(g))
        continue;
      if (!d.requiredWhen)
        continue;
      if (!requiredWhenPredicateMatches(row, d.requiredWhen))
        continue;
      if (isEffectivelyEmptyForMode(getRowCellRaw(row, d.field))) {
        const when = d.requiredWhen;
        issues.push({
          field: d.field,
          translationKey: "createBatch.validationConditionalRequired",
          translationParams: {
            step: stepLabel,
            field: d.field,
            whenField: when.field,
            values: (when.in || []).join(", ")
          }
        });
      }
    }
    appendSharedSexoRequiredIfNeeded(row, deps, stepLabel, issues);
  }
  if (mode3Active) {
    appendLeakIssuesForGroups(row, deps, /* @__PURE__ */ new Set([...docGroupIds, ...nameGroupIds]), "createBatch.validationLeakDocumentWhenFullName", stepLabel, issues);
    if (isEffectivelyEmptyForMode(getRowCellRaw(row, SERIAL_FIELD))) {
      issues.push({
        field: SERIAL_FIELD,
        translationKey: FIELD_REQUIRED_TRANSLATION_KEY,
        translationParams: { field: SERIAL_FIELD, step: stepLabel }
      });
    }
  }
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    const isGrouped = g !== null;
    let applies = true;
    if (isGrouped) {
      const gid = g;
      applies = mode1Active && docGroupIds.has(gid) || mode2Active && nameGroupIds.has(gid) || mode3Active && serialGroupIds.has(gid);
    } else {
      applies = true;
    }
    if (!applies)
      continue;
    const raw = getRowCellRaw(row, d.field);
    if (d.required && isEmptyValue(raw) && isGrouped) {
      issues.push({
        field: d.field,
        translationKey: "postman.requestEditor.validation.fieldRequired",
        translationParams: { field: d.field, step: stepLabel }
      });
    }
    appendEnumIssueIfAny(d, raw, issues);
    appendDateFormatIssueIfAny(d, raw, issues);
  }
};
var buildGetInputRecord = (endpoint) => {
  const row = {};
  if (endpoint.method === "GET" && endpoint.params?.length) {
    for (const p of endpoint.params) {
      if (!isClientVisibleBatchDependencyField(p.key))
        continue;
      row[p.key] = p.value;
    }
  }
  return row;
};
var buildPostBodyInputRecord = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {};
  }
  const out = {};
  for (const [k, v] of Object.entries(body)) {
    out[k] = v;
  }
  return out;
};
var pathParamIssues = (endpoint) => {
  const pathKeys = getPostmanPathParamKeysForEndpoint(endpoint);
  if (!pathKeys?.length)
    return [];
  const issues = [];
  for (const key of pathKeys) {
    const v = endpoint.params?.find((p) => p.key === key)?.value;
    if (!String(v ?? "").trim()) {
      issues.push({
        field: key,
        translationKey: "postman.requestEditor.validation.pathSegmentRequired",
        translationParams: { segment: key }
      });
    }
  }
  return issues;
};
var legacyParamIssues = (endpoint, stepLabel) => {
  const issues = [];
  for (const p of endpoint.params ?? []) {
    if (!isClientVisibleBatchDependencyField(p.key))
      continue;
    if (p.required && !String(p.value ?? "").trim()) {
      issues.push({
        field: p.key,
        translationKey: "postman.requestEditor.validation.fieldRequired",
        translationParams: { field: p.key, step: stepLabel }
      });
    }
    const raw = p.value;
    if (p.enum?.length && !isEmptyValue(raw)) {
      if (p.key === SEXO_FIELD) {
        if (!isPostmanSexoEnumMatch(raw, p.enum.map(String))) {
          issues.push({
            field: p.key,
            translationKey: "postman.requestEditor.validation.invalidEnum",
            translationParams: {
              field: p.key,
              value: String(raw),
              expected: p.enum.join(", ")
            }
          });
        }
      } else {
        const normalizedValue = String(raw).trim().toLowerCase();
        const validValues = p.enum.map((v) => String(v).toLowerCase());
        if (!validValues.includes(normalizedValue)) {
          issues.push({
            field: p.key,
            translationKey: "postman.requestEditor.validation.invalidEnum",
            translationParams: {
              field: p.key,
              value: String(raw),
              expected: p.enum.join(", ")
            }
          });
        }
      }
    }
    appendDateFormatIssueIfAny({
      field: p.key,
      dateFormat: p.dateFormat,
      allowFutureDate: p.allowFutureDate,
      maxDate: p.maxDate
    }, raw, issues);
  }
  return issues;
};
var getPostmanRequestValidationIssues = (endpoint, postBodyJsonDraft, options) => {
  if (!endpoint) {
    return [];
  }
  const stepLabel = endpoint.layoutDisplayName?.trim() || endpoint.label || endpoint.code || "API";
  const issues = [...pathParamIssues(endpoint)];
  let input;
  if (endpoint.method === "GET" || endpoint.method === "DELETE") {
    input = buildGetInputRecord(endpoint);
  } else {
    const draft = postBodyJsonDraft?.trim() ?? "";
    if (draft === "") {
      input = {};
    } else {
      try {
        const parsed = JSON.parse(draft);
        input = buildPostBodyInputRecord(parsed);
      } catch {
        return [
          ...issues,
          {
            translationKey: "postman.requestEditor.validation.invalidJsonBody"
          }
        ];
      }
    }
  }
  const rawDeps = endpoint.dependencies ?? [];
  const deps = rawDeps.filter((d) => d && typeof d.field === "string" && isClientVisibleBatchDependencyField(d.field));
  if (isMexicoLicenseTripleInputEndpoint(endpoint.code)) {
    issues.push(...getMexicoLicenseTripleValidationIssues(endpoint, stepLabel));
    for (const p of endpoint.params ?? []) {
      if (!isClientVisibleBatchDependencyField(p.key))
        continue;
      if (p.key === "documentType")
        continue;
      if (p.key !== "documentNumber" && p.key !== "firstName" && p.key !== "lastName" && p.required && !String(p.value ?? "").trim()) {
        issues.push({
          field: p.key,
          translationKey: "postman.requestEditor.validation.fieldRequired",
          translationParams: { field: p.key, step: stepLabel }
        });
      }
    }
  } else if (deps.length) {
    appendGroupedDependencyIssues(input, deps, stepLabel, issues, options);
  } else {
    issues.push(...legacyParamIssues(endpoint, stepLabel));
  }
  return dedupeFieldRequiredWhenDocumentPairIssue(issues);
};
var isPostmanRequestValid = (endpoint, postBodyJsonDraft) => getPostmanRequestValidationIssues(endpoint, postBodyJsonDraft).length === 0;
var isParamRequiredInPostmanUi = (endpoint, param, optionMode) => {
  if (param.requiredWhen?.in?.length || param.required) {
    return true;
  }
  if (!optionMode || !endpoint) {
    return false;
  }
  const key = String(param.key ?? param.field ?? "").trim();
  if (!key) {
    return false;
  }
  const deps = (endpoint.dependencies ?? []).filter((d) => d && typeof d.field === "string" && isClientVisibleBatchDependencyField(d.field));
  const dep = deps.find((d) => d.field === key);
  if (dep?.required || dep?.requiredWhen?.in?.length) {
    return true;
  }
  const hasSexoDep = deps.some((d) => d.field === SEXO_FIELD);
  if (optionMode === "name") {
    return NAME_MODE_REQUIRED_FIELD_SET.has(key) || key === SEXO_FIELD && hasSexoDep;
  }
  if (optionMode === "document") {
    if (key === DOCUMENT_NUMBER_FIELD2)
      return true;
    if (key === SEXO_FIELD && hasSexoDep)
      return true;
    if (key === DOCUMENT_TYPE_FIELD2) {
      const xorMeta = getPostmanXorGroupMetadata(deps);
      return deps.some((d) => {
        if (d.field !== DOCUMENT_TYPE_FIELD2)
          return false;
        if (!xorMeta)
          return true;
        const gid = normalizeDependencyGroup(d);
        return gid !== null && xorMeta.docGroupIds.has(gid);
      });
    }
    return false;
  }
  if (optionMode === "serial") {
    return key === SERIAL_FIELD;
  }
  return false;
};
var getRequiredFieldKeysForXorOption = (endpoint, rows, optionMode) => rows.filter((row) => isParamRequiredInPostmanUi(endpoint, row.param, optionMode)).map((row) => row.param.key.trim()).filter(Boolean);
var DOCUMENT_FIELD_ORDER = [
  "documentType",
  "documentNumber",
  "sexo",
  "dateOfBirth",
  "expirationDate"
];
var NAME_FIELD_ORDER = [
  "fullName",
  "primerNombre",
  "segundoNombre",
  "primerApellido",
  "segundoApellido",
  "sexo",
  "fecha",
  "firstName",
  "lastName"
];
var isSharedXorNameAndDocumentField = (field) => field === SEXO_FIELD;
var getPostmanXorParamLayout = (endpoint) => {
  if (isMexicoLicenseTripleInputEndpoint(endpoint?.code)) {
    return getMexicoLicenseTripleParamLayout(endpoint);
  }
  const allRows = (endpoint?.params ?? []).map((param, index) => ({
    index,
    param
  }));
  const rawDeps = endpoint?.dependencies ?? [];
  const deps = rawDeps.filter((d) => d && typeof d.field === "string" && isClientVisibleBatchDependencyField(d.field));
  const xor = getPostmanXorGroupMetadata(deps);
  if (!xor) {
    return { kind: "flat", allRows };
  }
  const fieldToGroup = /* @__PURE__ */ new Map();
  for (const d of deps) {
    const g = normalizeDependencyGroup(d);
    if (g)
      fieldToGroup.set(d.field, g);
  }
  const nameRows = [];
  const documentRows = [];
  const serialRows = [];
  const otherRows = [];
  const sharedNameDocRows = [];
  for (const item of allRows) {
    const g = fieldToGroup.get(item.param.key);
    if (g && xor.nameGroupIds.has(g)) {
      nameRows.push(item);
    } else if (g && xor.docGroupIds.has(g)) {
      documentRows.push(item);
    } else if (g && xor.serialGroupIds.has(g)) {
      serialRows.push(item);
    } else if (isSharedXorNameAndDocumentField(item.param.key)) {
      sharedNameDocRows.push(item);
    } else {
      otherRows.push(item);
    }
  }
  if (nameRows.length === 0 && documentRows.length === 0) {
    return { kind: "flat", allRows };
  }
  for (const shared of sharedNameDocRows) {
    nameRows.push(shared);
    documentRows.push(shared);
  }
  const docOrder = (key) => {
    const i = DOCUMENT_FIELD_ORDER.indexOf(key);
    return i === -1 ? 1e3 : i;
  };
  const nameOrder = (key) => {
    const i = NAME_FIELD_ORDER.indexOf(key);
    return i === -1 ? 1e3 : i;
  };
  documentRows.sort((a, b) => docOrder(a.param.key) - docOrder(b.param.key) || a.param.key.localeCompare(b.param.key));
  nameRows.sort((a, b) => nameOrder(a.param.key) - nameOrder(b.param.key) || a.param.key.localeCompare(b.param.key));
  serialRows.sort((a, b) => a.param.key.localeCompare(b.param.key));
  otherRows.sort((a, b) => a.index - b.index);
  return { kind: "xor", nameRows, documentRows, serialRows, otherRows };
};
var filterVisibleXorDocumentRows = (endpoint, documentRows) => {
  if (!endpoint?.params?.length)
    return documentRows;
  const input = buildGetInputRecord(endpoint);
  const rawDeps = endpoint.dependencies ?? [];
  const deps = rawDeps.filter((d) => d && typeof d.field === "string" && isClientVisibleBatchDependencyField(d.field));
  return documentRows.filter((item) => {
    const key = item.param.key;
    if (key === DOCUMENT_TYPE_FIELD2 || key === DOCUMENT_NUMBER_FIELD2 || isSharedXorNameAndDocumentField(key)) {
      return true;
    }
    const meta = deps.find((d) => d.field === key);
    if (!meta)
      return true;
    if (meta.requiredWhen?.in?.length) {
      return requiredWhenPredicateMatches(input, meta.requiredWhen);
    }
    return !isEffectivelyEmptyForMode(getRowCellRaw(input, DOCUMENT_TYPE_FIELD2));
  });
};
var getPostmanDependencyGuidanceKind = (endpoint) => {
  if (isMexicoLicenseTripleInputEndpoint(endpoint?.code)) {
    return "mexicoLicenseTriple";
  }
  if (!endpoint?.dependencies?.length)
    return null;
  const deps = endpoint.dependencies.filter((d) => d && typeof d.field === "string" && isClientVisibleBatchDependencyField(d.field));
  if (getPostmanXorGroupMetadata(deps))
    return "xor";
  const needsDocumentGuidance = deps.some((d) => (d.requiredWhen?.in?.length ?? 0) > 0 || !!d.dateFormat);
  if (needsDocumentGuidance)
    return "documentFields";
  return null;
};
var endpointShowsGroupedRequestGuidance = (endpoint) => getPostmanDependencyGuidanceKind(endpoint) != null;
var canDeletePostmanParamRow = (isRequired, xOrOptionRow, mexicoLicenseMode) => {
  if (!isRequired)
    return true;
  if (xOrOptionRow)
    return true;
  if (mexicoLicenseMode && mexicoLicenseMode !== "none")
    return true;
  return false;
};

// src/app/modules/postman/postman.types.ts
var API_ENDPOINTS = [
  {
    id: "auth-email",
    label: "API Key Access via Email",
    code: "feature_email_login",
    category: "AUTHENTICATION",
    country: "world",
    method: "POST",
    url: `${environment.apiUrl}/v2/projects/email-login`,
    headers: [{ key: "Accept", value: "application/json" }],
    params: [
      {
        key: "email",
        value: "",
        type: "string",
        required: true,
        description: "Client email to receive the OTP."
      }
    ]
  },
  {
    id: "biometrics-liveness",
    label: "Liveness Detection",
    code: "face_recognition_liveness",
    category: "BIOMETRICS_APIS",
    country: "world",
    method: "POST",
    url: `${environment.apiUrl}/v2/face-recognition/liveness`,
    headers: [
      { key: "Content-Type", value: "application/json" },
      { key: "Authorization", value: "Bearer <token>" }
    ],
    body: {
      os: "DESKTOP",
      image: "",
      liveness_min_score: 0.6
    }
  },
  {
    id: "identity-colombia",
    label: "Colombian Citizen",
    code: "colombia_api_identity_lookup",
    category: "IDENTITY_VALIDATION",
    country: "Colombia",
    method: "GET",
    url: `${environment.apiUrl}/v2/co/cedula`,
    headers: [
      { key: "Accept", value: "application/json" },
      { key: "Authorization", value: "Bearer <token>" }
    ],
    params: [
      {
        key: "documentType",
        value: "CC",
        type: "string",
        required: true,
        description: "One of CC, CE, PPT, NIT, PEP.",
        enum: ["CC", "CE", "PPT", "NIT", "PEP"]
      },
      {
        key: "documentNumber",
        value: "",
        type: "string",
        required: true,
        description: "Document number."
      }
    ],
    documentationUrl: "docs/identity-validation/colombia/colombian-citizen.md"
  }
];

// src/app/modules/postman/sandbox/sandbox-error-profiles.ts
var SANDBOX_ERROR_DOCUMENT_404 = "90040401";
var SANDBOX_ERROR_DOCUMENT_500 = "90050001";
var SANDBOX_ERROR_PROFILE_404 = {
  documentNumber: SANDBOX_ERROR_DOCUMENT_404,
  processNumber: SANDBOX_ERROR_DOCUMENT_404,
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404
};
var SANDBOX_ERROR_PROFILE_500 = {
  documentNumber: SANDBOX_ERROR_DOCUMENT_500,
  fullName: "500 \u2014 Server error",
  responseType: "error",
  expectedStatus: 500
};
var SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER = {
  profileKey: "409-missing-documentNumber",
  documentNumber: "90040901",
  fullName: "409 \u2014 Missing documentNumber",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { documentNumber: "" }
};
var SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE = {
  profileKey: "409-invalid-documentType",
  documentNumber: "90040902",
  fullName: "409 \u2014 Invalid documentType",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { documentType: "INVALID", documentNumber: "10000001" }
};
var SANDBOX_CONFLICT_MISSING_EXPEDITION_DATE = {
  profileKey: "409-missing-expeditionDate",
  documentNumber: "90040903",
  fullName: "409 \u2014 Missing expeditionDate",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { expeditionDate: "", documentNumber: "10000001" }
};
var SANDBOX_CONFLICT_INVALID_EXPEDITION_DATE = {
  profileKey: "409-invalid-expeditionDate",
  documentNumber: "90040904",
  fullName: "409 \u2014 Invalid expeditionDate format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { expeditionDate: "not-a-date", documentNumber: "10000001" }
};
var SANDBOX_CONFLICT_MISSING_CITY = {
  profileKey: "409-missing-city",
  documentNumber: "90040905",
  fullName: "409 \u2014 Missing city",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { city: "", documentNumber: "10000001" }
};
var SANDBOX_CONFLICT_MISSING_QUALITY = {
  profileKey: "409-missing-quality",
  documentNumber: "90040906",
  fullName: "409 \u2014 Missing quality",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { quality: "", documentNumber: "10000001" }
};
var SANDBOX_CONFLICT_MISSING_PROCESS_NUMBER = {
  profileKey: "409-missing-processNumber",
  documentNumber: "90040907",
  processNumber: "90040907",
  fullName: "409 \u2014 Missing processNumber",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { processNumber: "" }
};
var appendSandboxResponseProfiles = (successProfiles, options = {}) => [
  ...successProfiles,
  ...options.conflictProfiles ?? [],
  ...options.include404 !== false ? [SANDBOX_ERROR_PROFILE_404] : [],
  ...options.include500 ? [SANDBOX_ERROR_PROFILE_500] : []
];
var getPostmanSandboxProfileKey = (profile) => profile.profileKey ?? profile.folio ?? profile.vin ?? profile.plate ?? profile.processNumber ?? profile.documentNumber;
var matchesPostmanSandboxProfile = (profile, params) => {
  if (!params?.length) {
    return false;
  }
  if (profile.paramOverrides) {
    return Object.entries(profile.paramOverrides).every(([key, value]) => {
      const param = params.find((p) => p.key === key);
      return (param?.value ?? "") === value;
    });
  }
  const documentNumber = params.find((p) => p.key === "documentNumber")?.value?.trim() ?? "";
  const processNumber = params.find((p) => p.key === "processNumber")?.value?.trim() ?? "";
  const plate = params.find((p) => p.key === "plate")?.value?.trim() ?? "";
  const vin = params.find((p) => p.key === "vin")?.value?.trim() ?? "";
  if (profile.vin && vin) {
    return vin === profile.vin;
  }
  if (profile.plate && plate) {
    return plate === profile.plate;
  }
  if (profile.processNumber && processNumber) {
    return processNumber === profile.processNumber;
  }
  return documentNumber === profile.documentNumber;
};
var formatPostmanSandboxProfileLabel = (profile) => {
  if (profile.responseType === "error" && profile.expectedStatus) {
    return `${profile.documentNumber} \u2014 HTTP ${profile.expectedStatus} \xB7 ${profile.fullName.replace(/^\d{3}\s—\s/, "")}`;
  }
  return `${profile.vin ?? profile.plate ?? profile.processNumber ?? profile.documentNumber} \u2014 ${profile.fullName}`;
};

// src/app/modules/postman/sandbox/countries/dominicanrepublic.postman-sandbox.ts
var DOMINICAN_REPUBLIC_IDENTITY_ENDPOINT_CODE = "republica_dominicana_api_citizen_lookup";
var DOMINICAN_REPUBLIC_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var DOMINICAN_REPUBLIC_POSTMAN_SANDBOX_BY_CODE = {
  [DOMINICAN_REPUBLIC_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(DOMINICAN_REPUBLIC_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [DOMINICAN_REPUBLIC_IDENTITY_ENDPOINT_CODE]: "CIE"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/canada.postman-sandbox.ts
var CANADA_COMPANY_ENDPOINT_CODE = "canada_api_company";
var CANADA_ONTARIO_DRIVER_LICENSE_ENDPOINT_CODE = "canada_api_driver_license_ontario";
var CANADA_ONTARIO_PLATE_ENDPOINT_CODE = "canada_api_ontario_plate";
var CANADA_QUEBEC_DRIVER_LICENSE_ENDPOINT_CODE = "canada_api_driver_license_quebec";
var CANADA_BC_DRIVER_LICENSE_ENDPOINT_CODE = "canada_api_driver_license_british-columbia";
var CANADA_COMPANY_DEFAULT_BUSINESS = "BAI HENG PACKAGING SUPPLIES INC";
var CANADA_COMPANY_DEFAULT_PROVINCE = "ON";
var CANADA_ONTARIO_PLATE_DEFAULT_PLATE = "BKTR456";
var CANADA_ONTARIO_PLATE_DEFAULT_PERMIT = "N9166001";
var CANADA_ONTARIO_PLATE_SANDBOX_PROFILES = [
  {
    documentNumber: "BKTR456",
    fullName: "BKTR456 \u2014 Ontario plate expiry (valid)",
    plate: "BKTR456",
    paramOverrides: { plate: "BKTR456", permitNumber: "N9166001" }
  },
  {
    documentNumber: "CXKT789",
    fullName: "CXKT789 \u2014 Ontario plate expiry (valid)",
    plate: "CXKT789",
    paramOverrides: { plate: "CXKT789", permitNumber: "N9166002" }
  },
  {
    documentNumber: "MNPL234",
    fullName: "MNPL234 \u2014 Ontario plate expiry (expired)",
    plate: "MNPL234",
    paramOverrides: { plate: "MNPL234", permitNumber: "N9166003" }
  }
];
var CANADA_ONTARIO_PLATE_ERROR_PROFILE_404 = {
  profileKey: "404-ontario-plate",
  documentNumber: "ERR40401",
  fullName: "404 \u2014 Ontario plate not found",
  responseType: "error",
  expectedStatus: 404,
  plate: "ERR40401",
  paramOverrides: { plate: "ERR40401", permitNumber: "N9166001" }
};
var CANADA_ONTARIO_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Ontario Valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 Ontario Valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 Ontario Valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 Ontario Valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 Ontario Valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 Ontario Valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 Ontario Valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 Ontario Valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 Ontario Valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 Ontario Valid" }
];
var CANADA_QUEBEC_DEMO_LICENSE = "L12345678901";
var CANADA_QUEBEC_SANDBOX_PROFILES = [
  {
    documentNumber: CANADA_QUEBEC_DEMO_LICENSE,
    fullName: "Quebec licence demo \u2014 Valid",
    paramOverrides: { documentNumber: CANADA_QUEBEC_DEMO_LICENSE }
  },
  ...CANADA_ONTARIO_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
    fullName: profile.fullName.replace("Ontario", "Quebec")
  }))
];
var CANADA_BC_LAST_NAMES = [
  "MARTIN",
  "TREMBLAY",
  "GAGNON",
  "ROY",
  "COTE",
  "BOUCHARD",
  "GAUTHIER",
  "MORIN",
  "LAVOIE",
  "FORTIN"
];
var CANADA_BC_SANDBOX_PROFILES = Array.from({ length: 10 }, (_, index) => {
  const documentNumber = String(1000001 + index);
  return {
    documentNumber,
    fullName: `${CANADA_BC_LAST_NAMES[index]} \u2014 BC Valid`,
    paramOverrides: {
      documentNumber,
      lastName: CANADA_BC_LAST_NAMES[index]
    }
  };
});
var CANADA_BC_DEMO_PROFILE = {
  documentNumber: "1123456",
  fullName: "HELLO \u2014 BC demo Valid",
  paramOverrides: {
    documentNumber: "1123456",
    lastName: "HELLO"
  }
};
var CANADA_BC_ERROR_PROFILE_404 = {
  profileKey: "404-bc-lastName",
  documentNumber: "90040401",
  fullName: "404 \u2014 BC licence not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentNumber: "1000001",
    lastName: "NOT FOUND 90040401"
  }
};
var CANADA_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: "10000001",
    fullName: "BAI HENG PACKAGING SUPPLIES INC \u2014 Active (ON)",
    paramOverrides: {
      business: CANADA_COMPANY_DEFAULT_BUSINESS,
      province: CANADA_COMPANY_DEFAULT_PROVINCE
    }
  }
];
var CANADA_COMPANY_ERROR_PROFILE_404 = {
  profileKey: "404-canada-company",
  documentNumber: "90040401",
  fullName: "404 \u2014 Business not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    business: "NOT FOUND 90040401 CORP",
    province: CANADA_COMPANY_DEFAULT_PROVINCE
  }
};
var CANADA_POSTMAN_SANDBOX_BY_CODE = {
  [CANADA_COMPANY_ENDPOINT_CODE]: {
    profiles: [...CANADA_COMPANY_SANDBOX_PROFILES, CANADA_COMPANY_ERROR_PROFILE_404],
    defaultDocumentNumber: "10000001",
    defaultBusiness: CANADA_COMPANY_DEFAULT_BUSINESS,
    defaultProvince: CANADA_COMPANY_DEFAULT_PROVINCE,
    showProfileMeta: false
  },
  [CANADA_ONTARIO_DRIVER_LICENSE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(CANADA_ONTARIO_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "10000001",
    showProfileMeta: false
  },
  [CANADA_ONTARIO_PLATE_ENDPOINT_CODE]: {
    profiles: [...CANADA_ONTARIO_PLATE_SANDBOX_PROFILES, CANADA_ONTARIO_PLATE_ERROR_PROFILE_404],
    defaultDocumentNumber: CANADA_ONTARIO_PLATE_DEFAULT_PLATE,
    defaultPlate: CANADA_ONTARIO_PLATE_DEFAULT_PLATE,
    defaultPermitNumber: CANADA_ONTARIO_PLATE_DEFAULT_PERMIT,
    showProfileMeta: false
  },
  [CANADA_QUEBEC_DRIVER_LICENSE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(CANADA_QUEBEC_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: CANADA_QUEBEC_DEMO_LICENSE,
    showProfileMeta: false
  },
  [CANADA_BC_DRIVER_LICENSE_ENDPOINT_CODE]: {
    profiles: [
      CANADA_BC_DEMO_PROFILE,
      ...CANADA_BC_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      CANADA_BC_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "1123456",
    defaultLastName: "HELLO",
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/india.postman-sandbox.ts
var INDIA_EPIC_ENDPOINT_CODE = "india_api_epic_lookup";
var INDIA_EPIC_VOTING_ENDPOINT_CODE = "india_api_epic_voting_lookup";
var INDIA_EPIC_NAMES = [
  "MARIA ELENA LOPEZ GARCIA",
  "JOSE ANTONIO PEREZ RODRIGUEZ",
  "CARLA ISABEL MARTINEZ FERNANDEZ",
  "LUIS ALBERTO GONZALEZ HERRERA",
  "ANA SOFIA RAMIREZ TORRES",
  "DIEGO ALEJANDRO SILVA MENDOZA",
  "VALENTINA ANDREA CASTRO VARGAS",
  "RICARDO JOSE MORALES SUAREZ",
  "PATRICIA CAROLINA DIAZ REYES",
  "FERNANDO MIGUEL ROJAS DELGADO"
];
var INDIA_EPIC_SANDBOX_PROFILES = Array.from({ length: 10 }, (_, index) => {
  const documentNumber = `VF${10000001 + index}`;
  return {
    documentNumber,
    fullName: `${INDIA_EPIC_NAMES[index]} \u2014 EPIC Valid`,
    paramOverrides: {
      documentType: "EPIC",
      documentNumber
    }
  };
});
var INDIA_EPIC_ERROR_PROFILE_404 = {
  documentNumber: "VF90040401",
  fullName: "404 \u2014 EPIC not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "EPIC",
    documentNumber: "VF90040401"
  }
};
var INDIA_EPIC_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "VF10000001"
  }
});
var INDIA_POSTMAN_SANDBOX_BY_CODE = {
  [INDIA_EPIC_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(INDIA_EPIC_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        INDIA_EPIC_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }).concat(INDIA_EPIC_ERROR_PROFILE_404),
    defaultDocumentNumber: "VF10000001",
    documentTypeByCode: {
      [INDIA_EPIC_ENDPOINT_CODE]: "EPIC"
    },
    showProfileMeta: false
  },
  [INDIA_EPIC_VOTING_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(INDIA_EPIC_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }).concat(INDIA_EPIC_ERROR_PROFILE_404),
    defaultDocumentNumber: "VF10000001",
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/vehicle-plate-profiles.ts
var MERCOSUR_SANDBOX_PLATES = Array.from({ length: 10 }, (_, index) => `AA123B${String.fromCharCode(65 + index)}`);
var CHILE_SIX_CHAR_SANDBOX_PLATES = Array.from({ length: 10 }, (_, index) => `BBCC${12 + index}`);
var SANDBOX_PROFILE_NAMES = [
  "MARIA ELENA LOPEZ GARCIA \u2014 valid",
  "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid",
  "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid",
  "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid",
  "ANA SOFIA RAMIREZ TORRES \u2014 valid",
  "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid",
  "VALENTINA ANDREA CASTRO VARGAS \u2014 valid",
  "RICARDO JOSE MORALES SUAREZ \u2014 valid",
  "PATRICIA CAROLINA DIAZ REYES \u2014 valid",
  "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid"
];
var SANDBOX_DEFAULT_PLATE = MERCOSUR_SANDBOX_PLATES[0];
var SANDBOX_DEFAULT_CHILE_VEHICLE_PLATE = CHILE_SIX_CHAR_SANDBOX_PLATES[0];
var SANDBOX_DEFAULT_SIMIT_PLATE = CHILE_SIX_CHAR_SANDBOX_PLATES[0];
var SANDBOX_ERROR_PLATE = "ERR40401";
var SANDBOX_ERROR_PLATE_SHORT = "ERR404";
var SANDBOX_VEHICLE_PLATE_PROFILES = MERCOSUR_SANDBOX_PLATES.map((plate, index) => ({
  plate,
  documentNumber: plate,
  fullName: SANDBOX_PROFILE_NAMES[index]
}));
var SANDBOX_SIMIT_PLATE_PROFILES = CHILE_SIX_CHAR_SANDBOX_PLATES.map((plate, index) => ({
  plate,
  documentNumber: plate,
  fullName: SANDBOX_PROFILE_NAMES[index]
}));
var SANDBOX_ERROR_PROFILE_SIMIT_PLATE_404 = {
  plate: SANDBOX_ERROR_PLATE_SHORT,
  documentNumber: SANDBOX_ERROR_PLATE_SHORT,
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404
};
var SANDBOX_ERROR_PROFILE_PLATE_404 = {
  plate: SANDBOX_ERROR_PLATE,
  documentNumber: SANDBOX_ERROR_PLATE,
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404
};
var SANDBOX_ERROR_VIN = "ERRV40401";
var SANDBOX_ERROR_PROFILE_VIN_404 = {
  vin: SANDBOX_ERROR_VIN,
  documentNumber: SANDBOX_ERROR_VIN,
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404
};
var SANDBOX_CONFLICT_MISSING_VIN = {
  profileKey: "409-missing-vin",
  vin: "90040911",
  documentNumber: "90040911",
  fullName: "409 \u2014 Missing vin",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { vin: "" }
};
var SANDBOX_CONFLICT_MISSING_PLATE = {
  profileKey: "409-missing-plate",
  plate: "90040910",
  documentNumber: "90040910",
  fullName: "409 \u2014 Missing plate",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { plate: "" }
};
var appendVehicleVinSandboxProfiles = (successProfiles, conflictProfiles = [SANDBOX_CONFLICT_MISSING_VIN]) => [
  ...successProfiles,
  ...conflictProfiles,
  SANDBOX_ERROR_PROFILE_VIN_404
];
var SANDBOX_DEFAULT_VIN = "VIN100001";
var SANDBOX_VEHICLE_VIN_PROFILES = [
  { vin: "VIN100001", documentNumber: "VIN100001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { vin: "VIN100002", documentNumber: "VIN100002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { vin: "VIN100003", documentNumber: "VIN100003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { vin: "VIN100004", documentNumber: "VIN100004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { vin: "VIN100005", documentNumber: "VIN100005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { vin: "VIN100006", documentNumber: "VIN100006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { vin: "VIN100007", documentNumber: "VIN100007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { vin: "VIN100008", documentNumber: "VIN100008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { vin: "VIN100009", documentNumber: "VIN100009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { vin: "VIN100010", documentNumber: "VIN100010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var appendVehiclePlateSandboxProfiles = (successProfiles = SANDBOX_VEHICLE_PLATE_PROFILES, conflictProfiles = [SANDBOX_CONFLICT_MISSING_PLATE]) => [
  ...successProfiles,
  ...conflictProfiles,
  SANDBOX_ERROR_PROFILE_PLATE_404
];
var appendSimitPlateSandboxProfiles = (successProfiles = SANDBOX_SIMIT_PLATE_PROFILES, conflictProfiles = [SANDBOX_CONFLICT_MISSING_PLATE]) => [
  ...successProfiles,
  ...conflictProfiles,
  SANDBOX_ERROR_PROFILE_SIMIT_PLATE_404
];

// src/app/modules/postman/sandbox/countries/usa.postman-sandbox.ts
var USA_COMPANY_ENDPOINT_CODE = "usa_api_company";
var USA_SSN_ENDPOINT_CODE = "usa_api_ssn";
var USA_FLORIDA_DRIVER_LICENSE_ENDPOINT_CODE = "usa_api_driver_license_lookup";
var USA_KANSAS_DRIVER_LICENSE_ENDPOINT_CODE = "usa_api_driver_license_lookup_kansas";
var USA_VEHICLE_BY_VIN_ENDPOINT_CODE = "usa_api_vehicle_lookup_by_vin";
var USA_DRIVER_LICENSE_BARCODE_ENDPOINT_CODE = "usa_api_driver_license_barcode";
var USA_DRIVER_LICENSE_CROSSCHECK_ENDPOINT_CODE = "usa_api_driver_license_crosscheck";
var USA_VEHICLE_RECALLS_ENDPOINT_CODE = "usa_api_vehicle_recalls";
var USA_COMPANY_DEFAULT_BUSINESS = "APPLE INC";
var USA_SSN_DEMO = "123-45-678";
var USA_KANSAS_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var USA_SSN_SANDBOX_PROFILES = [
  {
    documentNumber: USA_SSN_DEMO,
    fullName: "123-45-678 \u2014 SSN demo Valid",
    paramOverrides: { documentNumber: USA_SSN_DEMO }
  },
  ...Array.from({ length: 10 }, (_, index) => {
    const documentNumber = String(10000001 + index);
    return {
      documentNumber,
      fullName: `SSN fixture ${String(index + 1).padStart(2, "0")} \u2014 Valid`,
      paramOverrides: { documentNumber }
    };
  })
];
var USA_SSN_ERROR_PROFILE_404 = {
  documentNumber: "90040401",
  fullName: "404 \u2014 SSN not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { documentNumber: "90040401" }
};
var USA_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: "10000001",
    fullName: "APPLE INC \u2014 SEC demo Valid",
    paramOverrides: { business: USA_COMPANY_DEFAULT_BUSINESS }
  }
];
var USA_COMPANY_ERROR_PROFILE_404 = {
  profileKey: "404-usa-company",
  documentNumber: "90040401",
  fullName: "404 \u2014 Business not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { business: "NOT FOUND 90040401 INC" }
};
var USA_FLORIDA_SANDBOX_PROFILES = Array.from({ length: 10 }, (_, index) => {
  const fixtureKey = 10000001 + index;
  const documentNumber = String(fixtureKey).padStart(13, "0");
  return {
    documentNumber,
    fullName: `Florida DL ${String(index + 1).padStart(2, "0")} \u2014 Valid`,
    paramOverrides: { documentNumber }
  };
});
var USA_FLORIDA_ERROR_PROFILE_404 = {
  documentNumber: String(90040401).padStart(13, "0"),
  fullName: "404 \u2014 Florida license not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { documentNumber: String(90040401).padStart(13, "0") }
};
var USA_KANSAS_FIRST_NAMES = [
  "MARIA ELENA",
  "JOSE ANTONIO",
  "CARLA ISABEL",
  "LUIS ALBERTO",
  "ANA SOFIA",
  "DIEGO ALEJANDRO",
  "VALENTINA ANDREA",
  "RICARDO JOSE",
  "PATRICIA CAROLINA",
  "FERNANDO MIGUEL"
];
var USA_KANSAS_LAST_NAMES = [
  "LOPEZ GARCIA",
  "PEREZ RODRIGUEZ",
  "MARTINEZ FERNANDEZ",
  "GONZALEZ HERRERA",
  "RAMIREZ TORRES",
  "SILVA MENDOZA",
  "CASTRO VARGAS",
  "MORALES SUAREZ",
  "DIAZ REYES",
  "ROJAS DELGADO"
];
var USA_KANSAS_SANDBOX_PROFILES = Array.from({ length: 10 }, (_, index) => {
  const documentNumber = `K${10000001 + index}`;
  return {
    documentNumber,
    fullName: `${USA_KANSAS_FIRST_NAMES[index]} ${USA_KANSAS_LAST_NAMES[index]} \u2014 Kansas Valid`,
    paramOverrides: {
      documentNumber,
      dateOfBirth: USA_KANSAS_DEFAULT_DATE_OF_BIRTH,
      firstName: USA_KANSAS_FIRST_NAMES[index],
      lastName: USA_KANSAS_LAST_NAMES[index]
    }
  };
});
var USA_KANSAS_ERROR_PROFILE_404 = {
  documentNumber: "K90040401",
  fullName: "404 \u2014 Kansas license not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentNumber: "K90040401",
    dateOfBirth: USA_KANSAS_DEFAULT_DATE_OF_BIRTH,
    firstName: "NOT FOUND",
    lastName: "90040401"
  }
};
var USA_POSTMAN_SANDBOX_BY_CODE = {
  [USA_COMPANY_ENDPOINT_CODE]: {
    profiles: [...USA_COMPANY_SANDBOX_PROFILES, USA_COMPANY_ERROR_PROFILE_404],
    defaultDocumentNumber: "10000001",
    defaultBusiness: USA_COMPANY_DEFAULT_BUSINESS,
    showProfileMeta: false
  },
  [USA_SSN_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(USA_SSN_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }).concat(USA_SSN_ERROR_PROFILE_404),
    defaultDocumentNumber: USA_SSN_DEMO,
    showProfileMeta: false
  },
  [USA_FLORIDA_DRIVER_LICENSE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(USA_FLORIDA_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }).concat(USA_FLORIDA_ERROR_PROFILE_404),
    defaultDocumentNumber: String(10000001).padStart(13, "0"),
    showProfileMeta: false
  },
  [USA_KANSAS_DRIVER_LICENSE_ENDPOINT_CODE]: {
    profiles: [
      ...USA_KANSAS_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      USA_KANSAS_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "K10000001",
    defaultDateOfBirth: USA_KANSAS_DEFAULT_DATE_OF_BIRTH,
    showProfileMeta: false
  },
  [USA_VEHICLE_BY_VIN_ENDPOINT_CODE]: {
    profiles: appendVehicleVinSandboxProfiles(SANDBOX_VEHICLE_VIN_PROFILES),
    defaultDocumentNumber: SANDBOX_DEFAULT_VIN,
    defaultVin: SANDBOX_DEFAULT_VIN,
    showProfileMeta: false
  },
  [USA_DRIVER_LICENSE_BARCODE_ENDPOINT_CODE]: {
    profiles: [
      {
        profileKey: "usa-dl-barcode-ca-valid",
        documentNumber: "D1234567",
        fullName: "JOHN DOE \u2014 California Driver License Barcode Decoded",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          licenseNumber: "D1234567",
          state: "CA"
        }
      },
      {
        profileKey: "usa-dl-barcode-404-unreadable",
        documentNumber: "UNREADABLE",
        fullName: "404 \u2014 Unreadable driver license barcode",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          licenseNumber: "UNREADABLE"
        }
      },
      {
        profileKey: "usa-dl-barcode-409-missing-params",
        documentNumber: "90040901",
        fullName: "409 \u2014 Missing license number or barcode",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          licenseNumber: ""
        }
      }
    ],
    defaultDocumentNumber: "D1234567",
    defaultState: "CA",
    showProfileMeta: false
  },
  [USA_DRIVER_LICENSE_CROSSCHECK_ENDPOINT_CODE]: {
    profiles: [
      {
        profileKey: "usa-dl-crosscheck-confirmed",
        documentNumber: "D1234567",
        fullName: "JOHN DOE \u2014 Front-to-Back Match Confirmed (CA)",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          licenseNumber: "D1234567",
          firstName: "JOHN",
          lastName: "DOE",
          dateOfBirth: "1990-01-15",
          state: "CA"
        }
      },
      {
        profileKey: "usa-dl-crosscheck-mismatch",
        documentNumber: "TAMPERED999",
        fullName: "TAMPERED RECORD \u2014 Front-to-Back Mismatch",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          licenseNumber: "TAMPERED999"
        }
      },
      {
        profileKey: "usa-dl-crosscheck-404-unreadable",
        documentNumber: "UNREADABLE",
        fullName: "404 \u2014 License barcode unreadable",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          licenseNumber: "UNREADABLE"
        }
      },
      {
        profileKey: "usa-dl-crosscheck-409-missing-params",
        documentNumber: "90040901",
        fullName: "409 \u2014 Missing required front card parameters",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          licenseNumber: ""
        }
      }
    ],
    defaultDocumentNumber: "D1234567",
    defaultDateOfBirth: "1990-01-15",
    defaultState: "CA",
    showProfileMeta: false
  },
  [USA_VEHICLE_RECALLS_ENDPOINT_CODE]: {
    profiles: [
      {
        profileKey: "usa-vehicle-recalls-tesla-vin",
        documentNumber: "5YJSA1E26MF123456",
        vin: "5YJSA1E26MF123456",
        fullName: "TESLA MODEL S (2021) \u2014 2 Active Recalls",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          vin: "5YJSA1E26MF123456"
        }
      },
      {
        profileKey: "usa-vehicle-recalls-404-not-found",
        documentNumber: "00000000000000000",
        vin: "00000000000000000",
        fullName: "404 \u2014 VIN not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          vin: "00000000000000000"
        }
      },
      {
        profileKey: "usa-vehicle-recalls-409-missing-params",
        documentNumber: "90040901",
        vin: "90040901",
        fullName: "409 \u2014 Missing vin parameter",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          vin: ""
        }
      }
    ],
    defaultDocumentNumber: "5YJSA1E26MF123456",
    defaultVin: "5YJSA1E26MF123456",
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/utilities.postman-sandbox.ts
var IP_LOOKUP_ENDPOINT_CODE = "ip-lookup";
var IP_LOOKUP_DEMO = "8.8.8.8";
var IP_LOOKUP_SANDBOX_PROFILES = [
  {
    documentNumber: IP_LOOKUP_DEMO,
    fullName: "8.8.8.8 \u2014 Google DNS demo (US)",
    paramOverrides: { ip: IP_LOOKUP_DEMO }
  },
  ...Array.from({ length: 10 }, (_, index) => {
    const ip = `192.168.100.${index + 1}`;
    return {
      documentNumber: ip,
      fullName: `192.168.100.${index + 1} \u2014 Colombia sandbox fixture ${String(index + 1).padStart(2, "0")}`,
      paramOverrides: { ip }
    };
  })
];
var IP_LOOKUP_ERROR_PROFILE_404 = {
  documentNumber: "192.168.100.99",
  fullName: "404 \u2014 IP not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { ip: "192.168.100.99" }
};
var UTILITIES_POSTMAN_SANDBOX_BY_CODE = {
  [IP_LOOKUP_ENDPOINT_CODE]: {
    profiles: [...IP_LOOKUP_SANDBOX_PROFILES, IP_LOOKUP_ERROR_PROFILE_404],
    defaultDocumentNumber: IP_LOOKUP_DEMO,
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/world.postman-sandbox.ts
var WORLD_DEA_ENDPOINT_CODE = "world_api_dea";
var WORLD_FBI_ENDPOINT_CODE = "world_api_fbi";
var WORLD_EUROPOL_ENDPOINT_CODE = "world_api_europol";
var WORLD_INTERPOL_ENDPOINT_CODE = "world_api_interpol";
var WORLD_OFAC_ENDPOINT_CODE = "world_api_ofac";
var WORLD_ONU_ENDPOINT_CODE = "world_api_onu";
var WORLD_CSL_ENDPOINT_CODE = "world_api_csl";
var WORLD_DSS_MOST_WANTED_ENDPOINT_CODE = "world_api_dss_most_wanted";
var WORLD_US_TERRORISTS_ENDPOINT_CODE = "world_api_us_terrorists";
var WORLD_SECRET_SERVICE_ENDPOINT_CODE = "world_api_secret_service";
var WORLD_SEC_ENDPOINT_CODE = "world_api_sec";
var WORLD_HEALTH_EXCLUSIONS_ENDPOINT_CODE = "world_api_health_exclusions";
var WORLD_CIA_WORLD_LEADERS_ENDPOINT_CODE = "world_api_cia_world_leaders";
var WORLD_EU_TERRORISTS_ENDPOINT_CODE = "world_api_eu_terrorists";
var WORLD_EU_FSF_ENDPOINT_CODE = "world_api_eu_fsf";
var WORLD_OFSI_ENDPOINT_CODE = "world_api_ofsi";
var WORLD_WORLD_BANK_ENDPOINT_CODE = "world_api_world_bank";
var WORLD_IADB_ENDPOINT_CODE = "world_api_iadb";
var WORLD_OFFSHORE_LEAKS_ENDPOINT_CODE = "world_api_offshore_leaks";
var EU_VIES_VAT_ENDPOINT_CODE = "eu_api_vies_vat";
var FRANCE_COMPANY_SIRENE_ENDPOINT_CODE = "france_api_company_sirene";
var UK_COMPANY_LOOKUP_ENDPOINT_CODE = "uk_api_company_lookup";
var WORLD_GLEIF_LEI_ENDPOINT_CODE = "world_api_gleif_lei";
var WORLD_SANDBOX_NAMES = [
  "MARIA ELENA LOPEZ GARCIA",
  "JOSE ANTONIO PEREZ RODRIGUEZ",
  "CARLA ISABEL MARTINEZ FERNANDEZ",
  "LUIS ALBERTO GONZALEZ HERRERA",
  "ANA SOFIA RAMIREZ TORRES",
  "DIEGO ALEJANDRO SILVA MENDOZA",
  "VALENTINA ANDREA CASTRO VARGAS",
  "RICARDO JOSE MORALES SUAREZ",
  "PATRICIA CAROLINA DIAZ REYES",
  "FERNANDO MIGUEL ROJAS DELGADO"
];
var buildDocumentSearchProfiles = (label) => Array.from({ length: 10 }, (_, index) => {
  const documentNumber = String(10000001 + index);
  const foundLabel = index % 2 === 0 ? "found" : "clean";
  return {
    documentNumber,
    fullName: `${WORLD_SANDBOX_NAMES[index]} \u2014 ${label} ${foundLabel}`,
    responseType: "success",
    expectedStatus: 200,
    paramOverrides: {
      documentType: "CC",
      documentNumber
    }
  };
});
var WORLD_ERROR_PROFILE_404 = {
  documentNumber: "90040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "CC",
    documentNumber: "90040401"
  }
};
var WORLD_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001"
  }
});
var DEA_NAME_DEMO = {
  profileKey: "dea-name-demo",
  documentNumber: "MATEO VERIFIK",
  fullName: "MATEO VERIFIK \u2014 DEA demo found",
  paramOverrides: {
    fullName: "MATEO VERIFIK",
    documentNumber: "",
    documentType: ""
  }
};
var FBI_NAME_DEMO = {
  profileKey: "fbi-name-demo",
  documentNumber: "WILVER VILLEGAS PALOMINO",
  fullName: "WILVER VILLEGAS PALOMINO \u2014 FBI demo found",
  paramOverrides: {
    fullName: "WILVER VILLEGAS PALOMINO",
    documentNumber: "",
    documentType: ""
  }
};
var buildWorldEndpointConfig = (label, extraProfiles = []) => ({
  profiles: appendSandboxResponseProfiles([...extraProfiles, ...buildDocumentSearchProfiles(label)], {
    conflictProfiles: [
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      WORLD_CONFLICT_INVALID_DOCUMENT_TYPE
    ]
  }).concat(WORLD_ERROR_PROFILE_404),
  defaultDocumentNumber: "10000001",
  documentTypeByCode: {},
  showProfileMeta: false
});
var WORLD_CONFLICT_MISSING_FULL_NAME = {
  profileKey: "409-missing-fullName",
  documentNumber: "90040901",
  fullName: "409 \u2014 Missing fullName",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: {
    fullName: ""
  }
};
var WORLD_ERROR_PROFILE_404_NAME = {
  profileKey: "404-name-not-found",
  documentNumber: "90040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    fullName: "90040401"
  }
};
var buildNameSearchProfiles = (label) => {
  const successProfiles = WORLD_SANDBOX_NAMES.map((name, index) => {
    const foundLabel = index % 2 === 0 ? "found" : "clean";
    return {
      documentNumber: name,
      fullName: `${name} \u2014 ${label} ${foundLabel}`,
      responseType: "success",
      expectedStatus: 200,
      paramOverrides: {
        fullName: name
      }
    };
  });
  return [
    ...successProfiles,
    WORLD_CONFLICT_MISSING_FULL_NAME,
    WORLD_ERROR_PROFILE_404_NAME
  ];
};
var buildWorldNameEndpointConfig = (label) => ({
  profiles: buildNameSearchProfiles(label),
  defaultDocumentNumber: WORLD_SANDBOX_NAMES[0],
  documentTypeByCode: {},
  showProfileMeta: false
});
var buildWorldNameSearchDemos = (label) => [
  {
    profileKey: `${label.toLowerCase().replace(/[^a-z0-9]/g, "-")}-name-found`,
    documentNumber: WORLD_SANDBOX_NAMES[0],
    fullName: `${WORLD_SANDBOX_NAMES[0]} \u2014 ${label} (name search found)`,
    responseType: "success",
    expectedStatus: 200,
    paramOverrides: {
      fullName: WORLD_SANDBOX_NAMES[0],
      documentNumber: "",
      documentType: ""
    }
  },
  {
    profileKey: `${label.toLowerCase().replace(/[^a-z0-9]/g, "-")}-name-clean`,
    documentNumber: WORLD_SANDBOX_NAMES[1],
    fullName: `${WORLD_SANDBOX_NAMES[1]} \u2014 ${label} (name search clean)`,
    responseType: "success",
    expectedStatus: 200,
    paramOverrides: {
      fullName: WORLD_SANDBOX_NAMES[1],
      documentNumber: "",
      documentType: ""
    }
  }
];
var buildWorldDocAndNameEndpointConfig = (endpointCode, label) => {
  const nameDemos = buildWorldNameSearchDemos(label);
  const docProfiles = buildDocumentSearchProfiles(label);
  const name404Profile = {
    profileKey: `${endpointCode}-name-not-found`,
    documentNumber: "90040401",
    fullName: "404 \u2014 Record not found (name search)",
    responseType: "error",
    expectedStatus: 404,
    paramOverrides: {
      fullName: "90040401",
      documentNumber: "",
      documentType: ""
    }
  };
  const docMissingNumberConflict = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER), {
    paramOverrides: {
      documentType: "CC",
      documentNumber: "",
      fullName: ""
    }
  });
  const missingParamsConflict = {
    profileKey: `${endpointCode}-missing-params`,
    documentNumber: "90040901",
    fullName: "409 \u2014 Missing required parameters",
    responseType: "error",
    expectedStatus: 409,
    paramOverrides: {
      documentNumber: "",
      fullName: ""
    }
  };
  return {
    profiles: [
      ...nameDemos,
      name404Profile,
      ...docProfiles,
      WORLD_ERROR_PROFILE_404,
      WORLD_CONFLICT_INVALID_DOCUMENT_TYPE,
      docMissingNumberConflict,
      missingParamsConflict
    ],
    defaultDocumentNumber: "10000001",
    documentTypeByCode: { [endpointCode]: "CC" },
    showProfileMeta: false
  };
};
var WORLD_POSTMAN_SANDBOX_BY_CODE = {
  [WORLD_DEA_ENDPOINT_CODE]: __spreadProps(__spreadValues({}, buildWorldEndpointConfig("DEA", [DEA_NAME_DEMO])), {
    documentTypeByCode: { [WORLD_DEA_ENDPOINT_CODE]: "CC" }
  }),
  [WORLD_FBI_ENDPOINT_CODE]: __spreadProps(__spreadValues({}, buildWorldEndpointConfig("FBI", [FBI_NAME_DEMO])), {
    documentTypeByCode: { [WORLD_FBI_ENDPOINT_CODE]: "CC" }
  }),
  [WORLD_EUROPOL_ENDPOINT_CODE]: __spreadProps(__spreadValues({}, buildWorldEndpointConfig("Europol")), {
    documentTypeByCode: { [WORLD_EUROPOL_ENDPOINT_CODE]: "CC" }
  }),
  [WORLD_INTERPOL_ENDPOINT_CODE]: __spreadProps(__spreadValues({}, buildWorldEndpointConfig("Interpol")), {
    documentTypeByCode: { [WORLD_INTERPOL_ENDPOINT_CODE]: "CC" }
  }),
  [WORLD_OFAC_ENDPOINT_CODE]: __spreadProps(__spreadValues({}, buildWorldEndpointConfig("OFAC")), {
    documentTypeByCode: { [WORLD_OFAC_ENDPOINT_CODE]: "CC" }
  }),
  [WORLD_ONU_ENDPOINT_CODE]: __spreadProps(__spreadValues({}, buildWorldEndpointConfig("ONU")), {
    documentTypeByCode: { [WORLD_ONU_ENDPOINT_CODE]: "CC" }
  }),
  // 8 Document + Name watchlists
  [WORLD_CSL_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_CSL_ENDPOINT_CODE, "CSL"),
  [WORLD_US_TERRORISTS_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_US_TERRORISTS_ENDPOINT_CODE, "US Terrorists"),
  [WORLD_SEC_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_SEC_ENDPOINT_CODE, "SEC"),
  [WORLD_HEALTH_EXCLUSIONS_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_HEALTH_EXCLUSIONS_ENDPOINT_CODE, "Health Exclusions"),
  [WORLD_EU_TERRORISTS_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_EU_TERRORISTS_ENDPOINT_CODE, "EU Terrorists"),
  [WORLD_EU_FSF_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_EU_FSF_ENDPOINT_CODE, "EU Financial Sanctions"),
  [WORLD_OFSI_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_OFSI_ENDPOINT_CODE, "OFSI"),
  [WORLD_IADB_ENDPOINT_CODE]: buildWorldDocAndNameEndpointConfig(WORLD_IADB_ENDPOINT_CODE, "IADB"),
  // 5 Name-only watchlists
  [WORLD_DSS_MOST_WANTED_ENDPOINT_CODE]: buildWorldNameEndpointConfig("DSS Most Wanted"),
  [WORLD_SECRET_SERVICE_ENDPOINT_CODE]: buildWorldNameEndpointConfig("Secret Service"),
  [WORLD_CIA_WORLD_LEADERS_ENDPOINT_CODE]: buildWorldNameEndpointConfig("CIA World Leaders"),
  [WORLD_WORLD_BANK_ENDPOINT_CODE]: buildWorldNameEndpointConfig("World Bank"),
  [WORLD_OFFSHORE_LEAKS_ENDPOINT_CODE]: buildWorldNameEndpointConfig("Offshore Leaks"),
  // European & Global KYB endpoints
  [EU_VIES_VAT_ENDPOINT_CODE]: {
    profiles: [
      {
        profileKey: "eu-vies-vat-google",
        documentNumber: "6388047V",
        fullName: "GOOGLE IRELAND LIMITED \u2014 EU VIES Valid (IE)",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          countryCode: "IE",
          vatNumber: "6388047V"
        }
      },
      {
        profileKey: "eu-vies-vat-404-not-found",
        documentNumber: "999999999",
        fullName: "404 \u2014 VAT number not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          vatNumber: "999999999"
        }
      },
      {
        profileKey: "eu-vies-vat-409-missing-params",
        documentNumber: "90040901",
        fullName: "409 \u2014 Missing countryCode or vatNumber",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          vatNumber: ""
        }
      }
    ],
    defaultDocumentNumber: "6388047V",
    showProfileMeta: false
  },
  [FRANCE_COMPANY_SIRENE_ENDPOINT_CODE]: {
    profiles: [
      {
        profileKey: "france-sirene-lvmh",
        documentNumber: "775670417",
        fullName: "LVMH MOET HENNESSY LOUIS VUITTON \u2014 France SIRENE Valid",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          documentNumber: "775670417"
        }
      },
      {
        profileKey: "france-sirene-404-not-found",
        documentNumber: "999999999",
        fullName: "404 \u2014 SIREN / SIRET not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          documentNumber: "999999999"
        }
      },
      {
        profileKey: "france-sirene-409-missing-params",
        documentNumber: "90040901",
        fullName: "409 \u2014 Missing documentNumber",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          documentNumber: ""
        }
      }
    ],
    defaultDocumentNumber: "775670417",
    showProfileMeta: false
  },
  [UK_COMPANY_LOOKUP_ENDPOINT_CODE]: {
    profiles: [
      {
        profileKey: "uk-company-barclays",
        documentNumber: "00048839",
        fullName: "BARCLAYS PLC \u2014 UK Companies House Valid",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          companyNumber: "00048839"
        }
      },
      {
        profileKey: "uk-company-404-not-found",
        documentNumber: "99999999",
        fullName: "404 \u2014 Company not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          companyNumber: "99999999"
        }
      },
      {
        profileKey: "uk-company-409-missing-params",
        documentNumber: "90040901",
        fullName: "409 \u2014 Missing companyNumber",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          companyNumber: ""
        }
      }
    ],
    defaultDocumentNumber: "00048839",
    showProfileMeta: false
  },
  [WORLD_GLEIF_LEI_ENDPOINT_CODE]: {
    profiles: [
      {
        profileKey: "world-gleif-lei-alphabet",
        documentNumber: "5493006MHB84DD0ZWV18",
        fullName: "ALPHABET INC. \u2014 GLEIF LEI Valid",
        responseType: "success",
        expectedStatus: 200,
        paramOverrides: {
          lei: "5493006MHB84DD0ZWV18"
        }
      },
      {
        profileKey: "world-gleif-lei-404-not-found",
        documentNumber: "00000000000000000000",
        fullName: "404 \u2014 LEI not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          lei: "00000000000000000000"
        }
      },
      {
        profileKey: "world-gleif-lei-409-missing-params",
        documentNumber: "90040901",
        fullName: "409 \u2014 Missing lei",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          lei: ""
        }
      }
    ],
    defaultDocumentNumber: "5493006MHB84DD0ZWV18",
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/bolivia.postman-sandbox.ts
var BOLIVIA_IDENTITY_ENDPOINT_CODE = "bolivia_api_identity_lookup";
var BOLIVIA_VEHICLE_ENDPOINT_CODE = "bolivia_api_vehicle";
var BOLIVIA_BUSINESS_ENDPOINT_CODE = "bolivia_api_business_lookup";
var BOLIVIA_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var BOLIVIA_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var BOLIVIA_BUSINESS_SANDBOX_PROFILES = BOLIVIA_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
  fullName: `${profile.fullName?.replace(" \u2014 valid", "")} \u2014 ACTIVO`,
  paramOverrides: {
    documentType: "NIT",
    documentNumber: profile.documentNumber
  }
}));
var BOLIVIA_BUSINESS_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001"
  }
});
var BOLIVIA_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001",
    dateOfBirth: BOLIVIA_DEFAULT_DATE_OF_BIRTH
  }
});
var BOLIVIA_CONFLICT_MISSING_DATE_OF_BIRTH = {
  profileKey: "409-missing-dateOfBirth",
  documentNumber: "90040908",
  fullName: "409 \u2014 Missing dateOfBirth",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "", documentNumber: "10000001" }
};
var BOLIVIA_CONFLICT_INVALID_DATE_OF_BIRTH = {
  profileKey: "409-invalid-dateOfBirth",
  documentNumber: "90040909",
  fullName: "409 \u2014 Invalid dateOfBirth format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "not-a-date", documentNumber: "10000001" }
};
var BOLIVIA_POSTMAN_SANDBOX_BY_CODE = {
  [BOLIVIA_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(BOLIVIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        BOLIVIA_CONFLICT_INVALID_DOCUMENT_TYPE,
        BOLIVIA_CONFLICT_MISSING_DATE_OF_BIRTH,
        BOLIVIA_CONFLICT_INVALID_DATE_OF_BIRTH
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDateOfBirth: BOLIVIA_DEFAULT_DATE_OF_BIRTH,
    documentTypeByCode: {
      [BOLIVIA_IDENTITY_ENDPOINT_CODE]: "CI"
    },
    showProfileMeta: false
  },
  [BOLIVIA_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [BOLIVIA_BUSINESS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(BOLIVIA_BUSINESS_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        BOLIVIA_BUSINESS_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [BOLIVIA_BUSINESS_ENDPOINT_CODE]: "NIT"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/argentina.postman-sandbox.ts
var ARGENTINA_IDENTITY_ENDPOINT_CODE = "argentina_api_identity_lookup";
var ARGENTINA_VEHICLE_ENDPOINT_CODE = "argentina_api_vehicle";
var ARGENTINA_VEHICLE_V3_ENDPOINT_CODE = "argentina_api_vehicle_v3";
var ARGENTINA_TRAFFIC_INFRACTIONS_ENDPOINT_CODE = "argentina_api_buenos_aires_traffic_infractions";
var ARGENTINA_TECHNICAL_INSPECTION_ENDPOINT_CODE = "argentina_api_buenos_aires_technical_inspection";
var ARGENTINA_RTO_ENDPOINT_CODE = "argentina_api_rto";
var ARGENTINA_COMPANY_ENDPOINT_CODE = "argentina_api_company_lookup";
var ARGENTINA_CERTIFICATE_VERIFY_ENDPOINT_CODE = "ar_certificate_verify";
var ARGENTINA_HEALTH_WORKER_ENDPOINT_CODE = "argentina_api_health_worker";
var ARGENTINA_PEP_ENDPOINT_CODE = "argentina_api_pep";
var ARGENTINA_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO" }
];
var ARGENTINA_COMPANY_SANDBOX_PROFILES = ARGENTINA_SANDBOX_PROFILES.map((profile, index) => ({
  documentNumber: `201${String(10000001 + index).padStart(8, "0")}`,
  fullName: `${profile.fullName} \u2014 CUIT`,
  paramOverrides: {
    documentType: "CUIT",
    documentNumber: `201${String(10000001 + index).padStart(8, "0")}`
  }
}));
var ARGENTINA_CERTIFICATE_SANDBOX_PROFILES = [
  {
    documentNumber: "02118499487",
    fullName: "MARIA ELENA LOPEZ \u2014 clean record",
    paramOverrides: { requestCode: "02118499487", securityCode: "371488F861" }
  },
  {
    documentNumber: "02118499488",
    fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 clean record",
    paramOverrides: { requestCode: "02118499488", securityCode: "371488F862" }
  },
  {
    documentNumber: "02118499489",
    fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 listed record",
    paramOverrides: { requestCode: "02118499489", securityCode: "371488F863" }
  },
  {
    documentNumber: "02118499490",
    fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 clean record",
    paramOverrides: { requestCode: "02118499490", securityCode: "371488F864" }
  },
  {
    documentNumber: "02118499491",
    fullName: "ANA SOFIA RAMIREZ TORRES \u2014 clean record",
    paramOverrides: { requestCode: "02118499491", securityCode: "371488F865" }
  },
  {
    documentNumber: "02118499492",
    fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 listed record",
    paramOverrides: { requestCode: "02118499492", securityCode: "371488F866" }
  },
  {
    documentNumber: "02118499493",
    fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 clean record",
    paramOverrides: { requestCode: "02118499493", securityCode: "371488F867" }
  },
  {
    documentNumber: "02118499494",
    fullName: "RICARDO JOSE MORALES SUAREZ \u2014 clean record",
    paramOverrides: { requestCode: "02118499494", securityCode: "371488F868" }
  },
  {
    documentNumber: "02118499495",
    fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 listed record",
    paramOverrides: { requestCode: "02118499495", securityCode: "371488F869" }
  },
  {
    documentNumber: "02118499496",
    fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 clean record",
    paramOverrides: { requestCode: "02118499496", securityCode: "371488F870" }
  }
];
var ARGENTINA_CERTIFICATE_ERROR_PROFILE_404 = {
  profileKey: "404-requestCode",
  documentNumber: "90040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { requestCode: "90040401", securityCode: "371488F861" }
};
var ARGENTINA_CERTIFICATE_CONFLICT_MISSING_REQUEST_CODE = {
  profileKey: "409-missing-requestCode",
  documentNumber: "90040901",
  fullName: "409 \u2014 Missing requestCode",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { requestCode: "", securityCode: "371488F861" }
};
var ARGENTINA_CERTIFICATE_CONFLICT_MISSING_SECURITY_CODE = {
  profileKey: "409-missing-securityCode",
  documentNumber: "90040902",
  fullName: "409 \u2014 Missing securityCode",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { requestCode: "02118499487", securityCode: "" }
};
var buildArgentinaVehicleServiceConfig = () => ({
  profiles: appendVehiclePlateSandboxProfiles(),
  defaultPlate: SANDBOX_DEFAULT_PLATE,
  defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
  showProfileMeta: false
});
var ARGENTINA_POSTMAN_SANDBOX_BY_CODE = {
  [ARGENTINA_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(ARGENTINA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [ARGENTINA_IDENTITY_ENDPOINT_CODE]: "DNIAR"
    },
    showProfileMeta: false
  },
  [ARGENTINA_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [ARGENTINA_VEHICLE_V3_ENDPOINT_CODE]: buildArgentinaVehicleServiceConfig(),
  [ARGENTINA_TRAFFIC_INFRACTIONS_ENDPOINT_CODE]: buildArgentinaVehicleServiceConfig(),
  [ARGENTINA_TECHNICAL_INSPECTION_ENDPOINT_CODE]: buildArgentinaVehicleServiceConfig(),
  [ARGENTINA_RTO_ENDPOINT_CODE]: buildArgentinaVehicleServiceConfig(),
  [ARGENTINA_COMPANY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(ARGENTINA_COMPANY_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
          paramOverrides: {
            documentType: "INVALID",
            documentNumber: "20110000001"
          }
        })
      ]
    }),
    defaultDocumentNumber: "20110000001",
    documentTypeByCode: {
      [ARGENTINA_COMPANY_ENDPOINT_CODE]: "CUIT"
    },
    showProfileMeta: false
  },
  [ARGENTINA_CERTIFICATE_VERIFY_ENDPOINT_CODE]: {
    profiles: [
      ...ARGENTINA_CERTIFICATE_SANDBOX_PROFILES,
      ARGENTINA_CERTIFICATE_CONFLICT_MISSING_REQUEST_CODE,
      ARGENTINA_CERTIFICATE_CONFLICT_MISSING_SECURITY_CODE,
      ARGENTINA_CERTIFICATE_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "02118499487",
    showProfileMeta: false
  },
  [ARGENTINA_HEALTH_WORKER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "20123456",
        fullName: "ANDREA GOMEZ \u2014 M\xE9dico (Cardiolog\xEDa / SISA)",
        paramOverrides: {
          documentType: "DNI",
          documentNumber: "20123456"
        }
      },
      {
        documentNumber: "28456789",
        fullName: "LUCAS MARTINEZ \u2014 M\xE9dico (Pediatr\xEDa / SISA)",
        paramOverrides: {
          documentType: "DNI",
          documentNumber: "28456789"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "20123456",
    documentTypeByCode: {
      [ARGENTINA_HEALTH_WORKER_ENDPOINT_CODE]: "DNI"
    },
    showProfileMeta: false
  },
  [ARGENTINA_PEP_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "12063372",
        fullName: "JAVIER GERARDO MILEI \u2014 PEP Activo / Presidente de la Naci\xF3n",
        paramOverrides: {
          documentType: "DNI",
          documentNumber: "12063372",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "22195694",
        fullName: "LUIS ANDRES CAPUTO \u2014 Ministro de Econom\xEDa",
        paramOverrides: {
          documentType: "DNI",
          documentNumber: "22195694",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "35123456",
        fullName: "MARTIN FEDERICO SANCHEZ \u2014 Limpio / No PEP",
        paramOverrides: {
          documentType: "DNI",
          documentNumber: "35123456",
          includeFormer: "true"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "12063372",
    documentTypeByCode: {
      [ARGENTINA_PEP_ENDPOINT_CODE]: "DNI"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/vehicle-soap-profiles.ts
var SANDBOX_DEFAULT_SOAP_PLATE = "BBCC12";
var SANDBOX_DEFAULT_POLICY_NUMBER = "94590001";
var SOAP_FIXTURE_HINTS = {
  BBCC12: "TOYOTA COROLLA \u2014 VIGENTE",
  BBCC13: "NISSAN SENTRA \u2014 VIGENTE",
  BBCC14: "MAZDA CX-5 \u2014 VIGENTE",
  BBCC15: "HYUNDAI TUCSON \u2014 VENCIDO",
  BBCC16: "KIA SPORTAGE \u2014 VIGENTE",
  BBCC17: "CHEVROLET ONIX \u2014 VIGENTE",
  BBCC18: "FORD RANGER \u2014 VIGENTE",
  BBCC19: "SUZUKI GRAND VITARA \u2014 VIGENTE",
  BBCC20: "MITSUBISHI L200 \u2014 VIGENTE",
  BBCC21: "HONDA CR-V \u2014 VIGENTE"
};
var buildSoapFixtureProfiles = () => SANDBOX_SIMIT_PLATE_PROFILES.map((profile, index) => {
  const plate = profile.plate ?? profile.documentNumber;
  const policyNumber = `945900${String(index + 1).padStart(2, "0")}`;
  return {
    profileKey: `soap-${plate.toLowerCase()}`,
    plate,
    documentNumber: plate,
    fullName: `${profile.fullName.replace(" \u2014 valid", "")} \u2014 ${SOAP_FIXTURE_HINTS[plate]}`,
    paramOverrides: { plate, policyNumber }
  };
});
var SANDBOX_VEHICLE_SOAP_DEMO_PROFILE = {
  profileKey: "soap-htrt86",
  plate: "HTRT86",
  documentNumber: "HTRT86",
  fullName: "JUAN PEREZ LOPEZ \u2014 TOYOTA COROLLA demo (live-style)",
  paramOverrides: { plate: "HTRT86", policyNumber: "94596506" }
};
var SANDBOX_ERROR_PROFILE_SOAP_404 = {
  profileKey: "404-soap-plate",
  plate: SANDBOX_ERROR_PLATE_SHORT,
  documentNumber: SANDBOX_ERROR_PLATE_SHORT,
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { plate: SANDBOX_ERROR_PLATE_SHORT, policyNumber: "6506" }
};
var SANDBOX_CONFLICT_MISSING_SOAP_PLATE = {
  profileKey: "409-missing-plate",
  documentNumber: "90040910",
  fullName: "409 \u2014 Missing plate",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { plate: "", policyNumber: SANDBOX_DEFAULT_POLICY_NUMBER }
};
var SANDBOX_CONFLICT_MISSING_POLICY_NUMBER = {
  profileKey: "409-missing-policyNumber",
  documentNumber: "90040911",
  fullName: "409 \u2014 Missing policyNumber",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { plate: SANDBOX_DEFAULT_SOAP_PLATE, policyNumber: "" }
};
var appendVehicleSoapSandboxProfiles = () => [
  ...buildSoapFixtureProfiles(),
  SANDBOX_VEHICLE_SOAP_DEMO_PROFILE,
  SANDBOX_CONFLICT_MISSING_SOAP_PLATE,
  SANDBOX_CONFLICT_MISSING_POLICY_NUMBER,
  SANDBOX_ERROR_PROFILE_SOAP_404
];

// src/app/modules/postman/sandbox/vehicle-soap-plate-profiles.ts
var SANDBOX_DEFAULT_SOAP_PLATE_ONLY = "BBCC12";
var SOAP_FIXTURE_HINTS2 = {
  BBCC12: "TOYOTA COROLLA \u2014 VIGENTE",
  BBCC13: "NISSAN SENTRA \u2014 VIGENTE",
  BBCC14: "MAZDA CX-5 \u2014 VIGENTE",
  BBCC15: "HYUNDAI TUCSON \u2014 VENCIDO",
  BBCC16: "KIA SPORTAGE \u2014 VIGENTE",
  BBCC17: "CHEVROLET ONIX \u2014 VIGENTE",
  BBCC18: "FORD RANGER \u2014 VIGENTE",
  BBCC19: "SUZUKI GRAND VITARA \u2014 VIGENTE",
  BBCC20: "MITSUBISHI L200 \u2014 VIGENTE",
  BBCC21: "HONDA CR-V \u2014 VIGENTE"
};
var buildSoapPlateFixtureProfiles = () => SANDBOX_SIMIT_PLATE_PROFILES.map((profile) => {
  const plate = profile.plate ?? profile.documentNumber;
  return {
    profileKey: `soap-plate-${plate.toLowerCase()}`,
    plate,
    documentNumber: plate,
    fullName: `${profile.fullName.replace(" \u2014 valid", "")} \u2014 ${SOAP_FIXTURE_HINTS2[plate]}`,
    paramOverrides: { plate }
  };
});
var LIVE_PROBE_PLATES = [
  { plate: "CLTK27", documentNumber: "CLTK27", fullName: "KIA CERATO 2010 \u2014 SOAP activo (live)", paramOverrides: { plate: "CLTK27" } },
  { plate: "HTRT86", documentNumber: "HTRT86", fullName: "MITSUBISHI L200 2016 \u2014 SOAP activo (live)", paramOverrides: { plate: "HTRT86" } },
  { plate: "RRWX51", documentNumber: "RRWX51", fullName: "SUZUKI DZIRE 2022 \u2014 SOAP activo (live)", paramOverrides: { plate: "RRWX51" } },
  { plate: "THHV64", documentNumber: "THHV64", fullName: "VOLVO XC40 2024 \u2014 SOAP activo (live)", paramOverrides: { plate: "THHV64" } },
  { plate: "CSXZ52", documentNumber: "CSXZ52", fullName: "KIA MORNING 2011 \u2014 SOAP activo (live)", paramOverrides: { plate: "CSXZ52" } },
  { plate: "CSXZ57", documentNumber: "CSXZ57", fullName: "NISSAN D22 2011 \u2014 SOAP activo (live)", paramOverrides: { plate: "CSXZ57" } },
  { plate: "CSXZ27", documentNumber: "CSXZ27", fullName: "MAHINDRA PIK UP 2011 \u2014 sin SOAP activo (live)", paramOverrides: { plate: "CSXZ27" } }
];
var SANDBOX_VEHICLE_SOAP_PLATE_DEMO_PROFILE = {
  profileKey: "soap-plate-htrt86",
  plate: "HTRT86",
  documentNumber: "HTRT86",
  fullName: "JUAN PEREZ LOPEZ \u2014 TOYOTA COROLLA demo (sandbox nested)",
  paramOverrides: { plate: "HTRT86" }
};
var SANDBOX_ERROR_PROFILE_SOAP_PLATE_404 = {
  profileKey: "404-soap-plate-only",
  plate: SANDBOX_ERROR_PLATE_SHORT,
  documentNumber: SANDBOX_ERROR_PLATE_SHORT,
  fullName: "404 \u2014 Vehicle not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { plate: SANDBOX_ERROR_PLATE_SHORT }
};
var SANDBOX_CONFLICT_MISSING_SOAP_PLATE_ONLY = {
  profileKey: "409-missing-plate-only",
  documentNumber: "90040912",
  fullName: "409 \u2014 Missing plate",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { plate: "" }
};
var appendVehicleSoapPlateSandboxProfiles = () => [
  ...buildSoapPlateFixtureProfiles(),
  SANDBOX_VEHICLE_SOAP_PLATE_DEMO_PROFILE,
  ...LIVE_PROBE_PLATES,
  SANDBOX_CONFLICT_MISSING_SOAP_PLATE_ONLY,
  SANDBOX_ERROR_PROFILE_SOAP_PLATE_404
];

// src/app/modules/postman/sandbox/vehicle-stolen-profiles.ts
var SANDBOX_DEFAULT_STOLEN_PLATE = "PTKX93";
var SANDBOX_STOLEN_REPORT_PLATE = "NG8245";
var SANDBOX_STOLEN_NO_REPORT_PROFILE = {
  profileKey: "stolen-ptkx93",
  plate: SANDBOX_DEFAULT_STOLEN_PLATE,
  documentNumber: SANDBOX_DEFAULT_STOLEN_PLATE,
  fullName: "PTKX93 \u2014 no active theft report",
  paramOverrides: { plate: SANDBOX_DEFAULT_STOLEN_PLATE }
};
var SANDBOX_STOLEN_REPORT_PROFILE = {
  profileKey: "stolen-ng8245",
  plate: SANDBOX_STOLEN_REPORT_PLATE,
  documentNumber: SANDBOX_STOLEN_REPORT_PLATE,
  fullName: "NG8245 \u2014 active theft report",
  paramOverrides: { plate: SANDBOX_STOLEN_REPORT_PLATE }
};
var SANDBOX_CONFLICT_MISSING_STOLEN_PLATE = {
  profileKey: "409-missing-stolen-plate",
  documentNumber: "90040913",
  fullName: "409 \u2014 Missing plate",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { plate: "" }
};
var appendVehicleStolenSandboxProfiles = () => [
  SANDBOX_STOLEN_NO_REPORT_PROFILE,
  SANDBOX_STOLEN_REPORT_PROFILE,
  SANDBOX_CONFLICT_MISSING_STOLEN_PLATE
];

// src/app/modules/postman/sandbox/countries/chile.postman-sandbox.ts
var CHILE_IDENTITY_ENDPOINT_CODE = "chile_api_identity_lookup";
var CHILE_VEHICLE_ENDPOINT_CODE = "chile_api_vehicle";
var CHILE_VEHICLE_V3_ENDPOINT_CODE = "chile_api_vehicle_v3";
var CHILE_DRIVER_LICENSE_ENDPOINT_CODE = "chile_api_driver_license";
var CHILE_BUSINESS_ENDPOINT_CODE = "chile_api_business_lookup";
var CHILE_TAXPAYER_ENDPOINT_CODE = "chile_api_taxpayer_lookup";
var CHILE_VALIDATE_ENDPOINT_CODE = "chile_api_validate";
var CHILE_TRANSPORT_VEHICLE_ENDPOINT_CODE = "chile_api_transport_vehicle";
var CHILE_VEHICLE_SOAP_ENDPOINT_CODE = "chile_api_vehicle_soap";
var CHILE_VEHICLE_SOAP_PLATE_ENDPOINT_CODE = "chile_api_vehicle_soap_plate";
var CHILE_VEHICLE_STOLEN_ENDPOINT_CODE = "chile_api_vehicle_stolen";
var CHILE_CERTIFICATE_VERIFY_ENDPOINT_CODE = "cl_certificate_verify";
var CHILE_HEALTH_WORKER_ENDPOINT_CODE = "chile_api_health_worker";
var CHILE_PEP_ENDPOINT_CODE = "chile_api_pep";
var CHILE_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var CHILE_CERTIFICATE_SANDBOX_PROFILES = [
  {
    documentNumber: "50070080804",
    fullName: "JUAN CARLOS PEREZ GONZALEZ \u2014 no annotations",
    paramOverrides: { folio: "50070080804", verificationCode: "2aacbb9a636a" }
  },
  {
    documentNumber: "50070080805",
    fullName: "MARIA ELENA LOPEZ GARCIA \u2014 no annotations",
    paramOverrides: { folio: "50070080805", verificationCode: "2aacbb9a636b" }
  },
  {
    documentNumber: "50070080806",
    fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 general conviction",
    paramOverrides: { folio: "50070080806", verificationCode: "2aacbb9a636c" }
  },
  {
    documentNumber: "50070080807",
    fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 no annotations",
    paramOverrides: { folio: "50070080807", verificationCode: "2aacbb9a636d" }
  },
  {
    documentNumber: "50070080808",
    fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 both registers",
    paramOverrides: { folio: "50070080808", verificationCode: "2aacbb9a636e" }
  },
  {
    documentNumber: "50070080809",
    fullName: "ANA SOFIA RAMIREZ TORRES \u2014 no annotations",
    paramOverrides: { folio: "50070080809", verificationCode: "2aacbb9a636f" }
  },
  {
    documentNumber: "50070080810",
    fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 no annotations",
    paramOverrides: { folio: "50070080810", verificationCode: "2aacbb9a6370" }
  },
  {
    documentNumber: "50070080811",
    fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 general conviction",
    paramOverrides: { folio: "50070080811", verificationCode: "2aacbb9a6371" }
  },
  {
    documentNumber: "50070080812",
    fullName: "RICARDO JOSE MORALES SUAREZ \u2014 no annotations",
    paramOverrides: { folio: "50070080812", verificationCode: "2aacbb9a6372" }
  },
  {
    documentNumber: "50070080813",
    fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 no annotations",
    paramOverrides: { folio: "50070080813", verificationCode: "2aacbb9a6373" }
  }
];
var CHILE_CERTIFICATE_ERROR_PROFILE_404 = {
  profileKey: "404-folio",
  documentNumber: "9004040100001",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { folio: "9004040100001", verificationCode: "2aacbb9a636a" }
};
var CHILE_CERTIFICATE_CONFLICT_MISSING_FOLIO = {
  profileKey: "409-missing-folio",
  documentNumber: "90040901",
  fullName: "409 \u2014 Missing folio",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { folio: "", verificationCode: "2aacbb9a636a" }
};
var CHILE_CERTIFICATE_CONFLICT_MISSING_VERIFICATION_CODE = {
  profileKey: "409-missing-verificationCode",
  documentNumber: "90040902",
  fullName: "409 \u2014 Missing verificationCode",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { folio: "50070080804", verificationCode: "" }
};
var CHILE_CERTIFICATE_CONFLICT_INVALID_FOLIO_LENGTH = {
  profileKey: "409-invalid-folio",
  documentNumber: "90040903",
  fullName: "409 \u2014 Invalid folio length",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { folio: "123", verificationCode: "2aacbb9a636a" }
};
var CHILE_VEHICLE_V3_SANDBOX_PROFILES = [
  {
    plate: "XH6640",
    documentNumber: "XH6640",
    fullName: "PEUGEOT PARTNER TOLE 1.9 \u2014 technical review approved"
  },
  {
    plate: "FHDJ31",
    documentNumber: "FHDJ31",
    fullName: "CHEVROLET SAIL \u2014 technical review approved"
  },
  {
    plate: "DCCH18",
    documentNumber: "DCCH18",
    fullName: "HYUNDAI ACCENT GL 1.6 \u2014 technical review approved"
  },
  {
    profileKey: "409-invalid-v3-plate",
    plate: "BB985",
    documentNumber: "BB985",
    fullName: "409 \u2014 Invalid plate format",
    responseType: "error",
    expectedStatus: 409
  }
];
var CHILE_POSTMAN_SANDBOX_BY_CODE = {
  [CHILE_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(CHILE_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [CHILE_IDENTITY_ENDPOINT_CODE]: "RUN"
    },
    showProfileMeta: false
  },
  [CHILE_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_CHILE_VEHICLE_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_CHILE_VEHICLE_PLATE,
    showProfileMeta: false
  },
  [CHILE_VEHICLE_V3_ENDPOINT_CODE]: {
    profiles: CHILE_VEHICLE_V3_SANDBOX_PROFILES,
    defaultPlate: "XH6640",
    defaultDocumentNumber: "XH6640",
    showProfileMeta: false
  },
  [CHILE_DRIVER_LICENSE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(CHILE_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [CHILE_DRIVER_LICENSE_ENDPOINT_CODE]: "RUN"
    },
    showProfileMeta: false
  },
  [CHILE_BUSINESS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(CHILE_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [CHILE_BUSINESS_ENDPOINT_CODE]: "RUT"
    },
    showProfileMeta: false
  },
  [CHILE_TAXPAYER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(CHILE_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [CHILE_TAXPAYER_ENDPOINT_CODE]: "RUT"
    },
    showProfileMeta: false
  },
  [CHILE_VALIDATE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(CHILE_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultSerialNumber: "",
    documentTypeByCode: {
      [CHILE_VALIDATE_ENDPOINT_CODE]: "RUN"
    },
    showProfileMeta: false
  },
  [CHILE_TRANSPORT_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_CHILE_VEHICLE_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_CHILE_VEHICLE_PLATE,
    showProfileMeta: false
  },
  [CHILE_VEHICLE_SOAP_ENDPOINT_CODE]: {
    profiles: appendVehicleSoapSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_SOAP_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_SOAP_PLATE,
    showProfileMeta: false
  },
  [CHILE_VEHICLE_SOAP_PLATE_ENDPOINT_CODE]: {
    profiles: appendVehicleSoapPlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_SOAP_PLATE_ONLY,
    defaultDocumentNumber: SANDBOX_DEFAULT_SOAP_PLATE_ONLY,
    showProfileMeta: false
  },
  [CHILE_VEHICLE_STOLEN_ENDPOINT_CODE]: {
    profiles: appendVehicleStolenSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_STOLEN_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_STOLEN_PLATE,
    showProfileMeta: false
  },
  [CHILE_CERTIFICATE_VERIFY_ENDPOINT_CODE]: {
    profiles: [
      ...CHILE_CERTIFICATE_SANDBOX_PROFILES,
      CHILE_CERTIFICATE_CONFLICT_MISSING_FOLIO,
      CHILE_CERTIFICATE_CONFLICT_MISSING_VERIFICATION_CODE,
      CHILE_CERTIFICATE_CONFLICT_INVALID_FOLIO_LENGTH,
      CHILE_CERTIFICATE_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "50070080804",
    showProfileMeta: false
  },
  [CHILE_HEALTH_WORKER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "4738039-1",
        fullName: "HERNANDEZ PARRA HECTOR \u2014 M\xE9dico Cirujano (Cirug\xEDa General)",
        paramOverrides: {
          documentType: "RUT",
          documentNumber: "4738039-1"
        }
      },
      {
        documentNumber: "12443604-4",
        fullName: "PAREDES MOLINA CARLOS \u2014 M\xE9dico Cirujano (Traumatolog\xEDa)",
        paramOverrides: {
          documentType: "RUT",
          documentNumber: "12443604-4"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "4738039-1",
    documentTypeByCode: {
      [CHILE_HEALTH_WORKER_ENDPOINT_CODE]: "RUT"
    },
    showProfileMeta: false
  },
  [CHILE_PEP_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "16152235-6",
        fullName: "GABRIEL BORIC FONT \u2014 PEP Activo / Presidente de la Rep\xFAblica",
        paramOverrides: {
          documentType: "RUT",
          documentNumber: "16152235-6",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "7012456-8",
        fullName: "MARIO MARCEL CULLELL \u2014 Ministro de Hacienda",
        paramOverrides: {
          documentType: "RUT",
          documentNumber: "7012456-8",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "18945612-3",
        fullName: "CAMILA ANDREA SILVA SOTO \u2014 Limpio / No PEP",
        paramOverrides: {
          documentType: "RUT",
          documentNumber: "18945612-3",
          includeFormer: "true"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "16152235-6",
    documentTypeByCode: {
      [CHILE_PEP_ENDPOINT_CODE]: "RUT"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/colombia.postman-sandbox.ts
var COLOMBIA_CEDULA_ENDPOINT_CODE = "colombia_api_identity_lookup";
var COLOMBIA_CEDULA_BARCODE_ENDPOINT_CODE = "colombia_api_cedula_barcode";
var COLOMBIA_PROCURADURIA_ENDPOINT_CODE = "colombia_api_identity_lookup_procuraduria";
var COLOMBIA_PEP_ENDPOINT_CODE = "colombia_pep_lookup";
var COLOMBIA_CE_FOREIGNER_ENDPOINT_CODE = "colombia_api_identity_ce_foreigner_id";
var COLOMBIA_PEP_FOREIGNER_ENDPOINT_CODE = "colombia_api_identity_pep_foreigner_id";
var COLOMBIA_PPT_FOREIGNER_ENDPOINT_CODE = "colombia_api_identity_ppt_foreigner_id";
var COLOMBIA_JUDICIAL_RECORDS_ENDPOINT_CODE = "colombia_api_judicial_records";
var COLOMBIA_LAWYERS_ENDPOINT_CODE = "colombia_api_lawyers";
var COLOMBIA_LAWYERS_CERTIFICATE_ENDPOINT_CODE = "colombia_api_lawyers_certificate";
var COLOMBIA_JUDICIAL_PROCESS_DETAILS_ENDPOINT_CODE = "colombia_api_judicial_process_details";
var COLOMBIA_JUDICIAL_PROCESSES_ENDPOINT_CODE = "colombia_api_judicial_processes";
var COLOMBIA_MILITARY_SITUATION_ENDPOINT_CODE = "colombia_api_military_situation";
var COLOMBIA_MIN_TRABAJO_V3_ENDPOINT_CODE = "colombia_api_min_trabajo_v3";
var COLOMBIA_RETHUS_ENDPOINT_CODE = "colombia_api_rethus";
var COLOMBIA_ADRES_ENDPOINT_CODE = "colombia_api_adres";
var COLOMBIA_RUI_ENDPOINT_CODE = "colombia_api_rui";
var COLOMBIA_RUNT_VEHICLE_ENDPOINT_CODE = "colombia_api_vehicle";
var COLOMBIA_RUNT_DRIVER_ENDPOINT_CODE = "colombia_api_driver";
var COLOMBIA_RUNT_VEHICLE_COMPLETE_PLATE_ENDPOINT_CODE = "colombia_api_vehicle_complete_by_plate";
var COLOMBIA_RUNT_VEHICLE_SIMPLIFIED_ENDPOINT_CODE = "colombia_api_vehicle_complete_by_plate_simplified";
var COLOMBIA_RUNT_VEHICLE_VIN_ENDPOINT_CODE = "colombia_api_vehicle_complete_by_vin";
var COLOMBIA_RUNT_VEHICLE_SOAT_ENDPOINT_CODE = "colombia_api_vehicle_soat";
var COLOMBIA_RUNT_VEHICLE_COMPLETE_ENDPOINT_CODE = "colombia_api_vehicle_complete";
var COLOMBIA_RUNT_VEHICLE_OWNERS_ENDPOINT_CODE = "colombia_api_runt_owners";
var COLOMBIA_SIMIT_PLATE_ENDPOINT_CODE = "colombia_api_simit_plate";
var COLOMBIA_PICO_PLACA_ENDPOINT_CODE = "colombia_api_pico_placa";
var COLOMBIA_BOGOTA_FINES_ENDPOINT_CODE = "colombia_api_vehicle_fines_bogota";
var COLOMBIA_BOGOTA_ACCIDENTALITY_ENDPOINT_CODE = "colombia_api_vehicle_accidentality_bogota";
var COLOMBIA_BOGOTA_VEHICLE_TAX_ENDPOINT_CODE = "colombia_api_vehicle_tax";
var COLOMBIA_BOGOTA_TAXI_PLATE_ENDPOINT_CODE = "co_bogota_taxi_plate";
var COLOMBIA_SIMIT_AGREEMENTS_ENDPOINT_CODE = "colombia_api_simit_agreements";
var COLOMBIA_SIMIT_COMPLETE_ENDPOINT_CODE = "colombia_api_simit_complete";
var COLOMBIA_SIMIT_RESOLUTIONS_ENDPOINT_CODE = "colombia_api_simit_resolutions";
var COLOMBIA_SIMIT_SUSPENSIONS_ENDPOINT_CODE = "colombia_api_simit_suspensions";
var COLOMBIA_FASECOLDA_SINISTER_ENDPOINT_CODE = "colombia_api_vehicle_sinister_fasecolda_by_plate";
var COLOMBIA_FASECOLDA_VALUES_PLATE_ENDPOINT_CODE = "colombia_api_vehicle_valores_fasecolda_by_plate";
var COLOMBIA_SISBEN_ENDPOINT_CODE = "colombia_sisben_api_lookup";
var COLOMBIA_DELINQUENT_DEBTORS_ENDPOINT_CODE = "colombia_api_delinquent_debtors";
var COLOMBIA_AFFILIATIONS_ENDPOINT_CODE = "colombia_api_affiliations";
var COLOMBIA_CRIMINAL_HISTORY_ENDPOINT_CODE = "colombia_api_criminal_history";
var COLOMBIA_DIAN_ENDPOINT_CODE = "colombia_api_dian";
var COLOMBIA_POLICE_RNMC_ENDPOINT_CODE = "colombia_api_police_rnmc";
var COLOMBIA_POLICE_RNMC_PREMIUM_ENDPOINT_CODE = "colombia_api_police_rnmc_premium";
var COLOMBIA_CONTRALORIA_CERTIFICATE_ENDPOINT_CODE = "colombia_api_contraloria_certificate";
var COLOMBIA_DIAN_INVOICER_ENDPOINT_CODE = "colombia_api_dian_invoicer";
var COLOMBIA_RUES_V3_ENDPOINT_CODE = "colombia_api_rues_v3";
var COLOMBIA_REGISTRADURIA_CERTIFICATE_ENDPOINT_CODE = "colombia_api_registraduria_certificate";
var COLOMBIA_CEDULA_BY_NAME_ENDPOINT_CODE = "colombia_api_identity_lookup_by_name";
var COLOMBIA_REGISTRADURIA_SERIAL_ENDPOINT_CODE = "colombia_api_registraduria_serial";
var COLOMBIA_REGISTRADURIA_MATRIMONIO_ENDPOINT_CODE = "colombia_api_registraduria_matrimonio";
var COLOMBIA_REGISTRADURIA_VOTING_ENDPOINT_CODE = "colombia_api_registraduria_voting";
var COLOMBIA_SENA_ENDPOINT_CODE = "colombia_api_sena";
var COLOMBIA_SIMIT_COMPARENDO_DETAILS_ENDPOINT_CODE = "colombia_api_simit_subpoenas_details";
var COLOMBIA_MEDELLIN_FINES_ENDPOINT_CODE = "colombia_api_vehicle_fines_medellin";
var COLOMBIA_BOGOTA_TAXI_CARD_ENDPOINT_CODE = "co_bogota_taxi_driver_card";
var COLOMBIA_INPEC_ENDPOINT_CODE = "colombia_inpec_lookup";
var COLOMBIA_CONTRACTS_ENDPOINT_CODE = "api_colombia_contracts";
var COLOMBIA_SISCONMP_ENDPOINT_CODE = "colombia_api_sisconmp";
var COLOMBIA_FASECOLDA_VALUES_CODE_ENDPOINT_CODE = "colombia_api_vehicle_valores_fasecolda_by_code";
var COLOMBIA_SIGEP_BY_NAME_ENDPOINT_CODE = "colombia_sigep_by_name";
var COLOMBIA_SIGEP_BY_NUMBER_ENDPOINT_CODE = "colombia_sigep_by_number";
var COLOMBIA_CEDULA_EXTRA_ENDPOINT_CODE = "colombia_api_identity_lookup_extra";
var COLOMBIA_CEDULA_PREMIUM_ENDPOINT_CODE = "colombia_api_identity_lookup_premium";
var COLOMBIA_RUES_FULL_V3_ENDPOINT_CODE = "colombia_api_rues_full_v3";
var COLOMBIA_SICAAC_CASES_ENDPOINT_CODE = "colombia_api_sicaac_cases";
var COLOMBIA_SICAAC_INSOLVENCY_ENDPOINT_CODE = "colombia_api_sicaac_insolvency";
var COLOMBIA_JCC_SANCTIONS_ENDPOINT_CODE = "colombia_api_jcc_sanctions";
var COLOMBIA_PACO_SANCTIONS_ENDPOINT_CODE = "colombia_api_paco_sanctions";
var COLOMBIA_RAMA_JEPMS_ENDPOINT_CODE = "colombia_api_rama_jepms";
var COLOMBIA_ADVERSE_MEDIA_ENDPOINT_CODE = "colombia_api_adverse_media";
var COLOMBIA_AFFILIATIONS_DEFAULT_DATE = "15/03/1990";
var COLOMBIA_CEDULA_EXTRA_DEFAULT_DATE = "15/03/2020";
var COLOMBIA_POLICE_RNMC_DEFAULT_DATE = "22/07/2005";
var COLOMBIA_REGISTRADURIA_CERTIFICATE_DEFAULT_DATE = "15/03/2018";
var COLOMBIA_SCCRC_BY_NAME_DEFAULT_DATE = "15/03/1990";
var COLOMBIA_SCCRC_SERIAL_DEFAULT = "0031058170";
var COLOMBIA_SCCRC_MARRIAGE_DEFAULT_DATE = "20/06/2015";
var COLOMBIA_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO" }
];
var COLOMBIA_INPEC_FIRST_SURNAMES = [
  "LOPEZ",
  "PEREZ",
  "MARTINEZ",
  "GONZALEZ",
  "RAMIREZ",
  "SILVA",
  "CASTRO",
  "MORALES",
  "DIAZ",
  "ROJAS"
];
var COLOMBIA_INPEC_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile, index) => __spreadProps(__spreadValues({}, profile), {
  fullName: `${profile.fullName} \u2014 ${index % 2 === 0 ? "con registro" : "sin registro"}`,
  paramOverrides: {
    documentType: "CC",
    documentNumber: profile.documentNumber,
    firstSurname: COLOMBIA_INPEC_FIRST_SURNAMES[index]
  }
}));
var COLOMBIA_POLICE_RNMC_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile, index) => __spreadProps(__spreadValues({}, profile), {
  fullName: `${profile.fullName} \u2014 ${index % 2 === 0 ? "con medidas" : "sin medidas"}`
}));
var COLOMBIA_DIAN_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
  fullName: `${profile.fullName} \u2014 REGISTRO ACTIVO`,
  paramOverrides: {
    documentType: "NIT",
    documentNumber: profile.documentNumber
  }
}));
var COLOMBIA_FASECOLDA_CODE_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile) => ({
  documentNumber: profile.documentNumber,
  fullName: `${profile.fullName} \u2014 FASECOLDA code`,
  paramOverrides: {
    codeFasecolda: profile.documentNumber
  }
}));
var COLOMBIA_SIGEP_BY_NAME_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile) => ({
  documentNumber: profile.documentNumber,
  fullName: `${profile.fullName} \u2014 SIGEP`,
  paramOverrides: {
    fullName: profile.fullName
  }
}));
var COLOMBIA_SCCRC_BY_NAME_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile, index) => {
  const parts = String(profile.fullName || "").split(/\s+/);
  const primerNombre = parts[0] || "MARIA";
  const segundoNombre = parts[1] || "ELENA";
  const primerApellido = parts[2] || "LOPEZ";
  const segundoApellido = parts[3] || "GARCIA";
  const sexo = index % 2 === 0 ? "FEMENINO" : "MASCULINO";
  return {
    documentNumber: profile.documentNumber,
    fullName: `${profile.fullName} \u2014 SCCRC by name`,
    paramOverrides: {
      primerNombre,
      segundoNombre,
      primerApellido,
      segundoApellido,
      sexo,
      fecha: COLOMBIA_SCCRC_BY_NAME_DEFAULT_DATE
    }
  };
});
var COLOMBIA_SCCRC_SERIAL_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile, index) => ({
  documentNumber: profile.documentNumber,
  fullName: `${profile.fullName} \u2014 SCCRC serial`,
  paramOverrides: {
    serial: index === 0 ? COLOMBIA_SCCRC_SERIAL_DEFAULT : `00310${String(profile.documentNumber).slice(-5)}`
  }
}));
var COLOMBIA_SCCRC_MATRIMONIO_SANDBOX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile, index) => {
  const parts = String(profile.fullName || "").split(/\s+/);
  const primerNombre = parts[0] || "JUAN";
  const segundoNombre = parts[1] || "CARLOS";
  const primerApellido = parts[2] || "PEREZ";
  const segundoApellido = parts[3] || "GOMEZ";
  const sexo = index % 2 === 0 ? "FEMENINO" : "MASCULINO";
  const mode = index % 3;
  if (mode === 1) {
    return {
      documentNumber: profile.documentNumber,
      fullName: `${profile.fullName} \u2014 SCCRC matrimonio (name)`,
      paramOverrides: {
        primerNombre,
        segundoNombre,
        primerApellido,
        segundoApellido,
        sexo,
        fecha: COLOMBIA_SCCRC_MARRIAGE_DEFAULT_DATE,
        documentNumber: "",
        serial: ""
      }
    };
  }
  if (mode === 2) {
    return {
      documentNumber: profile.documentNumber,
      fullName: `${profile.fullName} \u2014 SCCRC matrimonio (serial)`,
      paramOverrides: {
        serial: `00420${String(profile.documentNumber).slice(-5)}`,
        documentNumber: "",
        primerNombre: "",
        segundoNombre: "",
        primerApellido: "",
        segundoApellido: "",
        sexo: "",
        fecha: ""
      }
    };
  }
  return {
    documentNumber: profile.documentNumber,
    fullName: `${profile.fullName} \u2014 SCCRC matrimonio (document)`,
    paramOverrides: {
      documentNumber: profile.documentNumber,
      sexo,
      fecha: "",
      primerNombre: "",
      segundoNombre: "",
      primerApellido: "",
      segundoApellido: "",
      serial: ""
    }
  };
});
var COLOMBIA_SCCRC_BY_NAME_CONFLICT_MISSING_PRIMER_NOMBRE = {
  profileKey: "409-sccrc-missing-primerNombre",
  documentNumber: "90040921",
  fullName: "409 \u2014 Missing primerNombre",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: {
    primerNombre: "",
    primerApellido: "LOPEZ",
    sexo: "FEMENINO",
    fecha: COLOMBIA_SCCRC_BY_NAME_DEFAULT_DATE
  }
};
var COLOMBIA_SCCRC_SERIAL_CONFLICT_MISSING_SERIAL = {
  profileKey: "409-sccrc-missing-serial",
  documentNumber: "90040922",
  fullName: "409 \u2014 Missing serial",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { serial: "" }
};
var COLOMBIA_SCCRC_MATRIMONIO_CONFLICT_MISSING_SEXO = {
  profileKey: "409-sccrc-matrimonio-missing-sexo",
  documentNumber: "90040923",
  fullName: "409 \u2014 Missing sexo (document mode)",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: {
    documentNumber: "10000001",
    sexo: "",
    fecha: "",
    primerNombre: "",
    primerApellido: "",
    serial: ""
  }
};
var COLOMBIA_SIGEP_BY_NAME_ERROR_PROFILE_404 = {
  profileKey: "404-sigep-name",
  documentNumber: "90040401",
  fullName: "404 \u2014 SIGEP name not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    fullName: "NOT FOUND 90040401"
  }
};
var COLOMBIA_DIAN_NIT_PREFIX_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile, index) => ({
  documentNumber: `9010000${String(index + 1).padStart(2, "0")}`,
  fullName: `${profile.fullName} \u2014 REGISTRO ACTIVO (901 prefix)`,
  paramOverrides: {
    documentType: "NIT",
    documentNumber: `9010000${String(index + 1).padStart(2, "0")}`
  }
}));
var COLOMBIA_DIAN_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001"
  }
});
var COLOMBIA_RUES_SANDBOX_PROFILES = COLOMBIA_DIAN_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
  fullName: `${profile.fullName?.replace(" \u2014 REGISTRO ACTIVO", "")} \u2014 RUES RM`,
  paramOverrides: {
    documentType: "NIT",
    documentNumber: profile.documentNumber,
    category: "RM"
  }
}));
var COLOMBIA_RUNT_VEHICLE_PROFILES = COLOMBIA_SANDBOX_PROFILES.map((profile, index) => __spreadProps(__spreadValues({}, profile), {
  plate: `ABC${10001 + index}`,
  fullName: `${profile.fullName} \u2014 valid`
}));
var COLOMBIA_RUNT_VEHICLE_OWNERS_PROFILES = [
  {
    plate: "CRL299",
    documentNumber: "CRL299",
    fullName: "CRL299 \u2014 vehicle owner history"
  }
];
var COLOMBIA_RUNT_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001",
    plate: SANDBOX_DEFAULT_PLATE
  }
});
var COLOMBIA_PEP_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Ministerio de Hacienda" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 Congreso de la Rep\xFAblica" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 Departamento Administrativo de la Presidencia" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 Ministerio del Interior" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 Contralor\xEDa General de la Rep\xFAblica" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 Ministerio de Hacienda" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 Congreso de la Rep\xFAblica" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 Departamento Administrativo de la Presidencia" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 Ministerio del Interior" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 Contralor\xEDa General de la Rep\xFAblica" }
];
var COLOMBIA_CE_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 VIGENTE", expeditionDate: "15/03/2020" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 VIGENTE", expeditionDate: "22/07/2019" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 VIGENTE", expeditionDate: "08/11/2021" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 VIGENTE", expeditionDate: "30/01/2018" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 VIGENTE", expeditionDate: "12/05/2022" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 VIGENTE", expeditionDate: "04/09/2017" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 VIGENTE", expeditionDate: "19/12/2023" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 VIGENTE", expeditionDate: "27/06/2016" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 VIGENTE", expeditionDate: "03/04/2020" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 VIGENTE", expeditionDate: "14/08/2019" }
];
var COLOMBIA_PEP_FOREIGNER_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 VIGENTE", expeditionDate: "15/03/2020" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 VIGENTE", expeditionDate: "22/07/2019" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 VIGENTE", expeditionDate: "08/11/2021" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 VIGENTE", expeditionDate: "30/01/2018" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 VIGENTE", expeditionDate: "12/05/2022" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 VIGENTE", expeditionDate: "04/09/2017" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 VIGENTE", expeditionDate: "19/12/2023" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 VIGENTE", expeditionDate: "27/06/2016" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 VIGENTE", expeditionDate: "03/04/2020" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 VIGENTE", expeditionDate: "14/08/2019" }
];
var COLOMBIA_PPT_FOREIGNER_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 VIGENTE", expeditionDate: "15/03/2020" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 VIGENTE", expeditionDate: "22/07/2019" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 VIGENTE", expeditionDate: "08/11/2021" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 VIGENTE", expeditionDate: "30/01/2018" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 VIGENTE", expeditionDate: "12/05/2022" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 VIGENTE", expeditionDate: "04/09/2017" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 VIGENTE", expeditionDate: "19/12/2023" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 VIGENTE", expeditionDate: "27/06/2016" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 VIGENTE", expeditionDate: "03/04/2020" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 VIGENTE", expeditionDate: "14/08/2019" }
];
var COLOMBIA_JUDICIAL_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 JUZGADO CIVIL DEL CIRCUITO" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 JUZGADO DE FAMILIA" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 JUZGADO PENAL DEL CIRCUITO" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 JUZGADO LABORAL DEL CIRCUITO" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 JUZGADO CIVIL DEL CIRCUITO" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 JUZGADO DE FAMILIA" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 JUZGADO PENAL DEL CIRCUITO" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 JUZGADO LABORAL DEL CIRCUITO" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 JUZGADO CIVIL DEL CIRCUITO" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 JUZGADO DE FAMILIA" }
];
var COLOMBIA_LAWYERS_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Vigente" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 Vigente" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 Vigente" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 Vigente" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 Vigente" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 Vigente" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 Vigente" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 Vigente" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 Vigente" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 Vigente" }
];
var COLOMBIA_LAWYERS_CERTIFICATE_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Vigente (ABG)" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 Vigente (ABG)" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 Vigente (ABG)" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 Vigente (ABG)" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 Vigente (ABG)" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 Vigente (ABG)" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 Vigente (ABG)" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 Vigente (ABG)" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 Vigente (ABG)" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 Vigente (ABG)" }
];
var COLOMBIA_JUDICIAL_PROCESS_DETAILS_SANDBOX_PROFILES = [
  { processNumber: "10000001", documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Demandante" },
  { processNumber: "10000002", documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 Demandado" },
  { processNumber: "10000003", documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 Tercero" },
  { processNumber: "10000004", documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 Demandante" },
  { processNumber: "10000005", documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 Demandado" },
  { processNumber: "10000006", documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 Tercero" },
  { processNumber: "10000007", documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 Demandante" },
  { processNumber: "10000008", documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 Demandado" },
  { processNumber: "10000009", documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 Tercero" },
  { processNumber: "10000010", documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 Demandante" }
];
var COLOMBIA_JUDICIAL_PROCESSES_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 1 proceso" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 1 proceso" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 1 proceso" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 1 proceso" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 1 proceso" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 1 proceso" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 1 proceso" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 1 proceso" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 1 proceso" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 1 proceso" }
];
var COLOMBIA_MILITARY_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 DEFINITIVA" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 PRIMERA CLASE" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 SEGUNDA CLASE" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 BAJA" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 INCORPORADO" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 LICENCIA" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 DEFINITIVA" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 PRIMERA CLASE" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 SEGUNDA CLASE" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 DEFINITIVA" }
];
var COLOMBIA_MIN_TRABAJO_V3_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Alturas B\xE1sico" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 Alturas Intermedio" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 Alturas Avanzado" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 Espacios Confinados" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 Supervisor Alturas" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 Alturas B\xE1sico" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 Alturas Intermedio" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 Alturas Avanzado" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 Alturas B\xE1sico" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 Alturas Intermedio" }
];
var COLOMBIA_RETHUS_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 MEDICO GENERAL" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 ENFERMERO PROFESIONAL" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 ODONTOLOGO" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 FARMACEUTICO" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 FISIOTERAPEUTA" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 MEDICO ESPECIALISTA" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 BACTERIOLOGO" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 NUTRICIONISTA" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 PSICOLOGO" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 MEDICO GENERAL" }
];
var COLOMBIA_RETHUS_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: { documentType: "INVALID", documentNumber: "10000001" }
});
var COLOMBIA_ADRES_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "LILIA MANUELA LESPORT FERNANDEZ \u2014 CONTRIBUTIVO ACTIVO" },
  { documentNumber: "10000002", fullName: "JUAN CARLOS PEREZ GOMEZ \u2014 SUBSIDIADO ACTIVO" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 INACTIVO" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 CONTRIBUTIVO ACTIVO" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 SUBSIDIADO ACTIVO" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 INACTIVO" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 CONTRIBUTIVO ACTIVO" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 SUBSIDIADO ACTIVO" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 INACTIVO" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 CONTRIBUTIVO ACTIVO" }
];
var COLOMBIA_ADRES_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: { documentType: "INVALID", documentNumber: "10000001" }
});
var COLOMBIA_RUI_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 RUI A01" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 RUI A04" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 RUI B01" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 RUI B05" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 RUI C01" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 RUI C05" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 RUI D01" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 RUI A01" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 RUI B01" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 RUI C01" }
];
var COLOMBIA_RUI_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: { documentType: "INVALID", documentNumber: "10000001" }
});
var COLOMBIA_POSTMAN_SANDBOX_BY_CODE = {
  [COLOMBIA_CEDULA_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_CEDULA_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_PROCURADURIA_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_PROCURADURIA_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_PEP_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_PEP_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_PEP_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CE_FOREIGNER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_CE_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_MISSING_EXPEDITION_DATE,
        SANDBOX_CONFLICT_INVALID_EXPEDITION_DATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultExpeditionDate: "15/03/2020",
    documentTypeByCode: {
      [COLOMBIA_CE_FOREIGNER_ENDPOINT_CODE]: "CE"
    },
    showProfileMeta: false
  },
  [COLOMBIA_PEP_FOREIGNER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_PEP_FOREIGNER_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_MISSING_EXPEDITION_DATE,
        SANDBOX_CONFLICT_INVALID_EXPEDITION_DATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultExpeditionDate: "15/03/2020",
    showProfileMeta: false
  },
  [COLOMBIA_PPT_FOREIGNER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_PPT_FOREIGNER_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_MISSING_EXPEDITION_DATE,
        SANDBOX_CONFLICT_INVALID_EXPEDITION_DATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultExpeditionDate: "15/03/2020",
    showProfileMeta: false
  },
  [COLOMBIA_JUDICIAL_RECORDS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_JUDICIAL_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_MISSING_CITY,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultCity: "BOGOTA",
    documentTypeByCode: {
      [COLOMBIA_JUDICIAL_RECORDS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_LAWYERS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_LAWYERS_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_LAWYERS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_LAWYERS_CERTIFICATE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_LAWYERS_CERTIFICATE_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_MISSING_QUALITY,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultQuality: "ABG",
    documentTypeByCode: {
      [COLOMBIA_LAWYERS_CERTIFICATE_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_JUDICIAL_PROCESS_DETAILS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_JUDICIAL_PROCESS_DETAILS_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_PROCESS_NUMBER]
    }),
    defaultDocumentNumber: "10000001",
    defaultProcessNumber: "10000001",
    showProfileMeta: false
  },
  [COLOMBIA_JUDICIAL_PROCESSES_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_JUDICIAL_PROCESSES_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_JUDICIAL_PROCESSES_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_MILITARY_SITUATION_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_MILITARY_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_MILITARY_SITUATION_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_MIN_TRABAJO_V3_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_MIN_TRABAJO_V3_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_MIN_TRABAJO_V3_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RETHUS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RETHUS_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_RETHUS_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_RETHUS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CEDULA_BARCODE_ENDPOINT_CODE]: {
    profiles: [
      {
        documentNumber: "cedula-back.jpg",
        fullName: "Decode barcode \u2014 sample back image",
        paramOverrides: {
          backImage: "https://example.com/cedula-back.jpg",
          documentType: "CC"
        }
      },
      {
        profileKey: "409-missing-backImage",
        documentNumber: "missing-back",
        fullName: "409 \u2014 Missing backImage",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: {
          backImage: ""
        }
      }
    ],
    defaultDocumentNumber: "cedula-back.jpg",
    showProfileMeta: false
  },
  [COLOMBIA_ADRES_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_ADRES_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_ADRES_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_ADRES_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUI_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RUI_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_RUI_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_RUI_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RUNT_VEHICLE_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_RUNT_CONFLICT_INVALID_DOCUMENT_TYPE,
        SANDBOX_CONFLICT_MISSING_PLATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    documentTypeByCode: {
      [COLOMBIA_RUNT_VEHICLE_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_DRIVER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_RUNT_DRIVER_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_VEHICLE_COMPLETE_PLATE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RUNT_VEHICLE_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_RUNT_CONFLICT_INVALID_DOCUMENT_TYPE,
        SANDBOX_CONFLICT_MISSING_PLATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    documentTypeByCode: {
      [COLOMBIA_RUNT_VEHICLE_COMPLETE_PLATE_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_VEHICLE_SIMPLIFIED_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RUNT_VEHICLE_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_RUNT_CONFLICT_INVALID_DOCUMENT_TYPE,
        SANDBOX_CONFLICT_MISSING_PLATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    documentTypeByCode: {
      [COLOMBIA_RUNT_VEHICLE_SIMPLIFIED_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_VEHICLE_VIN_ENDPOINT_CODE]: {
    profiles: appendVehicleVinSandboxProfiles(SANDBOX_VEHICLE_VIN_PROFILES),
    defaultVin: SANDBOX_DEFAULT_VIN,
    defaultDocumentNumber: SANDBOX_DEFAULT_VIN,
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_VEHICLE_SOAT_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_VEHICLE_COMPLETE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_RUNT_VEHICLE_OWNERS_ENDPOINT_CODE]: {
    profiles: [
      ...COLOMBIA_RUNT_VEHICLE_OWNERS_PROFILES,
      SANDBOX_CONFLICT_MISSING_PLATE
    ],
    defaultPlate: "CRL299",
    defaultDocumentNumber: "CRL299",
    showProfileMeta: false
  },
  [COLOMBIA_SIMIT_PLATE_ENDPOINT_CODE]: {
    profiles: appendSimitPlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_SIMIT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_SIMIT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_PICO_PLACA_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_BOGOTA_FINES_ENDPOINT_CODE]: {
    profiles: appendSimitPlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_SIMIT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_SIMIT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_BOGOTA_ACCIDENTALITY_ENDPOINT_CODE]: {
    profiles: appendSimitPlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_SIMIT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_SIMIT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_BOGOTA_VEHICLE_TAX_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RUNT_VEHICLE_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_RUNT_CONFLICT_INVALID_DOCUMENT_TYPE,
        SANDBOX_CONFLICT_MISSING_PLATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    documentTypeByCode: {
      [COLOMBIA_BOGOTA_VEHICLE_TAX_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_BOGOTA_TAXI_PLATE_ENDPOINT_CODE]: {
    profiles: appendSimitPlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_SIMIT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_SIMIT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_SIMIT_AGREEMENTS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SIMIT_AGREEMENTS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_SIMIT_COMPLETE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SIMIT_COMPLETE_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_SIMIT_RESOLUTIONS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SIMIT_RESOLUTIONS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_SIMIT_SUSPENSIONS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SIMIT_SUSPENSIONS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_FASECOLDA_SINISTER_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_FASECOLDA_VALUES_PLATE_ENDPOINT_CODE]: {
    profiles: appendSimitPlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_SIMIT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_SIMIT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_SISBEN_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SISBEN_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_DELINQUENT_DEBTORS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_DELINQUENT_DEBTORS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_AFFILIATIONS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDate: COLOMBIA_AFFILIATIONS_DEFAULT_DATE,
    documentTypeByCode: {
      [COLOMBIA_AFFILIATIONS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CRIMINAL_HISTORY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_CRIMINAL_HISTORY_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_DIAN_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([...COLOMBIA_DIAN_SANDBOX_PROFILES, ...COLOMBIA_DIAN_NIT_PREFIX_PROFILES.slice(0, 3)], {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_DIAN_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_DIAN_ENDPOINT_CODE]: "NIT"
    },
    showProfileMeta: false
  },
  [COLOMBIA_POLICE_RNMC_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_POLICE_RNMC_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDate: COLOMBIA_POLICE_RNMC_DEFAULT_DATE,
    documentTypeByCode: {
      [COLOMBIA_POLICE_RNMC_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_POLICE_RNMC_PREMIUM_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_POLICE_RNMC_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_POLICE_RNMC_PREMIUM_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CONTRALORIA_CERTIFICATE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_CONTRALORIA_CERTIFICATE_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_DIAN_INVOICER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_DIAN_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_DIAN_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_DIAN_INVOICER_ENDPOINT_CODE]: "NIT"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUES_V3_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RUES_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_DIAN_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultCategory: "RM",
    documentTypeByCode: {
      [COLOMBIA_RUES_V3_ENDPOINT_CODE]: "NIT"
    },
    showProfileMeta: false
  },
  [COLOMBIA_REGISTRADURIA_CERTIFICATE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDate: COLOMBIA_REGISTRADURIA_CERTIFICATE_DEFAULT_DATE,
    documentTypeByCode: {
      [COLOMBIA_REGISTRADURIA_CERTIFICATE_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CEDULA_BY_NAME_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SCCRC_BY_NAME_SANDBOX_PROFILES, {
      conflictProfiles: [COLOMBIA_SCCRC_BY_NAME_CONFLICT_MISSING_PRIMER_NOMBRE]
    }),
    defaultDocumentNumber: "10000001",
    defaultDate: COLOMBIA_SCCRC_BY_NAME_DEFAULT_DATE,
    showProfileMeta: false
  },
  [COLOMBIA_REGISTRADURIA_SERIAL_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SCCRC_SERIAL_SANDBOX_PROFILES, {
      conflictProfiles: [COLOMBIA_SCCRC_SERIAL_CONFLICT_MISSING_SERIAL],
      include404: false
    }),
    defaultDocumentNumber: "10000001",
    showProfileMeta: false
  },
  [COLOMBIA_REGISTRADURIA_MATRIMONIO_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SCCRC_MATRIMONIO_SANDBOX_PROFILES, {
      conflictProfiles: [COLOMBIA_SCCRC_MATRIMONIO_CONFLICT_MISSING_SEXO]
    }),
    defaultDocumentNumber: "10000001",
    defaultDate: COLOMBIA_SCCRC_MARRIAGE_DEFAULT_DATE,
    showProfileMeta: false
  },
  [COLOMBIA_INPEC_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_INPEC_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultFirstSurname: "LOPEZ",
    documentTypeByCode: {
      [COLOMBIA_INPEC_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CONTRACTS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_CONTRACTS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_SISCONMP_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SISCONMP_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_FASECOLDA_VALUES_CODE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_FASECOLDA_CODE_SANDBOX_PROFILES, {
      conflictProfiles: []
    }),
    defaultDocumentNumber: "10000001",
    defaultCodeFasecolda: "10000001",
    showProfileMeta: false
  },
  [COLOMBIA_SIGEP_BY_NAME_ENDPOINT_CODE]: {
    profiles: [
      ...COLOMBIA_SIGEP_BY_NAME_SANDBOX_PROFILES,
      COLOMBIA_SIGEP_BY_NAME_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "10000001",
    showProfileMeta: false
  },
  [COLOMBIA_SIGEP_BY_NUMBER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SIGEP_BY_NUMBER_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CEDULA_EXTRA_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDate: COLOMBIA_CEDULA_EXTRA_DEFAULT_DATE,
    documentTypeByCode: {
      [COLOMBIA_CEDULA_EXTRA_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_CEDULA_PREMIUM_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_CEDULA_PREMIUM_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RUES_FULL_V3_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_RUES_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COLOMBIA_DIAN_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultCategory: "RM",
    documentTypeByCode: {
      [COLOMBIA_RUES_FULL_V3_ENDPOINT_CODE]: "NIT"
    },
    showProfileMeta: false
  },
  [COLOMBIA_REGISTRADURIA_VOTING_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "10000001",
    showProfileMeta: false
  },
  [COLOMBIA_SENA_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SENA_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_SIMIT_COMPARENDO_DETAILS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COLOMBIA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [COLOMBIA_SIMIT_COMPARENDO_DETAILS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_MEDELLIN_FINES_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [COLOMBIA_BOGOTA_TAXI_CARD_ENDPOINT_CODE]: {
    profiles: [
      ...COLOMBIA_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
        fullName: profile.fullName.replace(" \u2014 valid", " \u2014 taxi card")
      })),
      {
        documentNumber: "90040401",
        fullName: "404 \u2014 Taxi card not found",
        responseType: "error",
        expectedStatus: 404
      }
    ],
    defaultDocumentNumber: "10000001",
    showProfileMeta: false
  },
  [COLOMBIA_SICAAC_CASES_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "75086330",
        fullName: "Active dispute record (Convocado)",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "10254228",
        fullName: "Active dispute record (Convocante)",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "900123456",
        fullName: "Corporate commercial conciliation (NIT)",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "12345678",
        fullName: "Clean record (No disputes found)",
        responseType: "success",
        expectedStatus: 200
      }
    ], {
      conflictProfiles: [
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE,
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER
      ]
    }),
    defaultDocumentNumber: "75086330",
    documentTypeByCode: {
      [COLOMBIA_SICAAC_CASES_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_SICAAC_INSOLVENCY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "75086330",
        fullName: "Insolvency proceeding in progress (En Tr\xE1mite)",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "12345678",
        fullName: "Clean insolvency status (No records)",
        responseType: "success",
        expectedStatus: 200
      }
    ], {
      conflictProfiles: [
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE,
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER
      ]
    }),
    defaultDocumentNumber: "75086330",
    documentTypeByCode: {
      [COLOMBIA_SICAAC_INSOLVENCY_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_JCC_SANCTIONS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "14322443",
        fullName: "CARLOS ENRIQUE RESTREPO \u2014 Sanci\xF3n disciplinaria activa",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "10000001",
        fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Sin antecedentes ni sanciones",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "12345678",
        fullName: "Contador p\xFAblico sin sanciones registradas",
        responseType: "success",
        expectedStatus: 200
      }
    ], {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "14322443",
    documentTypeByCode: {
      [COLOMBIA_JCC_SANCTIONS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_PACO_SANCTIONS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "800197268",
        fullName: "CONSORCIO VIAL NACIONAL \u2014 Con sanciones e inhabilidades",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "900123456",
        fullName: "CONSTRUCTORA ANDINA S.A.S. \u2014 Sin sanciones registradas",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "10000001",
        fullName: "Contratista persona natural sin antecedentes",
        responseType: "success",
        expectedStatus: 200
      }
    ], {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "800197268",
    documentTypeByCode: {
      [COLOMBIA_PACO_SANCTIONS_ENDPOINT_CODE]: "NIT"
    },
    showProfileMeta: false
  },
  [COLOMBIA_RAMA_JEPMS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "2373969",
        fullName: "HERNANDO GOMEZ PEREZ \u2014 Proceso en Juzgado de Ejecuci\xF3n de Penas",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "10000001",
        fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Sin medidas de ejecuci\xF3n penal",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "12345678",
        fullName: "Ciudadano sin procesos JEPMS registrados",
        responseType: "success",
        expectedStatus: 200
      }
    ], {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "2373969",
    defaultCity: "bogota",
    documentTypeByCode: {
      [COLOMBIA_RAMA_JEPMS_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  },
  [COLOMBIA_ADVERSE_MEDIA_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "75086330",
        fullName: "WILVER VILLEGAS PALOMINO \u2014 Riesgo alto: Noticias adversas encontradas",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "10000001",
        fullName: "MARIA ELENA LOPEZ GARCIA \u2014 Sin noticias o publicaciones adversas",
        responseType: "success",
        expectedStatus: 200
      },
      {
        documentNumber: "900123456",
        fullName: "Empresa sin registros de medios negativos",
        responseType: "success",
        expectedStatus: 200
      }
    ], {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "75086330",
    documentTypeByCode: {
      [COLOMBIA_ADVERSE_MEDIA_ENDPOINT_CODE]: "CC"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/costarica.postman-sandbox.ts
var COSTA_RICA_IDENTITY_ENDPOINT_CODE = "costarica_api_identity_lookup";
var COSTA_RICA_VOTING_ENDPOINT_CODE = "costarica_api_voting_location";
var COSTA_RICA_VEHICLE_ENDPOINT_CODE = "costa_rica_api_vehicle";
var COSTA_RICA_BUSINESS_ENDPOINT_CODE = "costa_rica_api_business_lookup";
var COSTA_RICA_DNI_LENGTH = 9;
var padCostaRicaDocumentNumber = (fixtureKey) => String(fixtureKey).padStart(COSTA_RICA_DNI_LENGTH, "0");
var toCostaRicaVotingProfile = (documentNumber, fullName, options = {}) => __spreadValues({
  documentNumber,
  fullName,
  paramOverrides: { documentNumber }
}, options);
var COSTA_RICA_SANDBOX_PROFILES = [
  { documentNumber: "010000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "010000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "010000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "010000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "010000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "010000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "010000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "010000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "010000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "010000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var COSTA_RICA_VOTING_SANDBOX_PROFILES = COSTA_RICA_SANDBOX_PROFILES.map((profile) => toCostaRicaVotingProfile(profile.documentNumber, profile.fullName));
var COSTA_RICA_CONFLICT_INVALID_DOCUMENT_TYPE = {
  profileKey: "409-invalid-documentType",
  documentNumber: "90040902",
  fullName: "409 \u2014 Invalid documentType",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { documentType: "INVALID", documentNumber: "010000001" }
};
var COSTA_RICA_VOTING_CONFLICT_MISSING_DOCUMENT_NUMBER = {
  profileKey: "409-missing-documentNumber-costa-rica-voting",
  documentNumber: padCostaRicaDocumentNumber(90040901),
  fullName: "409 \u2014 Missing documentNumber",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { documentNumber: "" }
};
var COSTA_RICA_VOTING_CONFLICT_INVALID_DOCUMENT_TYPE = {
  profileKey: "409-invalid-documentType-costa-rica-voting",
  documentNumber: padCostaRicaDocumentNumber(90040902),
  fullName: "409 \u2014 Invalid documentType",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { documentType: "INVALID", documentNumber: "010000001" }
};
var COSTA_RICA_VOTING_ERROR_PROFILE_404 = toCostaRicaVotingProfile("090040401", "404 \u2014 Voting record not found", {
  profileKey: "404-costa-rica-voting",
  responseType: "error",
  expectedStatus: 404
});
var COSTA_RICA_ERROR_PROFILE_404 = {
  documentNumber: "090040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: { documentNumber: "090040401" }
};
var COSTA_RICA_POSTMAN_SANDBOX_BY_CODE = {
  [COSTA_RICA_IDENTITY_ENDPOINT_CODE]: {
    profiles: [
      ...COSTA_RICA_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      COSTA_RICA_CONFLICT_INVALID_DOCUMENT_TYPE,
      COSTA_RICA_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "010000001",
    documentTypeByCode: {
      [COSTA_RICA_IDENTITY_ENDPOINT_CODE]: "CCCR"
    },
    showProfileMeta: false
  },
  [COSTA_RICA_VOTING_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COSTA_RICA_VOTING_SANDBOX_PROFILES, {
      include404: false,
      conflictProfiles: [
        COSTA_RICA_VOTING_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COSTA_RICA_VOTING_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }).concat(COSTA_RICA_VOTING_ERROR_PROFILE_404),
    defaultDocumentNumber: "010000001",
    documentTypeByCode: {
      [COSTA_RICA_VOTING_ENDPOINT_CODE]: "CCCR"
    },
    showProfileMeta: false
  },
  [COSTA_RICA_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [COSTA_RICA_BUSINESS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(COSTA_RICA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        COSTA_RICA_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "010000001",
    documentTypeByCode: {
      [COSTA_RICA_BUSINESS_ENDPOINT_CODE]: "NITE"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/ecuador.postman-sandbox.ts
var ECUADOR_IDENTITY_ENDPOINT_CODE = "ecuador_api_identity_lookup";
var ECUADOR_VEHICLE_ENDPOINT_CODE = "ecuador_api_vehicle";
var ECUADOR_VEHICLE_FINES_ENDPOINT_CODE = "ecuador_api_vehicle_fines";
var ECUADOR_COMPANY_ENDPOINT_CODE = "ecuador_api_company_lookup";
var ECUADOR_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var ECUADOR_COMPANY_DEMO_RUC = "1790008959001";
var ECUADOR_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: ECUADOR_COMPANY_DEMO_RUC,
    fullName: "EMPRESA EJEMPLO SA \u2014 ACTIVO",
    paramOverrides: {
      documentType: "RUCEC",
      documentNumber: ECUADOR_COMPANY_DEMO_RUC
    }
  },
  ...ECUADOR_SANDBOX_PROFILES.map((profile, index) => ({
    documentNumber: `17900${String(10000001 + index).padStart(8, "0")}`,
    fullName: `${profile.fullName?.replace(" \u2014 valid", "")} \u2014 ACTIVO`,
    paramOverrides: {
      documentType: "RUCEC",
      documentNumber: `17900${String(10000001 + index).padStart(8, "0")}`
    }
  }))
];
var ECUADOR_COMPANY_ERROR_PROFILE_404 = {
  documentNumber: "1799004040101",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "RUCEC",
    documentNumber: "1799004040101"
  }
};
var ECUADOR_POSTMAN_SANDBOX_BY_CODE = {
  [ECUADOR_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(ECUADOR_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [ECUADOR_IDENTITY_ENDPOINT_CODE]: "CCEC"
    },
    showProfileMeta: false
  },
  [ECUADOR_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [ECUADOR_VEHICLE_FINES_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [ECUADOR_COMPANY_ENDPOINT_CODE]: {
    profiles: [
      ...ECUADOR_COMPANY_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE,
      ECUADOR_COMPANY_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: ECUADOR_COMPANY_DEMO_RUC,
    documentTypeByCode: {
      [ECUADOR_COMPANY_ENDPOINT_CODE]: "RUCEC"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/brazil.postman-sandbox.ts
var BRAZIL_IDENTITY_ENDPOINT_CODE = "brasil_api_identity_lookup";
var BRAZIL_VEHICLE_ENDPOINT_CODE = "brasil_api_vehicle";
var BRAZIL_COMPANY_ENDPOINT_CODE = "brasil_api_company_lookup";
var BRAZIL_CRIMINAL_HISTORY_ENDPOINT_CODE = "brasil_api_criminal_history";
var BRAZIL_PEP_ENDPOINT_CODE = "brazil_api_pep";
var BRAZIL_MEDICAL_PROFESSIONAL_ENDPOINT_CODE = "brazil_api_medical_professional";
var BRAZIL_CRIMINAL_DEMO_CPF = "01234567801";
var BRAZIL_CRIMINAL_DEMO_DATE_OF_BIRTH = "17/02/2002";
var BRAZIL_COMPANY_DEFAULT_CNPJ = "09159197000180";
var BRAZIL_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: BRAZIL_COMPANY_DEFAULT_CNPJ,
    fullName: "EMPRESA EXEMPLO LTDA \u2014 ATIVA",
    paramOverrides: {
      documentType: "CNPJ",
      documentNumber: BRAZIL_COMPANY_DEFAULT_CNPJ
    }
  }
];
var BRAZIL_COMPANY_ERROR_PROFILE_404 = {
  documentNumber: "90040401000180",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "CNPJ",
    documentNumber: "90040401000180"
  }
};
var BRAZIL_COMPANY_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: BRAZIL_COMPANY_DEFAULT_CNPJ
  }
});
var BRAZIL_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var BRAZIL_SANDBOX_PROFILES = [
  { documentNumber: "00010000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "00010000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "00010000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "00010000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "00010000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "00010000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "00010000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "00010000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "00010000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "00010000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var BRAZIL_VEHICLE_DEFAULT_PLATE = "PZY7H82";
var BRAZIL_VEHICLE_SANDBOX_PROFILES = [
  { plate: "PZY7H82", documentNumber: "PZY7H82", fullName: "HYUNDAI HB20 1.0M COMFOR \u2014 vehicle fixture" },
  { plate: "EDM4A46", documentNumber: "EDM4A46", fullName: "FORD FUSION \u2014 vehicle fixture" },
  { plate: "AAA2345", documentNumber: "AAA2345", fullName: "VOLKSWAGEN GOL 1000I \u2014 vehicle fixture" },
  { plate: "AAA2325", documentNumber: "AAA2325", fullName: "MERCEDES-BENZ LK 2325 \u2014 vehicle fixture" },
  { plate: "DSK4F82", documentNumber: "DSK4F82", fullName: "CHEVROLET CORSA HATCH MAXX \u2014 vehicle fixture" }
];
var BRAZIL_CONFLICT_INVALID_DOCUMENT_TYPE = {
  profileKey: "409-invalid-documentType",
  documentNumber: "90040902",
  fullName: "409 \u2014 Invalid documentType",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "00010000001",
    dateOfBirth: BRAZIL_DEFAULT_DATE_OF_BIRTH
  }
};
var BRAZIL_CONFLICT_MISSING_DATE_OF_BIRTH = {
  profileKey: "409-missing-dateOfBirth",
  documentNumber: "90040908",
  fullName: "409 \u2014 Missing dateOfBirth",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "", documentNumber: "00010000001" }
};
var BRAZIL_CONFLICT_INVALID_DATE_OF_BIRTH = {
  profileKey: "409-invalid-dateOfBirth",
  documentNumber: "90040909",
  fullName: "409 \u2014 Invalid dateOfBirth format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "not-a-date", documentNumber: "00010000001" }
};
var BRAZIL_ERROR_PROFILE_404 = {
  documentNumber: "00090040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404
};
var BRAZIL_CRIMINAL_SANDBOX_PROFILES = [
  {
    documentNumber: BRAZIL_CRIMINAL_DEMO_CPF,
    fullName: "Jo\xE3o Silva \u2014 criminal certificate demo",
    paramOverrides: {
      documentType: "CPF",
      documentNumber: BRAZIL_CRIMINAL_DEMO_CPF,
      dateOfBirth: BRAZIL_CRIMINAL_DEMO_DATE_OF_BIRTH
    }
  },
  ...BRAZIL_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
    paramOverrides: {
      documentType: "CPF",
      documentNumber: profile.documentNumber,
      dateOfBirth: BRAZIL_DEFAULT_DATE_OF_BIRTH
    }
  }))
];
var BRAZIL_CRIMINAL_ERROR_PROFILE_404 = {
  documentNumber: "90040401001",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "CPF",
    documentNumber: "90040401001",
    dateOfBirth: BRAZIL_DEFAULT_DATE_OF_BIRTH
  }
};
var BRAZIL_POSTMAN_SANDBOX_BY_CODE = {
  [BRAZIL_IDENTITY_ENDPOINT_CODE]: {
    profiles: [
      ...BRAZIL_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      BRAZIL_CONFLICT_INVALID_DOCUMENT_TYPE,
      BRAZIL_CONFLICT_MISSING_DATE_OF_BIRTH,
      BRAZIL_CONFLICT_INVALID_DATE_OF_BIRTH,
      BRAZIL_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "00010000001",
    defaultDateOfBirth: BRAZIL_DEFAULT_DATE_OF_BIRTH,
    documentTypeByCode: {
      [BRAZIL_IDENTITY_ENDPOINT_CODE]: "CPF"
    },
    showProfileMeta: false
  },
  [BRAZIL_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(BRAZIL_VEHICLE_SANDBOX_PROFILES),
    defaultPlate: BRAZIL_VEHICLE_DEFAULT_PLATE,
    defaultDocumentNumber: BRAZIL_VEHICLE_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [BRAZIL_COMPANY_ENDPOINT_CODE]: {
    profiles: [
      ...BRAZIL_COMPANY_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      BRAZIL_COMPANY_CONFLICT_INVALID_DOCUMENT_TYPE,
      BRAZIL_COMPANY_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: BRAZIL_COMPANY_DEFAULT_CNPJ,
    documentTypeByCode: {
      [BRAZIL_COMPANY_ENDPOINT_CODE]: "CNPJ"
    },
    showProfileMeta: false
  },
  [BRAZIL_CRIMINAL_HISTORY_ENDPOINT_CODE]: {
    profiles: [
      ...BRAZIL_CRIMINAL_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      BRAZIL_CONFLICT_INVALID_DOCUMENT_TYPE,
      BRAZIL_CONFLICT_MISSING_DATE_OF_BIRTH,
      BRAZIL_CONFLICT_INVALID_DATE_OF_BIRTH,
      BRAZIL_CRIMINAL_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: BRAZIL_CRIMINAL_DEMO_CPF,
    defaultDateOfBirth: BRAZIL_CRIMINAL_DEMO_DATE_OF_BIRTH,
    documentTypeByCode: {
      [BRAZIL_CRIMINAL_HISTORY_ENDPOINT_CODE]: "CPF"
    },
    showProfileMeta: false
  },
  [BRAZIL_PEP_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "00068093800",
        fullName: "LUIZ INACIO LULA DA SILVA \u2014 Presidente (Cat. I)",
        paramOverrides: {
          documentType: "CPF",
          cpf: "00068093800",
          documentNumber: "00068093800",
          fullName: "LUIZ INACIO LULA DA SILVA",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "00033117800",
        fullName: "FERNANDO HADDAD \u2014 Ministro da Fazenda (Cat. I)",
        paramOverrides: {
          documentType: "CPF",
          cpf: "00033117800",
          documentNumber: "00033117800",
          fullName: "FERNANDO HADDAD",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "00076850800",
        fullName: "MIGUEL MOUBADDA HADDAD \u2014 Ex-PEP (Car\xEAncia 5 anos)",
        paramOverrides: {
          documentType: "CPF",
          cpf: "00076850800",
          documentNumber: "00076850800",
          fullName: "MIGUEL MOUBADDA HADDAD",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "10000000009",
        fullName: "JOAO SILVA OLIVEIRA \u2014 Limpo / N\xE3o PEP",
        paramOverrides: {
          documentType: "CPF",
          cpf: "10000000009",
          documentNumber: "10000000009",
          fullName: "JOAO SILVA OLIVEIRA",
          includeFormer: "true"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER, BRAZIL_CONFLICT_INVALID_DOCUMENT_TYPE]
    }),
    defaultDocumentNumber: "00068093800",
    documentTypeByCode: {
      [BRAZIL_PEP_ENDPOINT_CODE]: "CPF"
    },
    showProfileMeta: false
  },
  [BRAZIL_MEDICAL_PROFESSIONAL_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "123456",
        fullName: "CARLOS EDUARDO SILVA \u2014 CRM 123456/SP (Regular / Cardiologia)",
        paramOverrides: {
          documentType: "CRM",
          documentNumber: "123456",
          uf: "SP"
        }
      },
      {
        documentNumber: "123456",
        fullName: "CARLOS EDUARDO SILVA \u2014 CRM 123456/SP + Valida\xE7\xE3o CPF/Data Nasc.",
        paramOverrides: {
          documentType: "CRM",
          documentNumber: "123456",
          uf: "SP",
          cpf: "12345678909",
          dateOfBirth: "15/05/1980"
        }
      },
      {
        documentNumber: "654321",
        fullName: "MARIANA COSTA OLIVEIRA \u2014 CRM 654321/RJ (Suspens\xE3o tempor\xE1ria)",
        paramOverrides: {
          documentType: "CRM",
          documentNumber: "654321",
          uf: "RJ"
        }
      },
      {
        documentNumber: "777777",
        fullName: "ROBERTO ALMEIDA SANTOS \u2014 CRM 777777/MG (Aposentado)",
        paramOverrides: {
          documentType: "CRM",
          documentNumber: "777777",
          uf: "MG"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "123456",
    documentTypeByCode: {
      [BRAZIL_MEDICAL_PROFESSIONAL_ENDPOINT_CODE]: "CRM"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/elsalvador.postman-sandbox.ts
var EL_SALVADOR_IDENTITY_ENDPOINT_CODE = "el_salvador_api_identity_lookup";
var EL_SALVADOR_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var EL_SALVADOR_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var EL_SALVADOR_CONFLICT_MISSING_DATE_OF_BIRTH = {
  profileKey: "409-missing-dateOfBirth",
  documentNumber: "90040908",
  fullName: "409 \u2014 Missing dateOfBirth",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "", documentNumber: "10000001" }
};
var EL_SALVADOR_CONFLICT_INVALID_DATE_OF_BIRTH = {
  profileKey: "409-invalid-dateOfBirth",
  documentNumber: "90040909",
  fullName: "409 \u2014 Invalid dateOfBirth format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "not-a-date", documentNumber: "10000001" }
};
var EL_SALVADOR_POSTMAN_SANDBOX_BY_CODE = {
  [EL_SALVADOR_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(EL_SALVADOR_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        EL_SALVADOR_CONFLICT_MISSING_DATE_OF_BIRTH,
        EL_SALVADOR_CONFLICT_INVALID_DATE_OF_BIRTH
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDateOfBirth: EL_SALVADOR_DEFAULT_DATE_OF_BIRTH,
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/guatemala.postman-sandbox.ts
var GUATEMALA_IDENTITY_ENDPOINT_CODE = "guatemala_api_identity_lookup";
var GUATEMALA_IDENTITY_EXTRA_ENDPOINT_CODE = "guatemala_api_identity_extra_lookup";
var GUATEMALA_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var GUATEMALA_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var GUATEMALA_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001",
    dateOfBirth: GUATEMALA_DEFAULT_DATE_OF_BIRTH
  }
});
var GUATEMALA_CONFLICT_MISSING_DATE_OF_BIRTH = {
  profileKey: "409-missing-dateOfBirth",
  documentNumber: "90040908",
  fullName: "409 \u2014 Missing dateOfBirth",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "", documentNumber: "10000001" }
};
var GUATEMALA_CONFLICT_INVALID_DATE_OF_BIRTH = {
  profileKey: "409-invalid-dateOfBirth",
  documentNumber: "90040909",
  fullName: "409 \u2014 Invalid dateOfBirth format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "not-a-date", documentNumber: "10000001" }
};
var GUATEMALA_POSTMAN_SANDBOX_BY_CODE = {
  [GUATEMALA_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(GUATEMALA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        GUATEMALA_CONFLICT_INVALID_DOCUMENT_TYPE,
        GUATEMALA_CONFLICT_MISSING_DATE_OF_BIRTH,
        GUATEMALA_CONFLICT_INVALID_DATE_OF_BIRTH
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDateOfBirth: GUATEMALA_DEFAULT_DATE_OF_BIRTH,
    documentTypeByCode: {
      [GUATEMALA_IDENTITY_ENDPOINT_CODE]: "CUI"
    },
    showProfileMeta: false
  },
  [GUATEMALA_IDENTITY_EXTRA_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(GUATEMALA_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        GUATEMALA_CONFLICT_INVALID_DOCUMENT_TYPE,
        GUATEMALA_CONFLICT_MISSING_DATE_OF_BIRTH,
        GUATEMALA_CONFLICT_INVALID_DATE_OF_BIRTH
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDateOfBirth: GUATEMALA_DEFAULT_DATE_OF_BIRTH,
    documentTypeByCode: {
      [GUATEMALA_IDENTITY_EXTRA_ENDPOINT_CODE]: "CUI"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/honduras.postman-sandbox.ts
var HONDURAS_IDENTITY_ENDPOINT_CODE = "honduras_api_identity_lookup";
var HONDURAS_VOTING_ENDPOINT_CODE = "honduras_api_voting_location";
var HONDURAS_DNIHN_LENGTH = 13;
var padHondurasVotingDocumentNumber = (fixtureKey) => String(fixtureKey).padStart(HONDURAS_DNIHN_LENGTH, "0");
var toHondurasVotingProfile = (fixtureKey, fullName, options = {}) => {
  const documentNumber = padHondurasVotingDocumentNumber(fixtureKey);
  return __spreadValues({
    documentNumber,
    fullName,
    paramOverrides: { documentNumber }
  }, options);
};
var HONDURAS_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var HONDURAS_VOTING_SANDBOX_PROFILES = [
  toHondurasVotingProfile(10000001, "MARIA ELENA LOPEZ GARCIA \u2014 valid"),
  toHondurasVotingProfile(10000002, "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid"),
  toHondurasVotingProfile(10000003, "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid"),
  toHondurasVotingProfile(10000004, "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid"),
  toHondurasVotingProfile(10000005, "ANA SOFIA RAMIREZ TORRES \u2014 valid"),
  toHondurasVotingProfile(10000006, "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid"),
  toHondurasVotingProfile(10000007, "VALENTINA ANDREA CASTRO VARGAS \u2014 valid"),
  toHondurasVotingProfile(10000008, "RICARDO JOSE MORALES SUAREZ \u2014 valid"),
  toHondurasVotingProfile(10000009, "PATRICIA CAROLINA DIAZ REYES \u2014 valid"),
  toHondurasVotingProfile(10000010, "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid")
];
var HONDURAS_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: { documentType: "INVALID", documentNumber: "10000001" }
});
var HONDURAS_VOTING_CONFLICT_MISSING_DOCUMENT_NUMBER = {
  profileKey: "409-missing-documentNumber-honduras-voting",
  documentNumber: padHondurasVotingDocumentNumber(90040901),
  fullName: "409 \u2014 Missing documentNumber",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { documentNumber: "" }
};
var HONDURAS_VOTING_CONFLICT_INVALID_DOCUMENT_TYPE = {
  profileKey: "409-invalid-documentType-honduras-voting",
  documentNumber: padHondurasVotingDocumentNumber(90040902),
  fullName: "409 \u2014 Invalid documentType",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: padHondurasVotingDocumentNumber(10000001)
  }
};
var HONDURAS_VOTING_ERROR_PROFILE_404 = toHondurasVotingProfile(90040401, "404 \u2014 Voting record not found", {
  profileKey: "404-honduras-voting",
  responseType: "error",
  expectedStatus: 404
});
var HONDURAS_POSTMAN_SANDBOX_BY_CODE = {
  [HONDURAS_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(HONDURAS_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        HONDURAS_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [HONDURAS_IDENTITY_ENDPOINT_CODE]: "DNIHN"
    },
    showProfileMeta: false
  },
  [HONDURAS_VOTING_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(HONDURAS_VOTING_SANDBOX_PROFILES, {
      include404: false,
      conflictProfiles: [
        HONDURAS_VOTING_CONFLICT_MISSING_DOCUMENT_NUMBER,
        HONDURAS_VOTING_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }).concat(HONDURAS_VOTING_ERROR_PROFILE_404),
    defaultDocumentNumber: padHondurasVotingDocumentNumber(10000001),
    documentTypeByCode: {
      [HONDURAS_VOTING_ENDPOINT_CODE]: "DNIHN"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/mexico.postman-sandbox.ts
var MEXICO_IDENTITY_ENDPOINT_CODE = "mexico_identity_lookup";
var MEXICO_RFC_ENDPOINT_CODE = "mexico_api_rfc_lookup";
var MEXICO_COMPANY_ENDPOINT_CODE = "mexico_api_company";
var MEXICO_VEHICLE_ENDPOINT_CODE = "mexico_api_vehicle";
var MEXICO_INE_VALIDATE_ENDPOINT_CODE = "mexico_api_ine_validate";
var MEXICO_INE_OCR_ENDPOINT_CODE = "mexico_api_ine_ocr";
var MEXICO_CEDULA_PROFESIONAL_ENDPOINT_CODE = "mexico_api_cedula_profesional";
var MEXICO_HEALTH_WORKER_ENDPOINT_CODE = "mexico_api_health_worker";
var MEXICO_SIGED_CERTIFICATE_ENDPOINT_CODE = "mexico_api_siged_certificado";
var MEXICO_ISSSTE_AFFILIATION_ENDPOINT_CODE = "mexico_api_issste_affiliation";
var MEXICO_CEDULA_CURP = "LOPE900501HDFGRN01";
var MEXICO_CEDULA_CURP_NAME_FALLBACK = "LOPE000003MDFRRN03";
var MEXICO_CEDULA_CURP_NO_LICENSE = "LOPE000002MDFRRN02";
var MEXICO_CEDULA_LICENSE = "10000001";
var MEXICO_HEALTH_LICENSE = "10000002";
var MEXICO_SIGED_FOLIO = "SIGED10000001";
var MEXICO_SIGED_FOLIO_NOT_FOUND = "FOLIO90040401";
var MEXICO_INE_SANDBOX_CIC = "187639699";
var MEXICO_INE_SANDBOX_OCR = "0276031206745";
var MEXICO_INE_SANDBOX_ELECTOR_KEY = "CSFTGV76061131H400";
var MEXICO_INE_ERROR_DOCUMENT = "900404019";
var MEXICO_COMPANY_DEMO_FME = "N-2021007300";
var MEXICO_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: MEXICO_COMPANY_DEMO_FME,
    fullName: "INNOVACION, DISE\xD1O Y CONSTRUCCION \u2014 OTUMBA",
    paramOverrides: {
      documentType: "FME",
      documentNumber: MEXICO_COMPANY_DEMO_FME
    }
  },
  ...Array.from({ length: 10 }, (_, index) => {
    const embedId = 10000001 + index;
    const fme = `N-${embedId}`;
    return {
      documentNumber: fme,
      fullName: `VERIFIK SANDBOX MEXICO ${String(index + 1).padStart(2, "0")} \u2014 FME`,
      paramOverrides: {
        documentType: "FME",
        documentNumber: fme
      }
    };
  })
];
var MEXICO_COMPANY_ERROR_PROFILE_404 = {
  documentNumber: "N-90040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "FME",
    documentNumber: "N-90040401"
  }
};
var MEXICO_ERROR_CURP = "LOPE900404HDFNTF01";
var MEXICO_SANDBOX_PROFILES = [
  { documentNumber: "LOPE900501HDFGRN01", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "PERJ900502HDFRRD02", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "MARF900503HDFRNF03", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "GONL900504HDFNHR04", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "RAMA900505HDFMRT05", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "SILD900506HDFLMD06", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "CASV900507HDFSTR07", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "MORR900508HDFMLS08", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "DIAP900509HDFDRY09", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "ROJF900510HDFRJD10", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var MEXICO_CONFLICT_INVALID_DOCUMENT_TYPE = {
  profileKey: "409-invalid-documentType",
  documentNumber: "90040902",
  fullName: "409 \u2014 Invalid documentType",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { documentType: "INVALID", documentNumber: "LOPE900501HDFGRN01" }
};
var MEXICO_ERROR_PROFILE_404 = {
  documentNumber: MEXICO_ERROR_CURP,
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404
};
var MEXICO_POSTMAN_SANDBOX_BY_CODE = {
  [MEXICO_IDENTITY_ENDPOINT_CODE]: {
    profiles: [
      ...MEXICO_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      MEXICO_CONFLICT_INVALID_DOCUMENT_TYPE,
      MEXICO_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "LOPE900501HDFGRN01",
    documentTypeByCode: {
      [MEXICO_IDENTITY_ENDPOINT_CODE]: "CURP"
    },
    showProfileMeta: false
  },
  [MEXICO_RFC_ENDPOINT_CODE]: {
    profiles: [
      ...MEXICO_SANDBOX_PROFILES,
      {
        documentNumber: "LOPE9005011A8",
        fullName: "ANA LOPEZ RUIZ \u2014 RFC (Persona F\xEDsica)",
        paramOverrides: { documentType: "RFC", documentNumber: "LOPE9005011A8" }
      },
      {
        documentNumber: "AAA080808HL8",
        fullName: "AAA Y ASOCIADOS DISTRIBUIDORA \u2014 RFC (Persona Moral)",
        paramOverrides: { documentType: "RFC", documentNumber: "AAA080808HL8" }
      },
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      MEXICO_CONFLICT_INVALID_DOCUMENT_TYPE,
      MEXICO_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "LOPE900501HDFGRN01",
    documentTypeByCode: {
      [MEXICO_RFC_ENDPOINT_CODE]: "CURP"
    },
    showProfileMeta: false
  },
  [MEXICO_ISSSTE_AFFILIATION_ENDPOINT_CODE]: {
    profiles: [
      ...MEXICO_SANDBOX_PROFILES,
      {
        profileKey: "issste-with-pdf",
        documentNumber: "LOPE900501HDFGRN01",
        fullName: "MARIA ELENA LOPEZ GARCIA \u2014 with official PDF certificate",
        paramOverrides: {
          documentType: "CURP",
          documentNumber: "LOPE900501HDFGRN01",
          includePdf: "true"
        }
      },
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      MEXICO_CONFLICT_INVALID_DOCUMENT_TYPE,
      MEXICO_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "LOPE900501HDFGRN01",
    documentTypeByCode: {
      [MEXICO_ISSSTE_AFFILIATION_ENDPOINT_CODE]: "CURP"
    },
    showProfileMeta: false
  },
  [MEXICO_COMPANY_ENDPOINT_CODE]: {
    profiles: [
      ...MEXICO_COMPANY_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      MEXICO_CONFLICT_INVALID_DOCUMENT_TYPE,
      MEXICO_COMPANY_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: MEXICO_COMPANY_DEMO_FME,
    documentTypeByCode: {
      [MEXICO_COMPANY_ENDPOINT_CODE]: "FME"
    },
    showProfileMeta: false
  },
  [MEXICO_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [MEXICO_INE_VALIDATE_ENDPOINT_CODE]: {
    profiles: [
      {
        documentNumber: MEXICO_INE_SANDBOX_CIC,
        fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 CIC",
        paramOverrides: {
          documentType: "INE",
          documentNumber: MEXICO_INE_SANDBOX_CIC
        }
      },
      {
        documentNumber: MEXICO_INE_SANDBOX_OCR,
        fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 OCR",
        paramOverrides: {
          documentType: "INE",
          documentNumber: MEXICO_INE_SANDBOX_OCR
        }
      },
      {
        documentNumber: MEXICO_INE_SANDBOX_ELECTOR_KEY,
        fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 clave de elector",
        paramOverrides: {
          documentType: "INE",
          documentNumber: MEXICO_INE_SANDBOX_ELECTOR_KEY
        }
      },
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      {
        documentNumber: MEXICO_INE_ERROR_DOCUMENT,
        fullName: "404 \u2014 Record not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          documentType: "INE",
          documentNumber: MEXICO_INE_ERROR_DOCUMENT
        }
      }
    ],
    defaultDocumentNumber: MEXICO_INE_SANDBOX_CIC,
    documentTypeByCode: {
      [MEXICO_INE_VALIDATE_ENDPOINT_CODE]: "INE"
    },
    showProfileMeta: false
  },
  [MEXICO_INE_OCR_ENDPOINT_CODE]: {
    profiles: [
      {
        documentNumber: "ine-front.jpg",
        fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 OCR + validate one-shot",
        paramOverrides: {
          front: "https://example.com/ine-front.jpg",
          back: "https://example.com/ine-back.jpg"
        }
      },
      {
        documentNumber: "404",
        fullName: "404 \u2014 Record not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          front: "https://example.com/ine-front-404.jpg"
        }
      }
    ],
    defaultDocumentNumber: "ine-front.jpg",
    showProfileMeta: false
  },
  [MEXICO_CEDULA_PROFESIONAL_ENDPOINT_CODE]: {
    profiles: [
      {
        documentNumber: MEXICO_CEDULA_CURP,
        fullName: "ANA LOPEZ RUIZ \u2014 CURP (direct match, 2 licenses)",
        paramOverrides: { documentType: "CURP", documentNumber: MEXICO_CEDULA_CURP }
      },
      {
        documentNumber: MEXICO_CEDULA_CURP_NAME_FALLBACK,
        fullName: "ANA LOPEZ RUIZ \u2014 CURP (name fallback)",
        paramOverrides: { documentType: "CURP", documentNumber: MEXICO_CEDULA_CURP_NAME_FALLBACK }
      },
      {
        documentNumber: MEXICO_CEDULA_LICENSE,
        fullName: "ANA LOPEZ RUIZ \u2014 license number",
        paramOverrides: { documentType: "CEDULA", documentNumber: MEXICO_CEDULA_LICENSE }
      },
      {
        profileKey: "name-search",
        documentNumber: "name-search",
        fullName: "ANA LOPEZ RUIZ \u2014 name search",
        paramOverrides: {
          documentType: "",
          documentNumber: "",
          firstName: "ANA",
          lastName: "LOPEZ RUIZ"
        }
      },
      {
        profileKey: "name-ambiguous",
        documentNumber: "name-ambiguous",
        fullName: "ANA AMBIGUA \u2014 ambiguous name",
        paramOverrides: {
          documentType: "",
          documentNumber: "",
          firstName: "ANA",
          lastName: "AMBIGUA"
        }
      },
      {
        documentNumber: MEXICO_ERROR_CURP,
        fullName: "404 \u2014 Record not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: { documentType: "CURP", documentNumber: MEXICO_ERROR_CURP }
      },
      {
        documentNumber: MEXICO_CEDULA_CURP_NO_LICENSE,
        fullName: "404 \u2014 Valid CURP, no license",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: { documentType: "CURP", documentNumber: MEXICO_CEDULA_CURP_NO_LICENSE }
      },
      {
        documentNumber: "90040401",
        fullName: "404 \u2014 License not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: { documentType: "CEDULA", documentNumber: "90040401" }
      },
      {
        profileKey: "name-not-found",
        documentNumber: "name-not-found",
        fullName: "404 \u2014 Name not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: {
          documentType: "",
          documentNumber: "",
          firstName: "ANA",
          lastName: "NOTFOUND"
        }
      },
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      MEXICO_CONFLICT_INVALID_DOCUMENT_TYPE
    ],
    defaultDocumentNumber: MEXICO_CEDULA_CURP,
    documentTypeByCode: {
      [MEXICO_CEDULA_PROFESIONAL_ENDPOINT_CODE]: "CURP"
    },
    showProfileMeta: false
  },
  [MEXICO_HEALTH_WORKER_ENDPOINT_CODE]: {
    profiles: [
      {
        documentNumber: MEXICO_CEDULA_CURP,
        fullName: "ANA LOPEZ RUIZ \u2014 CURP (one health license)",
        paramOverrides: { documentType: "CURP", documentNumber: MEXICO_CEDULA_CURP }
      },
      {
        documentNumber: MEXICO_CEDULA_CURP_NAME_FALLBACK,
        fullName: "ANA LOPEZ RUIZ \u2014 CURP (name fallback)",
        paramOverrides: { documentType: "CURP", documentNumber: MEXICO_CEDULA_CURP_NAME_FALLBACK }
      },
      {
        documentNumber: MEXICO_HEALTH_LICENSE,
        fullName: "ANA LOPEZ RUIZ \u2014 nursing license",
        paramOverrides: { documentType: "CEDULA", documentNumber: MEXICO_HEALTH_LICENSE }
      },
      {
        documentNumber: MEXICO_CEDULA_LICENSE,
        fullName: "404 \u2014 No health license",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: { documentType: "CEDULA", documentNumber: MEXICO_CEDULA_LICENSE }
      },
      {
        documentNumber: MEXICO_ERROR_CURP,
        fullName: "404 \u2014 Record not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: { documentType: "CURP", documentNumber: MEXICO_ERROR_CURP }
      },
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      MEXICO_CONFLICT_INVALID_DOCUMENT_TYPE
    ],
    defaultDocumentNumber: MEXICO_CEDULA_CURP,
    documentTypeByCode: {
      [MEXICO_HEALTH_WORKER_ENDPOINT_CODE]: "CURP"
    },
    showProfileMeta: false
  },
  [MEXICO_SIGED_CERTIFICATE_ENDPOINT_CODE]: {
    profiles: [
      {
        documentNumber: MEXICO_SIGED_FOLIO,
        folio: MEXICO_SIGED_FOLIO,
        fullName: "ANA LOPEZ RUIZ \u2014 folio",
        paramOverrides: { folio: MEXICO_SIGED_FOLIO, fullName: "", curp: "" }
      },
      {
        profileKey: "folio-name-match",
        documentNumber: MEXICO_SIGED_FOLIO,
        folio: MEXICO_SIGED_FOLIO,
        fullName: "Ana Lopez Ruiz \u2014 folio and name",
        paramOverrides: { folio: MEXICO_SIGED_FOLIO, fullName: "Ana Lopez Ruiz", curp: "" }
      },
      {
        profileKey: "folio-name-mismatch",
        documentNumber: MEXICO_SIGED_FOLIO,
        folio: MEXICO_SIGED_FOLIO,
        fullName: "409 \u2014 name_mismatch",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: { folio: MEXICO_SIGED_FOLIO, fullName: "Maria Perez", curp: "" }
      },
      {
        documentNumber: MEXICO_SIGED_FOLIO_NOT_FOUND,
        folio: MEXICO_SIGED_FOLIO_NOT_FOUND,
        fullName: "404 \u2014 Record not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: { folio: MEXICO_SIGED_FOLIO_NOT_FOUND, fullName: "", curp: "" }
      },
      {
        profileKey: "missing-folio",
        documentNumber: "missing-folio",
        fullName: "409 \u2014 folio is required",
        responseType: "error",
        expectedStatus: 409,
        paramOverrides: { folio: "", fullName: "", curp: "" }
      },
      {
        profileKey: "curp-match",
        documentNumber: MEXICO_CEDULA_CURP,
        fullName: "ANA LOPEZ RUIZ \u2014 CURP wins",
        paramOverrides: { folio: MEXICO_SIGED_FOLIO, fullName: "Maria Perez", curp: MEXICO_CEDULA_CURP }
      },
      {
        profileKey: "curp-not-found",
        documentNumber: MEXICO_ERROR_CURP,
        fullName: "404 \u2014 CURP not found",
        responseType: "error",
        expectedStatus: 404,
        paramOverrides: { folio: MEXICO_SIGED_FOLIO, fullName: "", curp: MEXICO_ERROR_CURP }
      }
    ],
    defaultDocumentNumber: MEXICO_SIGED_FOLIO,
    defaultFolio: MEXICO_SIGED_FOLIO,
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/panama.postman-sandbox.ts
var PANAMA_IDENTITY_ENDPOINT_CODE = "panama_api_identity_lookup";
var PANAMA_BUSINESS_ENDPOINT_CODE = "panama_api_business_lookup";
var PANAMA_HEALTH_WORKER_ENDPOINT_CODE = "panama_api_health_worker";
var PANAMA_PEP_ENDPOINT_CODE = "panama_api_pep";
var PANAMA_COMPANY_DEMO_RUC = "155703400-2-2021";
var PANAMA_COMPANY_DEMO_DV = "39";
var PANAMA_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var PANAMA_ERROR_CEDULA_404 = "9-0040-401";
var PANAMA_SANDBOX_PROFILES = [
  { documentNumber: "8-1000-0001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "8-1000-0002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "8-1000-0003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "8-1000-0004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "8-1000-0005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "8-1000-0006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "8-1000-0007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "8-1000-0008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "8-1000-0009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "8-1000-0010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var PANAMA_ERROR_PROFILE_404 = {
  profileKey: "404-not-found-cedula",
  documentNumber: PANAMA_ERROR_CEDULA_404,
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentNumber: PANAMA_ERROR_CEDULA_404,
    dateOfBirth: PANAMA_DEFAULT_DATE_OF_BIRTH
  }
};
var PANAMA_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "8-1000-0001",
    dateOfBirth: PANAMA_DEFAULT_DATE_OF_BIRTH
  }
});
var PANAMA_CONFLICT_INVALID_CEDULA = {
  profileKey: "409-invalid-cedula",
  documentNumber: "90040910",
  fullName: "409 \u2014 Invalid c\xE9dula format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: {
    documentNumber: "not-a-cedula",
    dateOfBirth: PANAMA_DEFAULT_DATE_OF_BIRTH
  }
};
var PANAMA_CONFLICT_MISSING_DATE_OF_BIRTH = {
  profileKey: "409-missing-dateOfBirth",
  documentNumber: "90040908",
  fullName: "409 \u2014 Missing dateOfBirth",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "", documentNumber: "8-1000-0001" }
};
var PANAMA_CONFLICT_INVALID_DATE_OF_BIRTH = {
  profileKey: "409-invalid-dateOfBirth",
  documentNumber: "90040909",
  fullName: "409 \u2014 Invalid dateOfBirth format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "not-a-date", documentNumber: "8-1000-0001" }
};
var PANAMA_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: PANAMA_COMPANY_DEMO_RUC,
    fullName: "MATA ENTERPRISES, S.A. \u2014 demo RUC",
    paramOverrides: {
      documentType: "RUC",
      documentNumber: PANAMA_COMPANY_DEMO_RUC,
      dv: PANAMA_COMPANY_DEMO_DV
    }
  },
  ...Array.from({ length: 10 }, (_, index) => {
    const embedId = 10000001 + index;
    const ruc = `${embedId}-2-2021`;
    const dv = String(embedId % 100).padStart(2, "0");
    return {
      documentNumber: ruc,
      fullName: `VERIFIK SANDBOX PANAMA ${String(index + 1).padStart(2, "0")} \u2014 RUC`,
      paramOverrides: {
        documentType: "RUC",
        documentNumber: ruc,
        dv
      }
    };
  })
];
var PANAMA_COMPANY_ERROR_PROFILE_404 = {
  profileKey: "404-panama-company",
  documentNumber: "90040401-2-2021",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "RUC",
    documentNumber: "90040401-2-2021",
    dv: "01"
  }
};
var PANAMA_COMPANY_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: PANAMA_COMPANY_DEMO_RUC,
    dv: PANAMA_COMPANY_DEMO_DV
  }
});
var PANAMA_POSTMAN_SANDBOX_BY_CODE = {
  [PANAMA_IDENTITY_ENDPOINT_CODE]: {
    profiles: [
      ...PANAMA_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      PANAMA_CONFLICT_INVALID_DOCUMENT_TYPE,
      PANAMA_CONFLICT_INVALID_CEDULA,
      PANAMA_CONFLICT_MISSING_DATE_OF_BIRTH,
      PANAMA_CONFLICT_INVALID_DATE_OF_BIRTH,
      PANAMA_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "8-1000-0001",
    defaultDateOfBirth: PANAMA_DEFAULT_DATE_OF_BIRTH,
    documentTypeByCode: {
      [PANAMA_IDENTITY_ENDPOINT_CODE]: "CCPA"
    },
    showProfileMeta: false
  },
  [PANAMA_BUSINESS_ENDPOINT_CODE]: {
    profiles: [
      ...PANAMA_COMPANY_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      PANAMA_COMPANY_CONFLICT_INVALID_DOCUMENT_TYPE,
      PANAMA_COMPANY_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: PANAMA_COMPANY_DEMO_RUC,
    defaultDv: PANAMA_COMPANY_DEMO_DV,
    documentTypeByCode: {
      [PANAMA_BUSINESS_ENDPOINT_CODE]: "RUC"
    },
    showProfileMeta: false
  },
  [PANAMA_HEALTH_WORKER_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "8-224-2444",
        fullName: "LOURDES N SUAREZ \u2014 M\xE9dico Especialista I (MINSA)",
        paramOverrides: {
          documentType: "CEDULA",
          documentNumber: "8-224-2444"
        }
      },
      {
        documentNumber: "8-222-1461",
        fullName: "CARLOS BRANDARIZ \u2014 Odont\xF3logo I (MINSA)",
        paramOverrides: {
          documentType: "CEDULA",
          documentNumber: "8-222-1461"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "8-224-2444",
    documentTypeByCode: {
      [PANAMA_HEALTH_WORKER_ENDPOINT_CODE]: "CEDULA"
    },
    showProfileMeta: false
  },
  [PANAMA_PEP_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "8-204-1062",
        fullName: "LAURENTINO CORTIZO COHEN \u2014 PEP Activo / Poder Ejecutivo",
        paramOverrides: {
          documentType: "CEDULA",
          documentNumber: "8-204-1062",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "8-161-172",
        fullName: "BENICIO ENACIO ROBINSON \u2014 Diputado Asamblea Nacional",
        paramOverrides: {
          documentType: "CEDULA",
          documentNumber: "8-161-172",
          includeFormer: "true"
        }
      },
      {
        documentNumber: "8-712-901",
        fullName: "MARIA DEL CARMEN RIOS \u2014 Limpio / No PEP",
        paramOverrides: {
          documentType: "CEDULA",
          documentNumber: "8-712-901",
          includeFormer: "true"
        }
      }
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "8-204-1062",
    documentTypeByCode: {
      [PANAMA_PEP_ENDPOINT_CODE]: "CEDULA"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/paraguay.postman-sandbox.ts
var PARAGUAY_IDENTITY_ENDPOINT_CODE = "paraguay_api_identity_lookup";
var PARAGUAY_VEHICLE_ENDPOINT_CODE = "paraguay_api_vehicle";
var PARAGUAY_BUSINESS_ENDPOINT_CODE = "paraguay_api_business_lookup";
var PARAGUAY_COMPANY_DEMO_RUC = "80033331";
var PARAGUAY_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var PARAGUAY_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: PARAGUAY_COMPANY_DEMO_RUC,
    fullName: "CONDOMINIO MANUEL ADOLFO FERREIRA \u2014 demo RUC",
    paramOverrides: {
      documentType: "RUC",
      documentNumber: PARAGUAY_COMPANY_DEMO_RUC
    }
  },
  ...PARAGUAY_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
    fullName: `${profile.fullName?.replace(" \u2014 valid", "")} \u2014 empresa`,
    paramOverrides: {
      documentType: "RUC",
      documentNumber: profile.documentNumber
    }
  }))
];
var PARAGUAY_POSTMAN_SANDBOX_BY_CODE = {
  [PARAGUAY_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(PARAGUAY_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER]
    }),
    defaultDocumentNumber: "10000001",
    showProfileMeta: false
  },
  [PARAGUAY_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [PARAGUAY_BUSINESS_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(PARAGUAY_COMPANY_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE
      ]
    }),
    defaultDocumentNumber: PARAGUAY_COMPANY_DEMO_RUC,
    documentTypeByCode: {
      [PARAGUAY_BUSINESS_ENDPOINT_CODE]: "RUC"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/uruguay.postman-sandbox.ts
var URUGUAY_IDENTITY_ENDPOINT_CODE = "uruguay_api_identity_lookup";
var URUGUAY_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var URUGUAY_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var URUGUAY_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001",
    dateOfBirth: URUGUAY_DEFAULT_DATE_OF_BIRTH
  }
});
var URUGUAY_CONFLICT_MISSING_DATE_OF_BIRTH = {
  profileKey: "409-missing-dateOfBirth",
  documentNumber: "90040908",
  fullName: "409 \u2014 Missing dateOfBirth",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "", documentNumber: "10000001" }
};
var URUGUAY_CONFLICT_INVALID_DATE_OF_BIRTH = {
  profileKey: "409-invalid-dateOfBirth",
  documentNumber: "90040909",
  fullName: "409 \u2014 Invalid dateOfBirth format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "not-a-date", documentNumber: "10000001" }
};
var URUGUAY_POSTMAN_SANDBOX_BY_CODE = {
  [URUGUAY_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(URUGUAY_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        URUGUAY_CONFLICT_INVALID_DOCUMENT_TYPE,
        URUGUAY_CONFLICT_MISSING_DATE_OF_BIRTH,
        URUGUAY_CONFLICT_INVALID_DATE_OF_BIRTH
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultDateOfBirth: URUGUAY_DEFAULT_DATE_OF_BIRTH,
    documentTypeByCode: {
      [URUGUAY_IDENTITY_ENDPOINT_CODE]: "CCUY"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/peru.postman-sandbox.ts
var PERU_V3_IDENTITY_ENDPOINT_CODE = "peru_identity_lookup_v3";
var PERU_SOAT_VEHICLE_ENDPOINT_CODE = "peru_api_vehicle_soat";
var PERU_VEHICLE_ENDPOINT_CODE = "peru_api_vehicle";
var PERU_VEHICLE_V3_ENDPOINT_CODE = "peru_api_vehicle_v3";
var PERU_SETARE_AREQUIPA_ENDPOINT_CODE = "peru_api_vehicle_setare_arequipa";
var PERU_CITV_ENDPOINT_CODE = "peru_api_vehicle_citv";
var PERU_SAT_CAPTURA_ENDPOINT_CODE = "peru_api_vehicle_sat_captura";
var PERU_COMPANY_V3_ENDPOINT_CODE = "peru_api_company_lookup_v3";
var PERU_CE_FOREIGNER_ENDPOINT_CODE = "peru_api_identity_ce_foreigner_id";
var PERU_IDENTITY_EXTRA_V3_ENDPOINT_CODE = "peru_identity_extra_lookup_v3";
var PERU_DRIVER_LICENSE_ENDPOINT_CODE = "peru_api_driver_license_lookup";
var PERU_PEP_ENDPOINT_CODE = "peru_api_pep";
var PERU_COMPANY_DEMO_RUC = "20605980008";
var PERU_CE_DEFAULT_DATE_OF_BIRTH = "15/03/1990";
var PERU_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var PERU_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001"
  }
});
var PERU_COMPANY_SANDBOX_PROFILES = [
  {
    documentNumber: PERU_COMPANY_DEMO_RUC,
    fullName: "MERCADOLIBRE PERU S.R.L. \u2014 demo RUC",
    paramOverrides: {
      documentType: "RUC",
      documentNumber: PERU_COMPANY_DEMO_RUC
    }
  },
  ...PERU_SANDBOX_PROFILES.map((profile, index) => ({
    documentNumber: `206${String(10000001 + index).padStart(8, "0")}`,
    fullName: `${profile.fullName?.replace(" \u2014 valid", "")} \u2014 empresa`,
    paramOverrides: {
      documentType: "RUC",
      documentNumber: `206${String(10000001 + index).padStart(8, "0")}`
    }
  }))
];
var PERU_COMPANY_ERROR_PROFILE_404 = {
  documentNumber: "20690040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "RUC",
    documentNumber: "20690040401"
  }
};
var PERU_CE_SANDBOX_PROFILES = PERU_SANDBOX_PROFILES.map((profile) => __spreadProps(__spreadValues({}, profile), {
  paramOverrides: {
    documentNumber: profile.documentNumber,
    dateOfBirth: PERU_CE_DEFAULT_DATE_OF_BIRTH
  }
}));
var PERU_CE_CONFLICT_MISSING_DATE_OF_BIRTH = {
  profileKey: "409-missing-dateOfBirth",
  documentNumber: "90040908",
  fullName: "409 \u2014 Missing dateOfBirth",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { dateOfBirth: "", documentNumber: "10000001" }
};
var PERU_POSTMAN_SANDBOX_BY_CODE = {
  [PERU_V3_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(PERU_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER, PERU_CONFLICT_INVALID_DOCUMENT_TYPE]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [PERU_V3_IDENTITY_ENDPOINT_CODE]: "DNI"
    },
    showProfileMeta: false
  },
  [PERU_SOAT_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [PERU_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [PERU_VEHICLE_V3_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [PERU_SETARE_AREQUIPA_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [PERU_CITV_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [PERU_SAT_CAPTURA_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [PERU_COMPANY_V3_ENDPOINT_CODE]: {
    profiles: [
      ...PERU_COMPANY_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      PERU_CONFLICT_INVALID_DOCUMENT_TYPE,
      PERU_COMPANY_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: PERU_COMPANY_DEMO_RUC,
    documentTypeByCode: {
      [PERU_COMPANY_V3_ENDPOINT_CODE]: "RUC"
    },
    showProfileMeta: false
  },
  [PERU_CE_FOREIGNER_ENDPOINT_CODE]: {
    profiles: [
      ...PERU_CE_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      PERU_CE_CONFLICT_MISSING_DATE_OF_BIRTH
    ],
    defaultDocumentNumber: "10000001",
    defaultDateOfBirth: PERU_CE_DEFAULT_DATE_OF_BIRTH,
    showProfileMeta: false
  },
  [PERU_IDENTITY_EXTRA_V3_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(PERU_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER, PERU_CONFLICT_INVALID_DOCUMENT_TYPE]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [PERU_IDENTITY_EXTRA_V3_ENDPOINT_CODE]: "DNI"
    },
    showProfileMeta: false
  },
  [PERU_DRIVER_LICENSE_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(PERU_SANDBOX_PROFILES, {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER, PERU_CONFLICT_INVALID_DOCUMENT_TYPE]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [PERU_DRIVER_LICENSE_ENDPOINT_CODE]: "DNI"
    },
    showProfileMeta: false
  },
  [PERU_PEP_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles([
      {
        documentNumber: "06256217",
        fullName: "DINA ERCILIA BOLUARTE ZEGARRA \u2014 PEP (Cat. a)",
        paramOverrides: {
          documentType: "DNI",
          documentNumber: "06256217",
          includeFormer: "true"
        }
      },
      ...PERU_SANDBOX_PROFILES
    ], {
      conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER, PERU_CONFLICT_INVALID_DOCUMENT_TYPE]
    }),
    defaultDocumentNumber: "10000001",
    documentTypeByCode: {
      [PERU_PEP_ENDPOINT_CODE]: "DNI"
    },
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/spain.postman-sandbox.ts
var SPAIN_IDENTITY_ENDPOINT_CODE = "spain_api_identity_lookup";
var SPAIN_COMPANY_ENDPOINT_CODE = "spain_api_company_lookup";
var SPAIN_VEHICLE_ENDPOINT_CODE = "spain_api_vehicle_lookup";
var SPAIN_TAX_ID_VALIDATE_ENDPOINT_CODE = "spain_api_tax_id_validate";
var SPAIN_DEFAULT_EXPIRATION_DATE = "17/07/2026";
var SPAIN_SANDBOX_PROFILES = [
  { documentNumber: "10000001", fullName: "MARIA ELENA LOPEZ GARCIA \u2014 valid" },
  { documentNumber: "10000002", fullName: "JOSE ANTONIO PEREZ RODRIGUEZ \u2014 valid" },
  { documentNumber: "10000003", fullName: "CARLA ISABEL MARTINEZ FERNANDEZ \u2014 valid" },
  { documentNumber: "10000004", fullName: "LUIS ALBERTO GONZALEZ HERRERA \u2014 valid" },
  { documentNumber: "10000005", fullName: "ANA SOFIA RAMIREZ TORRES \u2014 valid" },
  { documentNumber: "10000006", fullName: "DIEGO ALEJANDRO SILVA MENDOZA \u2014 valid" },
  { documentNumber: "10000007", fullName: "VALENTINA ANDREA CASTRO VARGAS \u2014 valid" },
  { documentNumber: "10000008", fullName: "RICARDO JOSE MORALES SUAREZ \u2014 valid" },
  { documentNumber: "10000009", fullName: "PATRICIA CAROLINA DIAZ REYES \u2014 valid" },
  { documentNumber: "10000010", fullName: "FERNANDO MIGUEL ROJAS DELGADO \u2014 valid" }
];
var SPAIN_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "10000001",
    expirationDate: SPAIN_DEFAULT_EXPIRATION_DATE
  }
});
var SPAIN_CONFLICT_MISSING_EXPIRATION_DATE = {
  profileKey: "409-missing-expirationDate",
  documentNumber: "90040911",
  fullName: "409 \u2014 Missing expirationDate",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { expirationDate: "", documentNumber: "10000001" }
};
var SPAIN_CONFLICT_INVALID_EXPIRATION_DATE = {
  profileKey: "409-invalid-expirationDate",
  documentNumber: "90040912",
  fullName: "409 \u2014 Invalid expirationDate format",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: { expirationDate: "not-a-date", documentNumber: "10000001" }
};
var SPAIN_COMPANY_SANDBOX_PROFILES = Array.from({ length: 10 }, (_, index) => {
  const nif = `B${String(10000001 + index).padStart(8, "0")}`;
  return {
    documentNumber: nif,
    fullName: `VERIFIK SANDBOX ESPANA ${String(index + 1).padStart(2, "0")} \u2014 NIF`,
    paramOverrides: {
      documentType: "NIF",
      documentNumber: nif
    }
  };
});
var SPAIN_COMPANY_ERROR_PROFILE_404 = {
  documentNumber: "B90040401",
  fullName: "404 \u2014 Record not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentType: "NIF",
    documentNumber: "B90040401"
  }
};
var SPAIN_COMPANY_CONFLICT_INVALID_DOCUMENT_TYPE = __spreadProps(__spreadValues({}, SANDBOX_CONFLICT_INVALID_DOCUMENT_TYPE), {
  paramOverrides: {
    documentType: "INVALID",
    documentNumber: "B10000001"
  }
});
var SPAIN_TAX_ID_SUCCESS_PROFILE = {
  profileKey: "spain-tax-id-telefonica",
  documentNumber: "A28015865",
  fullName: "TELEFONICA SA \u2014 CIF Valid",
  responseType: "success",
  expectedStatus: 200,
  paramOverrides: {
    documentNumber: "A28015865"
  }
};
var SPAIN_TAX_ID_ERROR_PROFILE_404 = {
  profileKey: "spain-tax-id-404-not-found",
  documentNumber: "999999999",
  fullName: "404 \u2014 Tax ID not found",
  responseType: "error",
  expectedStatus: 404,
  paramOverrides: {
    documentNumber: "999999999"
  }
};
var SPAIN_TAX_ID_CONFLICT_MISSING_DOCUMENT_NUMBER = {
  profileKey: "spain-tax-id-409-missing-params",
  documentNumber: "90040901",
  fullName: "409 \u2014 Missing documentNumber",
  responseType: "error",
  expectedStatus: 409,
  paramOverrides: {
    documentNumber: ""
  }
};
var SPAIN_POSTMAN_SANDBOX_BY_CODE = {
  [SPAIN_IDENTITY_ENDPOINT_CODE]: {
    profiles: appendSandboxResponseProfiles(SPAIN_SANDBOX_PROFILES, {
      conflictProfiles: [
        SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
        SPAIN_CONFLICT_INVALID_DOCUMENT_TYPE,
        SPAIN_CONFLICT_MISSING_EXPIRATION_DATE,
        SPAIN_CONFLICT_INVALID_EXPIRATION_DATE
      ]
    }),
    defaultDocumentNumber: "10000001",
    defaultExpirationDate: SPAIN_DEFAULT_EXPIRATION_DATE,
    documentTypeByCode: {
      [SPAIN_IDENTITY_ENDPOINT_CODE]: "DNIES"
    },
    showProfileMeta: false
  },
  [SPAIN_COMPANY_ENDPOINT_CODE]: {
    profiles: [
      ...SPAIN_COMPANY_SANDBOX_PROFILES,
      SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER,
      SPAIN_COMPANY_CONFLICT_INVALID_DOCUMENT_TYPE,
      SPAIN_COMPANY_ERROR_PROFILE_404
    ],
    defaultDocumentNumber: "B10000001",
    documentTypeByCode: {
      [SPAIN_COMPANY_ENDPOINT_CODE]: "NIF"
    },
    showProfileMeta: false
  },
  [SPAIN_VEHICLE_ENDPOINT_CODE]: {
    profiles: appendVehiclePlateSandboxProfiles(),
    defaultDocumentNumber: SANDBOX_DEFAULT_PLATE,
    defaultPlate: SANDBOX_DEFAULT_PLATE,
    showProfileMeta: false
  },
  [SPAIN_TAX_ID_VALIDATE_ENDPOINT_CODE]: {
    profiles: [
      SPAIN_TAX_ID_SUCCESS_PROFILE,
      SPAIN_TAX_ID_ERROR_PROFILE_404,
      SPAIN_TAX_ID_CONFLICT_MISSING_DOCUMENT_NUMBER
    ],
    defaultDocumentNumber: "A28015865",
    showProfileMeta: false
  }
};

// src/app/modules/postman/sandbox/countries/venezuela.postman-sandbox.ts
var VENEZUELA_CEDULA_ENDPOINT_CODE = "venezuela_api_identity_lookup";
var VENEZUELA_FOREIGNER_ENDPOINT_CODE = "venezuela_foreigner_api";
var VENEZUELA_SANDBOX_PROFILES = [
  {
    documentNumber: "10000001",
    fullName: "MARIA ELENA LOPEZ GARCIA",
    gender: "F",
    birthDate: "1990-03-15"
  },
  {
    documentNumber: "10000002",
    fullName: "JOSE ANTONIO PEREZ RODRIGUEZ",
    gender: "M",
    birthDate: "1985-07-22"
  },
  {
    documentNumber: "10000003",
    fullName: "CARLA ISABEL MARTINEZ FERNANDEZ",
    gender: "F",
    birthDate: "1992-11-08"
  },
  {
    documentNumber: "10000004",
    fullName: "LUIS ALBERTO GONZALEZ HERRERA",
    gender: "M",
    birthDate: "1988-01-30"
  },
  {
    documentNumber: "10000005",
    fullName: "ANA SOFIA RAMIREZ TORRES",
    gender: "F",
    birthDate: "1995-05-12"
  },
  {
    documentNumber: "10000006",
    fullName: "DIEGO ALEJANDRO SILVA MENDOZA",
    gender: "M",
    birthDate: "1983-09-04"
  },
  {
    documentNumber: "10000007",
    fullName: "VALENTINA ANDREA CASTRO VARGAS",
    gender: "F",
    birthDate: "1998-12-19"
  },
  {
    documentNumber: "10000008",
    fullName: "RICARDO JOSE MORALES SUAREZ",
    gender: "M",
    birthDate: "1979-06-27"
  },
  {
    documentNumber: "10000009",
    fullName: "PATRICIA CAROLINA DIAZ REYES",
    gender: "F",
    birthDate: "1991-04-03"
  },
  {
    documentNumber: "10000010",
    fullName: "FERNANDO MIGUEL ROJAS DELGADO",
    gender: "M",
    birthDate: "1987-08-14"
  }
];
var buildVenezuelaConfig = (documentTypeByCode, showProfileMeta = true, options = {}) => ({
  profiles: appendSandboxResponseProfiles(VENEZUELA_SANDBOX_PROFILES, {
    include500: options.include500,
    conflictProfiles: options.conflictProfiles
  }),
  defaultDocumentNumber: "10000001",
  documentTypeByCode,
  showProfileMeta
});
var VENEZUELA_POSTMAN_SANDBOX_BY_CODE = {
  [VENEZUELA_CEDULA_ENDPOINT_CODE]: buildVenezuelaConfig({
    [VENEZUELA_CEDULA_ENDPOINT_CODE]: "CCVE"
  }, true, { include500: true, conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER] }),
  [VENEZUELA_FOREIGNER_ENDPOINT_CODE]: buildVenezuelaConfig({
    [VENEZUELA_FOREIGNER_ENDPOINT_CODE]: "CEVE"
  }, false, { conflictProfiles: [SANDBOX_CONFLICT_MISSING_DOCUMENT_NUMBER] })
};

// src/app/modules/postman/sandbox/postman-sandbox.registry.ts
var POSTMAN_SANDBOX_BY_ENDPOINT_CODE = __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, VENEZUELA_POSTMAN_SANDBOX_BY_CODE), COLOMBIA_POSTMAN_SANDBOX_BY_CODE), ARGENTINA_POSTMAN_SANDBOX_BY_CODE), CHILE_POSTMAN_SANDBOX_BY_CODE), ECUADOR_POSTMAN_SANDBOX_BY_CODE), COSTA_RICA_POSTMAN_SANDBOX_BY_CODE), GUATEMALA_POSTMAN_SANDBOX_BY_CODE), HONDURAS_POSTMAN_SANDBOX_BY_CODE), PARAGUAY_POSTMAN_SANDBOX_BY_CODE), MEXICO_POSTMAN_SANDBOX_BY_CODE), EL_SALVADOR_POSTMAN_SANDBOX_BY_CODE), BRAZIL_POSTMAN_SANDBOX_BY_CODE), BOLIVIA_POSTMAN_SANDBOX_BY_CODE), PANAMA_POSTMAN_SANDBOX_BY_CODE), URUGUAY_POSTMAN_SANDBOX_BY_CODE), PERU_POSTMAN_SANDBOX_BY_CODE), SPAIN_POSTMAN_SANDBOX_BY_CODE), CANADA_POSTMAN_SANDBOX_BY_CODE), DOMINICAN_REPUBLIC_POSTMAN_SANDBOX_BY_CODE), USA_POSTMAN_SANDBOX_BY_CODE), INDIA_POSTMAN_SANDBOX_BY_CODE), WORLD_POSTMAN_SANDBOX_BY_CODE), UTILITIES_POSTMAN_SANDBOX_BY_CODE);

// src/app/modules/postman/sandbox/postman-sandbox.util.ts
var DEFAULT_POSTMAN_SANDBOX_I18N_KEY = "sandboxProfiles";
var getPostmanSandboxConfig = (code) => {
  if (!code) {
    return null;
  }
  return POSTMAN_SANDBOX_BY_ENDPOINT_CODE[code] ?? null;
};
var isPostmanSandboxEndpoint = (code) => !!getPostmanSandboxConfig(code);
var getPostmanSandboxProfiles = (code) => getPostmanSandboxConfig(code)?.profiles ?? [];
var findMatchingPostmanSandboxProfile = (code, params) => {
  const profiles = getPostmanSandboxProfiles(code);
  return profiles.find((profile) => matchesPostmanSandboxProfile(profile, params)) ?? null;
};
var getPostmanSandboxProfilePickerValue = (code, params) => {
  const profile = findMatchingPostmanSandboxProfile(code, params);
  return profile ? getPostmanSandboxProfileKey(profile) : "";
};
var getPostmanSandboxI18nKey = (code) => getPostmanSandboxConfig(code)?.i18nKey ?? DEFAULT_POSTMAN_SANDBOX_I18N_KEY;
var getPostmanSandboxShowProfileMeta = (code) => getPostmanSandboxConfig(code)?.showProfileMeta ?? true;
var getPostmanSandboxDefaultDocumentType = (code) => {
  if (!code) {
    return null;
  }
  return getPostmanSandboxConfig(code)?.documentTypeByCode?.[code] ?? null;
};
var applySandboxParamValue = (params, key, value) => {
  if (!value) {
    return;
  }
  const param = params.find((p) => p.key === key);
  if (param && !param.value?.trim()) {
    param.value = value;
  }
};
var applyPostmanSandboxParamDefaults = (endpoint, documentNumber) => {
  const config = getPostmanSandboxConfig(endpoint.code);
  if (!config?.profiles.length || !endpoint.params?.length) {
    return;
  }
  const docNumberParam = endpoint.params.find((p) => p.key === "documentNumber");
  const processNumberParam = endpoint.params.find((p) => p.key === "processNumber");
  const plateParam = endpoint.params.find((p) => p.key === "plate");
  const vinParam = endpoint.params.find((p) => p.key === "vin");
  const codeFasecoldaParam = endpoint.params.find((p) => p.key === "codeFasecolda");
  const businessParam = endpoint.params.find((p) => p.key === "business");
  const fullNameParam = endpoint.params.find((p) => p.key === "fullName");
  const folioParam = endpoint.params.find((p) => p.key === "folio");
  if (folioParam && !docNumberParam && !processNumberParam && !plateParam && !vinParam) {
    if (folioParam.value?.trim()) {
      return;
    }
    const resolvedFolio = documentNumber ?? config.defaultFolio ?? config.defaultDocumentNumber;
    folioParam.value = resolvedFolio;
    const profile2 = config.profiles.find((p) => p.folio === resolvedFolio || p.paramOverrides?.folio === resolvedFolio || p.documentNumber === resolvedFolio) ?? config.profiles[0];
    applySandboxParamValue(endpoint.params, "fullName", profile2?.paramOverrides?.fullName);
    applySandboxParamValue(endpoint.params, "curp", profile2?.paramOverrides?.curp);
    return;
  }
  if (businessParam && !docNumberParam && !processNumberParam && !plateParam && !vinParam) {
    if (businessParam.value?.trim()) {
      return;
    }
    businessParam.value = config.defaultBusiness ?? config.defaultDocumentNumber;
    applySandboxParamValue(endpoint.params, "province", config.defaultProvince);
    return;
  }
  if (fullNameParam && !docNumberParam && !processNumberParam && !plateParam && !vinParam) {
    if (fullNameParam.value?.trim()) {
      return;
    }
    const resolvedKey = documentNumber ?? config.defaultDocumentNumber;
    const profile2 = config.profiles.find((p) => p.documentNumber === resolvedKey) ?? config.profiles[0];
    fullNameParam.value = profile2?.paramOverrides?.fullName ?? profile2?.fullName ?? "";
    return;
  }
  if (codeFasecoldaParam && !docNumberParam && !processNumberParam && !plateParam && !vinParam) {
    if (codeFasecoldaParam.value?.trim()) {
      return;
    }
    const resolvedCode = documentNumber ?? config.defaultCodeFasecolda ?? config.defaultDocumentNumber;
    codeFasecoldaParam.value = resolvedCode;
    return;
  }
  if (vinParam && !docNumberParam && !processNumberParam && !plateParam) {
    if (vinParam.value?.trim()) {
      return;
    }
    const resolvedVin = documentNumber ?? config.defaultVin ?? config.defaultDocumentNumber;
    vinParam.value = resolvedVin;
    return;
  }
  if (plateParam && !docNumberParam && !processNumberParam) {
    if (plateParam.value?.trim()) {
      return;
    }
    const resolvedPlate = documentNumber ?? config.defaultPlate ?? config.defaultDocumentNumber;
    plateParam.value = resolvedPlate;
    applySandboxParamValue(endpoint.params, "state", config.defaultState);
    const policyNumberParam = endpoint.params.find((p) => p.key === "policyNumber");
    if (policyNumberParam && !policyNumberParam.value?.trim()) {
      const profile2 = config.profiles.find((p) => p.paramOverrides?.plate === resolvedPlate || p.plate === resolvedPlate || p.documentNumber === resolvedPlate) ?? config.profiles.find((profile3) => profile3.responseType !== "error") ?? config.profiles[0];
      applySandboxParamValue(endpoint.params, "policyNumber", profile2?.paramOverrides?.policyNumber);
    }
    applySandboxParamValue(endpoint.params, "permitNumber", config.profiles.find((p) => p.paramOverrides?.plate === resolvedPlate || p.plate === resolvedPlate || p.documentNumber === resolvedPlate)?.paramOverrides?.permitNumber ?? config.defaultPermitNumber);
    return;
  }
  if (processNumberParam && !docNumberParam) {
    if (processNumberParam.value?.trim()) {
      return;
    }
    const resolvedProcessNumber = documentNumber ?? config.defaultProcessNumber ?? config.defaultDocumentNumber;
    processNumberParam.value = resolvedProcessNumber;
    return;
  }
  if (!docNumberParam) {
    const allParamsEmpty = endpoint.params.every((param) => !param.value?.trim());
    if (!allParamsEmpty) {
      return;
    }
    const firstSuccessProfile = config.profiles.find((profile2) => profile2.responseType !== "error") ?? config.profiles[0];
    if (firstSuccessProfile?.paramOverrides) {
      Object.entries(firstSuccessProfile.paramOverrides).forEach(([key, value]) => {
        applySandboxParamValue(endpoint.params, key, value);
      });
    }
    return;
  }
  if (docNumberParam.value?.trim()) {
    return;
  }
  const resolvedDocumentNumber = documentNumber ?? config.defaultDocumentNumber;
  docNumberParam.value = resolvedDocumentNumber;
  const profile = config.profiles.find((p) => p.documentNumber === resolvedDocumentNumber) ?? config.profiles[0];
  const defaultDocumentType = getPostmanSandboxDefaultDocumentType(endpoint.code);
  applySandboxParamValue(endpoint.params, "documentType", defaultDocumentType ?? void 0);
  applySandboxParamValue(endpoint.params, "expeditionDate", profile?.expeditionDate ?? config.defaultExpeditionDate);
  applySandboxParamValue(endpoint.params, "city", config.defaultCity);
  applySandboxParamValue(endpoint.params, "quality", config.defaultQuality);
  applySandboxParamValue(endpoint.params, "dateOfBirth", config.defaultDateOfBirth);
  applySandboxParamValue(endpoint.params, "date", config.defaultDate);
  applySandboxParamValue(endpoint.params, "category", config.defaultCategory);
  applySandboxParamValue(endpoint.params, "firstSurname", config.defaultFirstSurname);
  applySandboxParamValue(endpoint.params, "serialNumber", config.defaultSerialNumber);
  applySandboxParamValue(endpoint.params, "lastName", profile?.paramOverrides?.lastName ?? config.defaultLastName);
  applySandboxParamValue(endpoint.params, "firstName", profile?.paramOverrides?.firstName);
  applySandboxParamValue(endpoint.params, "dv", profile?.paramOverrides?.dv ?? config.defaultDv);
  applySandboxParamValue(endpoint.params, "expirationDate", config.defaultExpirationDate);
  applySandboxParamValue(endpoint.params, "plate", profile?.plate ?? config.defaultPlate);
};

// src/app/modules/postman/postman-endpoint-detail.cache.ts
var POSTMAN_ENDPOINT_DETAIL_CACHE_KEY = "smartAgent_postmanEndpointDetails_v3";
var POSTMAN_ENDPOINT_DETAIL_CACHE_LIMIT = 20;
var POSTMAN_ENDPOINT_DETAIL_CACHE_TTL_MS = 30 * 60 * 1e3;
var memoryByStorage = /* @__PURE__ */ new WeakMap();
var sessionStorageOrNull = () => {
  try {
    return typeof sessionStorage === "undefined" ? null : sessionStorage;
  } catch {
    return null;
  }
};
var pruneExpired = (entries, now, ttlMs) => entries.filter((entry) => now - entry.savedAt <= ttlMs);
var featureAliases = (key, feature) => {
  const row = feature && typeof feature === "object" ? feature : {};
  return [...new Set([key, String(row.code || ""), String(row._id || "")].filter(Boolean))];
};
var entryMatchesKey = (entry, key) => featureAliases(entry.key, entry.feature).includes(key);
var readPayload = (storage) => {
  const cached = memoryByStorage.get(storage);
  if (cached)
    return cached;
  try {
    const raw = storage.getItem(POSTMAN_ENDPOINT_DETAIL_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    const entries = parsed?.v === 3 && Array.isArray(parsed.entries) ? parsed.entries : [];
    memoryByStorage.set(storage, entries);
    return entries;
  } catch {
    memoryByStorage.set(storage, []);
    return [];
  }
};
var persist = (storage, entries) => {
  memoryByStorage.set(storage, entries);
  try {
    storage.setItem(POSTMAN_ENDPOINT_DETAIL_CACHE_KEY, JSON.stringify({ v: 3, entries }));
  } catch {
  }
};
var createPostmanEndpointDetailCache = (options) => {
  const storage = options?.storage === void 0 ? sessionStorageOrNull() : options.storage;
  const now = options?.now ?? Date.now;
  const limit = options?.limit ?? POSTMAN_ENDPOINT_DETAIL_CACHE_LIMIT;
  const ttlMs = options?.ttlMs ?? POSTMAN_ENDPOINT_DETAIL_CACHE_TTL_MS;
  return {
    get: (key) => {
      if (!storage || !key)
        return null;
      const fresh = pruneExpired(readPayload(storage), now(), ttlMs);
      const index = fresh.findIndex((entry2) => entryMatchesKey(entry2, key));
      if (index < 0) {
        persist(storage, fresh);
        return null;
      }
      const [entry] = fresh.splice(index, 1);
      fresh.unshift(entry);
      persist(storage, fresh);
      return entry.feature;
    },
    set: (key, feature) => {
      if (!storage || !key || feature == null)
        return;
      const aliases = featureAliases(key, feature);
      const fresh = pruneExpired(readPayload(storage), now(), ttlMs).filter((entry) => !aliases.some((alias) => entryMatchesKey(entry, alias)));
      fresh.unshift({ key: aliases[0], savedAt: now(), feature });
      persist(storage, fresh.slice(0, limit));
    },
    clear: () => {
      if (!storage)
        return;
      memoryByStorage.delete(storage);
      try {
        storage.removeItem(POSTMAN_ENDPOINT_DETAIL_CACHE_KEY);
      } catch {
      }
    }
  };
};
var postmanEndpointDetailCache = createPostmanEndpointDetailCache();

// src/app/modules/postman/postman.service.ts
var PINNED_FOLDER_NAME = "__pinned";
var PostmanService = class _PostmanService {
  setExplorerMode(mode) {
    const prev = this.explorerMode();
    this.explorerMode.set(mode);
    if (mode !== "smartcheck") {
      const currentSelected = this.selectedEndpoint();
      if (currentSelected && !endpointMatchesExplorerMode(currentSelected, mode)) {
        this.selectedEndpoint.set(null);
      }
      this.selectedCountry.set(WORLD_CATALOG_COUNTRY);
      this.loadFeaturesForCountries([WORLD_CATALOG_COUNTRY]);
      return;
    }
    if (prev !== "smartcheck" && this.selectedCountry() === WORLD_CATALOG_COUNTRY) {
      this.selectedCountry.set(DEFAULT_POSTMAN_COUNTRY);
      this.loadFeaturesForCountries(catalogCountryScope(DEFAULT_POSTMAN_COUNTRY));
    }
  }
  setCategoryFilter(categories) {
    this.categoryFilter.set(categories?.length ? [...categories] : null);
  }
  clearCategoryFilter() {
    this.categoryFilter.set(null);
  }
  constructor(_httpClient) {
    this._httpClient = _httpClient;
    this._sessionService = inject(SessionService);
    this._userService = inject(UserService);
    this._authService = inject(AuthService);
    this._agentWalletService = inject(AgentWalletService);
    this._accountEnv = inject(AccountEnvironmentService);
    this._transloco = inject(TranslocoService);
    this.endpoints = signal(API_ENDPOINTS);
    this.explorerMode = signal("smartcheck");
    this.categoryFilter = signal(null);
    this.visibleEndpoints = computed(() => {
      const all = this.endpoints();
      const mode = this.explorerMode();
      if (mode !== "smartcheck") {
        return all.filter((ep) => endpointMatchesExplorerMode(ep, mode)).map((ep) => {
          const sec = resolveExplorerSection(ep, mode);
          return sec ? __spreadProps(__spreadValues({}, ep), { category: sec.label }) : ep;
        }).sort((a, b) => explorerSectionSortOrder(a.category || "") - explorerSectionSortOrder(b.category || "") || explorerEndpointRank(a) - explorerEndpointRank(b) || (a.label || "").localeCompare(b.label || ""));
      }
      const categories = this.categoryFilter();
      if (!categories?.length)
        return all;
      return all.filter((ep) => isBiometricsEndpoint(ep.category, ep.code));
    });
    this.layoutFolders = signal([]);
    this.pinnedFolderId = computed(() => this.layoutFolders().find((folder) => folder.isSystem && folder.name === PINNED_FOLDER_NAME)?._id ?? null);
    this.layoutEndpointsRaw = signal([]);
    this.layoutLoaded = signal(false);
    this.layoutLoading = signal(false);
    this.layoutError = signal(null);
    this.useLayoutSidebar = computed(() => {
      if (this.explorerMode() !== "smartcheck") {
        return false;
      }
      if (!this.layoutLoaded()) {
        return false;
      }
      return this._canUseWorkspacePostmanApis();
    });
    this.selectedEndpoint = signal(null);
    this.selectedCountry = signal(DEFAULT_POSTMAN_COUNTRY);
    this.catalogCountries = signal([]);
    this.detailLoading = signal(false);
    this.response = signal(null);
    this.responseTime = signal(null);
    this.isLoading = signal(false);
    this.error = signal(null);
    this.paymentMethod = signal("credits");
    this._featureCache = /* @__PURE__ */ new Map();
    this._loadedScopeKey = "";
    this._requestedScopeKey = "";
    this.loadExplorerData();
    this._userService.user$.pipe(skip(1), map((user) => ({
      identityKey: user?._id || user?.id || null,
      workspacePostman: this._canUseWorkspacePostmanApis()
    })), distinctUntilChanged((a, b) => a.identityKey === b.identityKey && a.workspacePostman === b.workspacePostman)).subscribe(() => {
      this.loadExplorerData();
    });
  }
  _authHeaders() {
    const token = localStorage.getItem("accessToken");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  _apiUrl() {
    return environment.apiUrl;
  }
  /**
   * Workspace-only Postman APIs (`/v2/app-features/my-list`, `/v2/postman/layout`, folder CRUD)
   * require JWT claims `clientId`, `staffId`, or `superAdminId`. Smart Agent tokens that are only
   * “logged in” to a project often omit those claims; catalog + explorer must use `/v2/public/app-features`.
   */
  _canUseWorkspacePostmanApis() {
    if (!this._sessionService.isTokenValid()) {
      return false;
    }
    const token = localStorage.getItem("accessToken");
    if (!token?.trim()) {
      return false;
    }
    const payload = AuthUtils.getJwtPayload(token);
    if (!payload) {
      return false;
    }
    const clientId = payload["clientId"];
    const staffId = payload["staffId"];
    const superAdminId = payload["superAdminId"];
    return Boolean(clientId ?? staffId ?? superAdminId);
  }
  /** Same as `_canUseWorkspacePostmanApis` — exposed for UI (e.g. request editor) that must not call workspace-only APIs as guests. */
  canUseWorkspacePostmanApis() {
    return this._canUseWorkspacePostmanApis();
  }
  /**
   * Loads the country index, a slim country-scoped catalog, and Postman layout.
   */
  loadExplorerData(countries) {
    this.layoutLoading.set(true);
    this.layoutError.set(null);
    this._featureCache.clear();
    const scope = countries?.length ? countries : catalogCountryScope(this.selectedCountry());
    this._requestedScopeKey = countryCacheKey(scope);
    forkJoin({
      countries: this._fetchCatalogCountries(),
      features: this._fetchSlimFeatures(scope),
      layout: this._fetchLayout()
    }).pipe(tap(({ countries: countryRows, features, layout }) => {
      this.catalogCountries.set(countryRows);
      this._applyLayoutPayload(layout);
      this._commitFeaturePayload(scope, features);
    }), finalize(() => {
      this.layoutLoading.set(false);
      this.layoutLoaded.set(true);
    })).subscribe();
  }
  /**
   * Fetches slim features for the given countries (plus cache). Used when switching pills.
   */
  loadFeaturesForCountries(countries) {
    const scope = countries.length ? countries : catalogCountryScope(this.selectedCountry());
    const cacheKey = countryCacheKey(scope);
    this._requestedScopeKey = cacheKey;
    const cached = this._featureCache.get(cacheKey);
    if (cached && cacheKey === this._loadedScopeKey) {
      return;
    }
    if (cached) {
      this._loadedScopeKey = cacheKey;
      this._setEndpointsFromCatalog(cached);
      return;
    }
    this.layoutLoading.set(true);
    this._fetchSlimFeatures(scope).pipe(tap((features) => this._commitFeaturePayload(scope, features)), finalize(() => this.layoutLoading.set(false))).subscribe();
  }
  /**
   * Opens an endpoint by feature code, loading its country scope when needed.
   */
  openEndpointByCode(code) {
    const existing = this.endpoints().find((endpoint) => endpoint.code === code);
    if (existing) {
      this.selectEndpoint(existing);
      return;
    }
    this._fetchFeatureDetail(code).subscribe((feature) => {
      if (!feature)
        return;
      let country = canonicalPostmanCountryName(feature.country) || feature.country || null;
      if (!country || country.trim().toLowerCase() === "undefined") {
        country = this._inferCountryFromFeature(feature);
      }
      if (country && this.selectedCountry() !== country) {
        this.selectedCountry.set(country);
      }
      this.loadFeaturesForCountries(catalogCountryScope(country));
      this.selectEndpoint(this._createEndpointFromFeature(feature, this._apiUrl()));
    });
  }
  /**
   * Resolves and hydrates an ApiEndpoint by feature code.
   */
  getOrHydrateEndpointByCode(code) {
    const existing = this.endpoints().find((endpoint) => endpoint.code === code);
    if (existing && !catalogNeedsDetailHydration(existing)) {
      return of(existing);
    }
    return this._fetchFeatureDetail(code).pipe(map((feature) => {
      if (!feature)
        return existing || null;
      return this._createEndpointFromFeature(feature, this._apiUrl());
    }), catchError(() => of(existing || null)));
  }
  _fetchCatalogCountries() {
    const apiUrl = this._apiUrl();
    const workspaceUrl = `${apiUrl}/v2/app-features/countries`;
    const publicUrl = `${apiUrl}/v2/public/app-features/countries`;
    const source$ = this._canUseWorkspacePostmanApis() ? this._httpClient.get(workspaceUrl).pipe(catchError((err) => {
      console.error("Failed to fetch catalog countries", err);
      return this._httpClient.get(publicUrl);
    })) : this._httpClient.get(publicUrl);
    return source$.pipe(map((payload) => extractCountryRows(payload)), catchError((err) => {
      console.error("Failed to fetch catalog countries", err);
      return of([]);
    }));
  }
  _catalogListParams(countries) {
    return expandPostmanCountryQueryVariants(countries).filter(Boolean).reduce((params, country) => params.append("in_country", country), new HttpParams());
  }
  _fetchSlimFeatures(countries) {
    const apiUrl = this._apiUrl();
    const params = this._catalogListParams(countries);
    const workspaceUrl = `${apiUrl}/v2/app-features/my-list`;
    const publicUrl = `${apiUrl}/v2/public/app-features`;
    const public$ = this._httpClient.get(publicUrl, { params });
    const source$ = this._canUseWorkspacePostmanApis() ? this._httpClient.get(workspaceUrl, { params }).pipe(catchError((err) => {
      if (isCatalogTransportFailure(err)) {
        console.error("Catalog list transport failed; retrying public slim list", err);
      } else {
        console.error("Failed to fetch features", err);
      }
      return public$;
    })) : public$;
    return source$.pipe(catchError((err) => {
      console.error("Failed to fetch features", err);
      return of({ data: [] });
    }));
  }
  _fetchLayout() {
    if (!this._canUseWorkspacePostmanApis()) {
      return of(null);
    }
    return this._httpClient.get(`${this._apiUrl()}/v2/postman/layout`, {
      headers: this._authHeaders()
    }).pipe(catchError((err) => {
      console.error("Failed to fetch postman layout", err);
      this.layoutError.set("postman.sidebar.layoutLoadError");
      return of(null);
    }));
  }
  _applyLayoutPayload(layout) {
    const layoutData = layout?.data ?? null;
    this.layoutFolders.set((layoutData?.folders ?? []).map((f) => this._normalizeFolderDto(f)));
    this.layoutEndpointsRaw.set((layoutData?.endpoints ?? []).map((e) => this._normalizeEndpointDto(e)));
  }
  _commitFeaturePayload(countries, features) {
    const apiUrl = this._apiUrl();
    const allFeatures = extractFeatureRows(features).filter((feature) => feature?.isAvailable !== false && feature?.deleted !== true);
    const catalogFeatures = allFeatures.filter((feature) => feature?.catalogHidden !== true);
    const dynamicEndpoints = catalogFeatures.map((feature) => this._createEndpointFromFeature(feature, apiUrl));
    const mergedCatalog = attachColombiaCedulaPremiumPricing(this._mergeEndpoints(API_ENDPOINTS, dynamicEndpoints), allFeatures);
    const withLayout = this._applyPostmanLayout(mergedCatalog, {
      folders: this.layoutFolders(),
      endpoints: this.layoutEndpointsRaw()
    });
    const scoped = withLayout.filter((endpoint) => countries.some((country) => endpointMatchesCountryFilter(endpoint.country, country)));
    const cacheKey = countryCacheKey(countries);
    this._featureCache.set(cacheKey, scoped);
    if (cacheKey !== this._requestedScopeKey) {
      return;
    }
    this._loadedScopeKey = cacheKey;
    this._setEndpointsFromCatalog(scoped);
  }
  _setEndpointsFromCatalog(withLayout) {
    this.endpoints.set(withLayout);
    this.selectedEndpoint.update((current) => {
      if (!current)
        return current;
      const match = withLayout.find((endpoint) => this._isSameEndpoint(endpoint, current));
      if (!match)
        return current;
      return __spreadProps(__spreadValues({}, match), {
        headers: current.headers?.length ? current.headers : match.headers,
        params: this._mergeEndpointParams(current.params, match.params),
        body: current.body ?? match.body,
        docs: current.docs ?? match.docs,
        dependencies: current.dependencies?.length ? current.dependencies : match.dependencies
      });
    });
  }
  _rememberFeatureDetail(feature) {
    const row = feature && typeof feature === "object" ? feature : null;
    const key = row?.code || row?._id;
    if (!key)
      return;
    postmanEndpointDetailCache.set(String(key), feature);
  }
  _fetchFeatureDetail(codeOrId) {
    const cached = postmanEndpointDetailCache.get(codeOrId);
    if (cached)
      return of(cached);
    const apiUrl = this._apiUrl();
    const public$ = this._httpClient.get(`${apiUrl}/v2/public/app-features/${encodeURIComponent(codeOrId)}`);
    const workspace$ = this._canUseWorkspacePostmanApis() && /^[a-fA-F0-9]{24}$/.test(codeOrId) ? this._httpClient.get(`${apiUrl}/v2/app-features/${codeOrId}`).pipe(catchError(() => public$)) : public$;
    return workspace$.pipe(map((payload) => payload?.data ?? null), tap((feature) => this._rememberFeatureDetail(feature)), catchError((err) => {
      console.error("Failed to fetch feature detail", err);
      return of(null);
    }));
  }
  /**
   * Loads docs and extra params for one slim catalog row.
   */
  hydrateEndpointDetails(endpoint) {
    if (!catalogNeedsDetailHydration(endpoint)) {
      return of(endpoint);
    }
    const codeOrId = endpoint.code || endpoint.id;
    if (!codeOrId) {
      return of(endpoint);
    }
    const cached = postmanEndpointDetailCache.get(codeOrId);
    if (cached && !catalogNeedsDetailHydration(cached)) {
      return of(this._mergeHydratedFeature(endpoint, cached));
    }
    this.detailLoading.set(true);
    return this._fetchFeatureDetail(codeOrId).pipe(map((feature) => feature ? this._mergeHydratedFeature(endpoint, feature) : endpoint), finalize(() => this.detailLoading.set(false)));
  }
  _mergeHydratedFeature(endpoint, feature) {
    const hydrated = this._createEndpointFromFeature(feature, this._apiUrl());
    return __spreadProps(__spreadValues(__spreadValues({}, endpoint), hydrated), {
      headers: endpoint.headers?.length ? endpoint.headers : hydrated.headers,
      params: this._mergeEndpointParams(endpoint.params, hydrated.params),
      body: endpoint.body ?? hydrated.body,
      docs: hydrated.docs ?? endpoint.docs,
      dependencies: hydrated.dependencies?.length ? hydrated.dependencies : endpoint.dependencies
    });
  }
  _pinnedFolder() {
    return this.layoutFolders().find((folder) => folder.isSystem && folder.name === PINNED_FOLDER_NAME);
  }
  /**
   * @param {string} folderId
   */
  _nextPinnedSortOrder(folderId) {
    return this.layoutEndpointsRaw().filter((row) => row.folder === folderId).reduce((max, row) => Math.max(max, row.sortOrder ?? 0), 0) + 1;
  }
  _normalizeFolderDto(f) {
    return __spreadProps(__spreadValues({}, f), {
      _id: String(f._id),
      parentFolder: f.parentFolder != null ? String(f.parentFolder) : null
    });
  }
  _normalizeEndpointDto(e) {
    return __spreadProps(__spreadValues({}, e), {
      _id: String(e._id),
      folder: e.folder != null ? String(e.folder) : null
    });
  }
  _applyPostmanLayout(catalog, layoutData) {
    if (!layoutData || !layoutData.endpoints?.length && !layoutData.folders?.length) {
      return catalog.map((ep) => __spreadValues({}, ep));
    }
    const folderIds = new Set((layoutData.folders || []).map((f) => String(f._id)));
    const byCode = /* @__PURE__ */ new Map();
    for (const row of layoutData.endpoints || []) {
      if (row.appFeatureCode) {
        byCode.set(row.appFeatureCode, this._normalizeEndpointDto(row));
      }
    }
    return catalog.map((ep) => {
      if (!ep.code) {
        return __spreadValues({}, ep);
      }
      const row = byCode.get(ep.code);
      if (!row) {
        return __spreadValues({}, ep);
      }
      let folderId = null;
      if (row.folder) {
        const fid = String(row.folder);
        folderId = folderIds.has(fid) ? fid : null;
      }
      return __spreadProps(__spreadValues({}, ep), {
        postmanEndpointId: row._id,
        postmanFolderId: folderId,
        layoutSortOrder: typeof row.sortOrder === "number" ? row.sortOrder : 0,
        layoutDisplayName: row.displayName?.trim() ? row.displayName : void 0,
        isFavorite: !!row.isFavorite
      });
    });
  }
  /**
   * Normalizes API `baseCategory` / `group` to a stable UPPER_SNAKE string for
   * grouping and `categories.*` i18n keys (avoids keys with spaces or apostrophes).
   */
  _mapCategory(category) {
    if (!category) {
      return "OTHER";
    }
    return category.trim().toUpperCase().replace(/'/g, "").replace(/[\s-]+/g, "_").replace(/_+/g, "_");
  }
  _inferCountryFromFeature(feature) {
    const code = typeof feature?.code === "string" ? feature.code.trim() : "";
    const url = typeof feature?.url === "string" ? feature.url.trim() : "";
    if (code) {
      const parts = code.split("_");
      if (parts.length > 0) {
        if (parts.length >= 2) {
          const compound = `${parts[0]} ${parts[1]}`.toLowerCase();
          const compoundIso = countryNameToIso(compound);
          if (compoundIso) {
            const canonical = canonicalPostmanCountryName(compoundIso);
            if (canonical && canonical.toLowerCase() !== "undefined")
              return canonical;
          }
        }
        const first = parts[0].toLowerCase();
        const iso = countryNameToIso(first);
        if (iso) {
          const canonical = canonicalPostmanCountryName(iso);
          if (canonical && canonical.toLowerCase() !== "undefined")
            return canonical;
        }
      }
    }
    if (url) {
      const match = url.match(/(?:^|\/)v\d+\/([a-z]{2})(?:\/|$)/i);
      if (match && match[1]) {
        const iso = countryNameToIso(match[1]);
        if (iso) {
          const canonical = canonicalPostmanCountryName(iso);
          if (canonical && canonical.toLowerCase() !== "undefined")
            return canonical;
        }
      }
    }
    return DEFAULT_POSTMAN_COUNTRY;
  }
  _createEndpointFromFeature(feature, apiUrl) {
    const method = feature.group === "apiRequest" ? "GET" : feature.method || "POST";
    const rawCatalogDeps = feature.dependencies ?? feature.input?.dependencies ?? [];
    const normalizedDeps = Array.isArray(rawCatalogDeps) ? rawCatalogDeps : typeof rawCatalogDeps === "object" && rawCatalogDeps !== null ? Object.entries(rawCatalogDeps).map(([field, meta]) => ({
      field,
      type: meta?.type || "String",
      required: meta?.required ?? false,
      description: meta?.description || "",
      enum: meta?.enum,
      default: meta?.default,
      dependencyGroup: meta?.dependencyGroup,
      requiredWhen: meta?.requiredWhen,
      dateFormat: meta?.dateFormat,
      allowFutureDate: meta?.allowFutureDate,
      maxDate: meta?.maxDate
    })) : [];
    const staticEntry = this._findStaticCatalogEntry(feature?.code);
    const rawDeps = mergeStaticDateMetadata(resolveHumanAuthnDependencies(feature.code, normalizedDeps), staticEntry);
    const dependencies = this._toPostmanDependencyMeta(rawDeps);
    const xorMeta = dependencies.length ? getPostmanXorGroupMetadata(dependencies) : null;
    const listParams = method === "GET" || shouldListHumanAuthnParams(feature.code);
    let resolvedCountry = canonicalPostmanCountryName(feature.country) || feature.country;
    if (!resolvedCountry || resolvedCountry.trim().toLowerCase() === "undefined") {
      resolvedCountry = this._inferCountryFromFeature(feature);
    }
    const created = __spreadValues(__spreadProps(__spreadValues(__spreadProps(__spreadValues(__spreadProps(__spreadValues({
      id: feature._id || feature.code,
      label: feature.name
    }, typeof feature.nameES === "string" && feature.nameES.trim() ? { nameES: feature.nameES.trim() } : {}), {
      code: feature.code,
      category: this._mapCategory(feature.baseCategory || feature.group),
      country: resolvedCountry
    }), Array.isArray(feature.checkListDomains) && feature.checkListDomains.length ? { checkListDomains: feature.checkListDomains } : {}), {
      method,
      url: feature.url ? feature.url.startsWith("http") ? feature.url : `${apiUrl}/${feature.url}` : "",
      description: feature.description,
      estimatedCost: feature.price ?? 0,
      headers: [
        { key: "Content-Type", value: "application/json" },
        {
          key: "Authorization",
          value: "Bearer <token>"
        }
      ]
    }), dependencies.length ? { dependencies } : {}), {
      params: listParams ? this._paramsFromDependencies(rawDeps, xorMeta) : [],
      body: method !== "GET" && rawDeps.length ? this._bodyFromDependencies(rawDeps) : null
    }), feature.docs && typeof feature.docs === "object" ? { docs: feature.docs } : {});
    if (!created.docs && created.code) {
      const cached = postmanEndpointDetailCache.get(created.code);
      const cachedDocs = cached && typeof cached === "object" ? cached.docs : void 0;
      if (cachedDocs && typeof cachedDocs === "object") {
        created.docs = cachedDocs;
      } else if (staticEntry?.docs && typeof staticEntry.docs === "object") {
        created.docs = staticEntry.docs;
      }
    }
    if (created.code && (!created.dependencies?.length || !created.params?.length)) {
      if (staticEntry?.input?.dependencies?.length) {
        const staticRawDeps = staticEntry.input.dependencies;
        const staticDeps = this._toPostmanDependencyMeta(staticRawDeps);
        const staticXor = getPostmanXorGroupMetadata(staticDeps);
        created.dependencies = staticDeps;
        if (listParams) {
          created.params = this._paramsFromDependencies(staticRawDeps, staticXor);
        }
      }
    }
    const withDocsParams = listParams ? mergeParamsFromDocs(created) : created;
    if (withDocsParams.params?.length) {
      withDocsParams.params = mergeStaticDateMetadata(withDocsParams.params, staticEntry);
    }
    if (!withDocsParams.dependencies?.length && withDocsParams.params?.length) {
      withDocsParams.dependencies = withDocsParams.params.map((p) => ({
        field: p.key,
        type: p.type,
        required: p.required,
        enum: p.enum,
        description: p.description,
        dependencyGroup: p.dependencyGroup,
        requiredWhen: p.requiredWhen,
        dateFormat: p.dateFormat,
        allowFutureDate: p.allowFutureDate,
        maxDate: p.maxDate
      }));
    } else if (withDocsParams.dependencies?.length) {
      withDocsParams.dependencies = mergeStaticDateMetadata(withDocsParams.dependencies, staticEntry);
    }
    return applyMexicoLicenseTripleInputToEndpoint(withDocsParams);
  }
  _findStaticCatalogEntry(code) {
    if (typeof code !== "string" || !code.trim())
      return void 0;
    const staticEndpoints = postman_endpoints_io_default?.endpoints ?? (Array.isArray(postman_endpoints_io_default) ? postman_endpoints_io_default : []);
    return staticEndpoints.find((entry) => entry?.code === code.trim());
  }
  _toPostmanDependencyMeta(rawDeps) {
    return rawDeps.map((dependency) => ({
      field: dependency.field,
      type: dependency.type,
      required: dependency.required,
      enum: dependency.enum ?? void 0,
      description: dependency.description,
      dependencyGroup: dependency.dependencyGroup,
      requiredWhen: dependency.requiredWhen,
      dateFormat: dependency.dateFormat,
      allowFutureDate: dependency.allowFutureDate,
      maxDate: dependency.maxDate
    }));
  }
  _paramsFromDependencies(rawDeps, xorMeta) {
    return rawDeps.filter((dependency) => isClientVisibleBatchDependencyField(dependency.field)).map((dependency) => {
      const groupId = dependency.dependencyGroup != null ? String(dependency.dependencyGroup).trim() : "";
      const isXorSelectableWithPlaceholder = !!xorMeta && (dependency.field === "documentType" && groupId.length > 0 && xorMeta.docGroupIds.has(groupId) || dependency.field === "sexo");
      const defaultVal = isXorSelectableWithPlaceholder ? dependency.default ?? "" : paramValueForDependency(dependency);
      let desc = dependency.description;
      if (!desc && dependency.enum && dependency.enum.length) {
        desc = this._transloco.translate("postman.requestEditor.params.pickValue", {
          values: dependency.enum.join(", ")
        });
      }
      const enumList = Array.isArray(dependency.enum) && dependency.enum.length ? [...dependency.enum] : void 0;
      return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
        key: dependency.field,
        value: typeof defaultVal === "string" ? defaultVal : String(defaultVal ?? ""),
        type: dependency.type,
        required: dependency.required,
        description: desc
      }, enumList ? { enum: enumList } : {}), groupId ? { dependencyGroup: groupId } : {}), dependency.requiredWhen ? { requiredWhen: dependency.requiredWhen } : {}), dependency.dateFormat ? { dateFormat: dependency.dateFormat } : {}), dependency.allowFutureDate !== void 0 ? { allowFutureDate: dependency.allowFutureDate } : {}), dependency.maxDate ? { maxDate: dependency.maxDate } : {});
    });
  }
  _bodyFromDependencies(rawDeps) {
    return rawDeps.reduce((acc, dep) => {
      acc[dep.field] = defaultValueForDependency(dep);
      return acc;
    }, {});
  }
  /**
   * Merges static catalog params with API-derived params by `key` so metadata such as `enum`
   * from the feature list is preserved while keeping user-facing `value` from the catalog.
   */
  _mergeEndpointParams(existing, match) {
    if (!match?.length) {
      return existing?.length ? existing : match;
    }
    if (!existing?.length) {
      return match;
    }
    const matchByKey = new Map(match.map((p) => [p.key, p]));
    const merged = [];
    const consumedKeys = /* @__PURE__ */ new Set();
    for (const ex of existing) {
      const m = matchByKey.get(ex.key);
      if (m) {
        consumedKeys.add(ex.key);
        merged.push(this._mergeParamRow(ex, m));
      } else {
        merged.push(__spreadValues({}, ex));
      }
    }
    for (const m of match) {
      if (!consumedKeys.has(m.key)) {
        merged.push(__spreadValues({}, m));
      }
    }
    return merged;
  }
  _mergeParamRow(existing, match) {
    const enumMerged = existing.enum && existing.enum.length ? existing.enum : match.enum;
    const description = existing.description?.trim() ? existing.description : match.description;
    return __spreadProps(__spreadValues(__spreadValues({}, match), existing), {
      enum: enumMerged,
      description,
      dependencyGroup: existing.dependencyGroup ?? match.dependencyGroup,
      requiredWhen: existing.requiredWhen ?? match.requiredWhen,
      dateFormat: existing.dateFormat ?? match.dateFormat,
      allowFutureDate: existing.allowFutureDate ?? match.allowFutureDate,
      maxDate: existing.maxDate ?? match.maxDate
    });
  }
  _mergeEndpoints(current, dynamicEndpoints) {
    const matchedDynamicIds = /* @__PURE__ */ new Set();
    const mergedCurrent = current.map((existing) => {
      const match = dynamicEndpoints.find((dynamic) => this._isSameEndpoint(existing, dynamic));
      if (!match) {
        return existing;
      }
      matchedDynamicIds.add(match.id);
      return __spreadProps(__spreadValues({}, match), {
        id: existing.id,
        label: existing.label || match.label,
        method: existing.method || match.method,
        url: existing.url || match.url,
        headers: existing.headers?.length ? existing.headers : match.headers,
        params: this._mergeEndpointParams(existing.params, match.params),
        body: existing.body ?? match.body,
        documentationUrl: existing.documentationUrl || match.documentationUrl,
        dependencies: match.dependencies?.length ? match.dependencies : existing.dependencies
      });
    });
    const newEndpoints = dynamicEndpoints.filter((endpoint) => !matchedDynamicIds.has(endpoint.id));
    return [...mergedCurrent, ...newEndpoints];
  }
  _isSameEndpoint(left, right) {
    if (left.code && right.code && left.code === right.code) {
      return true;
    }
    return this._normalizeUrl(left.url) === this._normalizeUrl(right.url);
  }
  _normalizeUrl(url) {
    return url.replace(environment.apiUrl, "").replace(/^\/+/, "");
  }
  /** Flatten folders depth-first for “Move to” menus (label with indent). */
  flattenFoldersForMenu() {
    const folders = this.layoutFolders().filter((folder) => !folder.isSystem);
    const roots = folders.filter((f) => f.parentFolder == null || f.parentFolder === "").sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name));
    const result = [];
    const walk = (list, depth) => {
      for (const f of list) {
        const pad = depth > 0 ? `${"\u2014 ".repeat(depth)}` : "";
        result.push({ id: f._id, label: `${pad}${f.name}` });
        const kids = folders.filter((x) => x.parentFolder === f._id).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.name.localeCompare(b.name));
        walk(kids, depth + 1);
      }
    };
    walk(roots, 0);
    return result;
  }
  createFolder(name, parentFolder, options) {
    const body = { name: name.trim() };
    if (parentFolder) {
      body["parentFolder"] = parentFolder;
    }
    if (options?.isSystem) {
      body["isSystem"] = true;
    }
    return this._httpClient.post(`${this._apiUrl()}/v2/postman/folders`, body, {
      headers: this._authHeaders()
    });
  }
  /**
   * Finds the hidden pin folder, or creates it and reloads the layout.
   */
  ensurePinnedFolder() {
    const existing = this._pinnedFolder();
    if (existing) {
      return of(existing);
    }
    return this.createFolder(PINNED_FOLDER_NAME, null, { isSystem: true }).pipe(switchMap((response) => {
      const created = this._normalizeFolderDto(response.data);
      this.layoutFolders.set([...this.layoutFolders(), created]);
      return this._fetchLayout().pipe(tap((layout) => {
        if (layout) {
          this._applyLayoutPayload(layout);
        }
      }), map(() => this._pinnedFolder() ?? created));
    }));
  }
  /**
   * Moves an endpoint into the hidden pin folder, or back to the Library.
   * @param {ApiEndpoint} endpoint
   */
  toggleEndpointPin(endpoint) {
    const folder = this._pinnedFolder();
    if (folder && endpoint.postmanFolderId === folder._id) {
      return this.upsertEndpointLayout(endpoint, { folder: null });
    }
    return this.ensurePinnedFolder().pipe(switchMap((pinned) => this.upsertEndpointLayout(endpoint, {
      folder: pinned._id,
      sortOrder: this._nextPinnedSortOrder(pinned._id)
    })));
  }
  /**
   * @param {ApiEndpoint} endpoint
   */
  isEndpointPinned(endpoint) {
    const folderId = this.pinnedFolderId();
    return Boolean(folderId && endpoint.postmanFolderId === folderId);
  }
  updateFolder(folderId, patch) {
    return this._httpClient.put(`${this._apiUrl()}/v2/postman/folders/${folderId}`, patch, {
      headers: this._authHeaders()
    });
  }
  deleteFolder(folderId, options) {
    let params = new HttpParams();
    if (options?.deleteEndpointLayouts) {
      params = params.set("deleteEndpointLayouts", "true");
    }
    return this._httpClient.delete(`${this._apiUrl()}/v2/postman/folders/${folderId}`, {
      headers: this._authHeaders(),
      params
    });
  }
  /**
   * Creates or updates a PostmanEndpoint row to assign folder / metadata.
   */
  upsertEndpointLayout(endpoint, patch) {
    if (!endpoint.code) {
      return throwError(() => new Error("Endpoint has no app feature code"));
    }
    const headers = this._authHeaders();
    const base = `${this._apiUrl()}/v2/postman/endpoints`;
    if (endpoint.postmanEndpointId) {
      return this._httpClient.put(`${base}/${endpoint.postmanEndpointId}`, patch, {
        headers
      });
    }
    return this._httpClient.post(base, {
      appFeatureCode: endpoint.code,
      folder: patch.folder ?? null,
      displayName: patch.displayName ?? endpoint.layoutDisplayName ?? "",
      sortOrder: patch.sortOrder ?? endpoint.layoutSortOrder ?? 0,
      isFavorite: patch.isFavorite ?? endpoint.isFavorite ?? false
    }, { headers });
  }
  selectEndpoint(endpoint) {
    const endpointCopy = JSON.parse(JSON.stringify(endpoint));
    if (endpointCopy.headers && isTrustedApiUrl(endpointCopy.url)) {
      endpointCopy.headers.forEach((h) => {
        if (h.key === "Authorization" && h.value.includes("<token>")) {
          const token = localStorage.getItem("accessToken");
          if (token) {
            h.value = h.value.replace("<token>", token);
          }
        }
      });
    }
    if (this._accountEnv.showSandboxStrip()) {
      applyPostmanSandboxParamDefaults(endpointCopy);
    }
    const withCost = applyMexicoLicenseTripleInputToEndpoint(this.paymentMethod() === "credits" ? ensurePostmanIncludeCostParam(endpointCopy) : removePostmanIncludeCostParam(endpointCopy));
    this.selectedEndpoint.set(withCost);
    this.response.set(null);
    this.error.set(null);
    this.hydrateEndpointDetails(withCost).subscribe((hydrated) => {
      this.selectedEndpoint.update((current) => {
        if (!current || !this._isSameEndpoint(current, hydrated))
          return current;
        return applyMexicoLicenseTripleInputToEndpoint(__spreadProps(__spreadValues(__spreadValues({}, current), hydrated), {
          headers: current.headers?.length ? current.headers : hydrated.headers,
          params: this._mergeEndpointParams(current.params, hydrated.params),
          body: current.body ?? hydrated.body
        }));
      });
      if (!hydrated.docs)
        return;
      this.endpoints.update((list) => list.map((endpoint2) => this._isSameEndpoint(endpoint2, hydrated) ? __spreadProps(__spreadValues({}, endpoint2), { docs: hydrated.docs }) : endpoint2));
    });
  }
  sendRequest(endpoint) {
    const prepared = prepareMexicoLicenseEndpoint(applyMexicoLicenseTripleInputToEndpoint(endpoint));
    const postDraft = prepared.method === "GET" || prepared.method === "DELETE" ? void 0 : JSON.stringify(prepared.body && typeof prepared.body === "object" ? prepared.body : {}, null, 2);
    if (getPostmanRequestValidationIssues(prepared, postDraft).length > 0) {
      return;
    }
    const isX402 = this.paymentMethod() === "x402";
    if (!isX402 && !this._sessionService.isTokenValid()) {
      this._sessionService.openAuthModal();
      return;
    }
    this.isLoading.set(true);
    this.response.set(null);
    this.error.set(null);
    const effectiveUrl = buildPostmanEffectiveUrl(prepared);
    const pathParamKeys = getPostmanPathParamKeysForEndpoint(prepared);
    let url = effectiveUrl;
    const options = {
      headers: {},
      params: {}
    };
    if (isX402) {
      url = `${environment.smartAgentUrl}/api/proxy`;
      const paymentTxHeader = prepared.headers?.find((h) => h.key === "x-payment-tx");
      const walletAddressHeader = prepared.headers?.find((h) => h.key === "x-wallet-address");
      options.headers["x-payment-tx"] = paymentTxHeader?.value || "";
      options.headers["x-wallet-address"] = walletAddressHeader?.value || "";
      options.headers["x-target-url"] = effectiveUrl;
      options.headers["Content-Type"] = "application/json";
    } else {
      const trustedDestination = isTrustedApiUrl(effectiveUrl);
      const sessionToken = localStorage.getItem("accessToken") || "";
      if (prepared.headers) {
        prepared.headers.forEach((h) => {
          let value = h.value;
          if (value && value.includes("<token>")) {
            if (trustedDestination) {
              value = value.replace("<token>", sessionToken);
            }
          }
          if (!trustedDestination && h.key.toLowerCase() === "authorization" && sessionToken && typeof value === "string" && value.includes(sessionToken)) {
            return;
          }
          options.headers[h.key] = value;
        });
      }
    }
    if (prepared.params) {
      prepared.params.forEach((p) => {
        if (!p.value) {
          return;
        }
        if (pathParamKeys?.includes(p.key)) {
          return;
        }
        if (!p.key || p.key === POSTMAN_INCLUDE_COST_KEY) {
          return;
        }
        options.params[p.key] = p.key === "sexo" ? normalizePostmanSexoValue(p.value) : p.value;
      });
    }
    let body = null;
    if (prepared.method !== "GET" && prepared.method !== "DELETE") {
      body = prepared.body && typeof prepared.body === "object" ? __spreadValues({}, prepared.body) : {};
      if (body && typeof body.sexo === "string") {
        body.sexo = normalizePostmanSexoValue(body.sexo);
      }
    }
    if (!isX402) {
      const costSend = resolvePostmanIncludeCostForSend(prepared, prepared.method);
      if (costSend.query) {
        options.params.includeCost = costSend.query;
      }
      if (costSend.body && body !== null) {
        body = __spreadProps(__spreadValues({}, body), { includeCost: true });
      }
    }
    const startTime = Date.now();
    const req$ = this._httpClient.request(prepared.method, url, __spreadProps(__spreadValues({}, options), {
      body,
      observe: "response"
    }));
    req$.pipe(tap((res) => {
      const anyRes = res;
      const proof = anyRes.headers ? anyRes.headers.get("x-validation-proof") : null;
      if (anyRes.body && typeof anyRes.body === "object") {
        anyRes.body._proof = proof || anyRes.body._proof;
      }
      this.isLoading.set(false);
      this.response.set(res);
      this.responseTime.set(Date.now() - startTime);
      this._refreshCredits(anyRes?.status);
    }), catchError((err) => {
      this.isLoading.set(false);
      if (!isX402 && err?.status === 401) {
        this._sessionService.openAuthModal();
        return of(null);
      }
      this.error.set(err);
      this._refreshCredits(err?.status);
      return of(null);
    }), finalize(() => {
      this._refreshWalletForX402();
    })).subscribe();
  }
  /**
   * Refreshes session credits after a Postman call in `credits` mode whenever the
   * backend produced a real HTTP response (any status > 0, including 4xx like 404 and
   * 5xx). Network errors (status === 0) are skipped because no credit was consumed.
   */
  _refreshCredits(status) {
    if (this.paymentMethod() !== "credits")
      return;
    if (!status || status <= 0)
      return;
    if (!this._sessionService.isTokenValid())
      return;
    this._authService.refreshSession().subscribe({
      error: () => {
      }
    });
  }
  /**
   * Refreshes wallet balances after every Postman call in `x402` mode (success, error,
   * or 402 retry) so AVAX/VKA in the header stay aligned with the on-chain state.
   */
  _refreshWalletForX402() {
    if (this.paymentMethod() !== "x402")
      return;
    void this._agentWalletService.refreshBalance();
  }
  static {
    this.\u0275fac = function PostmanService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PostmanService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PostmanService, factory: _PostmanService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PostmanService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/modules/postman/postman-share.util.ts
function formatHumanReadableKey(key) {
  const trimmed = (key || "").trim();
  if (!trimmed)
    return "";
  return trimmed.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim().replace(/^./, (ch) => ch.toUpperCase());
}
function shellQuote(value) {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}
function buildSafePostmanCurl(endpoint, effectiveUrl, bodyDraft) {
  const method = (endpoint.method || "GET").toUpperCase();
  const url = (effectiveUrl || buildPostmanEffectiveUrl(endpoint) || endpoint.url || "").trim();
  const lines = [`curl -X ${method} ${shellQuote(url)}`];
  const headers = endpoint.headers ?? [];
  let hasAuthHeader = false;
  for (const h of headers) {
    const key = (h.key || "").trim();
    if (!key)
      continue;
    const lower = key.toLowerCase();
    if (lower === "authorization") {
      hasAuthHeader = true;
      lines.push(`  -H 'Authorization: Bearer YOUR_VERIFIK_TOKEN'`);
    } else if (lower.includes("token") || lower.includes("api-key") || lower.includes("secret")) {
      lines.push(`  -H ${shellQuote(`${key}: YOUR_SECRET_VALUE`)}`);
    } else {
      lines.push(`  -H ${shellQuote(`${key}: ${h.value || ""}`)}`);
    }
  }
  if (!hasAuthHeader) {
    lines.push(`  -H 'Authorization: Bearer YOUR_VERIFIK_TOKEN'`);
  }
  if (method !== "GET" && method !== "DELETE") {
    const rawBody = typeof bodyDraft === "string" && bodyDraft.trim() ? bodyDraft.trim() : endpoint.body != null ? typeof endpoint.body === "string" ? endpoint.body.trim() : JSON.stringify(endpoint.body, null, 2) : "";
    if (rawBody) {
      lines.push(`  -d ${shellQuote(rawBody)}`);
    }
  }
  return lines.join(" \\\n");
}

// src/app/modules/postman/request-editor/about-endpoint.component.ts
var _c0 = () => ["200", "404", "409", "400", "500"];
var _forTrack0 = ($index, $item) => $item.name;
var _forTrack1 = ($index, $item) => $item.field;
var _forTrack2 = ($index, $item) => $item.lang;
var _forTrack3 = ($index, $item) => $item.status;
function AboutEndpointComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "mat-icon", 4);
    \u0275\u0275text(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "postman.requestEditor.about.fallbackLocale"), " ");
  }
}
function AboutEndpointComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 2)(1, "h3", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 6);
    \u0275\u0275pipe(5, "markdown");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "postman.requestEditor.about.overview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(5, 4, ctx_r0.overview()), \u0275\u0275sanitizeHtml);
  }
}
function AboutEndpointComponent_Conditional_3_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", h_r2.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", h_r2.value, " ");
  }
}
function AboutEndpointComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 2)(1, "h3", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 7);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "table", 8)(7, "thead", 9)(8, "tr")(9, "th", 10);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 10);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody", 11);
    \u0275\u0275repeaterCreate(16, AboutEndpointComponent_Conditional_3_For_17_Template, 5, 2, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "postman.requestEditor.about.headers"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 6, "postman.requestEditor.about.headers"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 8, "postman.requestEditor.headers.key"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 10, "postman.requestEditor.headers.value"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.headers());
  }
}
function AboutEndpointComponent_Conditional_4_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "postman.requestEditor.about.paramsColumns.conditional"), " ");
  }
}
function AboutEndpointComponent_Conditional_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "postman.requestEditor.about.paramsColumns.dateFormat"), " ");
  }
}
function AboutEndpointComponent_Conditional_4_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "postman.requestEditor.about.paramsColumns.allowed"), " ");
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", row_r3.conditionalHint, " ");
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275template(2, AboutEndpointComponent_Conditional_4_For_26_Conditional_10_Conditional_2_Template, 1, 1)(3, AboutEndpointComponent_Conditional_4_For_26_Conditional_10_Conditional_3_Template, 2, 0, "span", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(1, 2, "postman.requestEditor.about.paramsColumns.conditional"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(row_r3.conditionalHint ? 2 : 3);
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 20);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(1, 2, "postman.requestEditor.about.paramsColumns.dateFormat"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r3.dateFormat || "\u2014", " ");
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const allowed_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(allowed_r4);
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275repeaterCreate(1, AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Conditional_2_For_2_Template, 2, 1, "span", 25, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r3.allowed);
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 21);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275template(2, AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Conditional_2_Template, 3, 0, "div", 24)(3, AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Conditional_3_Template, 2, 0, "span", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(1, 2, "postman.requestEditor.about.paramsColumns.allowed"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((row_r3.allowed == null ? null : row_r3.allowed.length) ? 2 : 3);
  }
}
function AboutEndpointComponent_Conditional_4_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 16)(1, "th", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 18);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 18);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AboutEndpointComponent_Conditional_4_For_26_Conditional_10_Template, 4, 4, "td", 19)(11, AboutEndpointComponent_Conditional_4_For_26_Conditional_11_Template, 3, 4, "td", 20)(12, AboutEndpointComponent_Conditional_4_For_26_Conditional_12_Template, 4, 4, "td", 21);
    \u0275\u0275elementStart(13, "td", 22);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r3.field, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(4, 10, "postman.requestEditor.about.paramsColumns.type"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r3.type || "\u2014", " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(7, 12, "postman.requestEditor.about.paramsColumns.required"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 14, row_r3.required ? "postman.requestEditor.about.yes" : "postman.requestEditor.about.no"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.showConditionalColumn() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showDateFormatColumn() ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showAllowedColumn() ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-label", \u0275\u0275pipeBind1(14, 16, "postman.requestEditor.about.paramsColumns.description"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r3.description || "\u2014", " ");
  }
}
function AboutEndpointComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 2)(1, "h3", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 14);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "table", 15)(7, "thead", 9)(8, "tr")(9, "th", 10);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 10);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 10);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, AboutEndpointComponent_Conditional_4_Conditional_18_Template, 3, 3, "th", 10)(19, AboutEndpointComponent_Conditional_4_Conditional_19_Template, 3, 3, "th", 10)(20, AboutEndpointComponent_Conditional_4_Conditional_20_Template, 3, 3, "th", 10);
    \u0275\u0275elementStart(21, "th", 10);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "tbody", 11);
    \u0275\u0275repeaterCreate(25, AboutEndpointComponent_Conditional_4_For_26_Template, 16, 18, "tr", 16, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "postman.requestEditor.about.parameters"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(5, 11, "postman.requestEditor.about.parameters"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 13, "postman.requestEditor.about.paramsColumns.field"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 15, "postman.requestEditor.about.paramsColumns.type"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 17, "postman.requestEditor.about.paramsColumns.required"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.showConditionalColumn() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showDateFormatColumn() ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showAllowedColumn() ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 19, "postman.requestEditor.about.paramsColumns.description"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.paramsRows());
  }
}
function AboutEndpointComponent_Conditional_5_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function AboutEndpointComponent_Conditional_5_For_7_Template_button_click_0_listener() {
      const \u0275$index_165_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectedRequestIdx.set(\u0275$index_165_r7));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ex_r8 = ctx.$implicit;
    const \u0275$index_165_r7 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-white", ctx_r0.selectedRequestIdx() === \u0275$index_165_r7)("shadow-sm", ctx_r0.selectedRequestIdx() === \u0275$index_165_r7)("text-slate-900", ctx_r0.selectedRequestIdx() === \u0275$index_165_r7)("dark:bg-slate-900", ctx_r0.selectedRequestIdx() === \u0275$index_165_r7)("dark:text-white", ctx_r0.selectedRequestIdx() === \u0275$index_165_r7)("text-slate-500", ctx_r0.selectedRequestIdx() !== \u0275$index_165_r7)("hover:text-slate-900", ctx_r0.selectedRequestIdx() !== \u0275$index_165_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ex_r8.label, " ");
  }
}
function AboutEndpointComponent_Conditional_5_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 32);
    \u0275\u0275element(1, "code", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r0.highlightedRequest(), \u0275\u0275sanitizeHtml);
  }
}
function AboutEndpointComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "h3", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 26)(5, "div", 27);
    \u0275\u0275repeaterCreate(6, AboutEndpointComponent_Conditional_5_For_7_Template, 2, 15, "button", 28, _forTrack2);
    \u0275\u0275elementStart(8, "div", 29)(9, "button", 30);
    \u0275\u0275listener("click", function AboutEndpointComponent_Conditional_5_Template_button_click_9_listener() {
      let tmp_2_0;
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copy(((tmp_2_0 = ctx_r0.currentRequest()) == null ? null : tmp_2_0.code) || "", "request-" + ctx_r0.selectedRequestIdx()));
    });
    \u0275\u0275elementStart(10, "mat-icon", 31);
    \u0275\u0275text(11, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, AboutEndpointComponent_Conditional_5_Conditional_14_Template, 2, 1, "pre", 32);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "postman.requestEditor.about.requestExamples"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.requestExamples());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 5, ctx_r0.copiedKey() === "request-" + ctx_r0.selectedRequestIdx() ? "postman.requestEditor.about.copied" : "postman.requestEditor.about.copy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_4_0 = ctx_r0.currentRequest()) ? 14 : -1, tmp_4_0);
  }
}
function AboutEndpointComponent_Conditional_6_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 36);
    \u0275\u0275listener("click", function AboutEndpointComponent_Conditional_6_For_7_Template_button_click_0_listener() {
      const \u0275$index_194_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectedResponseIdx.set(\u0275$index_194_r11));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r12 = ctx.$implicit;
    const \u0275$index_194_r11 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-emerald-100", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && res_r12.status === "200")("text-emerald-700", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && res_r12.status === "200")("bg-amber-100", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && res_r12.status === "404")("text-amber-700", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && res_r12.status === "404")("bg-rose-100", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && (res_r12.status === "409" || res_r12.status === "400" || res_r12.status === "500"))("text-rose-700", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && (res_r12.status === "409" || res_r12.status === "400" || res_r12.status === "500"))("bg-slate-200", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && !\u0275\u0275pureFunction0(21, _c0).includes(res_r12.status))("text-slate-900", ctx_r0.selectedResponseIdx() === \u0275$index_194_r11 && !\u0275\u0275pureFunction0(22, _c0).includes(res_r12.status))("text-slate-500", ctx_r0.selectedResponseIdx() !== \u0275$index_194_r11)("hover:text-slate-900", ctx_r0.selectedResponseIdx() !== \u0275$index_194_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", res_r12.label || res_r12.status, " ");
  }
}
function AboutEndpointComponent_Conditional_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 32);
    \u0275\u0275element(1, "code", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r0.highlightedResponse(), \u0275\u0275sanitizeHtml);
  }
}
function AboutEndpointComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "h3", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 26)(5, "div", 27);
    \u0275\u0275repeaterCreate(6, AboutEndpointComponent_Conditional_6_For_7_Template, 2, 23, "button", 35, _forTrack3);
    \u0275\u0275elementStart(8, "div", 29)(9, "button", 30);
    \u0275\u0275listener("click", function AboutEndpointComponent_Conditional_6_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copy(ctx_r0.prettyCurrentResponse(), "response-" + ctx_r0.selectedResponseIdx()));
    });
    \u0275\u0275elementStart(10, "mat-icon", 31);
    \u0275\u0275text(11, "content_copy");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, AboutEndpointComponent_Conditional_6_Conditional_14_Template, 2, 1, "pre", 32);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "postman.requestEditor.about.responseSamples"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.responses());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 5, ctx_r0.copiedKey() === "response-" + ctx_r0.selectedResponseIdx() ? "postman.requestEditor.about.copied" : "postman.requestEditor.about.copy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.responses()[ctx_r0.selectedResponseIdx()] ? 14 : -1);
  }
}
function AboutEndpointComponent_Conditional_7_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const note_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(note_r13);
  }
}
function AboutEndpointComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 2)(1, "h3", 5);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 37);
    \u0275\u0275repeaterCreate(5, AboutEndpointComponent_Conditional_7_For_6_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "postman.requestEditor.about.notes"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.notes());
  }
}
function AboutEndpointComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "mat-icon", 38);
    \u0275\u0275text(2, "menu_book");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "postman.requestEditor.about.noDocsYet"));
  }
}
var AboutEndpointComponent = class _AboutEndpointComponent {
  constructor() {
    this._highlight = inject(FuseHighlightService);
    this._sanitizer = inject(DomSanitizer);
    this._transloco = inject(TranslocoService);
    this._docs = signal(void 0);
    this._endpoint = signal(null);
    this._activeLang = toSignal(this._transloco.langChanges$, {
      initialValue: this._transloco.getActiveLang()
    });
    this.selectedRequestIdx = signal(0);
    this.selectedResponseIdx = signal(0);
    this.copiedKey = signal(null);
    this.resolvedLocale = computed(() => {
      const docs = this._docs();
      if (!docs)
        return null;
      const active = this._toLocale(this._activeLang());
      if (active && docs[active])
        return { locale: active, isFallback: false };
      if (docs.en)
        return { locale: "en", isFallback: active !== "en" };
      const firstKey = Object.keys(docs).find((k) => !!docs[k]);
      return firstKey ? { locale: firstKey, isFallback: true } : null;
    });
    this.activeDoc = computed(() => {
      const resolved = this.resolvedLocale();
      return resolved ? this._docs()?.[resolved.locale] ?? null : null;
    });
    this.showFallbackBadge = computed(() => !!this.resolvedLocale()?.isFallback);
    this.overview = computed(() => {
      const ep = this._endpoint();
      if (!ep)
        return "";
      const catalogDescription = ep.code ? getAppFeatureCatalogCopy(this._transloco, ep.code).description ?? "" : "";
      return resolveAboutOverview({
        endpoint: ep,
        catalogDescription,
        locale: this._activeLang()
      });
    });
    this.headers = computed(() => this.activeDoc()?.headers ?? []);
    this.paramsRows = computed(() => {
      const doc = this.activeDoc();
      const catalog = (this._endpoint()?.params ?? []).filter((p) => p.system !== "includeCost" && isClientVisibleBatchDependencyField(p.key));
      const englishParamDescriptions = new Map((this._docs()?.en?.params ?? []).filter((row) => row.field?.trim() && row.description?.trim()).map((row) => [row.field, row.description.trim()]));
      const resolveDescription = (field, docDescription, catalogDescription) => docDescription?.trim() || catalogDescription?.trim() || englishParamDescriptions.get(field) || "";
      const byField = /* @__PURE__ */ new Map();
      for (const p of catalog) {
        byField.set(p.key, {
          type: p.type,
          required: p.required,
          allowed: p.enum,
          requiredWhen: p.requiredWhen,
          dateFormat: p.dateFormat,
          description: p.description
        });
      }
      const endpoint = this._endpoint();
      const layout = getPostmanXorParamLayout(endpoint);
      const xorHintForField = (field) => {
        if (layout.kind === "xor") {
          const modes = [];
          if (layout.nameRows.some((r) => r.param.key === field) && isParamRequiredInPostmanUi(endpoint, { key: field }, "name")) {
            modes.push(this._transloco.translate("createBatch.searchModeOptionFullName"));
          }
          if (layout.documentRows.some((r) => r.param.key === field) && isParamRequiredInPostmanUi(endpoint, { key: field }, "document")) {
            modes.push(this._transloco.translate("createBatch.searchModeOptionDocument"));
          }
          if (layout.serialRows.some((r) => r.param.key === field) && isParamRequiredInPostmanUi(endpoint, { key: field }, "serial")) {
            modes.push(this._transloco.translate("createBatch.searchModeOptionSerial"));
          }
          if (modes.length) {
            return modes.join(" / ");
          }
        }
        if (layout.kind === "mexicoLicenseTriple") {
          if (field === "documentType" || field === "documentNumber") {
            return `${this._transloco.translate("createBatch.searchModeOptionCurp")} / ${this._transloco.translate("createBatch.searchModeOptionLicenseNumber")}`;
          }
          if (field === "firstName" || field === "lastName") {
            return this._transloco.translate("createBatch.searchModeOptionNameMexico");
          }
        }
        return void 0;
      };
      const conditionalHint = (field, rw) => {
        if (rw?.field && rw.in?.length) {
          return `${rw.field}: ${rw.in.join(", ")}`;
        }
        return xorHintForField(field);
      };
      if (doc?.params?.length) {
        return doc.params.filter((row) => row.field?.trim() && isClientVisibleBatchDependencyField(row.field)).map((row) => {
          const extra = byField.get(row.field) || {};
          byField.delete(row.field);
          return {
            field: row.field,
            type: extra.type,
            required: !!extra.required,
            allowed: extra.allowed,
            description: resolveDescription(row.field, row.description, extra.description),
            conditionalHint: conditionalHint(row.field, extra.requiredWhen),
            dateFormat: extra.dateFormat
          };
        });
      }
      return catalog.map((p) => ({
        field: p.key,
        type: p.type,
        required: !!p.required,
        allowed: p.enum,
        description: resolveDescription(p.key, void 0, p.description),
        conditionalHint: conditionalHint(p.key, p.requiredWhen),
        dateFormat: p.dateFormat
      }));
    });
    this.paramsColumnVisibility = computed(() => resolveAboutParamsColumnVisibility(this.paramsRows()));
    this.showConditionalColumn = computed(() => this.paramsColumnVisibility().showConditionalColumn);
    this.showAllowedColumn = computed(() => this.paramsColumnVisibility().showAllowedColumn);
    this.showDateFormatColumn = computed(() => this.paramsColumnVisibility().showDateFormatColumn);
    this.requestExamples = computed(() => this.activeDoc()?.requestExamples ?? []);
    this.responses = computed(() => this.activeDoc()?.responses ?? []);
    this.notes = computed(() => this.activeDoc()?.notes ?? []);
    this.currentRequest = computed(() => {
      const list = this.requestExamples();
      return list[this.selectedRequestIdx()] ?? list[0] ?? null;
    });
    this.highlightedRequest = computed(() => {
      const req = this.currentRequest();
      if (!req)
        return "";
      const language = req.language || "plaintext";
      return this._highlightSafe(req.code, language);
    });
    this.prettyCurrentResponse = computed(() => {
      const res = this.responses()[this.selectedResponseIdx()];
      if (!res)
        return "";
      return this._prettyJson(res.body);
    });
    this.highlightedResponse = computed(() => this._highlightSafe(this.prettyCurrentResponse(), "json"));
    this.isEmpty = computed(() => {
      return !this.overview() && !this.headers().length && !this.paramsRows().length && !this.requestExamples().length && !this.responses().length && !this.notes().length;
    });
  }
  set docs(value) {
    this._docs.set(value);
    this.selectedRequestIdx.set(0);
    this.selectedResponseIdx.set(0);
  }
  set endpoint(value) {
    this._endpoint.set(value);
  }
  copy(text, key) {
    return __async(this, null, function* () {
      if (!text)
        return;
      try {
        yield navigator.clipboard.writeText(text);
        this.copiedKey.set(key);
        setTimeout(() => {
          if (this.copiedKey() === key)
            this.copiedKey.set(null);
        }, 1500);
      } catch {
      }
    });
  }
  _toLocale(lang) {
    const normalized = (lang || "").toLowerCase();
    const supported = ["en", "es", "fr", "pt", "ko", "ja", "zh"];
    return supported.includes(normalized) ? normalized : null;
  }
  _prettyJson(raw) {
    if (!raw)
      return "";
    try {
      return JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      return raw;
    }
  }
  _highlightSafe(code, language) {
    if (!code)
      return "";
    try {
      const html = this._highlight.highlight(code, language);
      return this._sanitizer.sanitize(SecurityContext.HTML, html) ?? "";
    } catch {
      return this._sanitizer.sanitize(SecurityContext.HTML, code) ?? "";
    }
  }
  static {
    this.\u0275fac = function AboutEndpointComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AboutEndpointComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AboutEndpointComponent, selectors: [["postman-about-endpoint"]], hostAttrs: [1, "block", "w-full"], inputs: { docs: "docs", endpoint: "endpoint" }, decls: 9, vars: 8, consts: [[1, "mx-auto", "w-full", "max-w-4xl", "space-y-6", "p-4", "sm:p-6", "select-text"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-amber-200", "bg-amber-50", "px-3", "py-1", "text-xs", "font-medium", "text-amber-700", "dark:border-amber-500/40", "dark:bg-amber-500/10", "dark:text-amber-300"], [1, "space-y-2"], [1, "flex", "flex-col", "items-center", "justify-center", "gap-2", "rounded-xl", "border", "border-dashed", "border-slate-200", "bg-slate-50", "py-10", "text-center", "text-sm", "text-slate-500", "dark:border-slate-700", "dark:bg-slate-800/40"], [1, "icon-size-4"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-slate-500", "dark:text-slate-400"], [1, "endpoint-overview-md", "prose", "prose-sm", "max-w-none", "text-slate-700", "dark:prose-invert", "dark:text-slate-200", "prose-p:mb-0", "prose-p:leading-relaxed", "[&_p:not(:last-child)]:mb-2", 3, "innerHTML"], ["tabindex", "0", "role", "region", 1, "overflow-x-auto", "max-w-full", "rounded-xl", "border", "border-slate-200", "dark:border-slate-700"], [1, "w-full", "text-left", "text-sm"], [1, "bg-slate-50", "text-xs", "uppercase", "text-slate-500", "dark:bg-slate-800/60", "dark:text-slate-400"], [1, "px-3", "py-2", "font-medium"], [1, "divide-y", "divide-slate-100", "dark:divide-slate-800"], [1, "px-3", "py-2", "font-mono", "text-slate-700", "dark:text-slate-200"], [1, "px-3", "py-2", "font-mono", "text-slate-600", "dark:text-slate-300"], ["tabindex", "0", "role", "region", 1, "about-params-region", "overflow-x-auto", "max-w-full", "rounded-xl", "border", "border-slate-200", "dark:border-slate-700"], [1, "about-params-table", "w-full", "text-left", "text-sm"], [1, "align-top"], ["scope", "row", 1, "px-3", "py-2", "font-mono", "font-medium", "text-slate-800", "dark:text-slate-100"], [1, "px-3", "py-2", "text-slate-600", "dark:text-slate-300"], [1, "px-3", "py-2", "text-slate-600", "dark:text-slate-300", "text-sm"], [1, "px-3", "py-2", "text-slate-600", "dark:text-slate-300", "font-mono", "text-xs"], [1, "about-params-allowed", "px-3", "py-2"], [1, "about-params-description", "px-3", "py-2", "text-slate-600", "dark:text-slate-300"], [1, "text-slate-400"], [1, "flex", "flex-wrap", "gap-1"], [1, "inline-flex", "items-center", "rounded-md", "border", "border-slate-200", "bg-slate-50", "px-1.5", "py-0.5", "font-mono", "text-xs", "text-slate-700", "dark:border-slate-600", "dark:bg-slate-800", "dark:text-slate-200"], [1, "rounded-xl", "border", "border-slate-200", "dark:border-slate-700"], [1, "flex", "flex-wrap", "items-center", "gap-1", "border-b", "border-slate-200", "bg-slate-50", "px-2", "py-1.5", "dark:border-slate-700", "dark:bg-slate-800/60"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-xs", "font-medium", "transition-colors", 3, "bg-white", "shadow-sm", "text-slate-900", "dark:bg-slate-900", "dark:text-white", "text-slate-500", "hover:text-slate-900"], [1, "ml-auto", "flex", "items-center"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-md", "px-2", "py-1", "text-xs", "text-slate-500", "transition-colors", "hover:bg-slate-100", "hover:text-slate-900", "dark:hover:bg-slate-800", "dark:hover:text-white", 3, "click"], [1, "icon-size-3.5"], [1, "hljs", "block", "overflow-x-auto", "p-3", "text-xs", "leading-relaxed"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-xs", "font-medium", "transition-colors", 3, "click"], [3, "innerHTML"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "bg-emerald-100", "text-emerald-700", "bg-amber-100", "text-amber-700", "bg-rose-100", "text-rose-700", "bg-slate-200", "text-slate-900", "text-slate-500", "hover:text-slate-900"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-colors", 3, "click"], [1, "list-disc", "space-y-1.5", "pl-5", "text-sm", "text-slate-700", "dark:text-slate-200"], [1, "icon-size-8", "opacity-60"]], template: function AboutEndpointComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, AboutEndpointComponent_Conditional_1_Template, 5, 3, "div", 1)(2, AboutEndpointComponent_Conditional_2_Template, 6, 6, "section", 2)(3, AboutEndpointComponent_Conditional_3_Template, 18, 12, "section", 2)(4, AboutEndpointComponent_Conditional_4_Template, 27, 21, "section", 2)(5, AboutEndpointComponent_Conditional_5_Template, 15, 7, "section", 2)(6, AboutEndpointComponent_Conditional_6_Template, 15, 7, "section", 2)(7, AboutEndpointComponent_Conditional_7_Template, 7, 3, "section", 2)(8, AboutEndpointComponent_Conditional_8_Template, 6, 3, "div", 3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showFallbackBadge() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.overview() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.headers().length ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.paramsRows().length ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.requestExamples().length ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.responses().length ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.notes().length ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isEmpty() ? 8 : -1);
      }
    }, dependencies: [CommonModule, MatIconModule, MatIcon, MatTooltipModule, TranslocoPipe, MarkdownPipe], styles: ["\n\npre.hljs[_ngcontent-%COMP%] {\n  background-color: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  border-radius: 0.5rem;\n  margin: 0;\n}\n.about-params-region[_ngcontent-%COMP%] {\n  container: about-params/inline-size;\n}\n@container about-params (width >= 600px) {\n  .about-params-table[_ngcontent-%COMP%]   .about-params-allowed[_ngcontent-%COMP%] {\n    min-inline-size: 14rem;\n  }\n  .about-params-table[_ngcontent-%COMP%]   .about-params-description[_ngcontent-%COMP%] {\n    min-inline-size: 16rem;\n  }\n}\n@container about-params (width < 600px) {\n  .about-params-table[_ngcontent-%COMP%], \n   .about-params-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%], \n   .about-params-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%], \n   .about-params-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], \n   .about-params-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   .about-params-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .about-params-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .about-params-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    padding: 0.75rem 0.875rem;\n  }\n  .about-params-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n    padding: 0 0 0.375rem;\n    font-size: 0.8125rem;\n    overflow-wrap: anywhere;\n  }\n  .about-params-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 6.5rem minmax(0, 1fr);\n    gap: 0.75rem;\n    align-items: baseline;\n    padding: 0.2rem 0;\n    min-inline-size: 0;\n    overflow-wrap: anywhere;\n  }\n  .about-params-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    font-family:\n      ui-sans-serif,\n      system-ui,\n      sans-serif;\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: rgb(100, 116, 139);\n  }\n}\n.dark[_nghost-%COMP%]   .about-params-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before, .dark   [_nghost-%COMP%]   .about-params-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=about-endpoint.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AboutEndpointComponent, [{
    type: Component,
    args: [{ selector: "postman-about-endpoint", standalone: true, imports: [CommonModule, MatIconModule, MatTooltipModule, TranslocoPipe, MarkdownPipe], host: { class: "block w-full" }, template: `
        <div class="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6 select-text">
                    @if (showFallbackBadge()) {
                        <div
                            class="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300"
                        >
                            <mat-icon class="icon-size-4">translate</mat-icon>
                            {{ 'postman.requestEditor.about.fallbackLocale' | transloco }}
                        </div>
                    }

                    @if (overview()) {
                        <section class="space-y-2">
                            <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {{ 'postman.requestEditor.about.overview' | transloco }}
                            </h3>
                            <div
                                class="endpoint-overview-md prose prose-sm max-w-none text-slate-700 dark:prose-invert dark:text-slate-200 prose-p:mb-0 prose-p:leading-relaxed [&_p:not(:last-child)]:mb-2"
                                [innerHTML]="overview() | markdown"
                            ></div>
                        </section>
                    }

                    @if (headers().length) {
                        <section class="space-y-2">
                            <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {{ 'postman.requestEditor.about.headers' | transloco }}
                            </h3>
                            <div
                                tabindex="0"
                                role="region"
                                [attr.aria-label]="'postman.requestEditor.about.headers' | transloco"
                                class="overflow-x-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-700"
                            >
                                <table class="w-full text-left text-sm">
                                    <thead
                                        class="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400"
                                    >
                                        <tr>
                                            <th class="px-3 py-2 font-medium">
                                                {{ 'postman.requestEditor.headers.key' | transloco }}
                                            </th>
                                            <th class="px-3 py-2 font-medium">
                                                {{ 'postman.requestEditor.headers.value' | transloco }}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                        @for (h of headers(); track h.name) {
                                            <tr>
                                                <td class="px-3 py-2 font-mono text-slate-700 dark:text-slate-200">
                                                    {{ h.name }}
                                                </td>
                                                <td class="px-3 py-2 font-mono text-slate-600 dark:text-slate-300">
                                                    {{ h.value }}
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    }

                    @if (paramsRows().length) {
                        <section class="space-y-2">
                            <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {{ 'postman.requestEditor.about.parameters' | transloco }}
                            </h3>
                            <div
                                tabindex="0"
                                role="region"
                                [attr.aria-label]="'postman.requestEditor.about.parameters' | transloco"
                                class="about-params-region overflow-x-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-700"
                            >
                                <table class="about-params-table w-full text-left text-sm">
                                    <thead
                                        class="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400"
                                    >
                                        <tr>
                                            <th class="px-3 py-2 font-medium">
                                                {{ 'postman.requestEditor.about.paramsColumns.field' | transloco }}
                                            </th>
                                            <th class="px-3 py-2 font-medium">
                                                {{ 'postman.requestEditor.about.paramsColumns.type' | transloco }}
                                            </th>
                                            <th class="px-3 py-2 font-medium">
                                                {{ 'postman.requestEditor.about.paramsColumns.required' | transloco }}
                                            </th>
                                            @if (showConditionalColumn()) {
                                                <th class="px-3 py-2 font-medium">
                                                    {{ 'postman.requestEditor.about.paramsColumns.conditional' | transloco }}
                                                </th>
                                            }
                                            @if (showDateFormatColumn()) {
                                                <th class="px-3 py-2 font-medium">
                                                    {{ 'postman.requestEditor.about.paramsColumns.dateFormat' | transloco }}
                                                </th>
                                            }
                                            @if (showAllowedColumn()) {
                                                <th class="px-3 py-2 font-medium">
                                                    {{ 'postman.requestEditor.about.paramsColumns.allowed' | transloco }}
                                                </th>
                                            }
                                            <th class="px-3 py-2 font-medium">
                                                {{ 'postman.requestEditor.about.paramsColumns.description' | transloco }}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                        @for (row of paramsRows(); track row.field) {
                                            <tr class="align-top">
                                                <th
                                                    scope="row"
                                                    class="px-3 py-2 font-mono font-medium text-slate-800 dark:text-slate-100"
                                                >
                                                    {{ row.field }}
                                                </th>
                                                <td
                                                    class="px-3 py-2 text-slate-600 dark:text-slate-300"
                                                    [attr.data-label]="'postman.requestEditor.about.paramsColumns.type' | transloco"
                                                >
                                                    {{ row.type || '\u2014' }}
                                                </td>
                                                <td
                                                    class="px-3 py-2 text-slate-600 dark:text-slate-300"
                                                    [attr.data-label]="'postman.requestEditor.about.paramsColumns.required' | transloco"
                                                >
                                                    {{ (row.required ? 'postman.requestEditor.about.yes' : 'postman.requestEditor.about.no') | transloco }}
                                                </td>
                                                @if (showConditionalColumn()) {
                                                    <td
                                                        class="px-3 py-2 text-slate-600 dark:text-slate-300 text-sm"
                                                        [attr.data-label]="'postman.requestEditor.about.paramsColumns.conditional' | transloco"
                                                    >
                                                        @if (row.conditionalHint) {
                                                            {{ row.conditionalHint }}
                                                        } @else {
                                                            <span class="text-slate-400">\u2014</span>
                                                        }
                                                    </td>
                                                }
                                                @if (showDateFormatColumn()) {
                                                    <td
                                                        class="px-3 py-2 text-slate-600 dark:text-slate-300 font-mono text-xs"
                                                        [attr.data-label]="'postman.requestEditor.about.paramsColumns.dateFormat' | transloco"
                                                    >
                                                        {{ row.dateFormat || '\u2014' }}
                                                    </td>
                                                }
                                                @if (showAllowedColumn()) {
                                                    <td
                                                        class="about-params-allowed px-3 py-2"
                                                        [attr.data-label]="'postman.requestEditor.about.paramsColumns.allowed' | transloco"
                                                    >
                                                        @if (row.allowed?.length) {
                                                            <div class="flex flex-wrap gap-1">
                                                                @for (allowed of row.allowed; track allowed) {
                                                                    <span
                                                                        class="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                                                                        >{{ allowed }}</span
                                                                    >
                                                                }
                                                            </div>
                                                        } @else {
                                                            <span class="text-slate-400">\u2014</span>
                                                        }
                                                    </td>
                                                }
                                                <td
                                                    class="about-params-description px-3 py-2 text-slate-600 dark:text-slate-300"
                                                    [attr.data-label]="'postman.requestEditor.about.paramsColumns.description' | transloco"
                                                >
                                                    {{ row.description || '\u2014' }}
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    }

                    @if (requestExamples().length) {
                        <section class="space-y-2">
                            <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {{ 'postman.requestEditor.about.requestExamples' | transloco }}
                            </h3>
                            <div class="rounded-xl border border-slate-200 dark:border-slate-700">
                                <div
                                    class="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800/60"
                                >
                                    @for (ex of requestExamples(); let i = $index; track ex.lang) {
                                        <button
                                            type="button"
                                            class="rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                                            [class.bg-white]="selectedRequestIdx() === i"
                                            [class.shadow-sm]="selectedRequestIdx() === i"
                                            [class.text-slate-900]="selectedRequestIdx() === i"
                                            [class.dark:bg-slate-900]="selectedRequestIdx() === i"
                                            [class.dark:text-white]="selectedRequestIdx() === i"
                                            [class.text-slate-500]="selectedRequestIdx() !== i"
                                            [class.hover:text-slate-900]="selectedRequestIdx() !== i"
                                            (click)="selectedRequestIdx.set(i)"
                                        >
                                            {{ ex.label }}
                                        </button>
                                    }
                                    <div class="ml-auto flex items-center">
                                        <button
                                            type="button"
                                            class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                                            (click)="copy(currentRequest()?.code || '', 'request-' + selectedRequestIdx())"
                                        >
                                            <mat-icon class="icon-size-3.5">content_copy</mat-icon>
                                            {{ (copiedKey() === 'request-' + selectedRequestIdx() ? 'postman.requestEditor.about.copied' : 'postman.requestEditor.about.copy') | transloco }}
                                        </button>
                                    </div>
                                </div>
                                @if (currentRequest(); as req) {
                                    <pre
                                        class="hljs block overflow-x-auto p-3 text-xs leading-relaxed"
                                    ><code [innerHTML]="highlightedRequest()"></code></pre>
                                }
                            </div>
                        </section>
                    }

                    @if (responses().length) {
                        <section class="space-y-2">
                            <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {{ 'postman.requestEditor.about.responseSamples' | transloco }}
                            </h3>
                            <div class="rounded-xl border border-slate-200 dark:border-slate-700">
                                <div
                                    class="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800/60"
                                >
                                    @for (res of responses(); let i = $index; track res.status) {
                                        <button
                                            type="button"
                                            class="rounded-md px-2.5 py-1 text-xs font-semibold transition-colors"
                                            [class.bg-emerald-100]="selectedResponseIdx() === i && res.status === '200'"
                                            [class.text-emerald-700]="selectedResponseIdx() === i && res.status === '200'"
                                            [class.bg-amber-100]="selectedResponseIdx() === i && res.status === '404'"
                                            [class.text-amber-700]="selectedResponseIdx() === i && res.status === '404'"
                                            [class.bg-rose-100]="selectedResponseIdx() === i && (res.status === '409' || res.status === '400' || res.status === '500')"
                                            [class.text-rose-700]="selectedResponseIdx() === i && (res.status === '409' || res.status === '400' || res.status === '500')"
                                            [class.bg-slate-200]="selectedResponseIdx() === i && !['200','404','409','400','500'].includes(res.status)"
                                            [class.text-slate-900]="selectedResponseIdx() === i && !['200','404','409','400','500'].includes(res.status)"
                                            [class.text-slate-500]="selectedResponseIdx() !== i"
                                            [class.hover:text-slate-900]="selectedResponseIdx() !== i"
                                            (click)="selectedResponseIdx.set(i)"
                                        >
                                            {{ res.label || res.status }}
                                        </button>
                                    }
                                    <div class="ml-auto flex items-center">
                                        <button
                                            type="button"
                                            class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                                            (click)="copy(prettyCurrentResponse(), 'response-' + selectedResponseIdx())"
                                        >
                                            <mat-icon class="icon-size-3.5">content_copy</mat-icon>
                                            {{ (copiedKey() === 'response-' + selectedResponseIdx() ? 'postman.requestEditor.about.copied' : 'postman.requestEditor.about.copy') | transloco }}
                                        </button>
                                    </div>
                                </div>
                                @if (responses()[selectedResponseIdx()]) {
                                    <pre
                                        class="hljs block overflow-x-auto p-3 text-xs leading-relaxed"
                                    ><code [innerHTML]="highlightedResponse()"></code></pre>
                                }
                            </div>
                        </section>
                    }

                    @if (notes().length) {
                        <section class="space-y-2">
                            <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {{ 'postman.requestEditor.about.notes' | transloco }}
                            </h3>
                            <ul class="list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-200">
                                @for (note of notes(); track note) {
                                    <li>{{ note }}</li>
                                }
                            </ul>
                        </section>
                    }

                    @if (isEmpty()) {
                        <div
                            class="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 bg-slate-50 py-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/40"
                        >
                            <mat-icon class="icon-size-8 opacity-60">menu_book</mat-icon>
                            <span>{{ 'postman.requestEditor.about.noDocsYet' | transloco }}</span>
                        </div>
                    }
                </div>
    `, styles: ["/* angular:styles/component:scss;8963d88488d2d74374a4bae2b90e7414d8732707da1d1cc3efdb674c7ac0f450;/private/tmp/verifik-sync-dev/frontend/src/app/modules/postman/request-editor/about-endpoint.component.ts */\npre.hljs {\n  background-color: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  border-radius: 0.5rem;\n  margin: 0;\n}\n.about-params-region {\n  container: about-params/inline-size;\n}\n@container about-params (width >= 600px) {\n  .about-params-table .about-params-allowed {\n    min-inline-size: 14rem;\n  }\n  .about-params-table .about-params-description {\n    min-inline-size: 16rem;\n  }\n}\n@container about-params (width < 600px) {\n  .about-params-table,\n  .about-params-table thead,\n  .about-params-table tbody,\n  .about-params-table tr,\n  .about-params-table th,\n  .about-params-table td {\n    display: block;\n  }\n  .about-params-table thead {\n    display: none;\n  }\n  .about-params-table tbody tr {\n    padding: 0.75rem 0.875rem;\n  }\n  .about-params-table tbody th {\n    padding: 0 0 0.375rem;\n    font-size: 0.8125rem;\n    overflow-wrap: anywhere;\n  }\n  .about-params-table td {\n    display: grid;\n    grid-template-columns: 6.5rem minmax(0, 1fr);\n    gap: 0.75rem;\n    align-items: baseline;\n    padding: 0.2rem 0;\n    min-inline-size: 0;\n    overflow-wrap: anywhere;\n  }\n  .about-params-table td::before {\n    content: attr(data-label);\n    font-family:\n      ui-sans-serif,\n      system-ui,\n      sans-serif;\n    font-size: 0.6875rem;\n    font-weight: 600;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: rgb(100, 116, 139);\n  }\n}\n:host-context(.dark) .about-params-table td::before {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=about-endpoint.component.css.map */\n"] }]
  }], null, { docs: [{
    type: Input,
    args: [{ required: false }]
  }], endpoint: [{
    type: Input,
    args: [{ required: false }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AboutEndpointComponent, { className: "AboutEndpointComponent", filePath: "src/app/modules/postman/request-editor/about-endpoint.component.ts", lineNumber: 428 });
})();

// src/app/modules/postman/postman-audit-image.util.ts
var AUDIT_IMAGE_OMITTED_PLACEHOLDER = "[image omitted \u2014 see preview]";
var IMAGE_KEYS = /* @__PURE__ */ new Set(["screenshotbase64", "screenshot"]);
var isAuditImageKey = (key) => {
  const normalized = key.toLowerCase();
  return IMAGE_KEYS.has(normalized) || normalized.endsWith("screenshotbase64");
};
var looksLikeImageBase64 = (value) => {
  if (typeof value !== "string")
    return false;
  const trimmed = value.trim();
  if (!trimmed)
    return false;
  if (trimmed.toLowerCase().startsWith("data:image/"))
    return true;
  return /^(iVBOR|\/9j\/|R0lGOD|UklGR)/.test(trimmed);
};
var normalizeImageDataUrl = (raw) => {
  const trimmed = raw.trim();
  if (trimmed.toLowerCase().startsWith("data:image/"))
    return trimmed;
  return `data:image/png;base64,${trimmed}`;
};
var isTinyAuditPlaceholder = (raw) => {
  const payload = raw.includes("base64,") ? raw.slice(raw.indexOf("base64,") + 7) : raw;
  return payload.replace(/\s+/g, "").length < 200;
};
var extractFirstAuditImageDeep = (value) => {
  if (value === null || typeof value !== "object")
    return null;
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = extractFirstAuditImageDeep(item);
      if (found)
        return found;
    }
    return null;
  }
  const record = value;
  for (const key of Object.keys(record)) {
    const nested = record[key];
    if (typeof nested === "string" && isAuditImageKey(key) && looksLikeImageBase64(nested)) {
      return nested;
    }
    if (nested !== null && typeof nested === "object") {
      const found = extractFirstAuditImageDeep(nested);
      if (found)
        return found;
    }
  }
  return null;
};
var redactAuditImages = (value) => {
  if (Array.isArray(value))
    return value.map((item) => redactAuditImages(item));
  if (value === null || typeof value !== "object")
    return value;
  const record = value;
  const next = {};
  for (const key of Object.keys(record)) {
    const nested = record[key];
    if (typeof nested === "string" && isAuditImageKey(key) && looksLikeImageBase64(nested)) {
      next[key] = AUDIT_IMAGE_OMITTED_PLACEHOLDER;
      continue;
    }
    next[key] = redactAuditImages(nested);
  }
  return next;
};

// src/app/modules/postman/response-viewer/json-table.component.ts
function JsonTableComponent_ng_container_0_div_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "postman.jsonTable.null"));
  }
}
function JsonTableComponent_ng_container_0_div_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1);
  }
}
function JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 12);
    \u0275\u0275text(2, " [Base64 payload omitted for print] ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_template_2_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "img", 15);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(4).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.imageSrc(d_r1), \u0275\u0275sanitizeUrl)("alt", \u0275\u0275pipeBind1(2, 2, "postman.responseViewer.auditPreview"));
  }
}
function JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_template_2_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(4).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1);
  }
}
function JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_template_2_div_0_Template, 3, 4, "div", 13)(1, JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_template_2_ng_template_1_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const plainString_r3 = \u0275\u0275reference(2);
    const d_r1 = \u0275\u0275nextContext(3).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r1.isImageValue(d_r1))("ngIfElse", plainString_r3);
  }
}
function JsonTableComponent_ng_container_0_div_1_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_container_1_Template, 3, 0, "ng-container", 5)(2, JsonTableComponent_ng_container_0_div_1_ng_container_3_ng_template_2_Template, 3, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const printOrNormalString_r4 = \u0275\u0275reference(3);
    const d_r1 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.compactPrint && ctx_r1.isLargeBase64String(d_r1))("ngIfElse", printOrNormalString_r4);
  }
}
function JsonTableComponent_ng_container_0_div_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r1);
  }
}
function JsonTableComponent_ng_container_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, JsonTableComponent_ng_container_0_div_1_span_1_Template, 3, 3, "span", 7)(2, JsonTableComponent_ng_container_0_div_1_span_2_Template, 2, 1, "span", 8)(3, JsonTableComponent_ng_container_0_div_1_ng_container_3_Template, 4, 2, "ng-container", 3)(4, JsonTableComponent_ng_container_0_div_1_span_4_Template, 2, 1, "span", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("text-[11px]", ctx_r1.compactPrint)("leading-snug", ctx_r1.compactPrint);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", d_r1 === null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", typeof d_r1 === "boolean");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", typeof d_r1 === "string");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", typeof d_r1 === "number");
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx, " ");
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_1_Conditional_2_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "postman-json-table", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" #", i_r6 + 1, " ");
    \u0275\u0275advance();
    \u0275\u0275property("data", item_r5)("expandAll", true)("compactPrint", true)("depth", ctx_r1.depth + 1);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, JsonTableComponent_ng_container_0_ng_container_2_div_1_Conditional_2_div_0_Template, 4, 5, "div", 22);
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(3).ngIf;
    \u0275\u0275property("ngForOf", d_r1);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275template(1, JsonTableComponent_ng_container_0_ng_container_2_div_1_Conditional_1_Template, 2, 1, "div", 20)(2, JsonTableComponent_ng_container_0_ng_container_2_div_1_Conditional_2_Template, 1, 1, "div", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const d_r1 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.compactArrayPrimitives(d_r1)) ? 1 : 2, tmp_5_0);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "postman-json-table", 24);
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(3).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("data", d_r1[ctx])("expandAll", true)("compactPrint", true)("depth", ctx_r1.depth);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_0_Conditional_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 31);
    \u0275\u0275element(4, "postman-json-table", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const key_r7 = ctx.$implicit;
    const d_r1 = \u0275\u0275nextContext(6).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("col-span-full", ctx_r1.isLongScalarValue(d_r1[key_r7]));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatKey(key_r7), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("data", d_r1[key_r7])("expandAll", true)("compactPrint", true)("depth", ctx_r1.depth + 1);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275template(1, JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_0_Conditional_0_div_1_Template, 5, 7, "div", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const scalarKeys_r8 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", scalarKeys_r8);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_0_Conditional_0_Template, 2, 1, "div", 27);
  }
  if (rf & 2) {
    \u0275\u0275conditional(ctx.length > 0 ? 0 : -1);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "postman-json-table", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const key_r9 = ctx.$implicit;
    const d_r1 = \u0275\u0275nextContext(4).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatKey(key_r9), " ");
    \u0275\u0275advance();
    \u0275\u0275property("data", d_r1[key_r9])("expandAll", true)("compactPrint", true)("depth", ctx_r1.depth + 1);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate("{}");
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_0_Template, 1, 1);
    \u0275\u0275repeaterCreate(1, JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_For_2_Template, 4, 5, "div", 25, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(3, JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Conditional_3_Template, 2, 1, "div", 26);
  }
  if (rf & 2) {
    let tmp_6_0;
    const d_r1 = \u0275\u0275nextContext(3).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.getCompactScalarKeys(d_r1)) ? 0 : -1, tmp_6_0);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.getCompactNestedKeys(d_r1));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.getDisplayKeys(d_r1).length === 0 ? 3 : -1);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_1_Template, 1, 4, "postman-json-table", 24)(2, JsonTableComponent_ng_container_0_ng_container_2_div_2_Conditional_2_Template, 4, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const d_r1 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.shouldUnwrapSingleKey(d_r1)) ? 1 : 2, tmp_5_0);
  }
}
function JsonTableComponent_ng_container_0_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, JsonTableComponent_ng_container_0_ng_container_2_div_1_Template, 3, 1, "div", 18)(2, JsonTableComponent_ng_container_0_ng_container_2_div_2_Template, 3, 1, "div", 3);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isArray(d_r1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isObject(d_r1));
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_div_0_table_7_tr_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 41)(1, "td", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 43);
    \u0275\u0275element(4, "postman-json-table", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    const i_r12 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", i_r12, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("data", item_r11)("expandAll", ctx_r1._expandAll)("compactPrint", ctx_r1.compactPrint)("depth", ctx_r1.depth + 1);
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_div_0_table_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 39)(1, "tbody");
    \u0275\u0275template(2, JsonTableComponent_ng_container_0_ng_template_3_div_0_table_7_tr_2_Template, 5, 5, "tr", 40);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(3).ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", d_r1);
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36);
    \u0275\u0275listener("click", function JsonTableComponent_ng_container_0_ng_template_3_div_0_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleExpanded());
    });
    \u0275\u0275elementStart(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, JsonTableComponent_ng_container_0_ng_template_3_div_0_table_7_Template, 3, 1, "table", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isExpanded ? "\u25BC" : "\u25B6");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(6, 4, "postman.jsonTable.array"), " (", d_r1.length, ")");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isExpanded);
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_div_1_table_9_tr_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 41)(1, "td", 45);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 46);
    \u0275\u0275element(4, "postman-json-table", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const key_r14 = ctx.$implicit;
    const d_r1 = \u0275\u0275nextContext(4).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("title", key_r14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatKey(key_r14), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("data", d_r1[key_r14])("expandAll", ctx_r1._expandAll)("compactPrint", ctx_r1.compactPrint)("depth", ctx_r1.depth + 1);
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_div_1_table_9_tr_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate("{}");
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_div_1_table_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 39)(1, "tbody");
    \u0275\u0275template(2, JsonTableComponent_ng_container_0_ng_template_3_div_1_table_9_tr_2_Template, 5, 6, "tr", 40)(3, JsonTableComponent_ng_container_0_ng_template_3_div_1_table_9_tr_3_Template, 3, 1, "tr", 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(3).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.getKeys(d_r1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getKeys(d_r1).length === 0);
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 36);
    \u0275\u0275listener("click", function JsonTableComponent_ng_container_0_ng_template_3_div_1_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleExpanded());
    });
    \u0275\u0275elementStart(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, JsonTableComponent_ng_container_0_ng_template_3_div_1_table_9_Template, 4, 2, "table", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isExpanded ? "\u25BC" : "\u25B6");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", \u0275\u0275pipeBind1(6, 5, "postman.jsonTable.object"), " (", ctx_r1.getKeys(d_r1).length, " ", ctx_r1.getKeys(d_r1).length === 1 ? \u0275\u0275pipeBind1(7, 7, "postman.jsonTable.key") : \u0275\u0275pipeBind1(8, 9, "postman.jsonTable.keys"), ")");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.isExpanded);
  }
}
function JsonTableComponent_ng_container_0_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, JsonTableComponent_ng_container_0_ng_template_3_div_0_Template, 8, 6, "div", 33)(1, JsonTableComponent_ng_container_0_ng_template_3_div_1_Template, 10, 11, "div", 34);
  }
  if (rf & 2) {
    const d_r1 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngIf", ctx_r1.isArray(d_r1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isObject(d_r1));
  }
}
function JsonTableComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, JsonTableComponent_ng_container_0_div_1_Template, 5, 8, "div", 4)(2, JsonTableComponent_ng_container_0_ng_container_2_Template, 3, 2, "ng-container", 5)(3, JsonTableComponent_ng_container_0_ng_template_3_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const d_r1 = ctx.ngIf;
    const standardTableView_r15 = \u0275\u0275reference(4);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isPrimitive(d_r1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.compactPrint && !ctx_r1.isPrimitive(d_r1))("ngIfElse", standardTableView_r15);
  }
}
var JsonTableComponent = class _JsonTableComponent {
  constructor() {
    this._sanitizer = inject(DomSanitizer);
    this._userToggled = false;
    this.isExpanded = true;
    this.depth = 0;
    this.compactPrint = false;
    this._expandAll = false;
  }
  set data(val) {
    this._data = val;
    this.parsedData = this.tryParse(val);
    if (!this._userToggled) {
      this.isExpanded = this._expandAll || this.depth < 2;
    }
  }
  set expandAll(value) {
    if (value) {
      this.isExpanded = true;
    }
    this._expandAll = value;
  }
  ngOnInit() {
    if (!this._userToggled) {
      this.isExpanded = this._expandAll || this.depth < 2;
    }
  }
  formatKey(key) {
    return formatHumanReadableKey(key);
  }
  toggleExpanded() {
    this._userToggled = true;
    this.isExpanded = !this.isExpanded;
  }
  tryParse(val) {
    if (typeof val === "string") {
      try {
        const trimmed = val.trim();
        if (trimmed.startsWith("{") && trimmed.endsWith("}") || trimmed.startsWith("[") && trimmed.endsWith("]")) {
          const parsed = JSON.parse(val);
          if (typeof parsed === "object" && parsed !== null) {
            return parsed;
          }
        }
      } catch {
      }
    }
    return val;
  }
  typeof(val) {
    return typeof val;
  }
  isPrimitive(val) {
    return val === null || typeof val !== "object";
  }
  isArray(val) {
    return Array.isArray(val);
  }
  isObject(val) {
    return val !== null && typeof val === "object" && !Array.isArray(val);
  }
  getKeys(val) {
    return Object.keys(val);
  }
  getDisplayKeys(val) {
    const keys = this.getKeys(val);
    if (!this.compactPrint)
      return keys;
    return keys.filter((k) => {
      const v = val[k];
      if (v === null || v === void 0)
        return false;
      if (typeof v === "string" && !v.trim())
        return false;
      if (Array.isArray(v) && v.length === 0)
        return false;
      if (this.isObject(v) && this.getDisplayKeys(v).length === 0)
        return false;
      return true;
    });
  }
  shouldUnwrapSingleKey(val) {
    if (!this.compactPrint || !this.isObject(val))
      return null;
    const keys = this.getDisplayKeys(val);
    if (keys.length === 1 && keys[0] === "data" && this.isObject(val["data"])) {
      return "data";
    }
    return null;
  }
  getCompactScalarKeys(val) {
    return this.getDisplayKeys(val).filter((k) => this.isPrimitive(this.tryParse(val[k])));
  }
  getCompactNestedKeys(val) {
    return this.getDisplayKeys(val).filter((k) => !this.isPrimitive(this.tryParse(val[k])));
  }
  isLongScalarValue(val) {
    if (typeof val !== "string")
      return false;
    return val.trim().length > 100 || val.includes("\n");
  }
  compactArrayPrimitives(arr) {
    if (!arr.length || !arr.every((item) => this.isPrimitive(item)))
      return null;
    const items = arr.filter((v) => v !== null && v !== void 0 && String(v).trim() !== "");
    if (!items.length)
      return null;
    return items.map((v) => String(v).trim()).join(", ");
  }
  isLargeBase64String(val) {
    const trimmed = val.trim();
    if (trimmed.startsWith("data:application/pdf;base64,") && trimmed.length > 120) {
      return true;
    }
    return trimmed.length > 400 && /^[A-Za-z0-9+/=]+$/.test(trimmed);
  }
  isImageValue(val) {
    return typeof val === "string" && looksLikeImageBase64(val);
  }
  imageSrc(val) {
    const normalized = normalizeImageDataUrl(val);
    if (!isSafeRasterImageDataUrl(normalized)) {
      return this._sanitizer.bypassSecurityTrustUrl("");
    }
    return this._sanitizer.bypassSecurityTrustUrl(normalized);
  }
  static {
    this.\u0275fac = function JsonTableComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _JsonTableComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _JsonTableComponent, selectors: [["postman-json-table"]], inputs: { depth: "depth", compactPrint: "compactPrint", data: "data", expandAll: "expandAll" }, decls: 1, vars: 1, consts: [["standardTableView", ""], ["printOrNormalString", ""], ["plainString", ""], [4, "ngIf"], ["class", "font-mono text-xs text-slate-800 dark:text-slate-200 break-words whitespace-pre-wrap select-text", 3, "text-[11px]", "leading-snug", 4, "ngIf"], [4, "ngIf", "ngIfElse"], [1, "font-mono", "text-xs", "text-slate-800", "dark:text-slate-200", "break-words", "whitespace-pre-wrap", "select-text"], ["class", "text-slate-400 italic", 4, "ngIf"], ["class", "text-purple-600 dark:text-purple-400", 4, "ngIf"], ["class", "text-blue-600 dark:text-blue-400 print:text-slate-900", 4, "ngIf"], [1, "text-slate-400", "italic"], [1, "text-purple-600", "dark:text-purple-400"], [1, "font-mono", "text-[11px]", "italic", "text-slate-500", "dark:text-slate-400"], ["class", "space-y-2", 4, "ngIf", "ngIfElse"], [1, "space-y-2"], [1, "max-h-64", "max-w-full", "rounded-lg", "border", "border-slate-200", "object-contain", "dark:border-slate-700", 3, "src", "alt"], [1, "font-sans", "text-slate-900", "dark:text-slate-100", "print:text-slate-900"], [1, "text-blue-600", "dark:text-blue-400", "print:text-slate-900"], ["class", "space-y-1.5", 4, "ngIf"], [1, "space-y-1.5"], [1, "rounded", "border", "border-slate-200", "bg-slate-50/70", "px-2.5", "py-1.5", "text-[11px]", "text-slate-800", "dark:border-slate-700", "dark:bg-slate-900/50", "dark:text-slate-200", "print:border-slate-300", "print:bg-white", "print:text-slate-900"], [1, "rounded", "border", "border-slate-200", "p-2", "dark:border-slate-800", "print:border-slate-300", "print:p-1.5", "break-inside-avoid"], ["class", "rounded border border-slate-200 p-2 dark:border-slate-800 print:border-slate-300 print:p-1.5 break-inside-avoid", 4, "ngFor", "ngForOf"], [1, "mb-1", "text-[10px]", "font-mono", "font-semibold", "uppercase", "tracking-wide", "text-slate-400", "print:text-slate-500"], [3, "data", "expandAll", "compactPrint", "depth"], [1, "mt-2", "rounded", "border", "border-slate-200", "p-2", "dark:border-slate-800", "print:border-slate-300", "print:p-1.5"], [1, "text-[11px]", "italic", "text-slate-400"], [1, "grid", "grid-cols-1", "gap-x-4", "gap-y-1", "rounded", "border", "border-slate-200", "bg-slate-50/50", "p-2", "sm:grid-cols-2", "print:grid-cols-2", "dark:border-slate-800", "dark:bg-slate-900/40", "print:border-slate-300", "print:bg-white"], ["class", "min-w-0 py-0.5", 3, "col-span-full", 4, "ngFor", "ngForOf"], [1, "min-w-0", "py-0.5"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-slate-500", "dark:text-slate-400", "print:text-slate-600"], [1, "mt-0.5"], [1, "mb-1.5", "border-b", "border-slate-200", "pb-1", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-slate-600", "dark:border-slate-800", "dark:text-slate-300", "print:border-slate-300", "print:text-slate-800"], ["class", "border dark:border-slate-800 rounded-md overflow-hidden my-1", 4, "ngIf"], ["class", "border dark:border-slate-800 rounded-md overflow-hidden my-1 shadow-sm", 4, "ngIf"], [1, "border", "dark:border-slate-800", "rounded-md", "overflow-hidden", "my-1"], [1, "px-2", "py-1", "bg-slate-100", "dark:bg-slate-800/50", "text-xs", "text-slate-500", "font-mono", "border-b", "dark:border-slate-800", "cursor-pointer", "hover:bg-slate-200", "dark:hover:bg-slate-700/50", "transition-colors", "flex", "items-center", "gap-2", "select-none", 3, "click"], [1, "text-[10px]"], ["class", "w-full text-left text-xs border-collapse", 4, "ngIf"], [1, "w-full", "text-left", "text-xs", "border-collapse"], ["class", "border-b dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900/30", 4, "ngFor", "ngForOf"], [1, "border-b", "dark:border-slate-800", "last:border-0", "hover:bg-slate-50", "dark:hover:bg-slate-900/30"], [1, "p-2", "w-10", "text-slate-400", "font-mono", "text-[10px]", "border-r", "dark:border-slate-800", "text-center", "align-top", "bg-slate-50/50", "dark:bg-slate-900/20"], [1, "p-2"], [1, "border", "dark:border-slate-800", "rounded-md", "overflow-hidden", "my-1", "shadow-sm"], [1, "p-2.5", "w-1/3", "min-w-[120px]", "max-w-[210px]", "align-top", "font-medium", "text-slate-600", "dark:text-slate-400", "border-r", "dark:border-slate-800", "bg-slate-50/50", "dark:bg-slate-900/20", "break-words", 3, "title"], [1, "p-2.5"], [1, "p-2", "text-slate-400", "italic"]], template: function JsonTableComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, JsonTableComponent_ng_container_0_Template, 5, 3, "ng-container", 3);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.parsedData);
      }
    }, dependencies: [_JsonTableComponent, CommonModule, NgForOf, NgIf, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=json-table.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JsonTableComponent, [{
    type: Component,
    args: [{ selector: "postman-json-table", standalone: true, imports: [CommonModule, JsonTableComponent, TranslocoPipe], template: `
    <ng-container *ngIf="parsedData as d">
      <!-- Primitives -->
      <div
        *ngIf="isPrimitive(d)"
        class="font-mono text-xs text-slate-800 dark:text-slate-200 break-words whitespace-pre-wrap select-text"
        [class.text-[11px]]="compactPrint"
        [class.leading-snug]="compactPrint"
      >
        <span *ngIf="d === null" class="text-slate-400 italic">{{
          'postman.jsonTable.null' | transloco
        }}</span>
        <span *ngIf="typeof d === 'boolean'" class="text-purple-600 dark:text-purple-400">{{ d }}</span>
        <ng-container *ngIf="typeof d === 'string'">
          <ng-container *ngIf="compactPrint && isLargeBase64String(d); else printOrNormalString">
            <span class="font-mono text-[11px] italic text-slate-500 dark:text-slate-400">
              [Base64 payload omitted for print]
            </span>
          </ng-container>
          <ng-template #printOrNormalString>
            <div *ngIf="isImageValue(d); else plainString" class="space-y-2">
              <img
                [src]="imageSrc(d)"
                [alt]="'postman.responseViewer.auditPreview' | transloco"
                class="max-h-64 max-w-full rounded-lg border border-slate-200 object-contain dark:border-slate-700"
              />
            </div>
            <ng-template #plainString>
              <span class="font-sans text-slate-900 dark:text-slate-100 print:text-slate-900">{{ d }}</span>
            </ng-template>
          </ng-template>
        </ng-container>
        <span *ngIf="typeof d === 'number'" class="text-blue-600 dark:text-blue-400 print:text-slate-900">{{ d }}</span>
      </div>

      <!-- Compact Print Mode Layout -->
      <ng-container *ngIf="compactPrint && !isPrimitive(d); else standardTableView">
        <!-- Arrays in compact print mode -->
        <div *ngIf="isArray(d)" class="space-y-1.5">
          @if (compactArrayPrimitives(d); as primitiveItems) {
            <div class="rounded border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-[11px] text-slate-800 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200 print:border-slate-300 print:bg-white print:text-slate-900">
              {{ primitiveItems }}
            </div>
          } @else {
            <div *ngFor="let item of d; let i = index" class="rounded border border-slate-200 p-2 dark:border-slate-800 print:border-slate-300 print:p-1.5 break-inside-avoid">
              <div class="mb-1 text-[10px] font-mono font-semibold uppercase tracking-wide text-slate-400 print:text-slate-500">
                #{{ i + 1 }}
              </div>
              <postman-json-table
                [data]="item"
                [expandAll]="true"
                [compactPrint]="true"
                [depth]="depth + 1"
              ></postman-json-table>
            </div>
          }
        </div>

        <!-- Objects in compact print mode -->
        <div *ngIf="isObject(d)">
          @if (shouldUnwrapSingleKey(d); as singleKey) {
            <postman-json-table
              [data]="d[singleKey]"
              [expandAll]="true"
              [compactPrint]="true"
              [depth]="depth"
            ></postman-json-table>
          } @else {
            @if (getCompactScalarKeys(d); as scalarKeys) {
              @if (scalarKeys.length > 0) {
                <div class="grid grid-cols-1 gap-x-4 gap-y-1 rounded border border-slate-200 bg-slate-50/50 p-2 sm:grid-cols-2 print:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/40 print:border-slate-300 print:bg-white">
                  <div
                    *ngFor="let key of scalarKeys"
                    class="min-w-0 py-0.5"
                    [class.col-span-full]="isLongScalarValue(d[key])"
                  >
                    <div class="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 print:text-slate-600">
                      {{ formatKey(key) }}
                    </div>
                    <div class="mt-0.5">
                      <postman-json-table
                        [data]="d[key]"
                        [expandAll]="true"
                        [compactPrint]="true"
                        [depth]="depth + 1"
                      ></postman-json-table>
                    </div>
                  </div>
                </div>
              }
            }

            @for (key of getCompactNestedKeys(d); track key) {
              <div class="mt-2 rounded border border-slate-200 p-2 dark:border-slate-800 print:border-slate-300 print:p-1.5">
                <div class="mb-1.5 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:text-slate-300 print:border-slate-300 print:text-slate-800">
                  {{ formatKey(key) }}
                </div>
                <postman-json-table
                  [data]="d[key]"
                  [expandAll]="true"
                  [compactPrint]="true"
                  [depth]="depth + 1"
                ></postman-json-table>
              </div>
            }

            @if (getDisplayKeys(d).length === 0) {
              <div class="text-[11px] italic text-slate-400">{{ '{}' }}</div>
            }
          }
        </div>
      </ng-container>

      <!-- Standard Collapsible Nested Table Mode -->
      <ng-template #standardTableView>
        <!-- Arrays -->
        <div *ngIf="isArray(d)" class="border dark:border-slate-800 rounded-md overflow-hidden my-1">
          <div
            (click)="toggleExpanded()"
            class="px-2 py-1 bg-slate-100 dark:bg-slate-800/50 text-xs text-slate-500 font-mono border-b dark:border-slate-800 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-colors flex items-center gap-2 select-none"
          >
            <span class="text-[10px]">{{ isExpanded ? '\u25BC' : '\u25B6' }}</span>
            <span>{{ 'postman.jsonTable.array' | transloco }} ({{ d.length }})</span>
          </div>
          <table *ngIf="isExpanded" class="w-full text-left text-xs border-collapse">
            <tbody>
              <tr
                *ngFor="let item of d; let i = index"
                class="border-b dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900/30"
              >
                <td
                  class="p-2 w-10 text-slate-400 font-mono text-[10px] border-r dark:border-slate-800 text-center align-top bg-slate-50/50 dark:bg-slate-900/20"
                >
                  {{ i }}
                </td>
                <td class="p-2">
                  <postman-json-table
                    [data]="item"
                    [expandAll]="_expandAll"
                    [compactPrint]="compactPrint"
                    [depth]="depth + 1"
                  ></postman-json-table>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Objects -->
        <div
          *ngIf="isObject(d)"
          class="border dark:border-slate-800 rounded-md overflow-hidden my-1 shadow-sm"
        >
          <div
            (click)="toggleExpanded()"
            class="px-2 py-1 bg-slate-100 dark:bg-slate-800/50 text-xs text-slate-500 font-mono border-b dark:border-slate-800 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-colors flex items-center gap-2 select-none"
          >
            <span class="text-[10px]">{{ isExpanded ? '\u25BC' : '\u25B6' }}</span>
            <span
              >{{ 'postman.jsonTable.object' | transloco }} ({{ getKeys(d).length }}
              {{
                getKeys(d).length === 1
                  ? ('postman.jsonTable.key' | transloco)
                  : ('postman.jsonTable.keys' | transloco)
              }})</span
            >
          </div>
          <table *ngIf="isExpanded" class="w-full text-left text-xs border-collapse">
            <tbody>
              <tr
                *ngFor="let key of getKeys(d)"
                class="border-b dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900/30"
              >
                <td
                  class="p-2.5 w-1/3 min-w-[120px] max-w-[210px] align-top font-medium text-slate-600 dark:text-slate-400 border-r dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 break-words"
                  [title]="key"
                >
                  {{ formatKey(key) }}
                </td>
                <td class="p-2.5">
                  <postman-json-table
                    [data]="d[key]"
                    [expandAll]="_expandAll"
                    [compactPrint]="compactPrint"
                    [depth]="depth + 1"
                  ></postman-json-table>
                </td>
              </tr>
              <tr *ngIf="getKeys(d).length === 0">
                <td class="p-2 text-slate-400 italic">{{ '{}' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ng-template>
    </ng-container>
  `, styles: ["/* angular:styles/component:scss;c146adc056889ecc2a92353d7c9f90548324ea4c8e13c31f51defdbd3b038aeb;/private/tmp/verifik-sync-dev/frontend/src/app/modules/postman/response-viewer/json-table.component.ts */\n:host {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=json-table.component.css.map */\n"] }]
  }], null, { depth: [{
    type: Input
  }], compactPrint: [{
    type: Input
  }], data: [{
    type: Input
  }], expandAll: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(JsonTableComponent, { className: "JsonTableComponent", filePath: "src/app/modules/postman/response-viewer/json-table.component.ts", lineNumber: 219 });
})();

export {
  DEFAULT_POSTMAN_COUNTRY,
  WORLD_CATALOG_COUNTRY,
  catalogCountryScope,
  catalogCountryScopeForCountries,
  endpointMatchesCountryFilter,
  getHumanAuthnDemoRoute,
  EXPLORER_QUICK_STARTS,
  explorerSectionSortOrder,
  findQuickStartEndpoint,
  POSTMAN_INCLUDE_COST_KEY,
  ensurePostmanIncludeCostParam,
  syncPostmanIncludeCostParam,
  resolvePostmanIncludeCostForSend,
  isPostmanDateParam,
  todayLocalIsoDate,
  isPostmanFutureDateRestricted,
  sanitizePostmanDateTextInput,
  wireDateToPickerValue,
  pickerValueToWireDate,
  resolveMexicoLicenseUi,
  prepareMexicoLicenseEndpoint,
  setMexicoLicenseCurpNumber,
  setMexicoLicenseCedulaNumber,
  clearMexicoLicenseInputMode,
  mexicoLicenseGroupIsInactive,
  normalizePostmanSexoValue,
  filterPostmanSexoEnumOptions,
  getPostmanSexoLabelKey,
  buildPostmanEffectiveUrl,
  getPostmanPathParamKeysForEndpoint,
  getPostmanRequestValidationIssues,
  isPostmanRequestValid,
  isParamRequiredInPostmanUi,
  getRequiredFieldKeysForXorOption,
  getPostmanXorParamLayout,
  filterVisibleXorDocumentRows,
  getPostmanDependencyGuidanceKind,
  endpointShowsGroupedRequestGuidance,
  canDeletePostmanParamRow,
  getPostmanSandboxProfileKey,
  formatPostmanSandboxProfileLabel,
  getPostmanSandboxConfig,
  isPostmanSandboxEndpoint,
  getPostmanSandboxProfiles,
  getPostmanSandboxProfilePickerValue,
  getPostmanSandboxI18nKey,
  getPostmanSandboxShowProfileMeta,
  getPostmanSandboxDefaultDocumentType,
  applyPostmanSandboxParamDefaults,
  PostmanService,
  formatHumanReadableKey,
  buildSafePostmanCurl,
  AboutEndpointComponent,
  normalizeImageDataUrl,
  isTinyAuditPlaceholder,
  extractFirstAuditImageDeep,
  redactAuditImages,
  JsonTableComponent
};
//# sourceMappingURL=chunk-AAQMGTO5.js.map
