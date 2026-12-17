import {
  StaffPermissionService
} from "./chunk-PIXJR42P.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  HttpClient,
  Injectable,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  shareReplay,
  switchMap,
  tap,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/onboarding-flow.util.ts
var projectHasOnboardingFlow = (project) => {
  if (project.target === "business") {
    return false;
  }
  const flows = project.projectFlows ?? [];
  if (flows.some((flow) => flow.target === "business")) {
    return false;
  }
  return flows.some((flow) => flow.type === "onboarding" || flow.type === "humanAuthn");
};
var pickPrimaryEnrollFlow = (project) => {
  const flows = project?.projectFlows ?? [];
  if (!flows.length)
    return null;
  const onboardingFlows = flows.filter((f) => f.type === "onboarding");
  if (onboardingFlows.length) {
    return onboardingFlows.find((f) => f.status && f.status !== "draft") ?? onboardingFlows[0];
  }
  const humanAuthnFlows = flows.filter((f) => f.type === "humanAuthn");
  if (humanAuthnFlows.length) {
    return humanAuthnFlows.find((f) => f.status && f.status !== "draft") ?? humanAuthnFlows[0];
  }
  return flows.find((f) => f.status && f.status !== "draft") ?? flows[0];
};
var resolveEnrollModeBadge = (project) => {
  const flow = pickPrimaryEnrollFlow(project);
  if (!flow)
    return "full_kyc";
  if (flow.type === "humanAuthn") {
    return "legacy_human_id";
  }
  const humanAuthnEnabled = Boolean(flow.humanAuthn?.enabled);
  if (!humanAuthnEnabled) {
    return "full_kyc";
  }
  return flow.steps?.["document"] === "skip" ? "biometric_only" : "kyc_human_id";
};
var isActiveUserHumanId = (project) => {
  const flow = pickPrimaryEnrollFlow(project);
  if (!flow)
    return false;
  const isHumanId = flow.type === "humanAuthn" || Boolean(flow.humanAuthn?.enabled);
  return isHumanId && flow.humanAuthn?.mode === "active_user";
};
var matchesEnrollModeFilter = (project, filter) => {
  if (filter === "all")
    return true;
  const mode = resolveEnrollModeBadge(project);
  if (filter === "full_kyc") {
    return mode === "full_kyc" || mode === "kyc_human_id";
  }
  return mode === "kyc_human_id" || mode === "biometric_only" || mode === "legacy_human_id";
};

