import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  HttpClient,
  Injectable,
  catchError,
  finalize,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/smart-scan.service.ts
var SCAN_METHODS = ["SCAN_AGENT", "SCAN_STUDIO", "SCAN_PROMPT"];
var SCAN_LIST_COLUMNS = "_id url backUrl documentType documentNumber documentCategory status validationMethod country createdAt OCRExtraction retention documentLiveness smartCheck scoreValidation appRegistration project failedReason manualVerificationReason";
var SCAN_LIST_LIVENESS_SELECT = "_id isLive aggregatedScore sreenReplayScore printedCopyScore portraitSubstitutionScore digitalManipulationScore screenReplayProbability printedCopyProbability portraitSubstitutionProbability digitalManipulationProbability forensicAnalysis.recommendation forensicAnalysis.summary createdAt";
var PERSONAL_SCAN_CATEGORIES = [
  "government_id",
  "passport",
  "license",
  "criminal"
];
var BUSINESS_SCAN_CATEGORIES = [
  "business_document",
  "tax_document",
  "bank_document",
  "proof_of_address"
];
var SmartScanService = class _SmartScanService {
  constructor(_httpClient) {
    this._httpClient = _httpClient;
    this.scans = signal([]);
    this.total = signal(0);
    this.loading = signal(false);
    this.error = signal(null);
    this.documentTypes = signal([]);
    this.promptTemplates = signal([]);
    this.selectedDocumentType = signal(null);
    this.selectedPromptTemplate = signal(null);
    this.scanResult = signal(null);
    this.scanLoading = signal(false);
    this.pageSize = signal(12);
    this.pageIndex = signal(0);
  }
  get apiUrl() {
    return environment.apiUrl;
  }
  get authHeaders() {
    const token = localStorage.getItem("accessToken");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  categoriesForTarget(target = "personal") {
    return target === "business" ? BUSINESS_SCAN_CATEGORIES : PERSONAL_SCAN_CATEGORIES;
  }
  getScans(page = 1, limit = 10, filters, target = "personal", silent = false) {
    if (!silent) {
      this.loading.set(true);
    }
    this.error.set(null);
    const allowedCategories = this.categoriesForTarget(target);
    const params = {
      page: page.toString(),
      limit: limit.toString(),
      sort: filters?.sort || "-createdAt",
      in_validationMethod: SCAN_METHODS,
      in_documentCategory: [...allowedCategories],
      columns: SCAN_LIST_COLUMNS,
      "populates[]": "documentLiveness",
      populateSelects: JSON.stringify({ documentLiveness: SCAN_LIST_LIVENESS_SELECT }),
      lean: "true"
    };
    const whereKeys = [
      "documentType",
      "documentNumber",
      "country",
      "status",
      "documentCategory",
      "nationality"
    ];
    for (const key of whereKeys) {
      if (filters?.[key]) {
        params[`where_${key}`] = filters[key];
      }
    }
    if (filters?.countries?.length) {
      delete params["where_country"];
      params["in_country"] = filters.countries;
    }
    if (filters?.statuses?.length) {
      delete params["where_status"];
      params["in_status"] = filters.statuses;
    }
    if (filters?.search?.trim()) {
      params["search"] = filters.search.trim();
    }
    if (filters?.dateFrom) {
      params["whereGTE_createdAt"] = filters.dateFrom;
    }
    if (filters?.dateTo) {
      params["whereLTE_createdAt"] = filters.dateTo;
    }
    if (filters?.livenessFilter) {
      params["livenessFilter"] = filters.livenessFilter;
    }
    return this._httpClient.get(`${this.apiUrl}/v2/document-validations`, {
      params,
      headers: this.authHeaders
    }).pipe(tap((response) => {
      const raw = Array.isArray(response.data) ? response.data : [response.data];
      const data = raw.filter((item) => item && (!item.documentCategory || allowedCategories.includes(item.documentCategory)));
      this.scans.set(data);
      this.total.set(response.total ?? data.length);
    }), catchError((err) => {
      console.error("Error fetching scans:", err);
      this.error.set("Failed to load scans");
      return throwError(() => err);
    }), finalize(() => {
      if (!silent) {
        this.loading.set(false);
      }
    }));
  }
  getScanSummary(options = {}) {
    const target = options.target ?? "personal";
    const allowedCategories = this.categoriesForTarget(target);
    const params = {
      in_validationMethod: SCAN_METHODS,
      in_documentCategory: [...allowedCategories]
    };
    if (options.dateFrom) {
      params["whereGTE_createdAt"] = options.dateFrom;
    }
    if (options.dateTo) {
      params["whereLTE_createdAt"] = options.dateTo;
    }
    return this._httpClient.get(`${this.apiUrl}/v2/document-validations/summary`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? null), catchError(() => of(null)));
  }
  getRecentDocumentTypes(target = "personal") {
    const allowedCategories = this.categoriesForTarget(target);
    return this._httpClient.get(`${this.apiUrl}/v2/document-validations/recent-document-types`, {
      headers: this.authHeaders
    }).pipe(map((response) => {
      const rows = Array.isArray(response.data) ? response.data : [];
      return rows.filter((r) => r?.documentType?.category && allowedCategories.includes(r.documentType.category));
    }), catchError((err) => {
      console.error("Error fetching recent document types:", err);
      return of([]);
    }));
  }
  getDocumentTypesByCode(code) {
    return this._httpClient.get(`${this.apiUrl}/v2/document-types`, {
      params: this.withFeaturePopulate({ where_code: code, where_status: "active", limit: "10" }),
      headers: this.authHeaders
    }).pipe(map((response) => Array.isArray(response.data) ? response.data : []), catchError((err) => {
      console.error("Error fetching document type by code:", err);
      return of([]);
    }));
  }
  getScan(id) {
    return this._httpClient.get(`${this.apiUrl}/v2/document-validations/${id}`, { headers: this.authHeaders });
  }
  deleteScan(id) {
    return this._httpClient.delete(`${this.apiUrl}/v2/document-validations/${id}`, {
      headers: this.authHeaders
    }).pipe(catchError((err) => {
      console.error("Error deleting document validation:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Active document-type countries only. Does not store records, so preview images stay unloaded.
   */
  getDocumentTypeCountries(target = "personal") {
    const allowedCategories = this.categoriesForTarget(target);
    const params = {
      where_status: "active",
      in_category: [...allowedCategories],
      columns: "country category",
      limit: "500"
    };
    return this._httpClient.get(`${this.apiUrl}/v2/document-types`, {
      params,
      headers: this.authHeaders
    }).pipe(map((response) => {
      const rows = (Array.isArray(response.data) ? response.data : []).filter((r) => !r.category || allowedCategories.includes(r.category));
      return this.uniqueCountries(rows);
    }), catchError((err) => {
      console.error("Error fetching document type countries:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Full document types for one country, including preview images.
   */
  getDocumentTypes(country, mine = false, target = "personal") {
    if (!country?.trim()) {
      this.documentTypes.set([]);
      return of([]);
    }
    const allowedCategories = this.categoriesForTarget(target);
    const params = {
      where_status: "active",
      where_country: country,
      in_category: [...allowedCategories],
      limit: "200"
    };
    if (mine)
      params["where_mine"] = "true";
    return this._httpClient.get(`${this.apiUrl}/v2/document-types`, {
      params: this.withFeaturePopulate(params),
      headers: this.authHeaders
    }).pipe(map((response) => {
      const rows = Array.isArray(response.data) ? response.data : [];
      return rows.filter((dt) => dt?.category && allowedCategories.includes(dt.category));
    }), tap((data) => this.documentTypes.set(data)), catchError((err) => {
      console.error("Error fetching document types:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Catalog query for the dedicated Document Templates screen (/smart-business/document-templates & /smart-enroll/document-templates).
   * Loads all active templates for the target domain (KYB or KYC) across all countries or a selected country/category.
   */
  getDocumentTemplatesCatalog(options) {
    const allowedCategories = this.categoriesForTarget(options.target);
    const params = {
      where_status: "active",
      in_category: [...allowedCategories],
      limit: "500",
      sort: "country name"
    };
    if (options.country?.trim()) {
      params["where_country"] = options.country.trim();
    }
    if (options.category?.trim() && allowedCategories.includes(options.category.trim())) {
      params["where_category"] = options.category.trim();
    }
    if (options.mine) {
      params["where_mine"] = "true";
    }
    return this._httpClient.get(`${this.apiUrl}/v2/document-types`, {
      params: this.withFeaturePopulate(params),
      headers: this.authHeaders
    }).pipe(map((response) => {
      const rows = Array.isArray(response.data) ? response.data : [];
      return rows.filter((dt) => dt?.category && allowedCategories.includes(dt.category));
    }), catchError((err) => {
      console.error("Error fetching document templates catalog:", err);
      return throwError(() => err);
    }));
  }
  uniqueCountries(data) {
    const rows = Array.isArray(data) ? data : [];
    const names = rows.map((row) => row.country?.trim().toLowerCase().replace(/\s+/g, "_")).filter((country) => Boolean(country));
    return [...new Set(names)].sort();
  }
  getPromptTemplatesByCode(code) {
    return this._httpClient.get(`${this.apiUrl}/v2/prompt-templates`, {
      params: { where_documentTypes: code },
      headers: this.authHeaders
    });
  }
  getPromptTemplates(documentTypeId) {
    const params = {};
    if (documentTypeId) {
      params["where_documentType"] = documentTypeId;
    }
    return this._httpClient.get(`${this.apiUrl}/v2/prompt-templates`, {
      params,
      headers: this.authHeaders
    }).pipe(tap((response) => {
      const data = Array.isArray(response.data) ? response.data : [];
      this.promptTemplates.set(data);
    }), catchError((err) => {
      console.error("Error fetching prompt templates:", err);
      return throwError(() => err);
    }));
  }
  getDocumentType(id) {
    return this._httpClient.get(`${this.apiUrl}/v2/document-types/${id}`, {
      params: this.withFeaturePopulate({}),
      headers: this.authHeaders
    });
  }
  createDocumentType(body) {
    return this._httpClient.post(`${this.apiUrl}/v2/document-types`, body, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), { "Content-Type": "application/json" })
    });
  }
  updateDocumentType(id, body) {
    return this._httpClient.put(`${this.apiUrl}/v2/document-types/${id}`, body, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), { "Content-Type": "application/json" })
    });
  }
  updatePromptTemplate(id, body) {
    return this._httpClient.put(`${this.apiUrl}/v2/prompt-templates/${id}`, body, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), { "Content-Type": "application/json" })
    });
  }
  createPromptTemplate(body) {
    return this._httpClient.post(`${this.apiUrl}/v2/prompt-templates`, body, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), { "Content-Type": "application/json" })
    });
  }
  getSmartCheckFeatures(country) {
    const trimmed = country.trim();
    const titled = trimmed.replace(/\b\w/g, (char) => char.toUpperCase());
    const countries = [.../* @__PURE__ */ new Set([trimmed, trimmed.toLowerCase(), trimmed.toUpperCase(), titled])].filter(Boolean);
    return this._httpClient.get(`${this.apiUrl}/v2/app-features/my-list`, {
      params: {
        where_country: countries.join(","),
        where_isAvailable: "true",
        limit: "200"
      },
      headers: this.authHeaders
    });
  }
  /**
   * Includes the linked government endpoint name and URL on each document type.
   */
  withFeaturePopulate(params) {
    return __spreadProps(__spreadValues({}, params), {
      "populates[]": "appFeature",
      populateSelects: JSON.stringify({ appFeature: "code name url" })
    });
  }
  identifyDocumentFields(image, backImage) {
    const body = { image };
    if (backImage)
      body["backImage"] = backImage;
    return this._httpClient.post(`${this.apiUrl}/v2/ocr/identify-fields`, body, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), { "Content-Type": "application/json" })
    });
  }
  scanDocument(documentType, image, backImage, promptTemplateId, colombianBarcodeValidation, ocrEngine = "SCAN_AGENT") {
    this.scanLoading.set(true);
    this.scanResult.set(null);
    const body = {
      documentType,
      image,
      includeCost: "true"
    };
    if (backImage) {
      body["backImage"] = backImage;
    }
    if (promptTemplateId && ocrEngine === "SCAN_AGENT") {
      body["promptTemplateId"] = promptTemplateId;
    }
    if (colombianBarcodeValidation) {
      body["colombianBarcodeValidation"] = "true";
    }
    const endpoint = ocrEngine === "SCAN_STUDIO" ? `${this.apiUrl}/v3/ocr/scan-studio` : `${this.apiUrl}/v2/ocr/scan-agent`;
    return this._httpClient.post(endpoint, body, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), { "Content-Type": "application/json" })
    }).pipe(tap((response) => {
      const result = response.data ? __spreadProps(__spreadValues({}, response.data), {
        creditsCharged: response.creditsCharged ?? response.data.creditsCharged
      }) : null;
      this.scanResult.set(result);
    }), catchError((err) => {
      console.error("Error scanning document:", err);
      return throwError(() => err);
    }), finalize(() => this.scanLoading.set(false)));
  }
  runDocumentLiveness(body) {
    return this._httpClient.post(`${this.apiUrl}/v2/document-liveness`, body, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), { "Content-Type": "application/json" })
    });
  }
  getDocumentLiveness(id) {
    return this._httpClient.get(`${this.apiUrl}/v2/document-liveness/${id}`, { headers: this.authHeaders });
  }
  resetScanState() {
    this.scanResult.set(null);
    this.selectedDocumentType.set(null);
    this.selectedPromptTemplate.set(null);
  }
  static {
    this.\u0275fac = function SmartScanService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartScanService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmartScanService, factory: _SmartScanService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartScanService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  PERSONAL_SCAN_CATEGORIES,
  BUSINESS_SCAN_CATEGORIES,
  SmartScanService
};
//# sourceMappingURL=chunk-ZF4KIHBK.js.map
