import {
  StaffPermissionService
} from "./chunk-Y3TYLV2M.js";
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
  switchMap,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/login-flow.util.ts
var normalizeProjectFlows = (raw) => {
  if (Array.isArray(raw)) {
    return raw.filter((item) => !!item && typeof item === "object");
  }
  if (raw && typeof raw === "object") {
    return [raw];
  }
  return [];
};
var smartAccessLoginFlow = (project) => {
  const flows = normalizeProjectFlows(project?.projectFlows);
  if (!flows.length)
    return null;
  const loginFlows = flows.filter((f) => f.type === "login");
  if (!loginFlows.length)
    return null;
  const active = loginFlows.find((f) => f.status && f.status !== "draft");
  return active ?? loginFlows[0];
};
var projectHasLoginFlow = (project) => normalizeProjectFlows(project?.projectFlows).some((f) => f.type === "login");

// src/app/modules/smart-access/projects/smart-access-projects.service.ts
var LOGIN_TYPE = "login";
var CLIENT_LIST_PARAMS = {
  with: ["projectFlows"],
  sort: "-updatedAt",
  populates: ["projectMembers", "projectMembers.staff", "client"],
  select: "_id name client team visibility projectFlows branding projectMembers demoMode demoOTP version updatedAt createdAt currentStep lastStep status"
};
var STAFF_LIST_PARAMS = {
  with: ["projectFlows"],
  populates: ["projectMembers", "projectMembers.staff"],
  select: "_id name client team visibility projectFlows branding projectMembers demoMode demoOTP updatedAt createdAt currentStep lastStep status"
};
var SmartAccessProjectsService = class _SmartAccessProjectsService {
  constructor() {
    this._http = inject(HttpClient);
    this._perm = inject(StaffPermissionService);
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
  /** Active Smart Access subscriptions — mirrors enroll plan gate pattern. */
  getActiveSmartAccessPlans() {
    const params = {
      sort: "startDate",
      where_status: "active",
      populates: ["plan"]
    };
    return this._http.get(`${this.apiUrl}/v2/client-smart-access-plans`, {
      params,
      headers: this.authHeaders
    });
  }
  /** Client settings for subscription override checks (JWT-scoped). */
  getClientSettings() {
    return this._http.get(`${this.apiUrl}/v2/client-settings`, {
      params: { findOne: "true" },
      headers: this.authHeaders
    }).pipe(catchError((err) => {
      console.error("Error loading client settings:", err);
      return throwError(() => err);
    }));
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
  getProject(id) {
    const params = {
      with: ["projectFlows"],
      type: LOGIN_TYPE,
      populates: ["client", "projectMembers", "projectMembers.staff"]
    };
    return this._http.get(`${this.apiUrl}/v2/projects/${id}`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? null), catchError((err) => {
      console.error("Error loading Smart Access project:", err);
      return throwError(() => err);
    }));
  }
  deleteAppLogin(id) {
    return this._http.delete(`${this.apiUrl}/v2/app-logins/${id}`, { headers: this.authHeaders }).pipe(catchError((err) => {
      console.error("Error deleting app login:", err);
      return throwError(() => err);
    }));
  }
  getAppLogin(id) {
    return this._http.get(`${this.apiUrl}/v2/app-logins/${id}`, {
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? null), catchError((err) => {
      console.error("Error loading app login:", err);
      return throwError(() => err);
    }));
  }
  listAppLogins(projectId, page, pageSize, filters = {}) {
    const params = {
      page: String(page),
      perPage: String(pageSize),
      sort: filters.sort?.trim() || "-createdAt",
      where_project: projectId,
      populates: ["emailValidation", "phoneValidation", "biometricValidation", "biometricValidation.face", "accessControlLog"]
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
    if (filters.createdFrom)
      params.whereGTE_createdAt = filters.createdFrom;
    if (filters.createdTo)
      params.whereLTE_createdAt = filters.createdTo;
    return this._http.get(`${this.apiUrl}/v2/app-logins`, {
      params,
      headers: this.authHeaders
    });
  }
  getProjectFlowWhiteList(payload) {
    return this._http.get(`${this.apiUrl}/v2/project-flow-white-lists`, {
      params: payload,
      headers: this.authHeaders
    });
  }
  deleteWhitelistEntry(id) {
    return this._http.delete(`${this.apiUrl}/v2/project-flow-white-lists/${id}`, {
      headers: this.authHeaders
    });
  }
  updateProjectFlow(flowId, payload) {
    return this._http.put(`${this.apiUrl}/v2/project-flows/${flowId}`, payload, {
      headers: this.authHeaders
    });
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
    return this._http.post(`${this.apiUrl}/v2/project-members`, payload, { headers: this.authHeaders });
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
  listAuthUsers(projectId, page = 1, perPage = 20, filters = {}) {
    const params = {
      project: projectId,
      page: String(page),
      perPage: String(perPage),
      sort: filters.sort?.trim() || "-lastLoginAt"
    };
    if (filters.search?.trim())
      params["search"] = filters.search.trim();
    if (filters.status && filters.status !== "all")
      params["status"] = filters.status;
    return this._http.get(`${this.apiUrl}/v3/auth/users`, {
      params,
      headers: this.authHeaders
    });
  }
  blockAuthUser(userId, reason = "") {
    return this._http.post(`${this.apiUrl}/v3/auth/users/${userId}/block`, { reason }, { headers: this.authHeaders });
  }
  unblockAuthUser(userId) {
    return this._http.post(`${this.apiUrl}/v3/auth/users/${userId}/unblock`, {}, { headers: this.authHeaders });
  }
  eraseAuthUser(userId) {
    return this._http.delete(`${this.apiUrl}/v3/auth/users/${userId}`, { headers: this.authHeaders });
  }
  resetAuthUserMfa(userId) {
    return this._http.delete(`${this.apiUrl}/v3/auth/users/${userId}/mfa`, { headers: this.authHeaders });
  }
  listAuthSessions(projectId, page = 1, perPage = 20, filters = {}) {
    const params = {
      project: projectId,
      page: String(page),
      perPage: String(perPage),
      sort: filters.sort?.trim() || "-createdAt"
    };
    if (filters.authUser)
      params["authUser"] = filters.authUser;
    if (filters.status && filters.status !== "all")
      params["status"] = filters.status;
    return this._http.get(`${this.apiUrl}/v3/auth/sessions`, {
      params,
      headers: this.authHeaders
    });
  }
  revokeAuthSession(sessionId, reason = "admin_revoked") {
    return this._http.post(`${this.apiUrl}/v3/auth/sessions/${sessionId}/revoke`, { reason }, { headers: this.authHeaders });
  }
  revokeAllAuthSessions(payload) {
    return this._http.post(`${this.apiUrl}/v3/auth/sessions/revoke-all`, payload, { headers: this.authHeaders });
  }
  listPasskeys(projectId, page = 1, perPage = 20, filters = {}) {
    const params = {
      project: projectId,
      page: String(page),
      perPage: String(perPage)
    };
    if (filters.authUser)
      params["authUser"] = filters.authUser;
    if (filters.status)
      params["status"] = filters.status;
    return this._http.get(`${this.apiUrl}/v3/passkeys`, {
      params,
      headers: this.authHeaders
    });
  }
  revokePasskey(passkeyId) {
    return this._http.delete(`${this.apiUrl}/v3/passkeys/${passkeyId}`, {
      headers: this.authHeaders
    });
  }
  getOidcClientConfig(projectFlowId) {
    return this._http.get(`${this.apiUrl}/v3/oidc/clients/${projectFlowId}`, { headers: this.authHeaders });
  }
  updateOidcClientConfig(projectFlowId, payload) {
    return this._http.put(`${this.apiUrl}/v3/oidc/clients/${projectFlowId}`, payload, { headers: this.authHeaders });
  }
  rotateOidcClientSecret(projectFlowId) {
    return this._http.post(`${this.apiUrl}/v3/oidc/clients/${projectFlowId}/rotate-secret`, {}, { headers: this.authHeaders });
  }
  getWebhookSigningConfig(projectFlowId) {
    return this._http.get(`${this.apiUrl}/v3/auth/webhooks/${projectFlowId}/signing`, { headers: this.authHeaders });
  }
  rotateWebhookSigningSecret(projectFlowId) {
    return this._http.post(`${this.apiUrl}/v3/auth/webhooks/${projectFlowId}/signing/rotate`, {}, { headers: this.authHeaders });
  }
  sendTestAuthWebhook(projectFlowId) {
    return this._http.post(`${this.apiUrl}/v3/auth/webhooks/${projectFlowId}/test`, {}, { headers: this.authHeaders });
  }
  listAccountWebhooks() {
    return this._http.get(`${this.apiUrl}/v2/webhooks`, {
      params: {
        where_isActive: "true",
        populates: ["projectFlow.project"],
        populateSelects: '{"project":"name","projectFlow":"project name type"}'
      },
      headers: this.authHeaders
    }).pipe(map((res) => Array.isArray(res?.data) ? res.data : []));
  }
  createWebhook(payload) {
    return this._http.post(`${this.apiUrl}/v2/webhooks`, __spreadValues({
      name: payload.name,
      url: payload.url,
      isActive: true
    }, payload.flowId ? { link: [payload.flowId] } : {}), { headers: this.authHeaders });
  }
  updateWebhookEndpoint(webhookId, payload) {
    return this._http.put(`${this.apiUrl}/v2/webhooks/${webhookId}`, __spreadProps(__spreadValues({
      url: payload.url
    }, payload.name ? { name: payload.name } : {}), {
      isActive: true
    }), { headers: this.authHeaders });
  }
  linkFlowIntegrations(flowId, payload) {
    const integrations = {};
    const body = {};
    if (payload.webhook !== void 0) {
      integrations["webhook"] = payload.webhook;
      body["webhook"] = payload.webhook;
    }
    if (payload.redirectUrl !== void 0) {
      integrations["redirectUrl"] = payload.redirectUrl;
    }
    body["integrations"] = integrations;
    return this.updateProjectFlow(flowId, body);
  }
  testWebhookUrlPreflight(url) {
    return this._http.post(`${this.apiUrl}/v2/webhooks/test`, { url }, { headers: this.authHeaders });
  }
  getAuthProtectionConfig(projectFlowId) {
    return this._http.get(`${this.apiUrl}/v3/auth/protection/${projectFlowId}`, { headers: this.authHeaders });
  }
  updateAuthProtectionConfig(projectFlowId, payload) {
    return this._http.put(`${this.apiUrl}/v3/auth/protection/${projectFlowId}`, payload, { headers: this.authHeaders });
  }
  setAttackMode(projectFlowId, payload) {
    return this._http.post(`${this.apiUrl}/v3/auth/protection/${projectFlowId}/attack-mode`, payload, { headers: this.authHeaders });
  }
  listAuthDevices(projectFlowId, page = 1, perPage = 10) {
    return this._http.get(`${this.apiUrl}/v3/auth/protection/${projectFlowId}/devices`, {
      params: { page: String(page), perPage: String(perPage) },
      headers: this.authHeaders
    });
  }
  blockAuthDevice(projectFlowId, deviceId, reason = "operator_blocked") {
    return this._http.post(`${this.apiUrl}/v3/auth/protection/${projectFlowId}/devices/${deviceId}/block`, { reason }, { headers: this.authHeaders });
  }
  unblockAuthDevice(projectFlowId, deviceId) {
    return this._http.post(`${this.apiUrl}/v3/auth/protection/${projectFlowId}/devices/${deviceId}/unblock`, {}, { headers: this.authHeaders });
  }
  listAuthRiskEvents(projectFlowId, page = 1, perPage = 50, decision) {
    const params = {
      page: String(page),
      perPage: String(perPage)
    };
    if (decision && decision !== "all")
      params["decision"] = decision;
    return this._http.get(`${this.apiUrl}/v3/auth/protection/${projectFlowId}/events`, {
      params,
      headers: this.authHeaders
    });
  }
  createStepUpChallenge(payload) {
    return this._http.post(`${this.apiUrl}/v3/auth/step-up`, payload, {
      headers: this.authHeaders
    });
  }
  getStepUpChallenge(challengeId) {
    return this._http.get(`${this.apiUrl}/v3/auth/step-up/${encodeURIComponent(challengeId)}`, { headers: this.authHeaders });
  }
  verifyStepUpProof(payload) {
    return this._http.post(`${this.apiUrl}/v3/auth/step-up/verify`, payload, { headers: this.authHeaders });
  }
  getAuthUsageSummary(projectId) {
    return this._http.get(`${this.apiUrl}/v3/auth/usage`, {
      params: { project: projectId },
      headers: this.authHeaders
    });
  }
  setSandboxMode(enabled) {
    return this._http.post(`${this.apiUrl}/v3/auth/usage/sandbox-mode`, { enabled }, { headers: this.authHeaders });
  }
  _fetchStaffProjectIds(staffId) {
    return this._http.get(`${this.apiUrl}/v2/project-members`, {
      params: { sort: "-createdAt", where_staff: staffId },
      headers: this.authHeaders
    }).pipe(map((res) => [...new Set((res?.data ?? []).map((r) => r.project).filter(Boolean))]), catchError((err) => {
      console.error("Error loading project members:", err);
      return throwError(() => err);
    }));
  }
  _getProjectsByIds(ids, team) {
    const params = __spreadProps(__spreadValues({}, STAFF_LIST_PARAMS), { in__id: ids });
    if (team)
      params["team"] = team;
    return this._http.get(`${this.apiUrl}/v2/projects`, { params, headers: this.authHeaders }).pipe(map((res) => (res?.data ?? []).filter(projectHasLoginFlow)), catchError((err) => {
      console.error("Error loading Smart Access projects (staff):", err);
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
    }).pipe(map((res) => (res?.data ?? []).filter(projectHasLoginFlow)), catchError((err) => {
      console.error("Error loading Smart Access projects:", err);
      return throwError(() => err);
    }));
  }
  static {
    this.\u0275fac = function SmartAccessProjectsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartAccessProjectsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmartAccessProjectsService, factory: _SmartAccessProjectsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartAccessProjectsService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  normalizeProjectFlows,
  smartAccessLoginFlow,
  SmartAccessProjectsService
};
//# sourceMappingURL=chunk-TK6SV4LL.js.map
