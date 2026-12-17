import {
  SmartAccessWebhookConnectComponent
} from "./chunk-NRUNOF35.js";
import {
  isIncompleteSmartAccessWizard
} from "./chunk-H3FBMRRA.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  TranslocoDirective,
  TranslocoModule
} from "./chunk-6OLU52GS.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  NgClass,
  computed,
  effect,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/project-records/smart-access-records-guide.util.ts
var SMART_ACCESS_DEVELOPER_TABS = [
  "hosted",
  "api",
  "oidc",
  "webhooks",
  "mcp"
];
var SMART_ACCESS_MCP_TOOL_HIGHLIGHTS = [
  "smart_access_list_records",
  "smart_access_list_users",
  "smart_access_list_sessions",
  "smart_access_send_test_webhook",
  "smart_access_create_step_up"
];
var resolveRecordsViewState = (input2) => {
  if (input2.loading)
    return "loading";
  if (input2.errorKey)
    return "error";
  if (input2.rowCount > 0)
    return "populated";
  if (input2.activeFilterCount > 0 || input2.total > 0)
    return "filtered_empty";
  return "true_empty";
};
var resolveSmartAccessHostedUrl = (kycBaseUrl, projectId) => {
  const cleanBase = String(kycBaseUrl || "https://access.app").replace(/\/+$/, "");
  const cleanId = String(projectId || "").trim();
  return cleanId ? `${cleanBase}/sign-in/${cleanId}` : cleanBase;
};
var resolveSmartAccessMcpUrl = (smartAgentUrl) => {
  const clean = String(smartAgentUrl || "https://ai.verifik.co").replace(/\/+$/, "");
  return clean ? `${clean}/mcp` : "https://ai.verifik.co/mcp";
};
var resolveActiveAuthMethodKeys = (login) => {
  if (!login)
    return [];
  const keys = [];
  if (login.email || login.emailGateway && login.emailGateway !== "none") {
    keys.push("smartAccessProjects.developerKit.methodEmailOtp");
  }
  if (login.phone || login.phoneGateway && login.phoneGateway !== "none") {
    keys.push("smartAccessProjects.developerKit.methodPhoneOtp");
  }
  if (login.allowPasskeys) {
    keys.push("smartAccessProjects.detail.passkeys");
  }
  if (login.magicLink) {
    keys.push("smartAccessProjects.detail.magicLink.badge");
  }
  if (login.faceLiveness) {
    keys.push("smartAccessProjects.detail.biometrics");
  }
  if (login.mfaPolicy === "optional" || login.mfaPolicy === "required") {
    keys.push(`smartAccessProjects.detail.mfa.badge_${login.mfaPolicy}`);
  }
  return keys;
};
var resolveSmartAccessWebhookState = (signing, flow) => {
  const url = (signing?.webhookUrl || flow?.integrations?.webhook || "").trim();
  const configured = Boolean(url);
  return {
    configured,
    active: Boolean(signing?.webhookActive),
    url,
    hasSecret: Boolean(signing?.hasSigningSecret)
  };
};
var resolveProjectDraftState = (project, flow) => isIncompleteSmartAccessWizard(project) || flow?.status === "draft";
var buildSmartAccessEmailOtpCurl = ({ apiUrl, projectId, projectFlowId }) => {
  const base = String(apiUrl || "https://api.verifik.co").replace(/\/+$/, "");
  const flowId = projectFlowId || "YOUR_PROJECT_FLOW_ID";
  return `curl -X POST ${base}/v2/email-validations \\
  -H "Content-Type: application/json" \\
  -d '{
    "project": "${projectId}",
    "projectFlow": "${flowId}",
    "email": "user@example.com",
    "type": "login",
    "validationMethod": "verificationCode"
  }'`;
};
var buildSmartAccessMagicLinkCurl = ({ apiUrl, projectId, projectFlowId }) => {
  const base = String(apiUrl || "https://api.verifik.co").replace(/\/+$/, "");
  const flowId = projectFlowId || "YOUR_PROJECT_FLOW_ID";
  return `curl -X POST ${base}/v3/auth/magic-link/send \\
  -H "Content-Type: application/json" \\
  -d '{
    "project": "${projectId}",
    "projectFlow": "${flowId}",
    "email": "user@example.com",
    "language": "en"
  }'`;
};
var buildSmartAccessOidcEndpoints = ({ apiUrl, oidcConfig }) => {
  const base = String(apiUrl || "https://api.verifik.co").replace(/\/+$/, "");
  return {
    discoveryUrl: oidcConfig?.discoveryUrl || `${base}/v3/oidc/.well-known/openid-configuration`,
    jwksUri: oidcConfig?.jwksUri || `${base}/v3/oidc/.well-known/jwks.json`,
    authorizeUrl: oidcConfig?.authorizeUrl || `${base}/v3/oidc/authorize`
  };
};
var buildSmartAccessMcpConfigJson = ({ mcpUrl }) => JSON.stringify({
  mcpServers: {
    "verifik-smartaccess": {
      url: mcpUrl,
      headers: {
        Authorization: "Bearer YOUR_VERIFIK_JWT"
      }
    }
  }
}, null, 2);
var smartAccessRecordStatusClass = (status) => {
  const normalized = String(status || "").toUpperCase();
  if (normalized === "COMPLETED") {
    return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300";
  }
  if (normalized === "ONGOING" || normalized === "STARTED") {
    return "bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300";
  }
  if (normalized === "FAILED") {
    return "bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-300";
  }
  if (normalized === "EXPIRED") {
    return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
  }
  return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
};
var _extractId = (val) => {
  if (!val)
    return "";
  if (typeof val === "string")
    return val;
  if (typeof val === "object" && "_id" in val && typeof val._id === "string") {
    return val._id;
  }
  return "";
};
var _formatRiskBadgeClass = (decision, botScore) => {
  if (decision === "block" || botScore !== null && botScore >= 0.7) {
    return "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300";
  }
  if (decision === "challenge" || decision === "verify" || botScore !== null && botScore >= 0.4) {
    return "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300";
  }
  if (decision === "log") {
    return "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300";
  }
  return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300";
};
var buildEnrichedLoginRecord = (row, sessions = [], riskEvents = [], devices = []) => {
  const authSessionId = _extractId(row.authSession);
  const authUserId = _extractId(row.authUser);
  const rowTs = row.createdAt ? new Date(row.createdAt).getTime() : NaN;
  let session = (typeof row.authSession === "object" && row.authSession ? row.authSession : null) || sessions.find((s) => authSessionId && s._id === authSessionId || s.appLogin === row._id) || null;
  if (!session && authUserId && Number.isFinite(rowTs)) {
    session = sessions.find((s) => {
      if (_extractId(s.authUser) !== authUserId || !s.createdAt)
        return false;
      return Math.abs(new Date(s.createdAt).getTime() - rowTs) <= 12e4;
    }) || null;
  }
  const rawIp = row.ipAddress || session?.ipAddress || row.emailValidation?.ipAddress || row.phoneValidation?.ipAddress || "";
  let riskEvent = null;
  if (riskEvents.length > 0) {
    let bestScore = Infinity;
    for (const ev of riskEvents) {
      const evTs = ev.createdAt ? new Date(ev.createdAt).getTime() : NaN;
      const timeDiff = Number.isFinite(rowTs) && Number.isFinite(evTs) ? Math.abs(evTs - rowTs) : Infinity;
      const userMatch = Boolean(authUserId && _extractId(ev.authUser) === authUserId);
      const ipMatch = Boolean(rawIp && ev.ipAddress && ev.ipAddress === rawIp);
      if ((userMatch || ipMatch) && timeDiff <= 3e5 && timeDiff < bestScore) {
        bestScore = timeDiff;
        riskEvent = ev;
      }
    }
  }
  const device = devices.find((d) => riskEvent?.fingerprintHash && d.fingerprintHash === riskEvent.fingerprintHash || authUserId && _extractId(d.authUser) === authUserId && (!rawIp || !d.lastIp || d.lastIp === rawIp)) || null;
  const ipAddress = rawIp || riskEvent?.ipAddress || device?.lastIp || "";
  const acl = row.accessControlLog;
  const geoParts = [
    acl?.city || riskEvent?.geo?.city || device?.lastGeo?.city,
    acl?.state,
    acl?.country || acl?.country_code || riskEvent?.geo?.country || device?.lastGeo?.country
  ].map((v) => String(v || "").trim()).filter(Boolean);
  const geoLabel = [...new Set(geoParts)].join(", ");
  const lat = acl?.lat ?? (riskEvent?.geo?.lat != null ? String(riskEvent.geo.lat) : device?.lastGeo?.lat != null ? String(device.lastGeo.lat) : "");
  const lng = acl?.lng ?? (riskEvent?.geo?.lng != null ? String(riskEvent.geo.lng) : device?.lastGeo?.lng != null ? String(device.lastGeo.lng) : "");
  const coordinatesLabel = lat && lng ? `${lat}, ${lng}` : "";
  const devInfo = session?.deviceInfo || device?.deviceInfo;
  const infoParts = [devInfo?.browser, devInfo?.os, devInfo?.device].map((p) => String(p || "").trim()).filter((p) => p && p.toLowerCase() !== "unknown");
  const aclDeviceParts = [acl?.device?.brand, acl?.device?.model, acl?.device?.type].map((p) => String(p || "").trim()).filter(Boolean);
  const deviceSummary = device?.deviceLabel || (infoParts.length > 0 ? infoParts.join(" \xB7 ") : "") || (aclDeviceParts.length > 0 ? aclDeviceParts.join(" ") : "");
  const userAgent = row.userAgent || session?.userAgent || device?.userAgent || "";
  const fingerprintHash = riskEvent?.fingerprintHash || device?.fingerprintHash || acl?.device?.id || "";
  const authMethod = row.accessMode || row.type || riskEvent?.method || "";
  const amr = Array.isArray(session?.amr) ? session.amr : [];
  const acr = session?.acr || "";
  const botScore = typeof riskEvent?.botScore === "number" ? riskEvent.botScore : null;
  const riskDecision = riskEvent?.decision || (botScore !== null ? "allow" : "");
  const riskBadgeClass = _formatRiskBadgeClass(riskDecision, botScore);
  const attackModeActive = Boolean(riskEvent?.attackModeActive);
  const triggeredPolicies = Array.isArray(riskEvent?.triggeredPolicies) ? riskEvent.triggeredPolicies : [];
  const policyReasons = triggeredPolicies.map((p) => p.reason || p.policy).filter(Boolean).join(", ");
  const failedAttempts = row.emailValidation?.failedAttempts || row.phoneValidation?.failedAttempts || 0;
  const statusNorm = String(row.status || "").toUpperCase();
  const failureReason = row.failedReason || row.biometricValidation?.failedReason || session?.revokedReason || policyReasons || (statusNorm === "FAILED" && failedAttempts > 0 ? `${failedAttempts} failed verification attempt(s)` : "") || (statusNorm === "EXPIRED" ? "Validation or session expired" : "") || (statusNorm === "FAILED" ? "Verification failed" : "");
  const livenessScore = typeof row.biometricValidation?.livenessScore === "number" ? row.biometricValidation.livenessScore : null;
  return {
    row,
    session,
    riskEvent,
    device,
    ipAddress,
    geoLabel,
    coordinatesLabel,
    deviceSummary,
    userAgent,
    fingerprintHash,
    authMethod,
    amr,
    acr,
    botScore,
    riskDecision,
    riskBadgeClass,
    attackModeActive,
    triggeredPolicies,
    failureReason,
    livenessScore
  };
};

