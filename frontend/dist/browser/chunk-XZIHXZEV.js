import {
  AccountEnvironmentService
} from "./chunk-ORYHISME.js";
import "./chunk-A5BJDLHN.js";
import "./chunk-HO2MG2BD.js";
import {
  AuthService
} from "./chunk-XEDYYBMH.js";
import "./chunk-SDA2GAT2.js";
import {
  SessionService
} from "./chunk-ZR4PLY7J.js";
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import {
  MatDialog
} from "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import "./chunk-QWSFT3VT.js";
import {
  ActivatedRoute
} from "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-QFOMXKRG.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/auth/docs-connect/docs-connect-security.ts
var PRODUCTION_DOCS_CONNECT_ORIGINS = /* @__PURE__ */ new Set([
  "https://docs.verifik.co"
]);
var LOCAL_DEV_DOCS_CONNECT_ORIGINS = /* @__PURE__ */ new Set([
  "http://localhost:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:3001"
]);
var ALLOWED_DOCS_CONNECT_ORIGINS = /* @__PURE__ */ new Set([
  ...PRODUCTION_DOCS_CONNECT_ORIGINS,
  ...LOCAL_DEV_DOCS_CONNECT_ORIGINS
]);
var NON_PROD_SMART_AGENT_HOSTNAMES = /* @__PURE__ */ new Set([
  "localhost",
  "127.0.0.1",
  "staging.verifik.co",
  "sandbox.verifik.co"
]);
function getAllowedDocsConnectOrigins(hostHostname) {
  const host = typeof hostHostname === "string" ? hostHostname.trim().toLowerCase() : typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
  if (host && NON_PROD_SMART_AGENT_HOSTNAMES.has(host)) {
    return ALLOWED_DOCS_CONNECT_ORIGINS;
  }
  return PRODUCTION_DOCS_CONNECT_ORIGINS;
}
function validateDocsConnectParams(rawOrigin, rawState, hostHostname) {
  const trimmedOrigin = typeof rawOrigin === "string" ? rawOrigin.trim() : "";
  if (!trimmedOrigin) {
    return { ok: false, reason: "missing_origin" };
  }
  let parsed;
  try {
    parsed = new URL(trimmedOrigin);
  } catch {
    return { ok: false, reason: "untrusted_origin" };
  }
  if (parsed.origin !== trimmedOrigin.replace(/\/+$/, "") || parsed.pathname !== "/" || parsed.search !== "" || parsed.hash !== "" || parsed.username !== "" || parsed.password !== "") {
    return { ok: false, reason: "untrusted_origin" };
  }
  const allowedOrigins = getAllowedDocsConnectOrigins(hostHostname);
  if (!allowedOrigins.has(parsed.origin)) {
    return { ok: false, reason: "untrusted_origin" };
  }
  const trimmedState = typeof rawState === "string" ? rawState.trim() : "";
  if (!trimmedState) {
    return { ok: false, reason: "missing_state" };
  }
  if (trimmedState.length < 8 || trimmedState.length > 256 || !/^[A-Za-z0-9._-]+$/.test(trimmedState)) {
    return { ok: false, reason: "invalid_state" };
  }
  return {
    ok: true,
    origin: parsed.origin,
    state: trimmedState
  };
}
function buildDocsAuthPayload(params) {
  return {
    type: "VERIFIK_DOCS_AUTH",
    state: params.state,
    token: params.token,
    email: params.email && params.email.trim() ? params.email.trim() : null
  };
}
function deliverDocsAuthMessage(opener, allowedOrigin, payload, hostHostname) {
  if (!opener || typeof opener.postMessage !== "function") {
    return false;
  }
  if (!getAllowedDocsConnectOrigins(hostHostname).has(allowedOrigin)) {
    return false;
  }
  if (!payload.token || !payload.state) {
    return false;
  }
  opener.postMessage(payload, allowedOrigin);
  return true;
}
function extractAccountEmail(rawAccountJson, rawUserJson, jwtToken) {
  for (const raw of [rawAccountJson, rawUserJson]) {
    if (!raw || raw === "undefined" || raw === "null")
      continue;
    try {
      const parsed = JSON.parse(raw);
      const candidate = parsed?.email || parsed?.user?.email;
      if (typeof candidate === "string" && candidate.trim()) {
        return candidate.trim();
      }
    } catch {
    }
  }
  if (jwtToken && typeof jwtToken === "string") {
    const parts = jwtToken.split(".");
    if (parts.length === 3) {
      try {
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, "=");
        const decoded = JSON.parse(atob(padded));
        const claimEmail = decoded?.email || decoded?.user?.email;
        if (typeof claimEmail === "string" && claimEmail.trim()) {
          return claimEmail.trim();
        }
      } catch {
      }
    }
  }
  return null;
}

