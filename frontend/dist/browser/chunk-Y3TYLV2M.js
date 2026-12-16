import {
  HttpWrapperService
} from "./chunk-3TKOBACE.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  BehaviorSubject,
  Injectable,
  catchError,
  computed,
  inject,
  map,
  of,
  setClassMetadata,
  shareReplay,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/core/permissions/staff-permission.constants.ts
var STAFF_ACTIONS = [
  "read",
  "create",
  "update",
  "delete",
  "execute",
  "approve",
  "export",
  "manageKeys",
  "readAll",
  "manageOwnTeam"
];
var ACTION_LABELS = {
  read: { label: "View", labelKey: "staffRbac.actions.read", tooltipKey: "staffRbac.actionTooltips.read" },
  create: { label: "Create", labelKey: "staffRbac.actions.create", tooltipKey: "staffRbac.actionTooltips.create" },
  update: { label: "Edit", labelKey: "staffRbac.actions.update", tooltipKey: "staffRbac.actionTooltips.update" },
  delete: { label: "Delete", labelKey: "staffRbac.actions.delete", tooltipKey: "staffRbac.actionTooltips.delete" },
  execute: { label: "Run", labelKey: "staffRbac.actions.execute", tooltipKey: "staffRbac.actionTooltips.execute" },
  approve: { label: "Approve", labelKey: "staffRbac.actions.approve", tooltipKey: "staffRbac.actionTooltips.approve" },
  export: { label: "Export", labelKey: "staffRbac.actions.export", tooltipKey: "staffRbac.actionTooltips.export" },
  manageKeys: {
    label: "Keys / Admin",
    labelKey: "staffRbac.actions.manageKeys",
    tooltipKey: "staffRbac.actionTooltips.manageKeys"
  },
  readAll: {
    label: "All Teams",
    labelKey: "staffRbac.actions.readAll",
    tooltipKey: "staffRbac.actionTooltips.readAll"
  },
  manageOwnTeam: {
    label: "Manage Own Team",
    labelKey: "staffRbac.actions.manageOwnTeam",
    tooltipKey: "staffRbac.actionTooltips.manageOwnTeam"
  }
};
var ACTION_BY_CODE = {
  R: "read",
  C: "create",
  U: "update",
  D: "delete",
  E: "execute",
  A: "approve",
  X: "export",
  K: "manageKeys",
  L: "readAll",
  M: "manageOwnTeam"
};
var SYSTEM_ROLES = [
  "admin",
  "team_manager",
  "compliance_officer",
  "developer",
  "finance",
  "operator",
  "report_builder",
  "viewer"
];
var LEGACY_ROLE_MAP = {
  administrador: "admin",
  desarrollador: "developer",
  contabilidad: "finance",
  empleado: "operator"
};
var SYSTEM_ROLE_METADATA = {
  admin: {
    slug: "admin",
    name: "Admin",
    nameKey: "staffRbac.roles.admin.name",
    description: "Full operational, team, billing, and developer control (cannot delete workspace or override Owner-only guardrails).",
    descriptionKey: "staffRbac.roles.admin.desc",
    color: "indigo",
    allowAccessRequests: true,
    requestableResources: null
  },
  team_manager: {
    slug: "team_manager",
    name: "Team Manager",
    nameKey: "staffRbac.roles.team_manager.name",
    description: "Manage members, sub-teams, budgets, access requests, and CECO usage exports within assigned team and child sub-teams.",
    descriptionKey: "staffRbac.roles.team_manager.desc",
    color: "cyan",
    allowAccessRequests: true,
    requestableResources: null
  },
  compliance_officer: {
    slug: "compliance_officer",
    name: "Compliance Officer",
    nameKey: "staffRbac.roles.compliance_officer.name",
    description: "Review and approve/reject KYC & KYB dossiers, acknowledge fleet alerts, run checks, and export compliance reports.",
    descriptionKey: "staffRbac.roles.compliance_officer.desc",
    color: "emerald",
    allowAccessRequests: true,
    requestableResources: null
  },
  developer: {
    slug: "developer",
    name: "Developer",
    nameKey: "staffRbac.roles.developer.name",
    description: "Configure projects, flows, templates, webhooks, API keys, and run technical validations without billing or manual KYC approval.",
    descriptionKey: "staffRbac.roles.developer.desc",
    color: "sky",
    allowAccessRequests: true,
    requestableResources: null
  },
  finance: {
    slug: "finance",
    name: "Finance",
    nameKey: "staffRbac.roles.finance.name",
    description: "Manage credits, payment methods, subscriptions, invoices, cost centers, and usage reports without accessing PII or API keys.",
    descriptionKey: "staffRbac.roles.finance.desc",
    color: "amber",
    allowAccessRequests: true,
    requestableResources: null
  },
  operator: {
    slug: "operator",
    name: "Operator",
    nameKey: "staffRbac.roles.operator.name",
    description: "Run day-to-day verification lookups, SmartBatch jobs, SmartScan, and Smart Link campaigns without delete or config rights.",
    descriptionKey: "staffRbac.roles.operator.desc",
    color: "slate",
    allowAccessRequests: true,
    requestableResources: null
  },
  report_builder: {
    slug: "report_builder",
    name: "Document Builder",
    nameKey: "staffRbac.roles.report_builder.name",
    description: "Create and edit report templates and batch configurations without viewing executed report results, PII, or API keys.",
    descriptionKey: "staffRbac.roles.report_builder.desc",
    color: "violet",
    allowAccessRequests: false,
    requestableResources: []
  },
  viewer: {
    slug: "viewer",
    name: "Viewer",
    nameKey: "staffRbac.roles.viewer.name",
    description: "Strict read-only observer across verification dashboards, records, and reports.",
    descriptionKey: "staffRbac.roles.viewer.desc",
    color: "zinc",
    allowAccessRequests: true,
    requestableResources: null
  }
};
var STAFF_RESOURCES = [
  {
    key: "home",
    label: "Home & Onboarding",
    labelKey: "staffRbac.resources.home",
    group: "Home",
    groupKey: "staffRbac.groups.home",
    navGroup: "home",
    applicableActions: ["read", "update"]
  },
  {
    key: "smartCheckPlayground",
    label: "AI Chat & Postman",
    labelKey: "staffRbac.resources.smartCheckPlayground",
    group: "SmartCheck",
    groupKey: "staffRbac.groups.smartCheck",
    navGroup: "smart-check",
    applicableActions: ["read", "create", "update", "delete", "execute"]
  },
  {
    key: "smartCheckLists",
    label: "Check Lists",
    labelKey: "staffRbac.resources.smartCheckLists",
    group: "SmartCheck",
    groupKey: "staffRbac.groups.smartCheck",
    navGroup: "smart-check",
    applicableActions: ["read", "create", "update", "delete", "execute"]
  },
  {
    key: "smartCheckHistory",
    label: "Verification History",
    labelKey: "staffRbac.resources.smartCheckHistory",
    group: "SmartCheck",
    groupKey: "staffRbac.groups.smartCheck",
    navGroup: "smart-check",
    applicableActions: ["read", "export"]
  },
  {
    key: "smartReportsTemplates",
    label: "PDF Builder & Templates",
    labelKey: "staffRbac.resources.smartReportsTemplates",
    group: "SmartReports",
    groupKey: "staffRbac.groups.smartReports",
    navGroup: "smart-reports",
    applicableActions: ["read", "create", "update", "delete", "export"]
  },
  {
    key: "smartReportsBatch",
    label: "Batch Presets & Configs",
    labelKey: "staffRbac.resources.smartReportsBatch",
    group: "SmartReports",
    groupKey: "staffRbac.groups.smartReports",
    navGroup: "smart-reports",
    applicableActions: ["read", "create", "update", "delete", "execute", "export"]
  },
  {
    key: "smartReportsResults",
    label: "Report Runs & Results",
    labelKey: "staffRbac.resources.smartReportsResults",
    group: "SmartReports",
    groupKey: "staffRbac.groups.smartReports",
    navGroup: "smart-reports",
    applicableActions: ["read", "export"]
  },
  {
    key: "smartFleetAssets",
    label: "Dashboard, Vehicles & Drivers",
    labelKey: "staffRbac.resources.smartFleetAssets",
    group: "SmartFleet",
    groupKey: "staffRbac.groups.smartFleet",
    navGroup: "smart-fleet",
    applicableActions: ["read", "create", "update", "delete", "execute", "export"]
  },
  {
    key: "smartFleetRules",
    label: "Watch Rules & Alerts",
    labelKey: "staffRbac.resources.smartFleetRules",
    group: "SmartFleet",
    groupKey: "staffRbac.groups.smartFleet",
    navGroup: "smart-fleet",
    applicableActions: ["read", "create", "update", "delete", "approve", "export"]
  },
  {
    key: "smartEnrollProjects",
    label: "KYC Projects & Flows",
    labelKey: "staffRbac.resources.smartEnrollProjects",
    group: "SmartEnroll",
    groupKey: "staffRbac.groups.smartEnroll",
    navGroup: "smart-enroll",
    applicableActions: ["read", "create", "update", "delete"]
  },
  {
    key: "smartEnrollRecords",
    label: "Enrollment Records & Reviews",
    labelKey: "staffRbac.resources.smartEnrollRecords",
    group: "SmartEnroll",
    groupKey: "staffRbac.groups.smartEnroll",
    navGroup: "smart-enroll",
    applicableActions: ["read", "update", "delete", "approve", "export"]
  },
  {
    key: "smartEnrollScan",
    label: "SmartScan & Doc Templates",
    labelKey: "staffRbac.resources.smartEnrollScan",
    group: "SmartEnroll",
    groupKey: "staffRbac.groups.smartEnroll",
    navGroup: "smart-enroll",
    applicableActions: ["read", "create", "update", "delete", "execute"]
  },
  {
    key: "smartEnrollBiometrics",
    label: "Biometrics, People & Demos",
    labelKey: "staffRbac.resources.smartEnrollBiometrics",
    group: "SmartEnroll",
    groupKey: "staffRbac.groups.smartEnroll",
    navGroup: "smart-enroll",
    applicableActions: ["read", "create", "update", "delete", "execute"]
  },
  {
    key: "smartBusinessProjects",
    label: "KYB Projects & Templates",
    labelKey: "staffRbac.resources.smartBusinessProjects",
    group: "SmartBusiness",
    groupKey: "staffRbac.groups.smartBusiness",
    navGroup: "smart-business",
    applicableActions: ["read", "create", "update", "delete", "execute"]
  },
  {
    key: "smartBusinessRecords",
    label: "Company Dossiers & Reviews",
    labelKey: "staffRbac.resources.smartBusinessRecords",
    group: "SmartBusiness",
    groupKey: "staffRbac.groups.smartBusiness",
    navGroup: "smart-business",
    applicableActions: ["read", "update", "delete", "approve", "export"]
  },
  {
    key: "humanAuthn",
    label: "Projects, Demos & History",
    labelKey: "staffRbac.resources.humanAuthn",
    group: "SmartEnroll",
    groupKey: "staffRbac.groups.smartEnroll",
    navGroup: "smart-enroll",
    applicableActions: ["read", "create", "update", "delete", "execute"]
  },
  {
    key: "smartAccess",
    label: "Access Projects & Logins",
    labelKey: "staffRbac.resources.smartAccess",
    group: "Smart Access",
    groupKey: "staffRbac.groups.smartAccess",
    navGroup: "smart-access",
    applicableActions: ["read", "create", "update", "delete"]
  },
  {
    key: "smartLinks",
    label: "Campaigns & Sessions",
    labelKey: "staffRbac.resources.smartLinks",
    group: "Smart Link",
    groupKey: "staffRbac.groups.smartLinks",
    navGroup: "smart-links",
    applicableActions: ["read", "create", "update", "delete", "execute"]
  },
  {
    key: "smartMonitorStatus",
    label: "Status Check & Incidents",
    labelKey: "staffRbac.resources.smartMonitorStatus",
    group: "SmartMonitor",
    groupKey: "staffRbac.groups.smartMonitor",
    navGroup: "smart-monitor",
    applicableActions: ["read", "create", "update", "delete"]
  },
  {
    key: "smartMonitorWebhooks",
    label: "Webhooks & Events",
    labelKey: "staffRbac.resources.smartMonitorWebhooks",
    group: "SmartMonitor",
    groupKey: "staffRbac.groups.smartMonitor",
    navGroup: "smart-monitor",
    applicableActions: ["read", "create", "update", "delete", "manageKeys"]
  },
  {
    key: "smartTools",
    label: "SmartReduce, WhatsApp & SMS",
    labelKey: "staffRbac.resources.smartTools",
    group: "SmartTools",
    groupKey: "staffRbac.groups.smartTools",
    navGroup: "smart-tools",
    applicableActions: ["read", "create", "execute"]
  },
  {
    key: "billingCredits",
    label: "Credits, Cards & Invoices",
    labelKey: "staffRbac.resources.billingCredits",
    group: "Billing & Plans",
    groupKey: "staffRbac.groups.billing",
    navGroup: "billing",
    applicableActions: ["read", "create", "update", "delete", "export"]
  },
  {
    key: "billingSubscriptions",
    label: "Subscriptions & Plans",
    labelKey: "staffRbac.resources.billingSubscriptions",
    group: "Billing & Plans",
    groupKey: "staffRbac.groups.billing",
    navGroup: "billing",
    applicableActions: ["read", "create", "update", "delete"]
  },
  {
    key: "billingUsage",
    label: "Usage Reports & Cost Centers",
    labelKey: "staffRbac.resources.billingUsage",
    group: "Billing & Plans",
    groupKey: "staffRbac.groups.billing",
    navGroup: "billing",
    applicableActions: ["read", "create", "update", "delete", "export"]
  },
  {
    key: "apiKeys",
    label: "API Keys & Production Mode",
    labelKey: "staffRbac.resources.apiKeys",
    group: "Developers",
    groupKey: "staffRbac.groups.developers",
    navGroup: "developers",
    applicableActions: ["read", "create", "delete", "manageKeys"]
  },
  {
    key: "team",
    label: "Team, Sub-Teams, Roles & Requests",
    labelKey: "staffRbac.resources.team",
    group: "Workspace & Team",
    groupKey: "staffRbac.groups.workspace",
    navGroup: "workspace",
    applicableActions: ["read", "create", "update", "delete", "approve", "readAll", "manageOwnTeam"]
  },
  {
    key: "workspaceSettings",
    label: "Workspace, Notifications & Retention",
    labelKey: "staffRbac.resources.workspaceSettings",
    group: "Workspace & Team",
    groupKey: "staffRbac.groups.workspace",
    navGroup: "workspace",
    applicableActions: ["read", "update", "delete", "manageKeys"]
  },
  {
    key: "supportTickets",
    label: "Support Hub, Mini-RAG & Tickets",
    labelKey: "staffRbac.resources.supportTickets",
    group: "Workspace & Team",
    groupKey: "staffRbac.groups.workspace",
    navGroup: "workspace",
    applicableActions: ["read", "create", "update", "delete", "readAll"]
  }
];
var RESOURCE_MAP = Object.fromEntries(STAFF_RESOURCES.map((r) => [r.key, r]));
var DEFAULT_MATRIX_CODES = {
  home: { admin: "RU", team_manager: "R", compliance_officer: "R", developer: "R", finance: "R", operator: "R", report_builder: "R", viewer: "R" },
  smartCheckPlayground: { admin: "RCUDE", team_manager: "RCUDE", compliance_officer: "RE", developer: "RCUDE", finance: "", operator: "RCE", report_builder: "", viewer: "" },
  smartCheckLists: { admin: "RCUDE", team_manager: "RCUDE", compliance_officer: "RCE", developer: "RCUDE", finance: "", operator: "RCUE", report_builder: "", viewer: "R" },
  smartCheckHistory: { admin: "RX", team_manager: "RX", compliance_officer: "RX", developer: "R", finance: "RX", operator: "R", report_builder: "", viewer: "R" },
  smartReportsTemplates: { admin: "RCUDX", team_manager: "RCUDX", compliance_officer: "RX", developer: "RCUDX", finance: "", operator: "R", report_builder: "RCUDX", viewer: "R" },
  smartReportsBatch: { admin: "RCUDEX", team_manager: "RCUDEX", compliance_officer: "RCEX", developer: "RCUDE", finance: "", operator: "RCEX", report_builder: "RCUD", viewer: "R" },
  smartReportsResults: { admin: "RX", team_manager: "RX", compliance_officer: "RX", developer: "R", finance: "", operator: "RX", report_builder: "", viewer: "R" },
  smartFleetAssets: { admin: "RCUDEX", team_manager: "RCUDE", compliance_officer: "RX", developer: "RCUDE", finance: "", operator: "RCUE", report_builder: "", viewer: "R" },
  smartFleetRules: { admin: "RCUDAX", team_manager: "RCUDA", compliance_officer: "RAX", developer: "RCUD", finance: "", operator: "RA", report_builder: "", viewer: "R" },
  smartEnrollProjects: { admin: "RCUD", team_manager: "RCUD", compliance_officer: "R", developer: "RCUD", finance: "", operator: "R", report_builder: "", viewer: "R" },
  smartEnrollRecords: { admin: "RUDAX", team_manager: "RUAX", compliance_officer: "RUAX", developer: "RU", finance: "", operator: "R", report_builder: "", viewer: "R" },
  smartEnrollScan: { admin: "RCUDE", team_manager: "RCUDE", compliance_officer: "RE", developer: "RCUDE", finance: "", operator: "RCE", report_builder: "", viewer: "R" },
  smartEnrollBiometrics: { admin: "RCUDE", team_manager: "RCUDE", compliance_officer: "R", developer: "RCUDE", finance: "", operator: "RCE", report_builder: "", viewer: "R" },
  smartBusinessProjects: { admin: "RCUDE", team_manager: "RCUDE", compliance_officer: "R", developer: "RCUDE", finance: "", operator: "R", report_builder: "", viewer: "R" },
  smartBusinessRecords: { admin: "RUDAX", team_manager: "RUAX", compliance_officer: "RUAX", developer: "R", finance: "", operator: "R", report_builder: "", viewer: "R" },
  humanAuthn: { admin: "RCUDE", team_manager: "RCUDE", compliance_officer: "R", developer: "RCUDE", finance: "", operator: "R", report_builder: "", viewer: "R" },
  smartAccess: { admin: "RCUD", team_manager: "RCUD", compliance_officer: "R", developer: "RCUD", finance: "", operator: "R", report_builder: "", viewer: "R" },
  smartLinks: { admin: "RCUDE", team_manager: "RCUDE", compliance_officer: "R", developer: "RCUDE", finance: "", operator: "RCE", report_builder: "", viewer: "R" },
  smartMonitorStatus: { admin: "RCUD", team_manager: "RCUD", compliance_officer: "R", developer: "RCUD", finance: "", operator: "R", report_builder: "", viewer: "R" },
  smartMonitorWebhooks: { admin: "RCUDK", team_manager: "RCUD", compliance_officer: "", developer: "RCUDK", finance: "", operator: "", report_builder: "", viewer: "" },
  smartTools: { admin: "RCE", team_manager: "RCE", compliance_officer: "", developer: "RCE", finance: "", operator: "RCE", report_builder: "", viewer: "" },
  billingCredits: { admin: "RCUDX", team_manager: "", compliance_officer: "", developer: "", finance: "RCUDX", operator: "", report_builder: "", viewer: "" },
  billingSubscriptions: { admin: "RCUD", team_manager: "", compliance_officer: "", developer: "", finance: "RCUD", operator: "", report_builder: "", viewer: "" },
  billingUsage: { admin: "RCUDX", team_manager: "RX", compliance_officer: "R", developer: "R", finance: "RCUDX", operator: "", report_builder: "", viewer: "R" },
  apiKeys: { admin: "RCDK", team_manager: "", compliance_officer: "", developer: "RCK", finance: "", operator: "", report_builder: "", viewer: "" },
  team: { admin: "RCUDALM", team_manager: "RCUDAM", compliance_officer: "", developer: "", finance: "", operator: "", report_builder: "", viewer: "" },
  workspaceSettings: { admin: "RUK", team_manager: "R", compliance_officer: "R", developer: "R", finance: "R", operator: "R", report_builder: "R", viewer: "R" },
  supportTickets: { admin: "RCUDL", team_manager: "RCU", compliance_officer: "RCU", developer: "RCU", finance: "RCU", operator: "RCU", report_builder: "RCU", viewer: "R" }
};
var DEFAULT_STAFF_ACCESS_POLICY = {
  hideRestrictedNavigation: false,
  allowAccessRequests: true,
  notifyAdminsOnAccessRequest: true,
  defaultRequestDuration: "7d",
  teamScopedVisibility: false,
  requireTeamApiKeys: false
};
function resolveRoleSlug(rawRole) {
  if (!rawRole || typeof rawRole !== "string")
    return "viewer";
  const normalized = rawRole.trim().toLowerCase();
  if (SYSTEM_ROLES.includes(normalized)) {
    return normalized;
  }
  return LEGACY_ROLE_MAP[normalized] ?? "viewer";
}
function defaultPermissionsForRole(rawRole) {
  const slug = resolveRoleSlug(rawRole);
  const out = {};
  for (const res of STAFF_RESOURCES) {
    const codes = DEFAULT_MATRIX_CODES[res.key]?.[slug] ?? "";
    const allowed = new Set(res.applicableActions);
    const map2 = {};
    for (const action of STAFF_ACTIONS) {
      map2[action] = false;
    }
    for (const ch of codes) {
      const action = ACTION_BY_CODE[ch];
      if (action && allowed.has(action)) {
        map2[action] = true;
      }
    }
    out[res.key] = map2;
  }
  if (out["workspaceSettings"]) {
    out["workspaceSettings"]["delete"] = false;
  }
  return out;
}
function normalizePermissions(raw) {
  const out = {};
  for (const res of STAFF_RESOURCES) {
    const allowed = new Set(res.applicableActions);
    out[res.key] = {};
    for (const action of STAFF_ACTIONS) {
      if (!allowed.has(action) || res.key === "workspaceSettings" && action === "delete") {
        out[res.key][action] = false;
      } else {
        out[res.key][action] = Boolean(raw?.[res.key]?.[action]);
      }
    }
  }
  return out;
}
function getPresetsForResource(resource) {
  const meta = RESOURCE_MAP[resource];
  const applicable = new Set(meta?.applicableActions ?? ["read"]);
  const filter = (actions) => actions.filter((a) => applicable.has(a));
  const presets = [
    {
      id: "viewer",
      labelKey: "staffRbac.presets.viewOnly",
      defaultLabel: "View only (Read)",
      actions: filter(["read", "export"])
    },
    {
      id: "operator",
      labelKey: "staffRbac.presets.runAndCreate",
      defaultLabel: "Operator (Read, Create, Run & Export)",
      actions: filter(["read", "create", "update", "execute", "export"])
    },
    {
      id: "full",
      labelKey: "staffRbac.presets.fullAccess",
      defaultLabel: "Full Module Access",
      actions: meta?.applicableActions.filter((a) => !(resource === "workspaceSettings" && a === "delete")) ?? ["read"]
    }
  ];
  return presets.filter((p) => p.actions.length > 0);
}

