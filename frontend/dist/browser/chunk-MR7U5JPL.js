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
  ɵɵdefineInjectable
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-links/smart-links.service.ts
var SMART_LINK_STYLE_DEFAULTS = {
  a: {
    buttonColor: "#9fe870",
    buttonTextColor: "#163300",
    titleColor: "#0e0f0c",
    textColor: "#454745",
    backgroundColor: "#e8ebe6",
    imageBackgroundColor: "#e8ebe6"
  },
  b: {
    buttonColor: "#000000",
    buttonTextColor: "#ffffff",
    titleColor: "#000000",
    textColor: "#444444",
    backgroundColor: "#e5e5e5",
    imageBackgroundColor: "#e5e5e5"
  },
  c: {
    buttonColor: "#0d111b",
    buttonTextColor: "#ffffff",
    titleColor: "#1e1e1e",
    textColor: "#666666",
    backgroundColor: "#ffffff",
    imageBackgroundColor: "#ffffff"
  },
  d: {
    buttonColor: "#1c6cff",
    buttonTextColor: "#ffffff",
    titleColor: "#ffffff",
    textColor: "#ccced0",
    backgroundColor: "#000814",
    imageBackgroundColor: "#000814"
  },
  e: {
    buttonColor: "#ffffff",
    buttonTextColor: "#151581",
    titleColor: "#151581",
    textColor: "#292824",
    backgroundColor: "#f6f6fa",
    imageBackgroundColor: "#f6f6fa"
  },
  f: {
    buttonColor: "#adff02",
    buttonTextColor: "#000000",
    titleColor: "#000000",
    textColor: "#6e6e6e",
    backgroundColor: "#f2f2f2",
    imageBackgroundColor: "#f2f2f2"
  }
};
var SmartLinksService = class _SmartLinksService {
  constructor() {
    this._http = inject(HttpClient);
  }
  get apiUrl() {
    return (environment.apiUrl || "").replace(/\/+$/, "");
  }
  get accessBaseUrl() {
    return (environment.kycBaseUrl || "https://access.verifik.co").replace(/\/+$/, "");
  }
  get authHeaders() {
    const token = typeof localStorage !== "undefined" ? localStorage.getItem("accessToken") : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  extractSmartLinkFlow(project) {
    const raw = project?.projectFlows;
    if (Array.isArray(raw)) {
      return raw.find((f) => Boolean(f && typeof f === "object" && f.type === "smartlink")) ?? null;
    }
    if (raw && typeof raw === "object" && raw.type === "smartlink") {
      return raw;
    }
    const single = project?.projectFlow;
    if (single && typeof single === "object" && single.type === "smartlink") {
      return single;
    }
    return null;
  }
  extractSmartLinkFlowId(project) {
    const flow = this.extractSmartLinkFlow(project);
    if (flow?._id)
      return `${flow._id}`.trim();
    const raw = project?.projectFlows;
    if (typeof raw === "string" && raw.trim())
      return raw.trim();
    return "";
  }
  buildPublicLinkUrl(project) {
    const flow = this.extractSmartLinkFlow(project);
    const handle = (flow?.slug || project._id || "").trim();
    return handle ? `${this.accessBaseUrl}/l/${encodeURIComponent(handle)}` : "";
  }
  createDefaultDraft() {
    return {
      name: "",
      target: "personal",
      status: "active",
      version: 3,
      contactEmail: "compliance@company.com",
      defaultLanguage: "en",
      privacyUrl: "https://company.com/privacy",
      termsAndConditionsUrl: "https://company.com/terms",
      allowedCountries: ["All"],
      dataProtection: {
        name: "Compliance Team",
        email: "privacy@company.com",
        address: "100 Main Street",
        address2: "",
        city: "Miami",
        country: "United States",
        postalCode: "33101"
      },
      branding: __spreadValues({
        logo: "",
        image: ""
      }, SMART_LINK_STYLE_DEFAULTS.a),
      projectFlows: [
        {
          type: "smartlink",
          target: "personal",
          status: "active",
          version: 3,
          slug: "",
          routing: {
            allowedIdentifiers: ["email", "phone"],
            supportedModes: ["personal", "access"],
            defaultMode: "personal",
            linkedProjects: {
              smartEnrollProject: null,
              smartBusinessProject: null,
              humanAuthnProject: null,
              smartAccessProject: null
            },
            autoDetectExisting: true,
            allowPasskeys: true,
            stepUpPolicy: {
              enabled: false,
              reverifyFaceAfterDays: 90,
              requireFreshDocOnExpiry: true,
              kybRecertifyAfterDays: 365
            }
          },
          completion: {
            mode: "receipt",
            redirectUrl: "",
            allowedPostMessageOrigins: [],
            receiptMessage: "Your identity verification is complete. You may safely return to your chat or assistant.",
            allowPdfDownload: true
          },
          security: {
            allowedCountries: ["All"],
            defaultTokenTtlMinutes: 60,
            defaultMaxUses: 1,
            requireSignedSession: false
          },
          dispatch: {
            channels: ["email", "whatsapp", "sms"],
            customSenderName: ""
          },
          integrations: {
            redirectUrl: "",
            webhook: null
          },
          onboardingSettings: {
            enrollmentClient: "v2",
            verifyStyle: "a",
            flowOrder: "contact_first"
          }
        }
      ]
    };
  }
  listSmartLinkProjects(team) {
    const params = {
      populates: "projectFlows",
      projectFlowType: "smartlink",
      sort: "-updatedAt"
    };
    if (team)
      params["team"] = team;
    return this._http.get(`${this.apiUrl}/v3/projects`, {
      params,
      headers: this.authHeaders
    }).pipe(map((res) => {
      const payload = res?.data;
      const rows = Array.isArray(payload) ? payload : payload?.docs ?? [];
      return rows.filter((p) => Boolean(this.extractSmartLinkFlow(p)));
    }));
  }
  getSmartLinkProject(id) {
    return this._http.get(`${this.apiUrl}/v3/projects/${id}`, {
      params: {
        populates: "projectFlows",
        projectFlowType: "smartlink"
      },
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? null));
  }
  createSmartLinkProject(payload) {
    const flow = this.extractSmartLinkFlow(payload);
    const body = __spreadProps(__spreadValues({}, payload), {
      target: "personal",
      projectFlowType: "smartlink",
      projectFlow: flow
    });
    return this._http.post(`${this.apiUrl}/v3/projects`, body, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  updateSmartLinkProject(id, payload) {
    const flow = this.extractSmartLinkFlow(payload);
    const body = __spreadProps(__spreadValues({}, payload), {
      target: "personal",
      projectFlowType: "smartlink",
      projectFlow: flow
    });
    return this._http.put(`${this.apiUrl}/v3/projects/${id}`, body, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  deleteSmartLinkProject(id) {
    return this._http.delete(`${this.apiUrl}/v3/projects/${encodeURIComponent(id)}`, {
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? res ?? { deleted: true }));
  }
  listWebhooks() {
    return this._http.get(`${this.apiUrl}/v2/webhooks`, {
      params: { where_isActive: "true" },
      headers: this.authHeaders
    }).pipe(map((res) => res?.data ?? []), catchError(() => of([])));
  }
  listCandidateEngineProjects() {
    return this._http.get(`${this.apiUrl}/v3/projects`, {
      params: { populates: "projectFlows", sort: "-updatedAt", perPage: "100" },
      headers: this.authHeaders
    }).pipe(map((res) => {
      const raw = res?.data;
      const rows = Array.isArray(raw) ? raw : raw?.docs ?? [];
      const grouped = {
        smartEnroll: [],
        smartBusiness: [],
        humanAuthn: [],
        smartAccess: []
      };
      for (const proj of rows) {
        const flows = Array.isArray(proj.projectFlows) ? proj.projectFlows : [];
        if (flows.some((f) => f?.type === "smartlink"))
          continue;
        if (flows.some((f) => f.type === "humanAuthn") || proj.target === "humanAuthn") {
          grouped.smartEnroll.push({
            _id: proj._id,
            name: proj.name,
            status: proj.status,
            target: proj.target,
            flowType: "humanAuthn",
            modeLabel: "Legacy HumanID",
            category: "smartEnroll"
          });
          grouped.humanAuthn.push({
            _id: proj._id,
            name: proj.name,
            status: proj.status,
            target: proj.target,
            flowType: "humanAuthn",
            modeLabel: "Legacy HumanID",
            category: "humanAuthn"
          });
        } else if (flows.some((f) => f.type === "login")) {
          grouped.smartAccess.push({
            _id: proj._id,
            name: proj.name,
            status: proj.status,
            target: proj.target,
            category: "smartAccess"
          });
        } else if (flows.some((f) => f.type === "onboarding" && f.target === "business") || proj.target === "business") {
          grouped.smartBusiness.push({
            _id: proj._id,
            name: proj.name,
            status: proj.status,
            target: proj.target,
            category: "smartBusiness"
          });
        } else if (flows.some((f) => f.type === "onboarding")) {
          const onboardingFlow = flows.find((f) => f.type === "onboarding");
          const modeLabel = onboardingFlow?.humanAuthn?.enabled ? onboardingFlow?.steps?.document === "skip" ? "Biometric-Only" : "KYC + HumanID" : "Full KYC";
          grouped.smartEnroll.push({
            _id: proj._id,
            name: proj.name,
            status: proj.status,
            target: proj.target,
            flowType: "onboarding",
            modeLabel,
            category: "smartEnroll"
          });
        }
      }
      return grouped;
    }), catchError(() => of({
      smartEnroll: [],
      smartBusiness: [],
      humanAuthn: [],
      smartAccess: []
    })));
  }
  createSession(projectId, payload) {
    return this._http.post(`${this.apiUrl}/v3/smart-links/${projectId}/sessions`, payload, {
      headers: this.authHeaders
    }).pipe(map((res) => res.data));
  }
  listSessions(projectId, page = 1, limit = 25, filters = {}) {
    const params = {
      page: String(page),
      limit: String(limit)
    };
    if (filters.search?.trim())
      params["search"] = filters.search.trim();
    if (filters.state && filters.state !== "all")
      params["state"] = filters.state;
    if (filters.requireDocument && filters.requireDocument !== "all") {
      params["requireDocument"] = filters.requireDocument;
    }
    if (filters.channel && filters.channel !== "all")
      params["channel"] = filters.channel;
    if (filters.createdFrom)
      params["createdFrom"] = filters.createdFrom;
    if (filters.createdTo)
      params["createdTo"] = filters.createdTo;
    if (filters.sort)
      params["sort"] = filters.sort;
    return this._http.get(`${this.apiUrl}/v3/smart-links/${projectId}/sessions`, {
      params,
      headers: this.authHeaders
    });
  }
  getSessionDetail(sessionId) {
    return this._http.get(`${this.apiUrl}/v3/smart-links/sessions/${encodeURIComponent(sessionId)}`, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  updateSession(sessionId, payload) {
    return this._http.patch(`${this.apiUrl}/v3/smart-links/sessions/${encodeURIComponent(sessionId)}`, payload, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  resendSession(sessionId, payload = {}) {
    return this._http.post(`${this.apiUrl}/v3/smart-links/sessions/${encodeURIComponent(sessionId)}/resend`, payload, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  deleteSession(sessionId) {
    return this._http.delete(`${this.apiUrl}/v3/smart-links/sessions/${encodeURIComponent(sessionId)}`, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  bulkDeleteSessions(projectId, sessionIds) {
    return this._http.post(`${this.apiUrl}/v3/smart-links/${projectId}/sessions/bulk-delete`, { sessionIds }, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  bulkRevokeSessions(projectId, sessionIds) {
    return this._http.post(`${this.apiUrl}/v3/smart-links/${projectId}/sessions/bulk-revoke`, { sessionIds }, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  revokeSession(sessionId) {
    return this._http.post(`${this.apiUrl}/v3/smart-links/sessions/${encodeURIComponent(sessionId)}/revoke`, {}, { headers: this.authHeaders }).pipe(map((res) => res.data));
  }
  dispatchBatch(projectId, payload) {
    return this._http.post(`${this.apiUrl}/v3/smart-links/${projectId}/dispatch`, payload, {
      headers: this.authHeaders
    }).pipe(map((res) => res.data));
  }
  getAnalytics(projectId) {
    return this._http.get(`${this.apiUrl}/v3/smart-links/${projectId}/analytics`, {
      headers: this.authHeaders
    }).pipe(map((res) => res.data));
  }
  parseDispatchCsv(csvText, defaultChannel = "email") {
    const lines = String(csvText || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length)
      return [];
    const firstCols = lines[0].split(",").map((c) => c.trim().toLowerCase().replace(/[^a-z0-9]/g, ""));
    const hasHeader = firstCols.some((c) => ["email", "phone", "name", "fullname", "channel", "externalrefid", "requiredocument"].includes(c));
    const headers = hasHeader ? firstCols : ["email", "phone", "countrycode", "name", "externalrefid", "requiredocument"];
    const dataLines = hasHeader ? lines.slice(1) : lines;
    return dataLines.map((line) => {
      const cols = line.split(",").map((c) => c.trim().replace(/^["']|["']$/g, ""));
      const row = {};
      headers.forEach((h, i) => {
        row[h] = cols[i] || "";
      });
      const rawEmail = row["email"] || "";
      const email = rawEmail.includes("@") ? rawEmail : "";
      const phone = row["phone"] || "";
      const ch = (row["channel"] || (email ? "email" : phone ? defaultChannel : defaultChannel)).toLowerCase();
      const channel = ch === "sms" || ch === "whatsapp" ? ch : "email";
      if (channel === "email" && !email || channel !== "email" && !phone) {
        return null;
      }
      const rawReqDoc = (row["requiredocument"] || "").trim().toLowerCase();
      let requireDocument;
      if (rawReqDoc === "true" || rawReqDoc === "1" || rawReqDoc === "yes") {
        requireDocument = true;
      } else if (rawReqDoc === "false" || rawReqDoc === "0" || rawReqDoc === "no") {
        requireDocument = false;
      }
      return __spreadValues({
        channel,
        email: email || void 0,
        phone: phone || void 0,
        countryCode: row["countrycode"] || void 0,
        name: row["name"] || row["fullname"] || void 0,
        externalRefId: row["externalrefid"] || void 0
      }, requireDocument !== void 0 ? { requireDocument } : {});
    }).filter((item) => item !== null);
  }
  buildAiPromptKit(project) {
    const projectId = project._id || "<SMARTLINK_PROJECT_ID>";
    const publicUrl = this.buildPublicLinkUrl(project) || `${this.accessBaseUrl}/l/<SLUG>`;
    return [
      `Integrate Verifik SmartLink ("${project.name || "Identity Verification"}") into my application or AI agent:`,
      `1. Public static entry URL: ${publicUrl}`,
      `2. Generate a per-user verification link (email/phone optional; set requireDocument: true only when you need an ID scan on this link):`,
      `   POST ${this.apiUrl || "https://api.verifik.co"}/v3/smart-links/${projectId}/sessions`,
      `   Header: Authorization: Bearer <VERIFIK_JWT>`,
      `   Body: { "email": "john.doe@example.com", "requireDocument": false, "completionMode": "receipt", "externalRefId": "<ORDER_OR_CHAT_ID>" }`,
      `   Response returns { data: { sessionId, shortCode, url, qrDataUrl } }. Send data.url to the user.`,
      `3. Automatic user experience:`,
      `   - If email/phone was omitted, the user enters it first.`,
      `   - Returning verified users (existing AppRegistration) go straight to Face Liveness and finish.`,
      `   - New users (or links created with requireDocument: true) complete Document + Face Liveness.`,
      `4. Claim the verified identity proof token:`,
      `   - Redirect mode appends ?sessionCode=... -> POST /v3/smart-links/sessions/exchange { sessionCode } returns { verified: true, token, identity: { fullName, email, phone, ... } }.`,
      `   - Receipt mode lets your agent poll GET /v3/smart-links/sessions/:sessionId (or receive your webhook) with the same signed proof token and verified identity.`,
      `   - Never expose VERIFIK_JWT in browser code; perform /sessions and /sessions/exchange on your backend or MCP server.`,
      `   - Paid x402 calls cover session creation (POST /api/v3/smart-links/sessions) only; listing, status, updates, and deletes require your own Bearer JWT or API key.`
    ].join("\n");
  }
  buildMcpSnippet(project) {
    return JSON.stringify({
      tool: "smart_link_create_session",
      arguments: {
        projectId: project._id || "<SMARTLINK_PROJECT_ID>",
        email: "john.doe@example.com",
        requireDocument: false,
        completionMode: this.extractSmartLinkFlow(project)?.completion?.mode || "receipt",
        externalRefId: "chat-session-12345"
      }
    }, null, 2);
  }
  buildEmbedSnippet(project) {
    const publicUrl = this.buildPublicLinkUrl(project) || `${this.accessBaseUrl}/l/<SLUG>`;
    return [
      `<!-- Open Verifik SmartLink in a popup/modal and verify postMessage completion -->`,
      `<script>`,
      `  function openVerification(signedUrl) {`,
      `    const url = signedUrl || '${publicUrl}';`,
      `    window.open(url, 'verifikSmartLink', 'width=500,height=760');`,
      `  }`,
      `  window.addEventListener('message', async (event) => {`,
      `    if (event.origin !== '${this.accessBaseUrl}') return;`,
      `    if (event.data?.type === 'verifik:smartlink:completed') {`,
      `      // Send event.data.sessionCode to your backend -> POST /v3/smart-links/sessions/exchange`,
      `      // Returns { verified: true, token, identity: { fullName, email, phone } }`,
      `      console.log('Verified sessionCode:', event.data.sessionCode);`,
      `    }`,
      `  });`,
      `<\/script>`
    ].join("\n");
  }
  buildCurlSnippet(project) {
    const projectId = project._id || "<SMARTLINK_PROJECT_ID>";
    const base = this.apiUrl || "https://api.verifik.co";
    return [
      `# 1) Mint a SmartLink (omit email/phone to let the user enter it; toggle requireDocument per link)`,
      `curl -X POST "${base}/v3/smart-links/${projectId}/sessions" \\`,
      `  -H "Authorization: Bearer $VERIFIK_JWT" \\`,
      `  -H "Content-Type: application/json" \\`,
      `  -d '{"email":"john.doe@example.com","requireDocument":false,"completionMode":"redirect","externalRefId":"order-123"}'`,
      ``,
      `# 2) Exchange sessionCode for the signed identity proof token ("Yes, John Doe is behind this")`,
      `curl -X POST "${base}/v3/smart-links/sessions/exchange" \\`,
      `  -H "Authorization: Bearer $VERIFIK_JWT" \\`,
      `  -H "Content-Type: application/json" \\`,
      `  -d '{"sessionCode":"slc_..."}'`
    ].join("\n");
  }
  static {
    this.\u0275fac = function SmartLinksService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartLinksService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmartLinksService, factory: _SmartLinksService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartLinksService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  SMART_LINK_STYLE_DEFAULTS,
  SmartLinksService
};
//# sourceMappingURL=chunk-MR7U5JPL.js.map