// src/app/modules/auth/docs-connect/docs-connect.component.ts
function DocsConnectComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 12);
    \u0275\u0275element(1, "path", 22)(2, "path", 23);
    \u0275\u0275elementEnd();
  }
}
function DocsConnectComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 12);
    \u0275\u0275element(1, "rect", 24)(2, "path", 25);
    \u0275\u0275elementEnd();
  }
}
function DocsConnectComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Share your active session with ");
    \u0275\u0275elementStart(2, "code", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " to run live API requests and interactive demos. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.targetHostname());
  }
}
function DocsConnectComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Sign in to your Verifik Smart-Agent account to authorize ");
    \u0275\u0275elementStart(2, "code", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.targetHostname());
  }
}
function DocsConnectComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Your session is now connected to ");
    \u0275\u0275elementStart(2, "code", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.targetHostname());
  }
}
function DocsConnectComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, " Only official Verifik Documentation origins may request a session handoff. ");
    \u0275\u0275elementEnd();
  }
}
function DocsConnectComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 18)(1, "div", 27)(2, "span", 28);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 29);
    \u0275\u0275element(4, "circle", 30)(5, "line", 31)(6, "line", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "div")(8, "div", 33);
    \u0275\u0275text(9, "Connection blocked");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 34);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 35)(13, "button", 36);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_29_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(14, " Close Window ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function DocsConnectComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 18)(1, "div", 37)(2, "span", 28);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 29);
    \u0275\u0275element(4, "path", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "div")(6, "div", 33);
    \u0275\u0275text(7, "Sign in required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 34);
    \u0275\u0275text(9, " Authenticate with Smart-Agent once to review and approve access for ");
    \u0275\u0275elementStart(10, "code");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, ". ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 35)(14, "button", 38);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_30_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openSignIn());
    });
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(17, "svg", 39);
    \u0275\u0275element(18, "path", 40)(19, "path", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(20, "button", 36);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_30_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(21, " Cancel ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.targetOrigin());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.openingAuth());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.openingAuth() ? "Opening Sign In\u2026" : "Sign in to Verifik");
  }
}
function DocsConnectComponent_Conditional_31_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55)(1, "span", 28);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 57);
    \u0275\u0275element(3, "path", 58)(4, "path", 59);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "div")(6, "div", 33);
    \u0275\u0275text(7, "Sandbox Mode active \xB7 No credits charged");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 34);
    \u0275\u0275text(9, " Live requests from documentation return sandbox fixtures without consuming production credits. ");
    \u0275\u0275elementEnd()()();
  }
}
function DocsConnectComponent_Conditional_31_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "span", 28);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 57);
    \u0275\u0275element(3, "path", 60);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div")(5, "div", 33);
    \u0275\u0275text(6, "Live API billing applies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 34);
    \u0275\u0275text(8, " Requests executed from docs may consume credits unless Sandbox Mode is enabled in Smart-Agent. ");
    \u0275\u0275elementEnd()()();
  }
}
function DocsConnectComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 18)(1, "div", 42)(2, "div", 43)(3, "div", 44);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 45)(6, "div", 46);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 47);
    \u0275\u0275text(9, "Signed in via Smart-Agent");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "span", 48);
    \u0275\u0275element(11, "span", 49);
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "dl", 50)(15, "div", 51)(16, "dt");
    \u0275\u0275text(17, "Verified origin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "dd", 52);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(19, "svg", 53);
    \u0275\u0275element(20, "path", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(21, "code");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 51)(24, "dt");
    \u0275\u0275text(25, "Token storage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "dd");
    \u0275\u0275text(27, "In-memory only");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 51)(29, "dt");
    \u0275\u0275text(30, "Lifetime");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "dd");
    \u0275\u0275text(32, "Cleared on tab close or reload");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(33, DocsConnectComponent_Conditional_31_Conditional_33_Template, 10, 0, "div", 55)(34, DocsConnectComponent_Conditional_31_Conditional_34_Template, 9, 0, "div", 37);
    \u0275\u0275elementStart(35, "div", 35)(36, "button", 56);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_31_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.authorizeAndConnect());
    });
    \u0275\u0275elementStart(37, "span");
    \u0275\u0275text(38, "Authorize & Connect");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(39, "svg", 39);
    \u0275\u0275element(40, "path", 40)(41, "path", 41);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(42, "button", 36);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_31_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(43, " Cancel ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.accountInitials());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.accountEmail() || "Active Verifik session");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("env-pill--sandbox", ctx_r0.sandboxMode())("env-pill--live", !ctx_r0.sandboxMode());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.sandboxMode() ? "Sandbox" : "Live");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.targetOrigin());
    \u0275\u0275advance(11);
    \u0275\u0275conditional(ctx_r0.sandboxMode() ? 33 : 34);
  }
}
function DocsConnectComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 18)(1, "div", 55)(2, "span", 28);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 29);
    \u0275\u0275element(4, "path", 58)(5, "path", 59);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(6, "div")(7, "div", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 34);
    \u0275\u0275text(10, "Your session has been shared securely. You can close this window.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 35)(12, "button", 36);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_32_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(13, " Close Window ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("Connected to ", ctx_r0.targetOrigin(), "");
  }
}
function DocsConnectComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 18)(1, "div", 37)(2, "span", 28);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 29);
    \u0275\u0275element(4, "circle", 30)(5, "line", 31)(6, "line", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "div")(8, "div", 33);
    \u0275\u0275text(9, "Popup opener unavailable");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 34);
    \u0275\u0275text(11, " This page was opened directly without a parent Docs window. Copy your active JWT below and paste it into the Live API bar on Verifik Docs. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 35)(13, "button", 56);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_33_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyFallbackToken());
    });
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 36);
    \u0275\u0275listener("click", function DocsConnectComponent_Conditional_33_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancel());
    });
    \u0275\u0275text(17, " Close ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275textInterpolate(ctx_r0.copied() ? "Token Copied!" : "Copy Session JWT");
  }
}
var DocsConnectComponent = class _DocsConnectComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._sessionService = inject(SessionService);
    this._authService = inject(AuthService);
    this._accountEnv = inject(AccountEnvironmentService);
    this._matDialog = inject(MatDialog);
    this.viewState = signal("consent");
    this.errorMessage = signal("");
    this.targetOrigin = signal("");
    this.stateNonce = signal("");
    this.accountEmail = signal(null);
    this.activeToken = signal("");
    this.sandboxMode = signal(false);
    this.copied = signal(false);
    this.openingAuth = signal(false);
    this.targetHostname = computed(() => {
      const raw = this.targetOrigin();
      if (!raw)
        return "docs.verifik.co";
      try {
        return new URL(raw).host || "docs.verifik.co";
      } catch {
        return "docs.verifik.co";
      }
    });
    this.accountInitials = computed(() => {
      const email = this.accountEmail();
      if (!email)
        return "VK";
      const localPart = email.split("@")[0] || "";
      const tokens = localPart.split(/[._-]+/).filter(Boolean);
      if (tokens.length >= 2) {
        return (tokens[0][0] + tokens[1][0]).toUpperCase();
      }
      return (localPart.slice(0, 2) || "VK").toUpperCase();
    });
  }
  ngOnInit() {
    try {
      if (typeof window !== "undefined" && window.self !== window.top) {
        this.viewState.set("invalid");
        this.errorMessage.set("Security block: Verifik Docs authentication cannot run inside an embedded frame.");
        return;
      }
    } catch {
      this.viewState.set("invalid");
      this.errorMessage.set("Security block: Verifik Docs authentication cannot run inside an embedded frame.");
      return;
    }
    const params = this._route.snapshot.queryParamMap;
    const validation = validateDocsConnectParams(params.get("origin"), params.get("state"));
    if (validation.ok === false) {
      this.viewState.set("invalid");
      const reason = "reason" in validation ? validation.reason : "untrusted_origin";
      this.errorMessage.set(this._describeValidationError(reason));
      return;
    }
    if ("origin" in validation) {
      this.targetOrigin.set(validation.origin);
      this.stateNonce.set(validation.state);
    }
    this._syncSessionState();
  }
  openSignIn() {
    if (this.openingAuth()) {
      return;
    }
    this.openingAuth.set(true);
    void import("./chunk-UA2QBMYI.js").then(({ AuthModalComponent }) => {
      const dialogRef = this._matDialog.open(AuthModalComponent, {
        id: "verifik-docs-connect-auth-modal",
        panelClass: "auth-modal-dialog",
        width: "400px",
        maxWidth: "100vw"
      });
      dialogRef.afterClosed().subscribe(() => {
        this.openingAuth.set(false);
        this._syncSessionState();
      });
    }).catch(() => {
      this.openingAuth.set(false);
    });
  }
  authorizeAndConnect() {
    const token = this._authService.accessToken?.trim() || this.activeToken().trim();
    const origin = this.targetOrigin();
    const state = this.stateNonce();
    if (!token || !this._sessionService.isTokenValid()) {
      this.viewState.set("sign_in");
      return;
    }
    const payload = buildDocsAuthPayload({
      state,
      token,
      email: this.accountEmail()
    });
    const delivered = deliverDocsAuthMessage(window.opener, origin, payload);
    if (delivered) {
      this.viewState.set("connected");
      window.setTimeout(() => {
        try {
          window.close();
        } catch {
        }
      }, 450);
      return;
    }
    this.activeToken.set(token);
    this.viewState.set("fallback_copy");
  }
  cancel() {
    try {
      window.close();
    } catch {
    }
  }
  copyFallbackToken() {
    const token = this.activeToken();
    if (!token || !navigator.clipboard) {
      return;
    }
    void navigator.clipboard.writeText(token).then(() => {
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2e3);
    });
  }
  _syncSessionState() {
    const isValid = this._sessionService.isTokenValid();
    const token = this._authService.accessToken?.trim() || "";
    if (!isValid || !token) {
      this.activeToken.set("");
      this.accountEmail.set(null);
      this.viewState.set("sign_in");
      return;
    }
    this.activeToken.set(token);
    this.accountEmail.set(extractAccountEmail(localStorage.getItem("verifik_account"), localStorage.getItem("user"), token));
    this.sandboxMode.set(this._readSandboxMode());
    this.viewState.set("consent");
  }
  _readSandboxMode() {
    const snapshot = this._accountEnv.accountSnapshot();
    if (snapshot && typeof snapshot?.settings?.sandboxMode === "boolean") {
      return snapshot.settings.sandboxMode === true;
    }
    try {
      const raw = localStorage.getItem("verifik_account");
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed?.settings?.sandboxMode === true;
      }
    } catch {
    }
    return false;
  }
  _describeValidationError(reason) {
    switch (reason) {
      case "missing_origin":
        return "Missing target origin parameter. Please start the connection from Verifik Docs.";
      case "untrusted_origin":
        return "Security block: the requested target origin is not on Verifik Docs allowlist.";
      case "missing_state":
        return "Missing security state nonce. Please restart the connection from Verifik Docs.";
      case "invalid_state":
        return "Invalid security state nonce format. Please restart the connection from Verifik Docs.";
    }
  }
  static {
    this.\u0275fac = function DocsConnectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocsConnectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocsConnectComponent, selectors: [["app-docs-connect"]], decls: 39, vars: 10, consts: [[1, "docs-connect-shell"], ["role", "main", 1, "docs-connect-card"], [1, "docs-connect-header"], ["aria-hidden", "true", 1, "handshake-bridge"], [1, "bridge-node"], [1, "bridge-mark", "bridge-mark--brand"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#ffffff", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M4 6l8 14L20 6"], [1, "bridge-label"], [1, "bridge-link"], [1, "bridge-line"], [1, "bridge-lock"], ["width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.3", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "bridge-mark", "bridge-mark--docs"], ["width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"], [1, "bridge-label", "bridge-label--mono"], [1, "header-copy"], [1, "docs-connect-body"], [1, "docs-connect-footer"], ["width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "M18 6 6 18"], ["d", "m6 6 12 12"], ["width", "18", "height", "11", "x", "3", "y", "11", "rx", "2", "ry", "2"], ["d", "M7 11V7a5 5 0 0 1 10 0v4"], [1, "inline-host"], ["role", "alert", 1, "notice", "notice--danger"], ["aria-hidden", "true", 1, "notice-icon"], ["width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "12", "x2", "12", "y1", "8", "y2", "12"], ["x1", "12", "x2", "12.01", "y1", "16", "y2", "16"], [1, "notice-title"], [1, "notice-desc"], [1, "actions"], ["type", "button", 1, "btn", "btn--secondary", 3, "click"], [1, "notice", "notice--live"], ["type", "button", 1, "btn", "btn--primary", 3, "click", "disabled"], ["width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["d", "M5 12h14"], ["d", "m12 5 7 7-7 7"], [1, "identity-row"], [1, "identity-left"], ["aria-hidden", "true", 1, "identity-avatar"], [1, "identity-meta"], [1, "identity-email"], [1, "identity-sub"], [1, "env-pill"], ["aria-hidden", "true", 1, "env-dot"], [1, "scope-list"], [1, "scope-row"], [1, "scope-origin"], ["width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.4", "aria-hidden", "true"], ["d", "M20 6 9 17l-5-5"], [1, "notice", "notice--sandbox"], ["type", "button", 1, "btn", "btn--primary", 3, "click"], ["width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2"], ["d", "M22 11.08V12a10 10 0 1 1-5.93-9.14"], ["d", "m9 11 3 3L22 4"], ["d", "M13 2 3 14h9l-1 8 10-12h-9l1-8z"]], template: function DocsConnectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "main", 1)(2, "header", 2)(3, "div", 3)(4, "div", 4)(5, "span", 5);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(6, "svg", 6);
        \u0275\u0275element(7, "path", 7);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(8, "span", 8);
        \u0275\u0275text(9, "Smart-Agent");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 9);
        \u0275\u0275element(11, "span", 10);
        \u0275\u0275elementStart(12, "span", 11);
        \u0275\u0275template(13, DocsConnectComponent_Conditional_13_Template, 3, 0, ":svg:svg", 12)(14, DocsConnectComponent_Conditional_14_Template, 3, 0, ":svg:svg", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275element(15, "span", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 4)(17, "span", 13);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(18, "svg", 14);
        \u0275\u0275element(19, "path", 15);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(20, "span", 16);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(22, "div", 17)(23, "h1");
        \u0275\u0275text(24, "Authorize Verifik Documentation");
        \u0275\u0275elementEnd();
        \u0275\u0275template(25, DocsConnectComponent_Conditional_25_Template, 5, 1, "p")(26, DocsConnectComponent_Conditional_26_Template, 5, 1, "p")(27, DocsConnectComponent_Conditional_27_Template, 5, 1, "p")(28, DocsConnectComponent_Conditional_28_Template, 2, 0, "p");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(29, DocsConnectComponent_Conditional_29_Template, 15, 1, "section", 18)(30, DocsConnectComponent_Conditional_30_Template, 22, 3, "section", 18)(31, DocsConnectComponent_Conditional_31_Template, 44, 9, "section", 18)(32, DocsConnectComponent_Conditional_32_Template, 14, 1, "section", 18)(33, DocsConnectComponent_Conditional_33_Template, 18, 1, "section", 18);
        \u0275\u0275elementStart(34, "footer", 19);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(35, "svg", 20);
        \u0275\u0275element(36, "path", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(37, "span");
        \u0275\u0275text(38, "Origin-locked handoff \xB7 Never saved to localStorage");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(12);
        \u0275\u0275classProp("bridge-lock--danger", ctx.viewState() === "invalid");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.viewState() === "invalid" ? 13 : 14);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.targetHostname());
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.viewState() === "consent" ? 25 : ctx.viewState() === "sign_in" ? 26 : ctx.viewState() === "connected" ? 27 : ctx.viewState() === "invalid" ? 28 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.viewState() === "invalid" ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.viewState() === "sign_in" ? 30 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.viewState() === "consent" ? 31 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.viewState() === "connected" ? 32 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.viewState() === "fallback_copy" ? 33 : -1);
      }
    }, dependencies: [CommonModule], styles: ['\n\n[_nghost-%COMP%] {\n  --dc-in-oklab: ;\n  --dc-canvas: #fafaf9;\n  --dc-canvas-dot: rgba(120, 113, 108, 0.14);\n  --dc-card: #ffffff;\n  --dc-card-subtle: #fafaf9;\n  --dc-border: #e7e5e4;\n  --dc-border-strong: #d6d3d1;\n  --dc-text: #1c1917;\n  --dc-text-secondary: #57534e;\n  --dc-text-muted: #78716c;\n  --dc-chip-bg: #f5f5f4;\n  --dc-btn-primary-bg: #1c1917;\n  --dc-btn-primary-hover: #0c0a09;\n  --dc-btn-primary-text: #ffffff;\n  --dc-btn-sec-bg: #ffffff;\n  --dc-btn-sec-hover: #f5f5f4;\n  --dc-btn-sec-text: #44403c;\n  --dc-emerald-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(16, 185, 129, 0.09),\n      rgba(20, 184, 166, 0.07));\n  --dc-emerald-border: rgba(16, 185, 129, 0.28);\n  --dc-emerald-text: #065f46;\n  --dc-emerald-sub: #047857;\n  --dc-live-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      #eef2ff 0%,\n      #e0f2fe 100%);\n  --dc-live-border: rgba(59, 130, 246, 0.28);\n  --dc-live-text: #1e3a8a;\n  --dc-live-sub: #1e40af;\n  --dc-live-dot: #2b3af0;\n  --dc-live-pill-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(43, 58, 240, 0.1),\n      rgba(14, 165, 233, 0.12));\n  --dc-danger-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      #fff1f2 0%,\n      #ffe4e6 100%);\n  --dc-danger-border: rgba(225, 29, 72, 0.28);\n  --dc-danger-text: #9f1239;\n  --dc-shadow: 0 2px 6px rgba(28, 25, 23, 0.04), 0 18px 42px -14px rgba(28, 25, 23, 0.12);\n  display: block;\n}\n@supports (background: linear-gradient(in oklab, white, black)) {\n  [_nghost-%COMP%] {\n    --dc-in-oklab: in oklab;\n  }\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  --dc-canvas: #030712;\n  --dc-canvas-dot: rgba(148, 163, 184, 0.12);\n  --dc-card: #111827;\n  --dc-card-subtle: #0b1120;\n  --dc-border: #1f2937;\n  --dc-border-strong: #374151;\n  --dc-text: #f5f5f4;\n  --dc-text-secondary: #a8a29e;\n  --dc-text-muted: #9ca3af;\n  --dc-chip-bg: #1f2937;\n  --dc-btn-primary-bg: #fafaf9;\n  --dc-btn-primary-hover: #ffffff;\n  --dc-btn-primary-text: #0c0a09;\n  --dc-btn-sec-bg: #111827;\n  --dc-btn-sec-hover: #1f2937;\n  --dc-btn-sec-text: #d6d3d1;\n  --dc-emerald-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(16, 185, 129, 0.14),\n      rgba(20, 184, 166, 0.08));\n  --dc-emerald-border: rgba(16, 185, 129, 0.3);\n  --dc-emerald-text: #a7f3d0;\n  --dc-emerald-sub: #6ee7b7;\n  --dc-live-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(43, 58, 240, 0.22) 0%,\n      rgba(14, 165, 233, 0.16) 100%);\n  --dc-live-border: rgba(96, 165, 250, 0.32);\n  --dc-live-text: #e0f2fe;\n  --dc-live-sub: #bfdbfe;\n  --dc-live-dot: #60a5fa;\n  --dc-live-pill-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(59, 130, 246, 0.2),\n      rgba(14, 165, 233, 0.18));\n  --dc-danger-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(225, 29, 72, 0.16),\n      rgba(244, 63, 94, 0.1));\n  --dc-danger-border: rgba(251, 113, 133, 0.32);\n  --dc-danger-text: #fecdd3;\n  --dc-shadow:\n    0 4px 12px rgba(0, 0, 0, 0.35),\n    0 24px 56px -16px rgba(0, 0, 0, 0.65),\n    0 0 0 1px rgba(255, 255, 255, 0.04);\n}\n.docs-connect-shell[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n  background-color: var(--dc-canvas);\n  background-image: radial-gradient(var(--dc-canvas-dot) 1px, transparent 1px);\n  background-size: 20px 20px;\n  color: var(--dc-text);\n  font-family:\n    "Inter var",\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Inter,\n    Roboto,\n    sans-serif;\n}\n.docs-connect-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  background: var(--dc-card);\n  border: 1px solid var(--dc-border);\n  border-radius: 16px;\n  box-shadow: var(--dc-shadow);\n  overflow: hidden;\n}\n.docs-connect-header[_ngcontent-%COMP%] {\n  padding: 1.5rem 1.5rem 1.25rem;\n  border-bottom: 1px solid var(--dc-border);\n}\n.handshake-bridge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.65rem;\n  margin-bottom: 1.15rem;\n}\n.bridge-node[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.32rem 0.62rem;\n  border-radius: 12px;\n  background: var(--dc-card-subtle);\n  border: 1px solid var(--dc-border);\n}\n.bridge-mark[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.bridge-mark--brand[_ngcontent-%COMP%] {\n  background: #2b3af0;\n}\n.bridge-mark--docs[_ngcontent-%COMP%] {\n  background: var(--dc-chip-bg);\n  color: var(--dc-text);\n}\n.bridge-label[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: var(--dc-text);\n}\n.bridge-label--mono[_ngcontent-%COMP%] {\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    monospace;\n}\n.bridge-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n}\n.bridge-line[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 1px;\n  background: var(--dc-border-strong);\n}\n.bridge-lock[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 999px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--dc-emerald-bg);\n  border: 1px solid var(--dc-emerald-border);\n  color: var(--dc-emerald-sub);\n}\n.bridge-lock--danger[_ngcontent-%COMP%] {\n  background: var(--dc-danger-bg);\n  border-color: var(--dc-danger-border);\n  color: var(--dc-danger-text);\n}\n.header-copy[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.header-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: var(--dc-text);\n}\n.header-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  color: var(--dc-text-secondary);\n}\n.inline-host[_ngcontent-%COMP%] {\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    monospace;\n  font-size: 0.76rem;\n  font-weight: 600;\n  color: var(--dc-text);\n}\n.docs-connect-body[_ngcontent-%COMP%] {\n  padding: 1.4rem 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.95rem;\n}\n.identity-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.8rem 0.9rem;\n  border-radius: 12px;\n  background: var(--dc-card-subtle);\n  border: 1px solid var(--dc-border);\n}\n.identity-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  min-width: 0;\n}\n.identity-avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 999px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: var(--dc-chip-bg);\n  border: 1px solid var(--dc-border-strong);\n  color: var(--dc-text);\n  font-size: 0.75rem;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\n.identity-meta[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.identity-email[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--dc-text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.identity-sub[_ngcontent-%COMP%] {\n  font-size: 0.74rem;\n  color: var(--dc-text-muted);\n  margin-top: 0.1rem;\n}\n.env-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.38rem;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.74rem;\n  font-weight: 600;\n  flex-shrink: 0;\n}\n.env-pill--live[_ngcontent-%COMP%] {\n  background: var(--dc-live-pill-bg);\n  border: 1px solid var(--dc-live-border);\n  color: var(--dc-live-text);\n}\n.env-pill--live[_ngcontent-%COMP%]   .env-dot[_ngcontent-%COMP%] {\n  background: var(--dc-live-dot);\n}\n.env-pill--sandbox[_ngcontent-%COMP%] {\n  background: var(--dc-emerald-bg);\n  border: 1px solid var(--dc-emerald-border);\n  color: var(--dc-emerald-text);\n}\n.env-pill--sandbox[_ngcontent-%COMP%]   .env-dot[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.env-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.scope-list[_ngcontent-%COMP%] {\n  margin: 0;\n  border-radius: 12px;\n  border: 1px solid var(--dc-border);\n  background: var(--dc-card-subtle);\n  overflow: hidden;\n}\n.scope-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.62rem 0.9rem;\n  font-size: 0.76rem;\n}\n.scope-row[_ngcontent-%COMP%]:not(:last-child) {\n  border-bottom: 1px solid var(--dc-border);\n}\n.scope-row[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--dc-text-muted);\n  font-weight: 500;\n  flex-shrink: 0;\n}\n.scope-row[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--dc-text);\n  font-weight: 600;\n  text-align: right;\n  word-break: break-word;\n}\n.scope-origin[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n}\n.scope-origin[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  color: var(--dc-emerald-sub);\n  flex-shrink: 0;\n}\n.scope-origin[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    monospace;\n  font-size: 0.74rem;\n  font-weight: 600;\n}\n.notice[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.78rem 0.9rem;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  font-size: 0.76rem;\n  line-height: 1.5;\n}\n.notice-icon[_ngcontent-%COMP%] {\n  margin-top: 0.1rem;\n  flex-shrink: 0;\n  display: inline-flex;\n}\n.notice-title[_ngcontent-%COMP%] {\n  font-weight: 650;\n}\n.notice-desc[_ngcontent-%COMP%] {\n  margin: 0.15rem 0 0;\n  opacity: 0.92;\n}\n.notice--live[_ngcontent-%COMP%] {\n  background: var(--dc-live-bg);\n  border-color: var(--dc-live-border);\n  color: var(--dc-live-text);\n}\n.notice--live[_ngcontent-%COMP%]   .notice-desc[_ngcontent-%COMP%] {\n  color: var(--dc-live-sub);\n}\n.notice--sandbox[_ngcontent-%COMP%] {\n  background: var(--dc-emerald-bg);\n  border-color: var(--dc-emerald-border);\n  color: var(--dc-emerald-text);\n}\n.notice--sandbox[_ngcontent-%COMP%]   .notice-desc[_ngcontent-%COMP%] {\n  color: var(--dc-emerald-sub);\n}\n.notice--danger[_ngcontent-%COMP%] {\n  background: var(--dc-danger-bg);\n  border-color: var(--dc-danger-border);\n  color: var(--dc-danger-text);\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  margin-top: 0.15rem;\n}\n.btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 44px;\n  padding: 0 1rem;\n  border-radius: 12px;\n  font-size: 0.85rem;\n  font-weight: 650;\n  cursor: pointer;\n  border: 1px solid transparent;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  transition:\n    background-color 140ms ease,\n    border-color 140ms ease,\n    opacity 140ms ease;\n}\n.btn--primary[_ngcontent-%COMP%] {\n  background: var(--dc-btn-primary-bg);\n  color: var(--dc-btn-primary-text);\n}\n.btn--primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--dc-btn-primary-hover);\n}\n.btn--primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: wait;\n}\n.btn--secondary[_ngcontent-%COMP%] {\n  height: 40px;\n  font-size: 0.8rem;\n  font-weight: 550;\n  background: var(--dc-btn-sec-bg);\n  border-color: var(--dc-border-strong);\n  color: var(--dc-btn-sec-text);\n}\n.btn--secondary[_ngcontent-%COMP%]:hover {\n  background: var(--dc-btn-sec-hover);\n}\n.docs-connect-footer[_ngcontent-%COMP%] {\n  padding: 0.72rem 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  background: var(--dc-card-subtle);\n  border-top: 1px solid var(--dc-border);\n  color: var(--dc-text-muted);\n  font-size: 0.74rem;\n}\n/*# sourceMappingURL=docs-connect.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocsConnectComponent, [{
    type: Component,
    args: [{ selector: "app-docs-connect", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="docs-connect-shell">
    <main class="docs-connect-card" role="main">
        <header class="docs-connect-header">
            <div class="handshake-bridge" aria-hidden="true">
                <div class="bridge-node">
                    <span class="bridge-mark bridge-mark--brand">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 6l8 14L20 6" />
                        </svg>
                    </span>
                    <span class="bridge-label">Smart-Agent</span>
                </div>

                <div class="bridge-link">
                    <span class="bridge-line"></span>
                    <span class="bridge-lock" [class.bridge-lock--danger]="viewState() === 'invalid'">
                        @if (viewState() === 'invalid') {
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        } @else {
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                        }
                    </span>
                    <span class="bridge-line"></span>
                </div>

                <div class="bridge-node">
                    <span class="bridge-mark bridge-mark--docs">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                    </span>
                    <span class="bridge-label bridge-label--mono">{{ targetHostname() }}</span>
                </div>
            </div>

            <div class="header-copy">
                <h1>Authorize Verifik Documentation</h1>
                @if (viewState() === 'consent') {
                    <p>
                        Share your active session with
                        <code class="inline-host">{{ targetHostname() }}</code>
                        to run live API requests and interactive demos.
                    </p>
                } @else if (viewState() === 'sign_in') {
                    <p>
                        Sign in to your Verifik Smart-Agent account to authorize
                        <code class="inline-host">{{ targetHostname() }}</code>.
                    </p>
                } @else if (viewState() === 'connected') {
                    <p>
                        Your session is now connected to
                        <code class="inline-host">{{ targetHostname() }}</code>.
                    </p>
                } @else if (viewState() === 'invalid') {
                    <p>
                        Only official Verifik Documentation origins may request a session handoff.
                    </p>
                }
            </div>
        </header>

        @if (viewState() === 'invalid') {
            <section class="docs-connect-body">
                <div class="notice notice--danger" role="alert">
                    <span class="notice-icon" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" x2="12" y1="8" y2="12" />
                            <line x1="12" x2="12.01" y1="16" y2="16" />
                        </svg>
                    </span>
                    <div>
                        <div class="notice-title">Connection blocked</div>
                        <p class="notice-desc">{{ errorMessage() }}</p>
                    </div>
                </div>
                <div class="actions">
                    <button type="button" class="btn btn--secondary" (click)="cancel()">
                        Close Window
                    </button>
                </div>
            </section>
        }

        @if (viewState() === 'sign_in') {
            <section class="docs-connect-body">
                <div class="notice notice--live">
                    <span class="notice-icon" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                    </span>
                    <div>
                        <div class="notice-title">Sign in required</div>
                        <p class="notice-desc">
                            Authenticate with Smart-Agent once to review and approve access for
                            <code>{{ targetOrigin() }}</code>.
                        </p>
                    </div>
                </div>
                <div class="actions">
                    <button
                        type="button"
                        class="btn btn--primary"
                        [disabled]="openingAuth()"
                        (click)="openSignIn()"
                    >
                        <span>{{ openingAuth() ? 'Opening Sign In\u2026' : 'Sign in to Verifik' }}</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </button>
                    <button type="button" class="btn btn--secondary" (click)="cancel()">
                        Cancel
                    </button>
                </div>
            </section>
        }

        @if (viewState() === 'consent') {
            <section class="docs-connect-body">
                <div class="identity-row">
                    <div class="identity-left">
                        <div class="identity-avatar" aria-hidden="true">{{ accountInitials() }}</div>
                        <div class="identity-meta">
                            <div class="identity-email">{{ accountEmail() || 'Active Verifik session' }}</div>
                            <div class="identity-sub">Signed in via Smart-Agent</div>
                        </div>
                    </div>
                    <span class="env-pill" [class.env-pill--sandbox]="sandboxMode()" [class.env-pill--live]="!sandboxMode()">
                        <span class="env-dot" aria-hidden="true"></span>
                        <span>{{ sandboxMode() ? 'Sandbox' : 'Live' }}</span>
                    </span>
                </div>

                <dl class="scope-list">
                    <div class="scope-row">
                        <dt>Verified origin</dt>
                        <dd class="scope-origin">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                                <path d="M20 6 9 17l-5-5" />
                            </svg>
                            <code>{{ targetOrigin() }}</code>
                        </dd>
                    </div>
                    <div class="scope-row">
                        <dt>Token storage</dt>
                        <dd>In-memory only</dd>
                    </div>
                    <div class="scope-row">
                        <dt>Lifetime</dt>
                        <dd>Cleared on tab close or reload</dd>
                    </div>
                </dl>

                @if (sandboxMode()) {
                    <div class="notice notice--sandbox">
                        <span class="notice-icon" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <path d="m9 11 3 3L22 4" />
                            </svg>
                        </span>
                        <div>
                            <div class="notice-title">Sandbox Mode active \xB7 No credits charged</div>
                            <p class="notice-desc">
                                Live requests from documentation return sandbox fixtures without consuming production credits.
                            </p>
                        </div>
                    </div>
                } @else {
                    <div class="notice notice--live">
                        <span class="notice-icon" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                            </svg>
                        </span>
                        <div>
                            <div class="notice-title">Live API billing applies</div>
                            <p class="notice-desc">
                                Requests executed from docs may consume credits unless Sandbox Mode is enabled in Smart-Agent.
                            </p>
                        </div>
                    </div>
                }

                <div class="actions">
                    <button type="button" class="btn btn--primary" (click)="authorizeAndConnect()">
                        <span>Authorize &amp; Connect</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </button>
                    <button type="button" class="btn btn--secondary" (click)="cancel()">
                        Cancel
                    </button>
                </div>
            </section>
        }

        @if (viewState() === 'connected') {
            <section class="docs-connect-body">
                <div class="notice notice--sandbox">
                    <span class="notice-icon" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <path d="m9 11 3 3L22 4" />
                        </svg>
                    </span>
                    <div>
                        <div class="notice-title">Connected to {{ targetOrigin() }}</div>
                        <p class="notice-desc">Your session has been shared securely. You can close this window.</p>
                    </div>
                </div>
                <div class="actions">
                    <button type="button" class="btn btn--secondary" (click)="cancel()">
                        Close Window
                    </button>
                </div>
            </section>
        }

        @if (viewState() === 'fallback_copy') {
            <section class="docs-connect-body">
                <div class="notice notice--live">
                    <span class="notice-icon" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" x2="12" y1="8" y2="12" />
                            <line x1="12" x2="12.01" y1="16" y2="16" />
                        </svg>
                    </span>
                    <div>
                        <div class="notice-title">Popup opener unavailable</div>
                        <p class="notice-desc">
                            This page was opened directly without a parent Docs window. Copy your active
                            JWT below and paste it into the Live API bar on Verifik Docs.
                        </p>
                    </div>
                </div>
                <div class="actions">
                    <button type="button" class="btn btn--primary" (click)="copyFallbackToken()">
                        <span>{{ copied() ? 'Token Copied!' : 'Copy Session JWT' }}</span>
                    </button>
                    <button type="button" class="btn btn--secondary" (click)="cancel()">
                        Close
                    </button>
                </div>
            </section>
        }

        <footer class="docs-connect-footer">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span>Origin-locked handoff \xB7 Never saved to localStorage</span>
        </footer>
    </main>
</div>
`, styles: ['/* src/app/modules/auth/docs-connect/docs-connect.component.scss */\n:host {\n  --dc-in-oklab: ;\n  --dc-canvas: #fafaf9;\n  --dc-canvas-dot: rgba(120, 113, 108, 0.14);\n  --dc-card: #ffffff;\n  --dc-card-subtle: #fafaf9;\n  --dc-border: #e7e5e4;\n  --dc-border-strong: #d6d3d1;\n  --dc-text: #1c1917;\n  --dc-text-secondary: #57534e;\n  --dc-text-muted: #78716c;\n  --dc-chip-bg: #f5f5f4;\n  --dc-btn-primary-bg: #1c1917;\n  --dc-btn-primary-hover: #0c0a09;\n  --dc-btn-primary-text: #ffffff;\n  --dc-btn-sec-bg: #ffffff;\n  --dc-btn-sec-hover: #f5f5f4;\n  --dc-btn-sec-text: #44403c;\n  --dc-emerald-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(16, 185, 129, 0.09),\n      rgba(20, 184, 166, 0.07));\n  --dc-emerald-border: rgba(16, 185, 129, 0.28);\n  --dc-emerald-text: #065f46;\n  --dc-emerald-sub: #047857;\n  --dc-live-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      #eef2ff 0%,\n      #e0f2fe 100%);\n  --dc-live-border: rgba(59, 130, 246, 0.28);\n  --dc-live-text: #1e3a8a;\n  --dc-live-sub: #1e40af;\n  --dc-live-dot: #2b3af0;\n  --dc-live-pill-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(43, 58, 240, 0.1),\n      rgba(14, 165, 233, 0.12));\n  --dc-danger-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      #fff1f2 0%,\n      #ffe4e6 100%);\n  --dc-danger-border: rgba(225, 29, 72, 0.28);\n  --dc-danger-text: #9f1239;\n  --dc-shadow: 0 2px 6px rgba(28, 25, 23, 0.04), 0 18px 42px -14px rgba(28, 25, 23, 0.12);\n  display: block;\n}\n@supports (background: linear-gradient(in oklab, white, black)) {\n  :host {\n    --dc-in-oklab: in oklab;\n  }\n}\n:host-context(.dark) {\n  --dc-canvas: #030712;\n  --dc-canvas-dot: rgba(148, 163, 184, 0.12);\n  --dc-card: #111827;\n  --dc-card-subtle: #0b1120;\n  --dc-border: #1f2937;\n  --dc-border-strong: #374151;\n  --dc-text: #f5f5f4;\n  --dc-text-secondary: #a8a29e;\n  --dc-text-muted: #9ca3af;\n  --dc-chip-bg: #1f2937;\n  --dc-btn-primary-bg: #fafaf9;\n  --dc-btn-primary-hover: #ffffff;\n  --dc-btn-primary-text: #0c0a09;\n  --dc-btn-sec-bg: #111827;\n  --dc-btn-sec-hover: #1f2937;\n  --dc-btn-sec-text: #d6d3d1;\n  --dc-emerald-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(16, 185, 129, 0.14),\n      rgba(20, 184, 166, 0.08));\n  --dc-emerald-border: rgba(16, 185, 129, 0.3);\n  --dc-emerald-text: #a7f3d0;\n  --dc-emerald-sub: #6ee7b7;\n  --dc-live-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(43, 58, 240, 0.22) 0%,\n      rgba(14, 165, 233, 0.16) 100%);\n  --dc-live-border: rgba(96, 165, 250, 0.32);\n  --dc-live-text: #e0f2fe;\n  --dc-live-sub: #bfdbfe;\n  --dc-live-dot: #60a5fa;\n  --dc-live-pill-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(59, 130, 246, 0.2),\n      rgba(14, 165, 233, 0.18));\n  --dc-danger-bg:\n    linear-gradient(\n      135deg var(--dc-in-oklab),\n      rgba(225, 29, 72, 0.16),\n      rgba(244, 63, 94, 0.1));\n  --dc-danger-border: rgba(251, 113, 133, 0.32);\n  --dc-danger-text: #fecdd3;\n  --dc-shadow:\n    0 4px 12px rgba(0, 0, 0, 0.35),\n    0 24px 56px -16px rgba(0, 0, 0, 0.65),\n    0 0 0 1px rgba(255, 255, 255, 0.04);\n}\n.docs-connect-shell {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n  background-color: var(--dc-canvas);\n  background-image: radial-gradient(var(--dc-canvas-dot) 1px, transparent 1px);\n  background-size: 20px 20px;\n  color: var(--dc-text);\n  font-family:\n    "Inter var",\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Inter,\n    Roboto,\n    sans-serif;\n}\n.docs-connect-card {\n  width: 100%;\n  max-width: 440px;\n  background: var(--dc-card);\n  border: 1px solid var(--dc-border);\n  border-radius: 16px;\n  box-shadow: var(--dc-shadow);\n  overflow: hidden;\n}\n.docs-connect-header {\n  padding: 1.5rem 1.5rem 1.25rem;\n  border-bottom: 1px solid var(--dc-border);\n}\n.handshake-bridge {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.65rem;\n  margin-bottom: 1.15rem;\n}\n.bridge-node {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  padding: 0.32rem 0.62rem;\n  border-radius: 12px;\n  background: var(--dc-card-subtle);\n  border: 1px solid var(--dc-border);\n}\n.bridge-mark {\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.bridge-mark--brand {\n  background: #2b3af0;\n}\n.bridge-mark--docs {\n  background: var(--dc-chip-bg);\n  color: var(--dc-text);\n}\n.bridge-label {\n  font-size: 0.76rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: var(--dc-text);\n}\n.bridge-label--mono {\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    monospace;\n}\n.bridge-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n}\n.bridge-line {\n  width: 14px;\n  height: 1px;\n  background: var(--dc-border-strong);\n}\n.bridge-lock {\n  width: 24px;\n  height: 24px;\n  border-radius: 999px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--dc-emerald-bg);\n  border: 1px solid var(--dc-emerald-border);\n  color: var(--dc-emerald-sub);\n}\n.bridge-lock--danger {\n  background: var(--dc-danger-bg);\n  border-color: var(--dc-danger-border);\n  color: var(--dc-danger-text);\n}\n.header-copy {\n  text-align: center;\n}\n.header-copy h1 {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: var(--dc-text);\n}\n.header-copy p {\n  margin: 0.4rem 0 0;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  color: var(--dc-text-secondary);\n}\n.inline-host {\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    monospace;\n  font-size: 0.76rem;\n  font-weight: 600;\n  color: var(--dc-text);\n}\n.docs-connect-body {\n  padding: 1.4rem 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.95rem;\n}\n.identity-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.8rem 0.9rem;\n  border-radius: 12px;\n  background: var(--dc-card-subtle);\n  border: 1px solid var(--dc-border);\n}\n.identity-left {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  min-width: 0;\n}\n.identity-avatar {\n  width: 36px;\n  height: 36px;\n  border-radius: 999px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: var(--dc-chip-bg);\n  border: 1px solid var(--dc-border-strong);\n  color: var(--dc-text);\n  font-size: 0.75rem;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n}\n.identity-meta {\n  min-width: 0;\n}\n.identity-email {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--dc-text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.identity-sub {\n  font-size: 0.74rem;\n  color: var(--dc-text-muted);\n  margin-top: 0.1rem;\n}\n.env-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.38rem;\n  padding: 0.25rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.74rem;\n  font-weight: 600;\n  flex-shrink: 0;\n}\n.env-pill--live {\n  background: var(--dc-live-pill-bg);\n  border: 1px solid var(--dc-live-border);\n  color: var(--dc-live-text);\n}\n.env-pill--live .env-dot {\n  background: var(--dc-live-dot);\n}\n.env-pill--sandbox {\n  background: var(--dc-emerald-bg);\n  border: 1px solid var(--dc-emerald-border);\n  color: var(--dc-emerald-text);\n}\n.env-pill--sandbox .env-dot {\n  background: #10b981;\n}\n.env-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.scope-list {\n  margin: 0;\n  border-radius: 12px;\n  border: 1px solid var(--dc-border);\n  background: var(--dc-card-subtle);\n  overflow: hidden;\n}\n.scope-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.62rem 0.9rem;\n  font-size: 0.76rem;\n}\n.scope-row:not(:last-child) {\n  border-bottom: 1px solid var(--dc-border);\n}\n.scope-row dt {\n  margin: 0;\n  color: var(--dc-text-muted);\n  font-weight: 500;\n  flex-shrink: 0;\n}\n.scope-row dd {\n  margin: 0;\n  color: var(--dc-text);\n  font-weight: 600;\n  text-align: right;\n  word-break: break-word;\n}\n.scope-origin {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n}\n.scope-origin svg {\n  color: var(--dc-emerald-sub);\n  flex-shrink: 0;\n}\n.scope-origin code {\n  font-family:\n    "IBM Plex Mono",\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    monospace;\n  font-size: 0.74rem;\n  font-weight: 600;\n}\n.notice {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.78rem 0.9rem;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  font-size: 0.76rem;\n  line-height: 1.5;\n}\n.notice-icon {\n  margin-top: 0.1rem;\n  flex-shrink: 0;\n  display: inline-flex;\n}\n.notice-title {\n  font-weight: 650;\n}\n.notice-desc {\n  margin: 0.15rem 0 0;\n  opacity: 0.92;\n}\n.notice--live {\n  background: var(--dc-live-bg);\n  border-color: var(--dc-live-border);\n  color: var(--dc-live-text);\n}\n.notice--live .notice-desc {\n  color: var(--dc-live-sub);\n}\n.notice--sandbox {\n  background: var(--dc-emerald-bg);\n  border-color: var(--dc-emerald-border);\n  color: var(--dc-emerald-text);\n}\n.notice--sandbox .notice-desc {\n  color: var(--dc-emerald-sub);\n}\n.notice--danger {\n  background: var(--dc-danger-bg);\n  border-color: var(--dc-danger-border);\n  color: var(--dc-danger-text);\n}\n.actions {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  margin-top: 0.15rem;\n}\n.btn {\n  width: 100%;\n  height: 44px;\n  padding: 0 1rem;\n  border-radius: 12px;\n  font-size: 0.85rem;\n  font-weight: 650;\n  cursor: pointer;\n  border: 1px solid transparent;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  transition:\n    background-color 140ms ease,\n    border-color 140ms ease,\n    opacity 140ms ease;\n}\n.btn--primary {\n  background: var(--dc-btn-primary-bg);\n  color: var(--dc-btn-primary-text);\n}\n.btn--primary:hover:not(:disabled) {\n  background: var(--dc-btn-primary-hover);\n}\n.btn--primary:disabled {\n  opacity: 0.6;\n  cursor: wait;\n}\n.btn--secondary {\n  height: 40px;\n  font-size: 0.8rem;\n  font-weight: 550;\n  background: var(--dc-btn-sec-bg);\n  border-color: var(--dc-border-strong);\n  color: var(--dc-btn-sec-text);\n}\n.btn--secondary:hover {\n  background: var(--dc-btn-sec-hover);\n}\n.docs-connect-footer {\n  padding: 0.72rem 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  background: var(--dc-card-subtle);\n  border-top: 1px solid var(--dc-border);\n  color: var(--dc-text-muted);\n  font-size: 0.74rem;\n}\n/*# sourceMappingURL=docs-connect.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocsConnectComponent, { className: "DocsConnectComponent", filePath: "src/app/modules/auth/docs-connect/docs-connect.component.ts", lineNumber: 25 });
})();
export {
  DocsConnectComponent
};
//# sourceMappingURL=chunk-XZIHXZEV.js.map