// src/app/core/permissions/staff-rbac-api.service.ts
var apiUrl = (path) => `${(environment.apiUrl || "").replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
var StaffRbacApiService = class _StaffRbacApiService {
  constructor() {
    this._http = inject(HttpWrapperService);
  }
  // ---- Endpoint Catalog (cached) ----
  listAvailableEndpoints() {
    if (!this._endpointsCache$) {
      this._endpointsCache$ = this._http.sendRequest("get", apiUrl("v2/public/app-features")).pipe(map((res) => {
        const raw = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
        const seen = /* @__PURE__ */ new Set();
        const items = [];
        for (const item of raw) {
          const code = String(item?.code || "").trim();
          if (!code || seen.has(code))
            continue;
          if (item?.isAvailable === false || item?.catalogHidden === true)
            continue;
          seen.add(code);
          items.push({
            code,
            name: String(item?.name || code),
            nameES: item?.nameES || null,
            url: item?.url ? String(item.url) : void 0,
            method: item?.method ? String(item.method) : void 0,
            country: item?.country ? String(item.country) : void 0,
            group: item?.group ? String(item.group) : void 0,
            baseCategory: item?.baseCategory ? String(item.baseCategory) : void 0,
            price: typeof item?.smartCheckPrice === "number" ? item.smartCheckPrice : typeof item?.price === "number" ? item.price : void 0
          });
        }
        return items.sort((a, b) => a.name.localeCompare(b.name));
      }), shareReplay(1));
    }
    return this._endpointsCache$;
  }
  // ---- Caller permissions ----
  getMyPermissions() {
    return this._http.sendRequest("get", apiUrl("v2/staff/me/permissions")).pipe(map((res) => res?.data ?? res));
  }
  // ---- Staff security actions ----
  revokeStaffSession(staffId) {
    return this._http.sendRequest("post", apiUrl(`v2/staff/${staffId}/revoke-session`), {}).pipe(map((res) => res?.data ?? res));
  }
  revokeStaffGrant(staffId, grantId) {
    return this._http.sendRequest("delete", apiUrl(`v2/staff/${staffId}/grants/${grantId}`)).pipe(map((res) => res?.data ?? res));
  }
  // ---- Custom Roles ----
  getRoleCatalog() {
    return this._http.sendRequest("get", apiUrl("v2/client-roles/catalog")).pipe(map((res) => res?.data ?? res));
  }
  listClientRoles() {
    return this._http.sendRequest("get", apiUrl("v2/client-roles")).pipe(map((res) => Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : []));
  }
  createClientRole(payload) {
    return this._http.sendRequest("post", apiUrl("v2/client-roles"), payload).pipe(map((res) => res?.data ?? res));
  }
  updateClientRole(id, payload) {
    return this._http.sendRequest("put", apiUrl(`v2/client-roles/${id}`), payload).pipe(map((res) => res?.data ?? res));
  }
  duplicateClientRole(id, payload) {
    return this._http.sendRequest("post", apiUrl(`v2/client-roles/${id}/duplicate`), payload ?? {}).pipe(map((res) => res?.data ?? res));
  }
  deleteClientRole(id, reassignTo) {
    const cleanParams = {};
    if (reassignTo?.reassignToRole)
      cleanParams["reassignToRole"] = reassignTo.reassignToRole;
    if (reassignTo?.reassignToCustomRole) {
      cleanParams["reassignToCustomRole"] = reassignTo.reassignToCustomRole;
    }
    return this._http.sendRequest("delete", apiUrl(`v2/client-roles/${id}`), cleanParams).pipe(map((res) => res?.data ?? res));
  }
  // ---- Sub-Teams & Monthly Budgets ----
  listTeams() {
    return this._http.sendRequest("get", apiUrl("v2/teams")).pipe(map((res) => Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : []));
  }
  getTeam(id) {
    return this._http.sendRequest("get", apiUrl(`v2/teams/${id}`)).pipe(map((res) => res?.data ?? res));
  }
  createTeam(payload) {
    return this._http.sendRequest("post", apiUrl("v2/teams"), payload).pipe(map((res) => res?.data ?? res));
  }
  updateTeam(id, payload) {
    return this._http.sendRequest("put", apiUrl(`v2/teams/${id}`), payload).pipe(map((res) => res?.data ?? res));
  }
  addTeamBudgetBoost(id, payload) {
    return this._http.sendRequest("post", apiUrl(`v2/teams/${id}/boost`), payload).pipe(map((res) => res?.data ?? res));
  }
  createTeamApiKey(id, payload) {
    return this._http.sendRequest("post", apiUrl(`v2/teams/${id}/api-keys`), payload).pipe(map((res) => res?.data ?? res));
  }
  deleteTeam(id) {
    return this._http.sendRequest("delete", apiUrl(`v2/teams/${id}`)).pipe(map((res) => res?.data ?? res));
  }
  assignResourcesToTeam(teamId, payload) {
    return this._http.sendRequest("post", apiUrl(`v2/teams/${teamId}/assign`), payload).pipe(map((res) => res?.data ?? res));
  }
  // ---- Access & Budget Requests ----
  listAccessRequests(params) {
    return this._http.sendRequest("get", apiUrl("v2/staff-access-requests"), params ?? {}).pipe(map((res) => res?.data ?? res));
  }
  listMyAccessRequests(status = "all") {
    return this._http.sendRequest("get", apiUrl("v2/staff-access-requests/mine"), { status }).pipe(map((res) => Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : []));
  }
  createAccessRequest(payload) {
    return this._http.sendRequest("post", apiUrl("v2/staff-access-requests"), payload).pipe(map((res) => res?.data ?? res));
  }
  approveAccessRequest(id, payload) {
    return this._http.sendRequest("post", apiUrl(`v2/staff-access-requests/${id}/approve`), payload ?? {}).pipe(map((res) => res?.data ?? res));
  }
  rejectAccessRequest(id, payload) {
    return this._http.sendRequest("post", apiUrl(`v2/staff-access-requests/${id}/reject`), payload ?? {}).pipe(map((res) => res?.data ?? res));
  }
  cancelAccessRequest(id) {
    return this._http.sendRequest("post", apiUrl(`v2/staff-access-requests/${id}/cancel`), {}).pipe(map((res) => res?.data ?? res));
  }
  revokeAccessRequest(id, payload) {
    return this._http.sendRequest("post", apiUrl(`v2/staff-access-requests/${id}/revoke`), payload ?? {}).pipe(map((res) => res?.data ?? res));
  }
  // ---- Audit Logs ----
  listAuditLogs(params) {
    return this._http.sendRequest("get", apiUrl("v2/staff-audit-logs"), params ?? {}).pipe(map((res) => res?.data ?? res));
  }
  static {
    this.\u0275fac = function StaffRbacApiService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StaffRbacApiService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StaffRbacApiService, factory: _StaffRbacApiService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StaffRbacApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/core/permissions/staff-permission.service.ts
var ACCOUNT_STORAGE_KEY = "verifik_account";
var DEFAULT_REQUEST_POLICY = {
  allowByTenant: true,
  allowByRole: true,
  canRequestAccess: true,
  requestableResources: null
};
var INITIAL_STATE = {
  hydrated: false,
  isStaff: false,
  isOwner: false,
  role: null,
  canonicalRole: null,
  customRole: null,
  team: null,
  useCustomPermissions: false,
  permissions: null,
  temporaryGrants: [],
  accessPolicy: __spreadValues({}, DEFAULT_STAFF_ACCESS_POLICY),
  accessRequestPolicy: __spreadValues({}, DEFAULT_REQUEST_POLICY),
  pendingRequestsCount: 0
};
var StaffPermissionService = class _StaffPermissionService {
  constructor() {
    this._api = inject(StaffRbacApiService);
    this._state = signal(__spreadValues({}, INITIAL_STATE));
    this._stateSubject = new BehaviorSubject(__spreadValues({}, INITIAL_STATE));
    this.state = this._state.asReadonly();
    this.state$ = this._stateSubject.asObservable();
    this.hydrated = computed(() => this._state().hydrated);
    this.isStaff = computed(() => this._state().isStaff);
    this.isOwner = computed(() => this._state().isOwner);
    this.role = computed(() => this._state().role);
    this.canonicalRole = computed(() => this._state().canonicalRole);
    this.customRole = computed(() => this._state().customRole);
    this.team = computed(() => this._state().team);
    this.permissions = computed(() => this._state().permissions);
    this.temporaryGrants = computed(() => this._state().temporaryGrants);
    this.accessPolicy = computed(() => this._state().accessPolicy);
    this.accessRequestPolicy = computed(() => this._state().accessRequestPolicy);
    this.pendingRequestsCount = computed(() => this._state().pendingRequestsCount);
    this.hideRestrictedNavigation = computed(() => this._state().accessPolicy?.hideRestrictedNavigation === true);
    this.allowAccessRequests = computed(() => this._state().accessPolicy?.allowAccessRequests !== false);
    this.canRequestAccess = computed(() => {
      const current = this._state();
      if (current.isOwner || !current.isStaff)
        return true;
      return current.accessPolicy?.allowAccessRequests !== false && current.accessRequestPolicy?.allowByRole !== false && current.accessRequestPolicy?.canRequestAccess !== false;
    });
    this.requestableResources = computed(() => this._state().accessRequestPolicy?.requestableResources ?? null);
    this.canApproveRequests = computed(() => this.isOwner() || !this.isStaff() || this.can("team", "approve") || this.can("billingCredits", "update"));
    this.canViewAllTeams = computed(() => this.isOwner() || !this.isStaff() || this.can("team", "readAll"));
    this.canManageOwnTeam = computed(() => this.isOwner() || !this.isStaff() || this.can("team", "manageOwnTeam") || this.can("team", "readAll"));
    this._tryHydrateFromStorage();
  }
  can(resource, action = "read") {
    const current = this._state();
    if (current.isOwner || !current.isStaff) {
      return true;
    }
    if (resource === "workspaceSettings" && action === "delete") {
      return false;
    }
    if (current.permissions?.[resource]?.[action] === true) {
      return true;
    }
    if (resource === "smartReportsResults" && current.permissions && current.permissions["smartReportsResults"] === void 0 && current.permissions["smartReportsBatch"]?.[action] === true) {
      return true;
    }
    const now = Date.now();
    for (const grant of current.temporaryGrants || []) {
      if (!grant || grant.revokedAt || grant.resource !== resource)
        continue;
      if (!grant.permanent && grant.expiresAt) {
        const exp = new Date(grant.expiresAt).getTime();
        if (!Number.isFinite(exp) || exp <= now)
          continue;
      }
      if (Array.isArray(grant.actions) && grant.actions.includes(action)) {
        return true;
      }
    }
    if (!current.permissions && current.canonicalRole) {
      const fallback = defaultPermissionsForRole(current.canonicalRole);
      return fallback?.[resource]?.[action] === true;
    }
    return false;
  }
  canAny(checks) {
    if (!checks.length)
      return true;
    return checks.some(([resource, action]) => this.can(resource, action ?? "read"));
  }
  canAccessResource(resource) {
    const meta = RESOURCE_MAP[resource];
    if (!meta)
      return this.can(resource, "read");
    return meta.applicableActions.some((action) => this.can(resource, action));
  }
  canRequestResource(resource) {
    if (!this.canRequestAccess())
      return false;
    const allowlist = this._state().accessRequestPolicy?.requestableResources;
    if (allowlist === null || allowlist === void 0)
      return true;
    return allowlist.includes(resource);
  }
  hydrateFromSession(user) {
    if (!user || typeof user !== "object") {
      this.clear();
      return;
    }
    const record = user;
    const isStaff = Boolean(record["isStaff"] || record["staff"]);
    const isOwner = Boolean(!isStaff && (record["_id"] || record["id"]));
    const settingsPolicy = record["settings"]?.staffAccessPolicy || record["clientSettings"]?.staffAccessPolicy;
    const accessPolicy = __spreadValues(__spreadValues({}, DEFAULT_STAFF_ACCESS_POLICY), settingsPolicy && typeof settingsPolicy === "object" ? settingsPolicy : {});
    const rawRole = typeof record["role"] === "string" ? record["role"] : null;
    const canonicalRole = isStaff ? typeof record["canonicalRole"] === "string" ? resolveRoleSlug(record["canonicalRole"]) : resolveRoleSlug(rawRole) : "owner";
    const permissions = isStaff ? record["permissions"] && typeof record["permissions"] === "object" ? record["permissions"] : defaultPermissionsForRole(canonicalRole) : null;
    const accessRequestPolicy = this._resolveAccessRequestPolicy(isStaff, canonicalRole, record["customRole"] ?? null, accessPolicy, record["accessRequestPolicy"]);
    const next = {
      hydrated: true,
      isStaff,
      isOwner,
      role: rawRole ?? canonicalRole,
      canonicalRole,
      customRole: record["customRole"] ?? null,
      team: record["team"] ?? null,
      useCustomPermissions: Boolean(record["useCustomPermissions"]),
      permissions,
      temporaryGrants: Array.isArray(record["temporaryGrants"]) ? record["temporaryGrants"] : [],
      accessPolicy,
      accessRequestPolicy,
      pendingRequestsCount: Number(record["pendingAccessRequestsCount"] || 0)
    };
    this._commit(next);
  }
  hydrateFromSnapshot(snapshot) {
    if (!snapshot)
      return;
    const accessPolicy = __spreadValues(__spreadValues({}, DEFAULT_STAFF_ACCESS_POLICY), snapshot.staffAccessPolicy || {});
    const isStaff = Boolean(snapshot.isStaff);
    const canonicalRole = snapshot.canonicalRole ?? null;
    const accessRequestPolicy = this._resolveAccessRequestPolicy(isStaff, canonicalRole, snapshot.customRole ?? null, accessPolicy, snapshot.accessRequestPolicy);
    const next = {
      hydrated: true,
      isStaff,
      isOwner: Boolean(snapshot.isOwner),
      role: snapshot.role,
      canonicalRole,
      customRole: snapshot.customRole ?? null,
      team: snapshot.team ?? null,
      useCustomPermissions: Boolean(snapshot.useCustomPermissions),
      permissions: snapshot.permissions ?? null,
      temporaryGrants: Array.isArray(snapshot.activeTemporaryGrants) ? snapshot.activeTemporaryGrants : [],
      accessPolicy,
      accessRequestPolicy,
      pendingRequestsCount: Number(snapshot.pendingRequestsCount || 0)
    };
    this._commit(next);
    this._patchStoredAccount(next);
  }
  updateAccessPolicy(policy) {
    const current = this._state();
    const merged = __spreadValues(__spreadValues(__spreadValues({}, DEFAULT_STAFF_ACCESS_POLICY), current.accessPolicy), policy);
    const accessRequestPolicy = this._resolveAccessRequestPolicy(current.isStaff, current.canonicalRole, current.customRole, merged);
    this._commit(__spreadProps(__spreadValues({}, current), { accessPolicy: merged, accessRequestPolicy }));
  }
  updatePendingRequestsCount(count) {
    const current = this._state();
    this._commit(__spreadProps(__spreadValues({}, current), { pendingRequestsCount: Math.max(0, Number(count) || 0) }));
  }
  refresh() {
    if (typeof localStorage === "undefined" || !localStorage.getItem("accessToken")) {
      return of(null);
    }
    return this._api.getMyPermissions().pipe(tap((snapshot) => this.hydrateFromSnapshot(snapshot)), catchError(() => of(null)));
  }
  clear() {
    this._commit(__spreadValues({}, INITIAL_STATE));
  }
  _commit(next) {
    this._state.set(next);
    this._stateSubject.next(next);
  }
  _tryHydrateFromStorage() {
    if (typeof localStorage === "undefined")
      return;
    try {
      const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (!raw)
        return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        this.hydrateFromSession(parsed);
      }
    } catch {
    }
  }
  _patchStoredAccount(next) {
    if (typeof localStorage === "undefined")
      return;
    try {
      const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (!raw)
        return;
      const account = JSON.parse(raw);
      if (!account || typeof account !== "object")
        return;
      account.canonicalRole = next.canonicalRole;
      account.permissions = next.permissions;
      account.customRole = next.customRole;
      account.team = next.team;
      account.useCustomPermissions = next.useCustomPermissions;
      account.temporaryGrants = next.temporaryGrants;
      account.accessRequestPolicy = next.accessRequestPolicy;
      account.pendingAccessRequestsCount = next.pendingRequestsCount;
      if (account.settings) {
        account.settings.staffAccessPolicy = next.accessPolicy;
      }
      if (account.clientSettings) {
        account.clientSettings.staffAccessPolicy = next.accessPolicy;
      }
      localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
    } catch {
    }
  }
  _resolveAccessRequestPolicy(isStaff, canonicalRole, customRole, accessPolicy, provided) {
    const allowByTenant = accessPolicy?.allowAccessRequests !== false;
    if (!isStaff) {
      return {
        allowByTenant,
        allowByRole: true,
        canRequestAccess: true,
        requestableResources: null
      };
    }
    if (provided && typeof provided === "object" && typeof provided.allowByRole === "boolean") {
      const allowByRole2 = provided.allowByRole;
      const requestableResources2 = Array.isArray(provided.requestableResources) ? provided.requestableResources : null;
      return {
        allowByTenant,
        allowByRole: allowByRole2,
        canRequestAccess: typeof provided.canRequestAccess === "boolean" ? provided.canRequestAccess : allowByTenant && allowByRole2,
        requestableResources: requestableResources2
      };
    }
    const meta = canonicalRole ? SYSTEM_ROLE_METADATA[canonicalRole] : void 0;
    const allowByRole = customRole ? customRole.allowAccessRequests !== false : meta?.allowAccessRequests !== false;
    const requestableResources = customRole ? Array.isArray(customRole.requestableResources) ? customRole.requestableResources : null : Array.isArray(meta?.requestableResources) ? [...meta.requestableResources] : null;
    return {
      allowByTenant,
      allowByRole,
      canRequestAccess: allowByTenant && allowByRole,
      requestableResources
    };
  }
  static {
    this.\u0275fac = function StaffPermissionService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StaffPermissionService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StaffPermissionService, factory: _StaffPermissionService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StaffPermissionService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  STAFF_ACTIONS,
  ACTION_LABELS,
  SYSTEM_ROLES,
  SYSTEM_ROLE_METADATA,
  STAFF_RESOURCES,
  RESOURCE_MAP,
  DEFAULT_STAFF_ACCESS_POLICY,
  resolveRoleSlug,
  defaultPermissionsForRole,
  normalizePermissions,
  getPresetsForResource,
  StaffRbacApiService,
  StaffPermissionService
};
//# sourceMappingURL=chunk-Y3TYLV2M.js.map