// src/app/modules/smart-access/projects/developer-kit/smart-access-developer-kit.component.ts
var _c0 = (a0) => ({ status: a0 });
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_1_For_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const toolName_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", toolName_r3, " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 1)(1, "header", 4)(2, "div", 5)(3, "div", 6)(4, "span", 7);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 8);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 9);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 10)(11, "span", 11)(12, "button", 12);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_1_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyValue("embedded-mcp", ctx_r1.mcpConfigJson()));
    });
    \u0275\u0275elementStart(13, "mat-icon", 13);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 14);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 15);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("apiKeys"));
    });
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 16)(21, "div", 17)(22, "div", 18)(23, "span", 19);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 20)(26, "code", 21);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 22)(29, "button", 23);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_1_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyValue("embedded-mcp-url", ctx_r1.mcpUrl()));
    });
    \u0275\u0275elementStart(30, "mat-icon", 24);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "span", 14);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(34, "div", 25);
    \u0275\u0275repeaterCreate(35, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_1_For_36_Template, 2, 1, "code", 26, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 27)(38, "pre", 28);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpBadge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-copied", ctx_r1.copyStates()["embedded-mcp"] === "copied" ? "" : null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["embedded-mcp"] === "copied" ? "check" : "content_copy");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.copyMcpConfig"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["embedded-mcp"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : ctx_r1.copyStates()["embedded-mcp"] === "failed" ? t_r4("smartAccessProjects.developerKit.copyFailed") : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.getMcpToken"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpEndpointLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.mcpUrl());
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r4("smartAccessProjects.developerKit.copyEndpointAria"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["embedded-mcp-url"] === "copied" ? "check" : "content_copy");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["embedded-mcp-url"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.mcpTools);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.mcpConfigJson());
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_For_18_Template_button_click_0_listener() {
      const tab_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectTab(tab_r7));
    })("keydown", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_For_18_Template_button_keydown_0_listener($event) {
      const \u0275$index_103_r8 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onTabKeydown($event, \u0275$index_103_r8, ctx_r1.drawerTabs));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r7 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-selected", ctx_r1.activeTab() === tab_r7)("tabindex", ctx_r1.activeTab() === tab_r7 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4(ctx_r1.tabLabelKey(tab_r7)), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("setup"));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.setup.continue_setup"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openHostedSignIn());
    });
    \u0275\u0275elementStart(1, "mat-icon", 49);
    \u0275\u0275text(2, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.list.openLiveSignIn"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 41)(3, "code", 42);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 43)(6, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("drawer-hosted", ctx_r1.hostedUrl()));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 45);
    \u0275\u0275template(11, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Conditional_11_Template, 2, 1, "button", 46)(12, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Conditional_12_Template, 4, 1, "button", 46);
    \u0275\u0275elementStart(13, "button", 47);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("setup"));
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.hostedDesc"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.hostedUrl());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.copy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["drawer-hosted"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isDraft() ? 11 : 12);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.editMethods"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "div", 51)(2, "button", 52);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_21_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.apiSnippetMode.set("email_otp"));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 52);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_21_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.apiSnippetMode.set("magic_link"));
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 22)(7, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_21_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("drawer-api", ctx_r1.activeApiCurl()));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 14);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "pre", 53);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.apiSnippetMode() === "email_otp" ? "bg-stone-900 text-white dark:bg-white dark:text-gray-950" : "text-stone-600 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.methodEmailOtp"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.apiSnippetMode() === "magic_link" ? "bg-stone-900 text-white dark:bg-white dark:text-gray-950" : "text-stone-600 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.magicLink.badge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.copyCurl"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["drawer-api"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.activeApiCurl());
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 54)(3, "div", 55)(4, "div", 30)(5, "span", 56);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "code", 57);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 43)(10, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_22_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("drawer-oidc-disc", ctx_r1.oidcEndpoints().discoveryUrl));
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 55)(15, "div", 30)(16, "span", 56);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "code", 57);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "span", 43)(21, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_22_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("drawer-oidc-jwks", ctx_r1.oidcEndpoints().jwksUri));
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 14);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "button", 58);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_22_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("oidc"));
    });
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.oidc.subtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.oidc.discoveryUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.oidcEndpoints().discoveryUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["drawer-oidc-disc"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.oidc.jwksUri"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.oidcEndpoints().jwksUri);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["drawer-oidc-jwks"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.configureOidc"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 30)(2, "p", 66);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 67);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 43)(7, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_7_Template_button_click_7_listener() {
      const newWhSecret_r15 = \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyValue("drawer-whsec", newWhSecret_r15));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 14);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.webhookSigning.secretOneTime"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.copy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["drawer-whsec"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Conditional_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 77);
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 76);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.sendTestWebhook.emit());
    });
    \u0275\u0275template(1, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Conditional_21_Conditional_1_Template, 1, 0, "mat-spinner", 77);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.testingWebhook());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.testingWebhook() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.webhookSigning.sendTest"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 59)(2, "div", 30)(3, "span", 56);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "code", 57);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 43)(8, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.copyValue("drawer-wh-url", ctx_r1.webhookState().url));
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 14);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 69)(13, "span")(14, "span", 70);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "code", 71);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 72);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.editingWebhook.set(true));
    });
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 10);
    \u0275\u0275template(21, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Conditional_21_Template, 3, 3, "button", 73);
    \u0275\u0275elementStart(22, "button", 74);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.rotateSecret.emit());
    });
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 75);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("webhooks"));
    });
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_10_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r1.webhookSigning()) == null ? null : tmp_5_0.webhookName) || t_r4("smartAccessProjects.setup.whitelist.webhook"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.webhookState().url);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.copy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["drawer-wh-url"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", t_r4("smartAccessProjects.detail.webhookSigning.secretLabel"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_10_0 = ctx_r1.webhookSigning()) == null ? null : tmp_10_0.hasSigningSecret) ? ((tmp_10_0 = ctx_r1.webhookSigning()) == null ? null : tmp_10_0.signingSecretPreview) || "whsec_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" : t_r4("smartAccessProjects.detail.webhookSigning.notConfigured"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.webhookConnect.changeEndpoint"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.webhookState().active && ((tmp_12_0 = ctx_r1.flow()) == null ? null : tmp_12_0._id) ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.rotatingSecret() || !((tmp_13_0 = ctx_r1.flow()) == null ? null : tmp_13_0._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_14_0 = ctx_r1.webhookSigning()) == null ? null : tmp_14_0.hasSigningSecret) ? t_r4("smartAccessProjects.detail.webhookSigning.rotateSecret") : t_r4("smartAccessProjects.detail.webhookSigning.generateSecret"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.webhookConnect.openFullSettings"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-smart-access-webhook-connect", 78);
    \u0275\u0275listener("connected", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_9_Template_app_smart_access_webhook_connect_connected_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onWebhookConnected($event));
    })("cancelled", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_9_Template_app_smart_access_webhook_connect_cancelled_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.editingWebhook.set(false));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("projectId", ctx_r1.projectId())("projectName", (tmp_6_0 = (tmp_6_0 = ctx_r1.project()) == null ? null : tmp_6_0.name) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : null)("flowId", (tmp_7_0 = (tmp_7_0 = ctx_r1.flow()) == null ? null : tmp_7_0._id) !== null && tmp_7_0 !== void 0 ? tmp_7_0 : null)("webhookSigning", ctx_r1.webhookSigning())("autoFocusUrl", true)("showCancel", ctx_r1.webhookState().configured);
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const testRes_r19 = ctx;
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("ngClass", testRes_r19.delivered ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300" : "border-red-200 bg-red-50 text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", testRes_r19.delivered ? t_r4("smartAccessProjects.detail.webhookSigning.testDeliveredDetail", \u0275\u0275pureFunction1(2, _c0, testRes_r19.statusCode || 200)) : testRes_r19.error || t_r4("smartAccessProjects.detail.webhookSigning.testFailedToast"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "strong", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 61);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 62);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_7_Template, 11, 4, "div", 63)(8, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_8_Template, 26, 11)(9, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_9_Template, 1, 6, "app-smart-access-webhook-connect", 64)(10, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Conditional_10_Template, 2, 4, "div", 65);
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_10_0;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.webhookSigning.title"));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.webhookState().active ? "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300" : "border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.webhookState().active ? t_r4("smartAccessProjects.list.active") : ctx_r1.webhookState().configured ? t_r4("smartAccessProjects.list.draft") : t_r4("smartAccessProjects.detail.webhookSigning.notConfigured"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.webhookSigning.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r1.localRotatedSecret()) ? 7 : -1, tmp_8_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.webhookState().configured && !ctx_r1.editingWebhook() ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_10_0 = ctx_r1.webhookTestResult()) ? 10 : -1, tmp_10_0);
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_24_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const toolName_r21 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(toolName_r21);
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 79);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 80)(3, "span", 81);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 22)(6, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_24_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("drawer-mcp", ctx_r1.mcpConfigJson()));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "pre", 53);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 25);
    \u0275\u0275repeaterCreate(13, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_24_For_14_Template, 2, 1, "code", 82, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 83);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_24_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("apiKeys"));
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.developerKit.mcpConfigLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.developerKit.copyMcpConfig"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["drawer-mcp"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.mcpConfigJson());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.mcpTools);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.getMcpToken"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "header", 29)(2, "div", 30)(3, "span", 31);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 32);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementStart(9, "code", 34);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 35);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeDrawer.emit());
    });
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-icon", 24);
    \u0275\u0275text(15, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 36);
    \u0275\u0275repeaterCreate(17, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_For_18_Template, 2, 3, "button", 37, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 38);
    \u0275\u0275template(20, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_20_Template, 15, 6)(21, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_21_Template, 13, 7)(22, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_22_Template, 27, 10)(23, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_23_Template, 11, 7)(24, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Conditional_24_Template, 17, 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.badge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.drawerTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r1.project()) == null ? null : tmp_5_0.name) || ctx_r1.projectId(), " \xB7 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.projectId());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.close"));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r4("smartAccessProjects.developerKit.drawerTitle"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.drawerTabs);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.activeTab() === "hosted" ? 20 : ctx_r1.activeTab() === "api" ? 21 : ctx_r1.activeTab() === "oidc" ? 22 : ctx_r1.activeTab() === "webhooks" ? 23 : 24);
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const methodKey_r23 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4(methodKey_r23), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_33_Template_button_click_0_listener() {
      const tab_r25 = \u0275\u0275restoreView(_r24).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectTab(tab_r25));
    })("keydown", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_33_Template_button_keydown_0_listener($event) {
      const \u0275$index_381_r26 = \u0275\u0275restoreView(_r24).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onTabKeydown($event, \u0275$index_381_r26, ctx_r1.inlineTabs));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r25 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-selected", ctx_r1.activeTab() === tab_r25)("tabindex", ctx_r1.activeTab() === tab_r25 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4(ctx_r1.tabLabelKey(tab_r25)), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("setup"));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.setup.continue_setup"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openHostedSignIn());
    });
    \u0275\u0275elementStart(1, "mat-icon", 49);
    \u0275\u0275text(2, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.list.openLiveSignIn"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 116);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 117)(3, "code", 42);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 43)(6, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("inline-hosted", ctx_r1.hostedUrl()));
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 45);
    \u0275\u0275template(11, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Conditional_11_Template, 2, 1, "button", 46)(12, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Conditional_12_Template, 4, 1, "button", 46);
    \u0275\u0275elementStart(13, "button", 47);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("setup"));
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.hostedDesc"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.hostedUrl());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.copy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["inline-hosted"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isDraft() ? 11 : 12);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.editMethods"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "div", 118)(2, "button", 52);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_35_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.apiSnippetMode.set("email_otp"));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 52);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_35_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.apiSnippetMode.set("magic_link"));
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 22)(7, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_35_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("inline-api", ctx_r1.activeApiCurl()));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 14);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "pre", 53);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.apiSnippetMode() === "email_otp" ? "bg-stone-900 text-white dark:bg-white dark:text-gray-950" : "text-stone-600 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.methodEmailOtp"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.apiSnippetMode() === "magic_link" ? "bg-stone-900 text-white dark:bg-white dark:text-gray-950" : "text-stone-600 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.magicLink.badge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.copyCurl"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["inline-api"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.activeApiCurl());
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 116);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 54)(3, "div", 119)(4, "div", 30)(5, "span", 56);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "code", 57);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 43)(10, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_36_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("inline-oidc-disc", ctx_r1.oidcEndpoints().discoveryUrl));
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 119)(15, "div", 30)(16, "span", 56);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "code", 57);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "span", 43)(21, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_36_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyValue("inline-oidc-jwks", ctx_r1.oidcEndpoints().jwksUri));
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 14);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "button", 58);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_36_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("oidc"));
    });
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.oidc.subtitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.oidc.discoveryUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.oidcEndpoints().discoveryUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["inline-oidc-disc"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.oidc.jwksUri"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.oidcEndpoints().jwksUri);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.detail.copy"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["inline-oidc-jwks"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.configureOidc"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("title", ctx_r1.webhookState().url);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.webhookState().url, " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 74);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_65_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.sendTestWebhook.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.testingWebhook());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.webhookSigning.sendTest"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_66_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openWebhookTab.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.webhookConnect.connectWebhookCta"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_67_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openWebhookTab.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.webhookConnect.manageWebhook"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const toolName_r35 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(toolName_r35);
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "section", 84)(2, "div", 85)(3, "div")(4, "div", 86)(5, "span", 87);
    \u0275\u0275element(6, "span", 88);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(8, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_9_Template, 2, 1, "span", 89, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "h2", 90);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 91);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 92)(15, "div", 6)(16, "span", 93);
    \u0275\u0275text(17, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 6)(21, "span", 93);
    \u0275\u0275text(22, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 6)(26, "span", 93);
    \u0275\u0275text(27, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(30, "div", 94)(31, "div", 95);
    \u0275\u0275repeaterCreate(32, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_33_Template, 2, 3, "button", 37, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(34, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_34_Template, 15, 6)(35, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_35_Template, 13, 7)(36, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_36_Template, 27, 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "section", 96)(38, "div", 97)(39, "div")(40, "h3", 98);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "p", 99);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "span", 100);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 101)(47, "article", 102)(48, "div")(49, "div", 103)(50, "h4", 104);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 105);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "p", 106);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275template(56, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_56_Template, 2, 2, "div", 107);
    \u0275\u0275elementStart(57, "div", 108)(58, "code", 109);
    \u0275\u0275text(59, "auth.login.succeeded");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "code", 109);
    \u0275\u0275text(61, "auth.session.revoked");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "code", 109);
    \u0275\u0275text(63, "auth.passkey.registered");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(64, "div", 45);
    \u0275\u0275template(65, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_65_Template, 2, 2, "button", 110)(66, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_66_Template, 2, 1, "button", 46)(67, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Conditional_67_Template, 2, 1, "button", 111);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "article", 102)(69, "div")(70, "div", 103)(71, "h4", 104);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "span", 112);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "p", 106);
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "div", 108);
    \u0275\u0275repeaterCreate(78, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_For_79_Template, 2, 1, "code", 109, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 50)(81, "span", 22)(82, "button", 44);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Template_button_click_82_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyValue("bento-mcp", ctx_r1.mcpConfigJson()));
    });
    \u0275\u0275text(83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "span", 14);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(86, "button", 47);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Template_button_click_86_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("apiKeys"));
    });
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "article", 102)(89, "div")(90, "div", 103)(91, "h4", 104);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "span", 113);
    \u0275\u0275text(94, " v3 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "p", 114);
    \u0275\u0275text(96);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(97, "div", 45)(98, "button", 47);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Template_button_click_98_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("users"));
    });
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(100, "article", 102)(101, "div")(102, "div", 103)(103, "h4", 104);
    \u0275\u0275text(104);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "span", 115);
    \u0275\u0275text(106, " MAU ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "p", 114);
    \u0275\u0275text(108);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(109, "div", 45)(110, "button", 47);
    \u0275\u0275listener("click", function SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Template_button_click_110_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.navigateSection.emit("protection"));
    });
    \u0275\u0275text(111);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_24_0;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r1.isDraft() ? "border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300" : "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-zinc-400", ctx_r1.isDraft())("bg-emerald-500", !ctx_r1.isDraft());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4(ctx_r1.isDraft() ? "smartAccessProjects.list.draft" : "smartAccessProjects.list.active"), " ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.activeMethodKeys());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.emptyHeroTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.emptyHeroSubtitle"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.developerKit.step1"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.developerKit.step2"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartAccessProjects.developerKit.step3"));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r4("smartAccessProjects.developerKit.quickstartAria"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.inlineTabs);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeTab() === "hosted" ? 34 : ctx_r1.activeTab() === "api" ? 35 : 36);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.bentoTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.bentoSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.badge"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.webhookSigning.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.webhookState().active ? "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300" : "border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.webhookState().active ? t_r4("smartAccessProjects.list.active") : ctx_r1.webhookState().configured ? t_r4("smartAccessProjects.list.draft") : t_r4("smartAccessProjects.detail.webhookSigning.notConfigured"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.detail.webhookSigning.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.webhookState().url ? 56 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(ctx_r1.webhookState().active && ((tmp_24_0 = ctx_r1.flow()) == null ? null : tmp_24_0._id) ? 65 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.webhookState().configured ? 66 : 67);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpBadge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.mcpSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.mcpTools);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.copyMcpConfig"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copyStates()["bento-mcp"] === "copied" ? t_r4("smartAccessProjects.developerKit.copied") : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.getMcpToken"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.usersStepUpTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.usersStepUpSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.openUsers"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.protectionTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.protectionSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.developerKit.openProtection"), " ");
  }
}
function SmartAccessDeveloperKitComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_1_Template, 40, 14, "section", 1)(2, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_2_Template, 25, 7, "div", 2)(3, SmartAccessDeveloperKitComponent_ng_container_0_Conditional_3_Template, 112, 35, "div", 3);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.variant() === "embedded" ? 1 : ctx_r1.variant() === "drawer" ? 2 : 3);
  }
}
var INLINE_GUIDE_TABS = ["hosted", "api", "oidc"];
var SmartAccessDeveloperKitComponent = class _SmartAccessDeveloperKitComponent {
  constructor() {
    this.project = input(null);
    this.projectId = input.required();
    this.flow = input(null);
    this.webhookSigning = input(null);
    this.oidcConfig = input(null);
    this.variant = input("inline");
    this.requestedTab = input("hosted");
    this.testingWebhook = input(false);
    this.webhookTestResult = input(null);
    this.rotatingSecret = input(false);
    this.sendTestWebhook = output();
    this.rotateSecret = output();
    this.webhookUpdated = output();
    this.openWebhookTab = output();
    this.navigateSection = output();
    this.closeDrawer = output();
    this.inlineTabs = INLINE_GUIDE_TABS;
    this.drawerTabs = SMART_ACCESS_DEVELOPER_TABS;
    this.mcpTools = SMART_ACCESS_MCP_TOOL_HIGHLIGHTS;
    this.activeTab = signal("hosted");
    this.apiSnippetMode = signal("email_otp");
    this.copyStates = signal({});
    this.editingWebhook = signal(false);
    this.localRotatedSecret = signal(null);
    this._copyTimers = /* @__PURE__ */ new Map();
    this.hostedUrl = computed(() => resolveSmartAccessHostedUrl(environment.kycBaseUrl, this.projectId()));
    this.mcpUrl = computed(() => resolveSmartAccessMcpUrl(environment.smartAgentUrl));
    this.mcpConfigJson = computed(() => buildSmartAccessMcpConfigJson({ mcpUrl: this.mcpUrl() }));
    this.isDraft = computed(() => resolveProjectDraftState(this.project(), this.flow()));
    this.activeMethodKeys = computed(() => resolveActiveAuthMethodKeys(this.flow()?.loginSettings));
    this.webhookState = computed(() => resolveSmartAccessWebhookState(this.webhookSigning(), this.flow()));
    this.oidcEndpoints = computed(() => buildSmartAccessOidcEndpoints({ apiUrl: environment.apiUrl, oidcConfig: this.oidcConfig() }));
    this.emailOtpCurl = computed(() => buildSmartAccessEmailOtpCurl({
      apiUrl: environment.apiUrl,
      projectId: this.projectId(),
      projectFlowId: this.flow()?._id
    }));
    this.magicLinkCurl = computed(() => buildSmartAccessMagicLinkCurl({
      apiUrl: environment.apiUrl,
      projectId: this.projectId(),
      projectFlowId: this.flow()?._id
    }));
    this.activeApiCurl = computed(() => this.apiSnippetMode() === "magic_link" ? this.magicLinkCurl() : this.emailOtpCurl());
    effect(() => {
      this.activeTab.set(this.requestedTab());
    });
  }
  ngOnDestroy() {
    for (const timer of this._copyTimers.values())
      clearTimeout(timer);
    this._copyTimers.clear();
  }
  selectTab(tab) {
    this.activeTab.set(tab);
  }
  onTabKeydown(event, index, tabs) {
    let next = index;
    if (event.key === "ArrowRight")
      next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home")
      next = 0;
    else if (event.key === "End")
      next = tabs.length - 1;
    else
      return;
    event.preventDefault();
    this.selectTab(tabs[next]);
    const tablist = event.currentTarget?.closest('[role="tablist"]');
    const buttons = tablist?.querySelectorAll('[role="tab"]');
    buttons?.[next]?.focus();
  }
  copyValue(key, value) {
    return __async(this, null, function* () {
      const text = String(value || "").trim();
      if (!text)
        return;
      const existingTimer = this._copyTimers.get(key);
      if (existingTimer)
        clearTimeout(existingTimer);
      try {
        yield navigator.clipboard.writeText(text);
        this.copyStates.update((cur) => __spreadProps(__spreadValues({}, cur), { [key]: "copied" }));
      } catch {
        this.copyStates.update((cur) => __spreadProps(__spreadValues({}, cur), { [key]: "failed" }));
      }
      const timer = setTimeout(() => {
        this.copyStates.update((cur) => {
          const next = __spreadValues({}, cur);
          delete next[key];
          return next;
        });
        this._copyTimers.delete(key);
      }, 1800);
      this._copyTimers.set(key, timer);
    });
  }
  openHostedSignIn() {
    window.open(this.hostedUrl(), "_blank", "noopener,noreferrer");
  }
  onWebhookConnected(event) {
    this.editingWebhook.set(false);
    if (event.rotatedSecret) {
      this.localRotatedSecret.set(event.rotatedSecret);
    }
    this.webhookUpdated.emit(event);
  }
  setRotatedSecretFromHost(secret) {
    this.localRotatedSecret.set(secret);
  }
  tabLabelKey(tab) {
    const map = {
      hosted: "smartAccessProjects.developerKit.tabs.hosted",
      api: "smartAccessProjects.developerKit.tabs.api",
      oidc: "smartAccessProjects.developerKit.tabs.oidc",
      webhooks: "smartAccessProjects.developerKit.tabs.webhooks",
      mcp: "smartAccessProjects.developerKit.tabs.mcp"
    };
    return map[tab];
  }
  static {
    this.\u0275fac = function SmartAccessDeveloperKitComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartAccessDeveloperKitComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartAccessDeveloperKitComponent, selectors: [["app-smart-access-developer-kit"]], inputs: { project: [1, "project"], projectId: [1, "projectId"], flow: [1, "flow"], webhookSigning: [1, "webhookSigning"], oidcConfig: [1, "oidcConfig"], variant: [1, "variant"], requestedTab: [1, "requestedTab"], testingWebhook: [1, "testingWebhook"], webhookTestResult: [1, "webhookTestResult"], rotatingSecret: [1, "rotatingSecret"] }, outputs: { sendTestWebhook: "sendTestWebhook", rotateSecret: "rotateSecret", webhookUpdated: "webhookUpdated", openWebhookTab: "openWebhookTab", navigateSection: "navigateSection", closeDrawer: "closeDrawer" }, decls: 1, vars: 0, consts: [[4, "transloco"], ["id", "mcp", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "h-full", "flex-col", "bg-white", "dark:bg-zinc-950"], [1, "flex", "flex-col", "gap-6"], [1, "mb-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "min-w-0", "flex-1"], [1, "flex", "items-center", "gap-2"], [1, "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "relative", "inline-flex", "items-center", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "sa-copy-btn", "!min-h-[32px]", "!rounded-full", 3, "click"], ["aria-hidden", "true", 1, "mr-1", "!h-4", "!w-4", "!text-base"], ["role", "status", 1, "sa-copy-tip"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-full", 3, "click"], [1, "grid", "grid-cols-1", "gap-4", "lg:grid-cols-12"], [1, "flex", "flex-col", "gap-3", "lg:col-span-5"], [1, "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "p-3", "dark:border-gray-800", "dark:bg-gray-950/60"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "mt-1", "flex", "items-center", "justify-between", "gap-2"], [1, "truncate", "font-mono", "text-xs", "text-stone-900", "dark:text-stone-100"], [1, "relative", "inline-flex", "items-center", "gap-1.5"], ["type", "button", 1, "sa-copy-icon-btn", 3, "click"], ["aria-hidden", "true", 1, "!h-4", "!w-4", "!text-sm"], [1, "flex", "flex-wrap", "gap-1.5"], [1, "rounded-md", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "font-mono", "text-[11px]", "text-stone-700", "dark:border-gray-800", "dark:bg-gray-950", "dark:text-stone-300"], [1, "lg:col-span-7"], [1, "max-h-52", "overflow-auto", "rounded-xl", "border", "border-stone-200", "bg-stone-950", "p-3.5", "font-mono", "text-xs", "leading-5", "text-stone-100", "dark:border-gray-800"], [1, "flex", "items-start", "justify-between", "gap-4", "border-b", "border-zinc-200/80", "px-5", "py-4", "dark:border-zinc-800", "md:px-6"], [1, "min-w-0"], [1, "inline-flex", "items-center", "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/60", "dark:text-indigo-300"], ["id", "sa-kit-drawer-title", 1, "mt-1.5", "text-lg", "font-semibold", "text-zinc-950", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "font-mono"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "shrink-0", "items-center", "gap-1", "whitespace-nowrap", "rounded-xl", "border", "border-zinc-200/90", "px-3", "text-xs", "font-semibold", "text-zinc-700", "transition", "hover:bg-zinc-100", "dark:border-zinc-700", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], ["role", "tablist", 1, "sa-tablist", "px-5", "md:px-6"], ["type", "button", "role", "tab", 1, "sa-tab"], [1, "flex", "min-h-0", "flex-1", "flex-col", "gap-5", "overflow-y-auto", "px-5", "py-5", "md:px-6"], ["type", "button", "role", "tab", 1, "sa-tab", 3, "click", "keydown"], [1, "text-sm", "text-stone-600", "dark:text-stone-300"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-2.5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "min-w-0", "truncate", "font-mono", "text-xs", "text-stone-900", "dark:text-stone-100"], [1, "relative", "inline-flex", "shrink-0", "items-center", "gap-1.5"], ["type", "button", 1, "sa-copy-btn", 3, "click"], [1, "flex", "flex-wrap", "gap-2"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl", 3, "click"], [1, "mr-1", "!h-4", "!w-4"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "inline-flex", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-0.5", "dark:border-gray-800", "dark:bg-gray-900"], ["type", "button", 1, "rounded-lg", "px-2.5", "py-1", "text-xs", "font-semibold", "transition", 3, "click", "ngClass"], [1, "overflow-x-auto", "rounded-xl", "border", "border-stone-200", "bg-stone-950", "p-4", "font-mono", "text-xs", "leading-5", "text-stone-100", "dark:border-gray-800"], [1, "flex", "flex-col", "gap-2"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-2", "dark:border-gray-800", "dark:bg-gray-900"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500"], [1, "block", "truncate", "font-mono", "text-xs", "text-stone-900", "dark:text-stone-100"], ["mat-stroked-button", "", "type", "button", 1, "w-fit", "!rounded-xl", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-sm", "font-semibold", "text-stone-950", "dark:text-white"], [1, "rounded-full", "border", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "text-xs", "leading-5", "text-zinc-600", "dark:text-zinc-300"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-3.5", "py-2.5", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [3, "projectId", "projectName", "flowId", "webhookSigning", "autoFocusUrl", "showCancel"], [1, "rounded-xl", "border", "px-3", "py-2", "text-xs", 3, "ngClass"], [1, "font-semibold"], [1, "mt-1", "block", "break-all", "font-mono"], [1, "flex", "flex-col", "gap-2", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3.5", "py-3", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-t", "border-stone-200/80", "pt-2", "text-xs", "dark:border-gray-800"], [1, "font-semibold", "text-stone-500"], [1, "font-mono", "text-stone-900", "dark:text-stone-100"], ["type", "button", 1, "text-xs", "font-semibold", "text-primary-600", "underline-offset-2", "hover:underline", "dark:text-primary-400", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl", 3, "disabled"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", 3, "click", "disabled"], ["mat-button", "", "type", "button", 1, "!rounded-xl", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl", 3, "click", "disabled"], ["diameter", "16", 1, "mr-1.5"], [3, "connected", "cancelled", "projectId", "projectName", "flowId", "webhookSigning", "autoFocusUrl", "showCancel"], [1, "text-xs", "leading-5", "text-stone-600", "dark:text-stone-300"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200"], [1, "rounded-md", "border", "border-stone-200", "bg-stone-50", "px-2", "py-0.5", "font-mono", "text-[11px]", "text-stone-700", "dark:border-gray-800", "dark:bg-gray-900", "dark:text-stone-300"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "w-fit", "!rounded-xl", 3, "click"], [1, "grid", "grid-cols-1", "gap-6", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "md:p-6", "lg:grid-cols-12"], [1, "flex", "flex-col", "justify-between", "gap-4", "lg:col-span-5"], [1, "mb-3", "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-0.5", "text-xs", "font-semibold", 3, "ngClass"], [1, "h-1.5", "w-1.5", "rounded-full"], [1, "rounded-full", "border", "border-zinc-200", "bg-zinc-50", "px-2.5", "py-0.5", "text-xs", "font-medium", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-950", "dark:text-white"], [1, "mt-2", "text-sm", "leading-6", "text-zinc-600", "dark:text-zinc-400"], [1, "flex", "flex-col", "gap-2.5", "border-t", "border-stone-100", "pt-4", "text-xs", "text-stone-600", "dark:border-gray-800", "dark:text-stone-400"], [1, "rounded-full", "bg-blue-50", "px-2", "py-0.5", "font-semibold", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "flex", "flex-col", "gap-4", "lg:col-span-7"], ["role", "tablist", 1, "sa-tablist"], ["aria-label", "SmartAccess developer capabilities"], [1, "mb-3", "flex", "flex-wrap", "items-end", "justify-between", "gap-2"], [1, "text-base", "font-semibold", "text-stone-950", "dark:text-white"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "rounded-full", "bg-blue-50", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "grid", "grid-cols-1", "gap-4", "md:grid-cols-2"], [1, "flex", "flex-col", "justify-between", "gap-4", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "items-start", "justify-between", "gap-2"], [1, "text-sm", "font-semibold", "text-zinc-950", "dark:text-white"], [1, "shrink-0", "rounded-full", "border", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "mt-1.5", "text-xs", "leading-5", "text-stone-600", "dark:text-stone-400"], [1, "mt-2.5", "truncate", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1.5", "font-mono", "text-[11px]", "text-stone-700", "dark:border-gray-800", "dark:bg-gray-950", "dark:text-stone-300", 3, "title"], [1, "mt-3", "flex", "flex-wrap", "gap-1.5"], [1, "rounded", "border", "border-stone-200", "bg-stone-50", "px-1.5", "py-0.5", "font-mono", "text-[11px]", "text-stone-600", "dark:border-gray-800", "dark:bg-gray-950", "dark:text-stone-300"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", 3, "disabled"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl"], [1, "shrink-0", "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "shrink-0", "rounded-full", "border", "border-zinc-200", "bg-zinc-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "mt-1.5", "text-xs", "leading-5", "text-zinc-600", "dark:text-zinc-400"], [1, "shrink-0", "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "text-xs", "leading-5", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3.5", "py-2.5", "dark:border-gray-800", "dark:bg-gray-950"], [1, "inline-flex", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-0.5", "dark:border-gray-800", "dark:bg-gray-950"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-2", "dark:border-gray-800", "dark:bg-gray-950"]], template: function SmartAccessDeveloperKitComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartAccessDeveloperKitComponent_ng_container_0_Template, 4, 1, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgClass, MatButtonModule, MatButton, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, TranslocoModule, TranslocoDirective, SmartAccessWebhookConnectComponent], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\n[_nghost-%COMP%]   .sa-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  gap: 0.25rem;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n  scrollbar-width: none;\n}\n[_nghost-%COMP%]   .sa-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n[_nghost-%COMP%]   .sa-tab[_ngcontent-%COMP%] {\n  position: relative;\n  appearance: none;\n  border: 0;\n  background: transparent;\n  padding: 0.65rem 0.85rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  cursor: pointer;\n}\n[_nghost-%COMP%]   .sa-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(24, 24, 27);\n}\n[_nghost-%COMP%]   .sa-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(24, 24, 27);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\n[_nghost-%COMP%]   .sa-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(24, 24, 27);\n}\n[_nghost-%COMP%]   .sa-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.25rem 0;\n  border-block-end: 2px solid rgb(24, 24, 27);\n}\n[_nghost-%COMP%]   .sa-copy-btn[_ngcontent-%COMP%] {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-inline-size: 28px;\n  min-block-size: 28px;\n  padding: 0.25rem 0.65rem;\n  border-radius: 0.55rem;\n  border: 1px solid rgb(228, 228, 231);\n  background: #fff;\n  color: rgb(24, 24, 27);\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n[_nghost-%COMP%]   .sa-copy-btn[_ngcontent-%COMP%]:hover {\n  background: rgb(244, 244, 245);\n}\n[_nghost-%COMP%]   .sa-copy-icon-btn[_ngcontent-%COMP%] {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-inline-size: 28px;\n  min-block-size: 28px;\n  border-radius: 0.5rem;\n  border: 1px solid rgb(228, 228, 231);\n  background: #fff;\n  color: rgb(82, 82, 91);\n  cursor: pointer;\n}\n[_nghost-%COMP%]   .sa-copy-tip[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: rgb(5, 150, 105);\n  white-space: nowrap;\n}\n.dark[_nghost-%COMP%]   .sa-tablist[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-tablist[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(39, 39, 42);\n}\n.dark[_nghost-%COMP%]   .sa-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-tab[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .sa-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .sa-tab[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   .sa-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: #fff;\n}\n.dark[_nghost-%COMP%]   .sa-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .sa-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  border-block-end-color: rgb(244, 244, 245);\n}\n.dark[_nghost-%COMP%]   .sa-copy-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-copy-btn[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .sa-copy-icon-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-copy-icon-btn[_ngcontent-%COMP%] {\n  border-color: rgb(63, 63, 70);\n  background: rgb(24, 24, 27);\n  color: rgb(228, 228, 231);\n}\n.dark[_nghost-%COMP%]   .sa-copy-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .sa-copy-btn[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   .sa-copy-icon-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .sa-copy-icon-btn[_ngcontent-%COMP%]:hover {\n  background: rgb(39, 39, 42);\n}\n.dark[_nghost-%COMP%]   .sa-copy-tip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-copy-tip[_ngcontent-%COMP%] {\n  color: rgb(52, 211, 153);\n}\n/*# sourceMappingURL=smart-access-developer-kit.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartAccessDeveloperKitComponent, [{
    type: Component,
    args: [{ selector: "app-smart-access-developer-kit", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule,
      SmartAccessWebhookConnectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    @if (variant() === 'embedded') {
        <!-- Embedded Project Detail Card: SmartAccess MCP & AI Agent Tools -->
        <section id="mcp" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
            <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-2">
                        <span class="rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                            {{ t('smartAccessProjects.developerKit.mcpBadge') }}
                        </span>
                        <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                            {{ t('smartAccessProjects.developerKit.mcpTitle') }}
                        </h2>
                    </div>
                    <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {{ t('smartAccessProjects.developerKit.mcpSubtitle') }}
                    </p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <span class="relative inline-flex items-center gap-2">
                        <button
                            mat-stroked-button
                            type="button"
                            class="sa-copy-btn !min-h-[32px] !rounded-full"
                            [attr.data-copied]="copyStates()['embedded-mcp'] === 'copied' ? '' : null"
                            (click)="copyValue('embedded-mcp', mcpConfigJson())"
                        >
                            <mat-icon aria-hidden="true" class="mr-1 !h-4 !w-4 !text-base">{{ copyStates()['embedded-mcp'] === 'copied' ? 'check' : 'content_copy' }}</mat-icon>
                            {{ t('smartAccessProjects.developerKit.copyMcpConfig') }}
                        </button>
                        <span class="sa-copy-tip" role="status">{{
                            copyStates()['embedded-mcp'] === 'copied'
                                ? t('smartAccessProjects.developerKit.copied')
                                : copyStates()['embedded-mcp'] === 'failed'
                                  ? t('smartAccessProjects.developerKit.copyFailed')
                                  : ''
                        }}</span>
                    </span>
                    <button mat-flat-button color="primary" type="button" class="!rounded-full" (click)="navigateSection.emit('apiKeys')">
                        {{ t('smartAccessProjects.developerKit.getMcpToken') }}
                    </button>
                </div>
            </header>

            <div class="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div class="flex flex-col gap-3 lg:col-span-5">
                    <div class="rounded-xl border border-stone-200/80 bg-stone-50 p-3 dark:border-gray-800 dark:bg-gray-950/60">
                        <span class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            {{ t('smartAccessProjects.developerKit.mcpEndpointLabel') }}
                        </span>
                        <div class="mt-1 flex items-center justify-between gap-2">
                            <code class="truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ mcpUrl() }}</code>
                            <span class="relative inline-flex items-center gap-1.5">
                                <button
                                    type="button"
                                    class="sa-copy-icon-btn"
                                    [attr.aria-label]="t('smartAccessProjects.developerKit.copyEndpointAria')"
                                    (click)="copyValue('embedded-mcp-url', mcpUrl())"
                                >
                                    <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-sm">{{ copyStates()['embedded-mcp-url'] === 'copied' ? 'check' : 'content_copy' }}</mat-icon>
                                </button>
                                <span class="sa-copy-tip" role="status">{{ copyStates()['embedded-mcp-url'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                            </span>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-1.5">
                        @for (toolName of mcpTools; track toolName) {
                            <code class="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] text-stone-700 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-300">
                                {{ toolName }}
                            </code>
                        }
                    </div>
                </div>

                <div class="lg:col-span-7">
                    <pre class="max-h-52 overflow-auto rounded-xl border border-stone-200 bg-stone-950 p-3.5 font-mono text-xs leading-5 text-stone-100 dark:border-gray-800">{{ mcpConfigJson() }}</pre>
                </div>
            </div>
        </section>
    } @else if (variant() === 'drawer') {
        <!-- Top-Layer Right-Side Slide-Over Drawer Body (Active Records View) -->
        <div class="flex h-full flex-col bg-white dark:bg-zinc-950">
            <header class="flex items-start justify-between gap-4 border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800 md:px-6">
                <div class="min-w-0">
                    <span class="inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {{ t('smartAccessProjects.developerKit.badge') }}
                    </span>
                    <h2 id="sa-kit-drawer-title" class="mt-1.5 text-lg font-semibold text-zinc-950 dark:text-white">
                        {{ t('smartAccessProjects.developerKit.drawerTitle') }}
                    </h2>
                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {{ project()?.name || projectId() }} \xB7 <code class="font-mono">{{ projectId() }}</code>
                    </p>
                </div>
                <button
                    type="button"
                    class="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-zinc-200/90 px-3 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    (click)="closeDrawer.emit()"
                >
                    <span>{{ t('smartAccessProjects.close') }}</span>
                    <mat-icon aria-hidden="true" class="!h-4 !w-4 !text-sm">close</mat-icon>
                </button>
            </header>

            <div class="sa-tablist px-5 md:px-6" role="tablist" [attr.aria-label]="t('smartAccessProjects.developerKit.drawerTitle')">
                @for (tab of drawerTabs; track tab; let i = $index) {
                    <button
                        type="button"
                        role="tab"
                        class="sa-tab"
                        [attr.aria-selected]="activeTab() === tab"
                        [attr.tabindex]="activeTab() === tab ? 0 : -1"
                        (click)="selectTab(tab)"
                        (keydown)="onTabKeydown($event, i, drawerTabs)"
                    >
                        {{ t(tabLabelKey(tab)) }}
                    </button>
                }
            </div>

            <div class="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 py-5 md:px-6">
                @if (activeTab() === 'hosted') {
                    <p class="text-sm text-stone-600 dark:text-stone-300">
                        {{ t('smartAccessProjects.developerKit.hostedDesc') }}
                    </p>
                    <div class="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 dark:border-gray-800 dark:bg-gray-900">
                        <code class="min-w-0 truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ hostedUrl() }}</code>
                        <span class="relative inline-flex shrink-0 items-center gap-1.5">
                            <button
                                type="button"
                                class="sa-copy-btn"
                                (click)="copyValue('drawer-hosted', hostedUrl())"
                            >
                                {{ t('smartAccessProjects.detail.copy') }}
                            </button>
                            <span class="sa-copy-tip" role="status">{{ copyStates()['drawer-hosted'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                        </span>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        @if (isDraft()) {
                            <button mat-flat-button color="primary" type="button" class="!rounded-xl" (click)="navigateSection.emit('setup')">
                                {{ t('smartAccessProjects.setup.continue_setup') }}
                            </button>
                        } @else {
                            <button mat-flat-button color="primary" type="button" class="!rounded-xl" (click)="openHostedSignIn()">
                                <mat-icon class="mr-1 !h-4 !w-4">open_in_new</mat-icon>
                                {{ t('smartAccessProjects.list.openLiveSignIn') }}
                            </button>
                        }
                        <button mat-stroked-button type="button" class="!rounded-xl" (click)="navigateSection.emit('setup')">
                            {{ t('smartAccessProjects.developerKit.editMethods') }}
                        </button>
                    </div>
                } @else if (activeTab() === 'api') {
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-0.5 dark:border-gray-800 dark:bg-gray-900">
                            <button
                                type="button"
                                class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                                [ngClass]="apiSnippetMode() === 'email_otp' ? 'bg-stone-900 text-white dark:bg-white dark:text-gray-950' : 'text-stone-600 dark:text-stone-300'"
                                (click)="apiSnippetMode.set('email_otp')"
                            >
                                {{ t('smartAccessProjects.developerKit.methodEmailOtp') }}
                            </button>
                            <button
                                type="button"
                                class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                                [ngClass]="apiSnippetMode() === 'magic_link' ? 'bg-stone-900 text-white dark:bg-white dark:text-gray-950' : 'text-stone-600 dark:text-stone-300'"
                                (click)="apiSnippetMode.set('magic_link')"
                            >
                                {{ t('smartAccessProjects.detail.magicLink.badge') }}
                            </button>
                        </div>
                        <span class="relative inline-flex items-center gap-1.5">
                            <button type="button" class="sa-copy-btn" (click)="copyValue('drawer-api', activeApiCurl())">
                                {{ t('smartAccessProjects.developerKit.copyCurl') }}
                            </button>
                            <span class="sa-copy-tip" role="status">{{ copyStates()['drawer-api'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                        </span>
                    </div>
                    <pre class="overflow-x-auto rounded-xl border border-stone-200 bg-stone-950 p-4 font-mono text-xs leading-5 text-stone-100 dark:border-gray-800">{{ activeApiCurl() }}</pre>
                } @else if (activeTab() === 'oidc') {
                    <p class="text-sm text-stone-600 dark:text-stone-300">
                        {{ t('smartAccessProjects.detail.oidc.subtitle') }}
                    </p>
                    <div class="flex flex-col gap-2">
                        <div class="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
                            <div class="min-w-0">
                                <span class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500">{{ t('smartAccessProjects.detail.oidc.discoveryUrl') }}</span>
                                <code class="block truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ oidcEndpoints().discoveryUrl }}</code>
                            </div>
                            <span class="relative inline-flex shrink-0 items-center gap-1.5">
                                <button type="button" class="sa-copy-btn" (click)="copyValue('drawer-oidc-disc', oidcEndpoints().discoveryUrl)">{{ t('smartAccessProjects.detail.copy') }}</button>
                                <span class="sa-copy-tip" role="status">{{ copyStates()['drawer-oidc-disc'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                            </span>
                        </div>
                        <div class="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
                            <div class="min-w-0">
                                <span class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500">{{ t('smartAccessProjects.detail.oidc.jwksUri') }}</span>
                                <code class="block truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ oidcEndpoints().jwksUri }}</code>
                            </div>
                            <span class="relative inline-flex shrink-0 items-center gap-1.5">
                                <button type="button" class="sa-copy-btn" (click)="copyValue('drawer-oidc-jwks', oidcEndpoints().jwksUri)">{{ t('smartAccessProjects.detail.copy') }}</button>
                                <span class="sa-copy-tip" role="status">{{ copyStates()['drawer-oidc-jwks'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                            </span>
                        </div>
                    </div>
                    <button mat-stroked-button type="button" class="w-fit !rounded-xl" (click)="navigateSection.emit('oidc')">
                        {{ t('smartAccessProjects.developerKit.configureOidc') }}
                    </button>
                } @else if (activeTab() === 'webhooks') {
                    <div class="flex items-center justify-between gap-2">
                        <strong class="text-sm font-semibold text-stone-950 dark:text-white">{{ t('smartAccessProjects.detail.webhookSigning.title') }}</strong>
                        <span
                            class="rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                            [ngClass]="webhookState().active ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300' : 'border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'"
                        >
                            {{
                                webhookState().active
                                    ? t('smartAccessProjects.list.active')
                                    : webhookState().configured
                                      ? t('smartAccessProjects.list.draft')
                                      : t('smartAccessProjects.detail.webhookSigning.notConfigured')
                            }}
                        </span>
                    </div>
                    <p class="text-xs leading-5 text-zinc-600 dark:text-zinc-300">
                        {{ t('smartAccessProjects.detail.webhookSigning.subtitle') }}
                    </p>

                    @if (localRotatedSecret(); as newWhSecret) {
                        <div class="flex items-center justify-between gap-2 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-3.5 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100">
                            <div class="min-w-0">
                                <p class="font-semibold">{{ t('smartAccessProjects.detail.webhookSigning.secretOneTime') }}</p>
                                <code class="mt-1 block break-all font-mono">{{ newWhSecret }}</code>
                            </div>
                            <span class="relative inline-flex shrink-0 items-center gap-1.5">
                                <button type="button" class="sa-copy-btn" (click)="copyValue('drawer-whsec', newWhSecret)">
                                    {{ t('smartAccessProjects.detail.copy') }}
                                </button>
                                <span class="sa-copy-tip" role="status">{{ copyStates()['drawer-whsec'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                            </span>
                        </div>
                    }

                    @if (webhookState().configured && !editingWebhook()) {
                        <div class="flex flex-col gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 dark:border-gray-800 dark:bg-gray-900">
                            <div class="flex items-center justify-between gap-2">
                                <div class="min-w-0">
                                    <span class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                                        {{ webhookSigning()?.webhookName || t('smartAccessProjects.setup.whitelist.webhook') }}
                                    </span>
                                    <code class="block truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ webhookState().url }}</code>
                                </div>
                                <span class="relative inline-flex shrink-0 items-center gap-1.5">
                                    <button type="button" class="sa-copy-btn" (click)="copyValue('drawer-wh-url', webhookState().url)">
                                        {{ t('smartAccessProjects.detail.copy') }}
                                    </button>
                                    <span class="sa-copy-tip" role="status">{{ copyStates()['drawer-wh-url'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                                </span>
                            </div>

                            <div class="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-2 text-xs dark:border-gray-800">
                                <span>
                                    <span class="font-semibold text-stone-500">{{ t('smartAccessProjects.detail.webhookSigning.secretLabel') }}: </span>
                                    <code class="font-mono text-stone-900 dark:text-stone-100">
                                        {{
                                            webhookSigning()?.hasSigningSecret
                                                ? (webhookSigning()?.signingSecretPreview || 'whsec_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022')
                                                : t('smartAccessProjects.detail.webhookSigning.notConfigured')
                                        }}
                                    </code>
                                </span>
                                <button
                                    type="button"
                                    class="text-xs font-semibold text-primary-600 underline-offset-2 hover:underline dark:text-primary-400"
                                    (click)="editingWebhook.set(true)"
                                >
                                    {{ t('smartAccessProjects.developerKit.webhookConnect.changeEndpoint') }}
                                </button>
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            @if (webhookState().active && flow()?._id) {
                                <button
                                    mat-flat-button
                                    color="primary"
                                    type="button"
                                    class="!rounded-xl"
                                    [disabled]="testingWebhook()"
                                    (click)="sendTestWebhook.emit()"
                                >
                                    @if (testingWebhook()) {
                                        <mat-spinner class="mr-1.5" diameter="16"></mat-spinner>
                                    }
                                    {{ t('smartAccessProjects.detail.webhookSigning.sendTest') }}
                                </button>
                            }
                            <button
                                mat-stroked-button
                                type="button"
                                class="!rounded-xl"
                                [disabled]="rotatingSecret() || !flow()?._id"
                                (click)="rotateSecret.emit()"
                            >
                                {{
                                    webhookSigning()?.hasSigningSecret
                                        ? t('smartAccessProjects.detail.webhookSigning.rotateSecret')
                                        : t('smartAccessProjects.detail.webhookSigning.generateSecret')
                                }}
                            </button>
                            <button mat-button type="button" class="!rounded-xl" (click)="navigateSection.emit('webhooks')">
                                {{ t('smartAccessProjects.developerKit.webhookConnect.openFullSettings') }}
                            </button>
                        </div>
                    } @else {
                        <app-smart-access-webhook-connect
                            [projectId]="projectId()"
                            [projectName]="project()?.name ?? null"
                            [flowId]="flow()?._id ?? null"
                            [webhookSigning]="webhookSigning()"
                            [autoFocusUrl]="true"
                            [showCancel]="webhookState().configured"
                            (connected)="onWebhookConnected($event)"
                            (cancelled)="editingWebhook.set(false)"
                        ></app-smart-access-webhook-connect>
                    }

                    @if (webhookTestResult(); as testRes) {
                        <div
                            class="rounded-xl border px-3 py-2 text-xs"
                            [ngClass]="testRes.delivered ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300' : 'border-red-200 bg-red-50 text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300'"
                        >
                            {{
                                testRes.delivered
                                    ? t('smartAccessProjects.detail.webhookSigning.testDeliveredDetail', { status: testRes.statusCode || 200 })
                                    : (testRes.error || t('smartAccessProjects.detail.webhookSigning.testFailedToast'))
                            }}
                        </div>
                    }
                } @else {
                    <p class="text-xs leading-5 text-stone-600 dark:text-stone-300">
                        {{ t('smartAccessProjects.developerKit.mcpSubtitle') }}
                    </p>
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-semibold text-stone-700 dark:text-stone-200">{{ t('smartAccessProjects.developerKit.mcpConfigLabel') }}</span>
                        <span class="relative inline-flex items-center gap-1.5">
                            <button type="button" class="sa-copy-btn" (click)="copyValue('drawer-mcp', mcpConfigJson())">{{ t('smartAccessProjects.developerKit.copyMcpConfig') }}</button>
                            <span class="sa-copy-tip" role="status">{{ copyStates()['drawer-mcp'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                        </span>
                    </div>
                    <pre class="overflow-x-auto rounded-xl border border-stone-200 bg-stone-950 p-4 font-mono text-xs leading-5 text-stone-100 dark:border-gray-800">{{ mcpConfigJson() }}</pre>
                    <div class="flex flex-wrap gap-1.5">
                        @for (toolName of mcpTools; track toolName) {
                            <code class="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] text-stone-700 dark:border-gray-800 dark:bg-gray-900 dark:text-stone-300">{{ toolName }}</code>
                        }
                    </div>
                    <button mat-flat-button color="primary" type="button" class="w-fit !rounded-xl" (click)="navigateSection.emit('apiKeys')">
                        {{ t('smartAccessProjects.developerKit.getMcpToken') }}
                    </button>
                }
            </div>
        </div>
    } @else {
        <!-- Inline Zero-Records Onboarding Launchpad + 4-Card Developer Ecosystem Bento -->
        <div class="flex flex-col gap-6">
            <section class="grid grid-cols-1 gap-6 rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 md:p-6 lg:grid-cols-12">
                <div class="flex flex-col justify-between gap-4 lg:col-span-5">
                    <div>
                        <div class="mb-3 flex flex-wrap items-center gap-2">
                            <span
                                class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                                [ngClass]="isDraft() ? 'border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300' : 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300'"
                            >
                                <span class="h-1.5 w-1.5 rounded-full" [class.bg-zinc-400]="isDraft()" [class.bg-emerald-500]="!isDraft()"></span>
                                {{ t(isDraft() ? 'smartAccessProjects.list.draft' : 'smartAccessProjects.list.active') }}
                            </span>
                            @for (methodKey of activeMethodKeys(); track methodKey) {
                                <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                                    {{ t(methodKey) }}
                                </span>
                            }
                        </div>

                        <h2 class="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                            {{ t('smartAccessProjects.developerKit.emptyHeroTitle') }}
                        </h2>
                        <p class="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                            {{ t('smartAccessProjects.developerKit.emptyHeroSubtitle') }}
                        </p>
                    </div>

                    <div class="flex flex-col gap-2.5 border-t border-stone-100 pt-4 text-xs text-stone-600 dark:border-gray-800 dark:text-stone-400">
                        <div class="flex items-center gap-2">
                            <span class="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">1</span>
                            <span>{{ t('smartAccessProjects.developerKit.step1') }}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">2</span>
                            <span>{{ t('smartAccessProjects.developerKit.step2') }}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">3</span>
                            <span>{{ t('smartAccessProjects.developerKit.step3') }}</span>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col gap-4 lg:col-span-7">
                    <div class="sa-tablist" role="tablist" [attr.aria-label]="t('smartAccessProjects.developerKit.quickstartAria')">
                        @for (tab of inlineTabs; track tab; let i = $index) {
                            <button
                                type="button"
                                role="tab"
                                class="sa-tab"
                                [attr.aria-selected]="activeTab() === tab"
                                [attr.tabindex]="activeTab() === tab ? 0 : -1"
                                (click)="selectTab(tab)"
                                (keydown)="onTabKeydown($event, i, inlineTabs)"
                            >
                                {{ t(tabLabelKey(tab)) }}
                            </button>
                        }
                    </div>

                    @if (activeTab() === 'hosted') {
                        <p class="text-xs leading-5 text-stone-500 dark:text-stone-400">
                            {{ t('smartAccessProjects.developerKit.hostedDesc') }}
                        </p>
                        <div class="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 dark:border-gray-800 dark:bg-gray-950">
                            <code class="min-w-0 truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ hostedUrl() }}</code>
                            <span class="relative inline-flex shrink-0 items-center gap-1.5">
                                <button
                                    type="button"
                                    class="sa-copy-btn"
                                    (click)="copyValue('inline-hosted', hostedUrl())"
                                >
                                    {{ t('smartAccessProjects.detail.copy') }}
                                </button>
                                <span class="sa-copy-tip" role="status">{{ copyStates()['inline-hosted'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                            </span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            @if (isDraft()) {
                                <button mat-flat-button color="primary" type="button" class="!rounded-xl" (click)="navigateSection.emit('setup')">
                                    {{ t('smartAccessProjects.setup.continue_setup') }}
                                </button>
                            } @else {
                                <button mat-flat-button color="primary" type="button" class="!rounded-xl" (click)="openHostedSignIn()">
                                    <mat-icon class="mr-1 !h-4 !w-4">open_in_new</mat-icon>
                                    {{ t('smartAccessProjects.list.openLiveSignIn') }}
                                </button>
                            }
                            <button mat-stroked-button type="button" class="!rounded-xl" (click)="navigateSection.emit('setup')">
                                {{ t('smartAccessProjects.developerKit.editMethods') }}
                            </button>
                        </div>
                    } @else if (activeTab() === 'api') {
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-0.5 dark:border-gray-800 dark:bg-gray-950">
                                <button
                                    type="button"
                                    class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                                    [ngClass]="apiSnippetMode() === 'email_otp' ? 'bg-stone-900 text-white dark:bg-white dark:text-gray-950' : 'text-stone-600 dark:text-stone-300'"
                                    (click)="apiSnippetMode.set('email_otp')"
                                >
                                    {{ t('smartAccessProjects.developerKit.methodEmailOtp') }}
                                </button>
                                <button
                                    type="button"
                                    class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                                    [ngClass]="apiSnippetMode() === 'magic_link' ? 'bg-stone-900 text-white dark:bg-white dark:text-gray-950' : 'text-stone-600 dark:text-stone-300'"
                                    (click)="apiSnippetMode.set('magic_link')"
                                >
                                    {{ t('smartAccessProjects.detail.magicLink.badge') }}
                                </button>
                            </div>
                            <span class="relative inline-flex items-center gap-1.5">
                                <button type="button" class="sa-copy-btn" (click)="copyValue('inline-api', activeApiCurl())">
                                    {{ t('smartAccessProjects.developerKit.copyCurl') }}
                                </button>
                                <span class="sa-copy-tip" role="status">{{ copyStates()['inline-api'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                            </span>
                        </div>
                        <pre class="overflow-x-auto rounded-xl border border-stone-200 bg-stone-950 p-4 font-mono text-xs leading-5 text-stone-100 dark:border-gray-800">{{ activeApiCurl() }}</pre>
                    } @else {
                        <p class="text-xs leading-5 text-stone-500 dark:text-stone-400">
                            {{ t('smartAccessProjects.detail.oidc.subtitle') }}
                        </p>
                        <div class="flex flex-col gap-2">
                            <div class="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-950">
                                <div class="min-w-0">
                                    <span class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500">{{ t('smartAccessProjects.detail.oidc.discoveryUrl') }}</span>
                                    <code class="block truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ oidcEndpoints().discoveryUrl }}</code>
                                </div>
                                <span class="relative inline-flex shrink-0 items-center gap-1.5">
                                    <button type="button" class="sa-copy-btn" (click)="copyValue('inline-oidc-disc', oidcEndpoints().discoveryUrl)">{{ t('smartAccessProjects.detail.copy') }}</button>
                                    <span class="sa-copy-tip" role="status">{{ copyStates()['inline-oidc-disc'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                                </span>
                            </div>
                            <div class="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-950">
                                <div class="min-w-0">
                                    <span class="block text-[10px] font-semibold uppercase tracking-wider text-stone-500">{{ t('smartAccessProjects.detail.oidc.jwksUri') }}</span>
                                    <code class="block truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ oidcEndpoints().jwksUri }}</code>
                                </div>
                                <span class="relative inline-flex shrink-0 items-center gap-1.5">
                                    <button type="button" class="sa-copy-btn" (click)="copyValue('inline-oidc-jwks', oidcEndpoints().jwksUri)">{{ t('smartAccessProjects.detail.copy') }}</button>
                                    <span class="sa-copy-tip" role="status">{{ copyStates()['inline-oidc-jwks'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                                </span>
                            </div>
                        </div>
                        <button mat-stroked-button type="button" class="w-fit !rounded-xl" (click)="navigateSection.emit('oidc')">
                            {{ t('smartAccessProjects.developerKit.configureOidc') }}
                        </button>
                    }
                </div>
            </section>

            <!-- 4-Card Developer Ecosystem Bento -->
            <section aria-label="SmartAccess developer capabilities">
                <div class="mb-3 flex flex-wrap items-end justify-between gap-2">
                    <div>
                        <h3 class="text-base font-semibold text-stone-950 dark:text-white">
                            {{ t('smartAccessProjects.developerKit.bentoTitle') }}
                        </h3>
                        <p class="text-xs text-stone-500 dark:text-stone-400">
                            {{ t('smartAccessProjects.developerKit.bentoSubtitle') }}
                        </p>
                    </div>
                    <span class="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                        {{ t('smartAccessProjects.developerKit.badge') }}
                    </span>
                </div>

                <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <!-- Bento 1: Webhooks -->
                    <article class="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                        <div>
                            <div class="flex items-start justify-between gap-2">
                                <h4 class="text-sm font-semibold text-zinc-950 dark:text-white">
                                    {{ t('smartAccessProjects.detail.webhookSigning.title') }}
                                </h4>
                                <span
                                    class="shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                                    [ngClass]="webhookState().active ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300' : 'border-zinc-200/80 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'"
                                >
                                    {{
                                        webhookState().active
                                            ? t('smartAccessProjects.list.active')
                                            : webhookState().configured
                                              ? t('smartAccessProjects.list.draft')
                                              : t('smartAccessProjects.detail.webhookSigning.notConfigured')
                                    }}
                                </span>
                            </div>
                            <p class="mt-1.5 text-xs leading-5 text-stone-600 dark:text-stone-400">
                                {{ t('smartAccessProjects.detail.webhookSigning.subtitle') }}
                            </p>
                            @if (webhookState().url) {
                                <div class="mt-2.5 truncate rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 font-mono text-[11px] text-stone-700 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-300" [title]="webhookState().url">
                                    {{ webhookState().url }}
                                </div>
                            }
                            <div class="mt-3 flex flex-wrap gap-1.5">
                                <code class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[11px] text-stone-600 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-300">auth.login.succeeded</code>
                                <code class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[11px] text-stone-600 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-300">auth.session.revoked</code>
                                <code class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[11px] text-stone-600 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-300">auth.passkey.registered</code>
                            </div>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            @if (webhookState().active && flow()?._id) {
                                <button mat-stroked-button type="button" class="!rounded-xl" [disabled]="testingWebhook()" (click)="sendTestWebhook.emit()">
                                    {{ t('smartAccessProjects.detail.webhookSigning.sendTest') }}
                                </button>
                            }
                            @if (!webhookState().configured) {
                                <button
                                    mat-flat-button
                                    color="primary"
                                    type="button"
                                    class="!rounded-xl"
                                    (click)="openWebhookTab.emit()"
                                >
                                    {{ t('smartAccessProjects.developerKit.webhookConnect.connectWebhookCta') }}
                                </button>
                            } @else {
                                <button mat-stroked-button type="button" class="!rounded-xl" (click)="openWebhookTab.emit()">
                                    {{ t('smartAccessProjects.developerKit.webhookConnect.manageWebhook') }}
                                </button>
                            }
                        </div>
                    </article>

                    <!-- Bento 2: SmartAccess MCP -->
                    <article class="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                        <div>
                            <div class="flex items-start justify-between gap-2">
                                <h4 class="text-sm font-semibold text-zinc-950 dark:text-white">
                                    {{ t('smartAccessProjects.developerKit.mcpTitle') }}
                                </h4>
                                <span class="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                                    {{ t('smartAccessProjects.developerKit.mcpBadge') }}
                                </span>
                            </div>
                            <p class="mt-1.5 text-xs leading-5 text-stone-600 dark:text-stone-400">
                                {{ t('smartAccessProjects.developerKit.mcpSubtitle') }}
                            </p>
                            <div class="mt-3 flex flex-wrap gap-1.5">
                                @for (toolName of mcpTools; track toolName) {
                                    <code class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[11px] text-stone-600 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-300">{{ toolName }}</code>
                                }
                            </div>
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="relative inline-flex items-center gap-1.5">
                                <button type="button" class="sa-copy-btn" (click)="copyValue('bento-mcp', mcpConfigJson())">
                                    {{ t('smartAccessProjects.developerKit.copyMcpConfig') }}
                                </button>
                                <span class="sa-copy-tip" role="status">{{ copyStates()['bento-mcp'] === 'copied' ? t('smartAccessProjects.developerKit.copied') : '' }}</span>
                            </span>
                            <button mat-stroked-button type="button" class="!rounded-xl" (click)="navigateSection.emit('apiKeys')">
                                {{ t('smartAccessProjects.developerKit.getMcpToken') }}
                            </button>
                        </div>
                    </article>

                    <!-- Bento 3: Auth Users, Passkeys & Step-Up -->
                    <article class="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                        <div>
                            <div class="flex items-start justify-between gap-2">
                                <h4 class="text-sm font-semibold text-zinc-950 dark:text-white">
                                    {{ t('smartAccessProjects.developerKit.usersStepUpTitle') }}
                                </h4>
                                <span class="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                                    v3
                                </span>
                            </div>
                            <p class="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                                {{ t('smartAccessProjects.developerKit.usersStepUpSubtitle') }}
                            </p>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button mat-stroked-button type="button" class="!rounded-xl" (click)="navigateSection.emit('users')">
                                {{ t('smartAccessProjects.developerKit.openUsers') }}
                            </button>
                        </div>
                    </article>

                    <!-- Bento 4: Bot Protection & Sandbox -->
                    <article class="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                        <div>
                            <div class="flex items-start justify-between gap-2">
                                <h4 class="text-sm font-semibold text-zinc-950 dark:text-white">
                                    {{ t('smartAccessProjects.developerKit.protectionTitle') }}
                                </h4>
                                <span class="shrink-0 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                                    MAU
                                </span>
                            </div>
                            <p class="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                                {{ t('smartAccessProjects.developerKit.protectionSubtitle') }}
                            </p>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button mat-stroked-button type="button" class="!rounded-xl" (click)="navigateSection.emit('protection')">
                                {{ t('smartAccessProjects.developerKit.openProtection') }}
                            </button>
                        </div>
                    </article>
                </div>
            </section>
        </div>
    }
</ng-container>
`, styles: ['/* src/app/modules/smart-access/projects/developer-kit/smart-access-developer-kit.component.scss */\n:host {\n  display: block;\n}\n:host .sa-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  gap: 0.25rem;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n  scrollbar-width: none;\n}\n:host .sa-tablist::-webkit-scrollbar {\n  display: none;\n}\n:host .sa-tab {\n  position: relative;\n  appearance: none;\n  border: 0;\n  background: transparent;\n  padding: 0.65rem 0.85rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  white-space: nowrap;\n  color: rgb(113, 113, 122);\n  cursor: pointer;\n}\n:host .sa-tab:hover {\n  color: rgb(24, 24, 27);\n}\n:host .sa-tab:focus-visible {\n  outline: 2px solid rgb(24, 24, 27);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\n:host .sa-tab[aria-selected=true] {\n  color: rgb(24, 24, 27);\n}\n:host .sa-tab[aria-selected=true]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.25rem 0;\n  border-block-end: 2px solid rgb(24, 24, 27);\n}\n:host .sa-copy-btn {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-inline-size: 28px;\n  min-block-size: 28px;\n  padding: 0.25rem 0.65rem;\n  border-radius: 0.55rem;\n  border: 1px solid rgb(228, 228, 231);\n  background: #fff;\n  color: rgb(24, 24, 27);\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n:host .sa-copy-btn:hover {\n  background: rgb(244, 244, 245);\n}\n:host .sa-copy-icon-btn {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-inline-size: 28px;\n  min-block-size: 28px;\n  border-radius: 0.5rem;\n  border: 1px solid rgb(228, 228, 231);\n  background: #fff;\n  color: rgb(82, 82, 91);\n  cursor: pointer;\n}\n:host .sa-copy-tip {\n  font-size: 0.7rem;\n  font-weight: 600;\n  color: rgb(5, 150, 105);\n  white-space: nowrap;\n}\n:host-context(.dark) .sa-tablist {\n  border-bottom-color: rgb(39, 39, 42);\n}\n:host-context(.dark) .sa-tab {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .sa-tab:hover,\n:host-context(.dark) .sa-tab[aria-selected=true] {\n  color: #fff;\n}\n:host-context(.dark) .sa-tab[aria-selected=true]::after {\n  border-block-end-color: rgb(244, 244, 245);\n}\n:host-context(.dark) .sa-copy-btn,\n:host-context(.dark) .sa-copy-icon-btn {\n  border-color: rgb(63, 63, 70);\n  background: rgb(24, 24, 27);\n  color: rgb(228, 228, 231);\n}\n:host-context(.dark) .sa-copy-btn:hover,\n:host-context(.dark) .sa-copy-icon-btn:hover {\n  background: rgb(39, 39, 42);\n}\n:host-context(.dark) .sa-copy-tip {\n  color: rgb(52, 211, 153);\n}\n/*# sourceMappingURL=smart-access-developer-kit.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartAccessDeveloperKitComponent, { className: "SmartAccessDeveloperKitComponent", filePath: "src/app/modules/smart-access/projects/developer-kit/smart-access-developer-kit.component.ts", lineNumber: 60 });
})();

export {
  resolveRecordsViewState,
  resolveSmartAccessHostedUrl,
  resolveSmartAccessWebhookState,
  resolveProjectDraftState,
  smartAccessRecordStatusClass,
  buildEnrichedLoginRecord,
  SmartAccessDeveloperKitComponent
};
//# sourceMappingURL=chunk-HSVGCXRT.js.map