// src/app/modules/smart-enroll/projects/smart-enroll-projects.service.ts
var APP_REGISTRATION_DETAIL_POPULATES = [
  "emailValidation",
  "phoneValidation",
  "biometricValidation",
  "biometricValidation.face",
  "informationValidation",
  "consentSession",
  "documentFace",
  "documentValidation",
  "documentValidation.documentLiveness",
  "compareFaceVerification",
  "face",
  "person",
  "projectFlow",
  "failedDocumentValidations",
  "failedBiometricValidations.face",
  "manualReviewLog.reviewedByClient",
  "manualReviewLog.reviewedByStaff"
];
var CLIENT_LIST_PARAMS = {
  with: ["projectFlows"],
  sort: "-updatedAt",
  wherenot_target: "business",
  populates: ["projectMembers", "projectMembers.staff", "client"],
  select: "_id name target client team visibility projectFlows branding projectMembers demoMode demoOTP version currentStep lastStep status updatedAt createdAt"
};
var STAFF_LIST_PARAMS = {
  with: ["projectFlows"],
  wherenot_target: "business",
  populates: ["projectMembers", "projectMembers.staff"],
  select: "_id name target client team visibility projectFlows branding projectMembers demoMode demoOTP version currentStep lastStep status updatedAt createdAt"
};
var SmartEnrollProjectsService = class _SmartEnrollProjectsService {
  constructor() {
    this._http = inject(HttpClient);
    this._perm = inject(StaffPermissionService);
    this._plansCache = null;
    this._plansInFlight$ = null;
    this._settingsCache = null;
    this._settingsInFlight$ = null;
  }
  get apiUrl() {
    return environment.apiUrl;
  }
  get authHeaders() {
    const token = localStorage.getItem("accessToken");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  parseStoredUser() {
    const raw = localStorage.getItem("verifik_account") || localStorage.getItem("user");
    if (!raw)
      return null;
    try {
      const parsed = JSON.parse(raw);
      const staffId = parsed.staff || (parsed.isStaff ? parsed._id : void 0);
      const canonicalRole = parsed.canonicalRole || (parsed.role === "administrador" ? "admin" : parsed.role);
      return { staff: staffId, canonicalRole };
    } catch {
      return null;
    }
  }
  /**
   * Active Smart Enroll subscriptions for the current client (non-staff gate).
   * Mirrors client-panel getClientEnrollPlan query. Cached for 60s.
   */
  getActiveSmartEnrollPlans(force = false) {
    if (!force && this._plansCache && Date.now() < this._plansCache.expiresAt) {
      return of({ data: this._plansCache.data });
    }
    if (!force && this._plansInFlight$) {
      return this._plansInFlight$;
    }
    const params = {
      sort: "startDate",
      where_status: "active",
      populates: ["plan"]
    };
    const request$ = this._http.get(`${this.apiUrl}/v2/client-smart-enroll-plans`, {
      params,
      headers: this.authHeaders
    }).pipe(tap((res) => {
      this._plansCache = {
        data: res?.data ?? [],
        expiresAt: Date.now() + 6e4
      };
      this._plansInFlight$ = null;
    }), catchError((err) => {
      this._plansInFlight$ = null;
      console.error("Error loading client smart enroll plans:", err);
      return throwError(() => err);
    }), shareReplay({ bufferSize: 1, refCount: false }));
    this._plansInFlight$ = request$;
    return request$;
  }
  /** Client settings for subscription override checks (JWT-scoped). Cached for 60s. */
  getClientSettings(force = false) {
    if (!force && this._settingsCache && Date.now() < this._settingsCache.expiresAt) {
      return of({ data: this._settingsCache.data });
    }
    if (!force && this._settingsInFlight$) {
      return this._settingsInFlight$;
    }
    const request$ = this._http.get(`${this.apiUrl}/v2/client-settings`, {
      params: { findOne: "true" },
      headers: this.authHeaders
    }).pipe(tap((res) => {
      this._settingsCache = {
        data: res?.data,
        expiresAt: Date.now() + 6e4
      };
      this._settingsInFlight$ = null;
    }), catchError((err) => {
      this._settingsInFlight$ = null;
      console.error("Error loading client settings:", err);
      return throwError(() => err);
    }), shareReplay({ bufferSize: 1, refCount: false }));
    this._settingsInFlight$ = request$;
    return request$;
  }
  listProjects(team) {
    const user = this.parseStoredUser();
    if (user?.staff && !this._perm.canViewAllTeams() && user.canonicalRole !== "admin") {
      return this._fetchStaffProjectIds(user.staff).pipe(switchMap((ids) => {
        if (!ids.length)
          return of([]);
        return this._getProjectsByIds(ids, team);
      }));
    }
    return this._getProjectsClient(team);
  }
  /** Idempotently creates or restores the unified SmartEnroll + HumanID demo project (12 sample enrollments). */
  seedDemoProject() {
    return this._http.post(`${this.apiUrl}/v3/projects/demo/seed`, {}, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  getProject(id) {
    const params = {
      with: ["projectFlows"],
      populates: ["client", "projectMembers", "projectMembers.staff"]
    };
    return this._http.get(`${this.apiUrl}/v2/projects/${id}`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? null), catchError((err) => {
      console.error("Error loading project:", err);
      return throwError(() => err);
    }));
  }
  getAppRegistration(recordId) {
    const params = {
      populates: APP_REGISTRATION_DETAIL_POPULATES
    };
    return this._http.get(`${this.apiUrl}/v2/app-registrations/${recordId}`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? null), catchError((err) => {
      console.error("Error loading app registration:", err);
      return throwError(() => err);
    }));
  }
  deleteAppRegistration(id) {
    return this._http.delete(`${this.apiUrl}/v2/app-registrations/${id}`, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error deleting app registration:", err);
      return throwError(() => err);
    }));
  }
  deleteProject(id) {
    return this._http.delete(`${this.apiUrl}/v2/projects/${encodeURIComponent(id)}`, {
      headers: this.authHeaders
    }).pipe(catchError((err) => {
      console.error("Error deleting Smart Enroll project:", err);
      return throwError(() => err);
    }));
  }
  deleteAppLogin(id) {
    return this._http.delete(`${this.apiUrl}/v2/app-logins/${id}`, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error deleting app login:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Build a clean, filesystem-safe PDF filename from the user's full name.
   * Falls back to `enrollment-<id>.pdf` when no usable name is available.
   */
  buildEnrollmentPdfFilename(fullName, id) {
    const fallback = `enrollment-${id}.pdf`;
    const raw = typeof fullName === "string" ? fullName.trim() : "";
    if (!raw)
      return fallback;
    const normalized = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9\s]+/g, " ").trim().split(/\s+/).filter(Boolean).map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join("_").slice(0, 80).replace(/^_+|_+$/g, "");
    return normalized ? `${normalized}.pdf` : fallback;
  }
  /**
   * Download the CV-style enrollment summary as a PDF Blob (and the suggested filename).
   * Parses `Content-Disposition` when exposed by the server and falls back to the user's full name.
   */
  exportAppRegistrationCV(id, language, fallbackName) {
    return this._http.post(`${this.apiUrl}/v2/app-registrations/${id}/export-cv`, language ? { language } : {}, {
      headers: __spreadProps(__spreadValues({}, this.authHeaders), {
        Accept: "application/pdf"
      }),
      observe: "response",
      responseType: "blob"
    }).pipe(map((res) => {
      const disposition = res.headers.get("Content-Disposition") || "";
      const utf8Match = /filename\*=UTF-8''([^;]+)/i.exec(disposition);
      const asciiMatch = /filename="?([^";]+)"?/i.exec(disposition);
      const headerFilename = utf8Match?.[1] ? decodeURIComponent(utf8Match[1].trim()) : asciiMatch?.[1]?.trim();
      const legacyDefault = `enrollment-${id}.pdf`;
      const nameBasedFilename = this.buildEnrollmentPdfFilename(fallbackName, id);
      const filename = headerFilename && headerFilename !== legacyDefault ? headerFilename : nameBasedFilename;
      return { blob: res.body, filename };
    }), catchError((err) => {
      console.error("Error exporting app registration CV:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Email the CV PDF via Mailgun. Recipients default server-side to the registration email.
   */
  emailAppRegistrationCV(id, payload = {}) {
    return this._http.post(`${this.apiUrl}/v2/app-registrations/${id}/export-cv/email`, payload, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error emailing app registration CV:", err);
      return throwError(() => err);
    }));
  }
  resendAppRegistrationLink(id, sendEmail) {
    return this._http.post(`${this.apiUrl}/v2/app-registrations/${id}/resend-link`, { sendEmail: sendEmail ? "true" : "false" }, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error resending app registration link:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Manually resolve/override an enrollment's status (Completed / Completed without KYC / Failed,
   * or any other AppRegistration status for corrections). Reuses the backend's `adminOverride` sync
   * step, which fires the same customer webhook as a natural completion and records a
   * `manualReviewLog` audit entry (reviewer, previous/new status, optional note).
   */
  overrideAppRegistrationStatus(id, status, note) {
    return this._http.put(`${this.apiUrl}/v2/app-registrations/${id}/sync`, __spreadValues({ step: "adminOverride", status }, note?.trim() ? { note: note.trim() } : {}), { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error overriding app registration status:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Re-run the government name lookup on a document validation. `force` bypasses the
   * `imageValidated` short-circuit, so a record skipped under older routing is re-scored.
   */
  /**
   * Re-run the selfie/document face compare, optionally with a portrait the reviewer cropped out
   * of the stored scan. That crop is what recovers a record whose compare never ran because the
   * onboarding client never sent one.
   */
  rerunCompare(appRegistrationId, documentFace) {
    return this._http.post(`${this.apiUrl}/v2/app-registrations/${appRegistrationId}/rerun-compare`, documentFace ? { documentFace } : {}, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error re-running face compare:", err);
      return throwError(() => err);
    }));
  }
  rerunNameValidation(documentValidationId) {
    return this._http.put(`${this.apiUrl}/v2/document-validations/${documentValidationId}/validate`, { force: true }, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error re-running name validation:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Record a reviewer verdict on the names when no registry can score them (licenses,
   * passports, unmapped types) or the lookup keeps failing. Leaves the enrollment status alone —
   * that stays with overrideAppRegistrationStatus().
   */
  listDocumentTypes() {
    return this._http.get(`${this.apiUrl}/v2/document-types`, {
      params: { where_status: "active", limit: "200" },
      headers: this.authHeaders
    }).pipe(map((response) => Array.isArray(response.data) ? response.data : []), catchError((err) => {
      console.error("Error listing document types:", err);
      return throwError(() => err);
    }));
  }
  setDocumentType(documentValidationId, documentType) {
    return this._http.put(`${this.apiUrl}/v2/document-validations/${documentValidationId}/document-type`, { documentType }, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error setting document type:", err);
      return throwError(() => err);
    }));
  }
  detectDocumentType(documentValidationId) {
    return this._http.post(`${this.apiUrl}/v2/document-validations/${documentValidationId}/detect-document-type`, {}, { headers: this.authHeaders }).pipe(map((response) => response.data), catchError((err) => {
      console.error("Error detecting document type:", err);
      return throwError(() => err);
    }));
  }
  reviewDocumentNames(documentValidationId, decision, note) {
    return this._http.put(`${this.apiUrl}/v2/document-validations/${documentValidationId}/manual-name-review`, __spreadValues({ decision }, note?.trim() ? { note: note.trim() } : {}), { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error saving manual name review:", err);
      return throwError(() => err);
    }));
  }
  listAppRegistrations(projectId, page, pageSize, filters = {}) {
    const params = {
      page: String(page),
      perPage: String(pageSize),
      sort: filters.sort?.trim() || "-createdAt",
      where_project: projectId,
      populates: [
        "emailValidation",
        "phoneValidation",
        "biometricValidation",
        "biometricValidation.face",
        "face",
        "informationValidation",
        "compareFaceVerification"
      ]
    };
    const term = filters.search?.trim();
    if (term) {
      params["?like_name"] = term;
      params["?like_email"] = term;
      params["?like_phone"] = term;
    }
    const status = filters.status?.trim();
    if (status && status !== "all") {
      params.where_status = status;
    }
    const currentStep = filters.currentStep?.trim();
    if (currentStep && currentStep !== "all") {
      params.where_currentStep = currentStep;
    }
    if (filters.createdFrom)
      params.whereGTE_createdAt = filters.createdFrom;
    if (filters.createdTo)
      params.whereLTE_createdAt = filters.createdTo;
    if (filters.humanIdOnly)
      params.humanIdOnly = "true";
    if (filters.flaggedOnly)
      params.flaggedOnly = "true";
    return this._http.get(`${this.apiUrl}/v2/app-registrations`, {
      params,
      headers: this.authHeaders
    }).pipe(catchError((err) => {
      console.error("Error loading app registrations:", err);
      return throwError(() => err);
    }));
  }
  /**
   * Where the project's registrations are stalling, over its whole history.
   *
   * Opt-in on the backend, so nothing else that reads statistics pays for the aggregations.
   */
  getProjectFunnel(projectId) {
    return this._http.get(`${this.apiUrl}/v2/app-registrations/statistics`, {
      params: { project: projectId, funnel: "true" },
      headers: this.authHeaders
    }).pipe(map((res) => res?.data?.funnel ?? null), catchError((err) => {
      console.error("Error loading app registration funnel:", err);
      return of(null);
    }));
  }
  updateProject(id, payload) {
    return this._http.put(`${this.apiUrl}/v3/projects/${id}`, payload, { headers: this.authHeaders }).pipe(catchError((err) => throwError(() => err)));
  }
  updateProjectFlow(flowId, payload) {
    return this._http.put(`${this.apiUrl}/v3/project-flows/${flowId}`, payload, { headers: this.authHeaders });
  }
  sendTestEmail(flowId, payload) {
    return this._http.post(`${this.apiUrl}/v2/project-flows/${flowId}/test-email`, payload, { headers: this.authHeaders });
  }
  getProjectMembers(projectId) {
    const params = {
      where_project: projectId,
      populates: ["staff"]
    };
    return this._http.get(`${this.apiUrl}/v2/project-members`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? []));
  }
  getStaffList(params) {
    return this._http.get(`${this.apiUrl}/v2/staff`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? []));
  }
  postProjectMember(payload) {
    return this._http.post(`${this.apiUrl}/v2/project-members`, payload, {
      headers: this.authHeaders
    });
  }
  updateProjectMember(memberId, payload) {
    return this._http.put(`${this.apiUrl}/v2/project-members/${memberId}`, payload, {
      headers: this.authHeaders
    });
  }
  deleteProjectMember(memberId) {
    return this._http.delete(`${this.apiUrl}/v2/project-members/${memberId}`, {
      headers: this.authHeaders
    });
  }
  _fetchStaffProjectIds(staffId) {
    return this._http.get(`${this.apiUrl}/v2/project-members`, {
      params: {
        sort: "-createdAt",
        where_staff: staffId
      },
      headers: this.authHeaders
    }).pipe(map((res) => {
      const rows = res?.data ?? [];
      return [...new Set(rows.map((r) => r.project).filter(Boolean))];
    }), catchError((err) => {
      console.error("Error loading project members:", err);
      return throwError(() => err);
    }));
  }
  _getProjectsByIds(ids, team) {
    const params = __spreadProps(__spreadValues({}, STAFF_LIST_PARAMS), {
      in__id: ids
    });
    if (team)
      params["team"] = team;
    return this._http.get(`${this.apiUrl}/v2/projects`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => (res?.data ?? []).filter(projectHasOnboardingFlow)), catchError((err) => {
      console.error("Error loading projects (staff):", err);
      return throwError(() => err);
    }));
  }
  _getProjectsClient(team) {
    const params = __spreadValues({}, CLIENT_LIST_PARAMS);
    if (team)
      params["team"] = team;
    return this._http.get(`${this.apiUrl}/v2/projects`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => (res?.data ?? []).filter(projectHasOnboardingFlow)), catchError((err) => {
      console.error("Error loading projects:", err);
      return throwError(() => err);
    }));
  }
  static {
    this.\u0275fac = function SmartEnrollProjectsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartEnrollProjectsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmartEnrollProjectsService, factory: _SmartEnrollProjectsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartEnrollProjectsService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  pickPrimaryEnrollFlow,
  resolveEnrollModeBadge,
  isActiveUserHumanId,
  matchesEnrollModeFilter,
  APP_REGISTRATION_DETAIL_POPULATES,
  SmartEnrollProjectsService
};
//# sourceMappingURL=chunk-5XQMMD3V.js.map
