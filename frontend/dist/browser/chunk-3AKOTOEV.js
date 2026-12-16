import {
  Clipboard
} from "./chunk-MBSBNVYK.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-6EMV4K5Y.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  UpperCasePipe,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/callback/smart-access-callback.component.ts
var _c0 = () => [];
var _forTrack0 = ($index, $item) => $item.label;
function SmartAccessCallbackComponent_Conditional_2_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const method_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", method_r2, " ");
  }
}
function SmartAccessCallbackComponent_Conditional_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 34);
    \u0275\u0275text(2, " Challenge ID ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.challengeId() || ((tmp_2_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_2_0.step_up_id), " ");
  }
}
function SmartAccessCallbackComponent_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 34);
    \u0275\u0275text(2, " Action Type ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (tmp_2_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_2_0.action_type, " ");
  }
}
function SmartAccessCallbackComponent_Conditional_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 34);
    \u0275\u0275text(2, " Action Hash ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (tmp_2_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_2_0.action_hash, " ");
  }
}
function SmartAccessCallbackComponent_Conditional_2_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "span", 36);
    \u0275\u0275text(2, " Decoded Step-Up JWT Preview ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "pre", 37);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.stepUpClaimsJson());
  }
}
function SmartAccessCallbackComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 2)(1, "div", 4)(2, "div")(3, "div", 21);
    \u0275\u0275text(4, " AAL2 Step-Up Verification ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 22);
    \u0275\u0275text(6, " Step-Up Proof Received ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 7);
    \u0275\u0275text(8, " Cryptographic ");
    \u0275\u0275elementStart(9, "code", 23);
    \u0275\u0275text(10, "verifik.step_up+jwt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " proof returned from the hosted step-up challenge. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 8)(13, "span", 24);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(16, SmartAccessCallbackComponent_Conditional_2_For_17_Template, 2, 1, "span", 25, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 26);
    \u0275\u0275template(19, SmartAccessCallbackComponent_Conditional_2_Conditional_19_Template, 5, 1, "div", 27)(20, SmartAccessCallbackComponent_Conditional_2_Conditional_20_Template, 5, 1, "div", 27)(21, SmartAccessCallbackComponent_Conditional_2_Conditional_21_Template, 5, 1, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 29)(23, "div", 30)(24, "span", 31);
    \u0275\u0275text(25, " Step-Up Proof JWT ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 32);
    \u0275\u0275listener("click", function SmartAccessCallbackComponent_Conditional_2_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.copyStepUpProof());
    });
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 33);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(30, SmartAccessCallbackComponent_Conditional_2_Conditional_30_Template, 5, 1, "div", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 7, ((tmp_1_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_1_0.acr) || "aal2"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(((tmp_2_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_2_0.amr) || \u0275\u0275pureFunction0(9, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.challengeId() || ((tmp_3_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_3_0.step_up_id) ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_4_0.action_type) ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_5_0 = ctx_r2.stepUpClaims()) == null ? null : tmp_5_0.action_hash) ? 21 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r2.copiedStepUp() ? "Copied Proof Token" : "Copy Step-Up Proof", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.stepUpProof(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.stepUpClaimsJson() ? 30 : -1);
  }
}
function SmartAccessCallbackComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1, " Error ");
    \u0275\u0275elementEnd();
  }
}
function SmartAccessCallbackComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1, " Authenticated ");
    \u0275\u0275elementEnd();
  }
}
function SmartAccessCallbackComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1, " Ready ");
    \u0275\u0275elementEnd();
  }
}
function SmartAccessCallbackComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1, " Sandbox Mode ");
    \u0275\u0275elementEnd();
  }
}
function SmartAccessCallbackComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1, " AAL2 / MFA Verified ");
    \u0275\u0275elementEnd();
  }
}
function SmartAccessCallbackComponent_Conditional_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errorDescription());
  }
}
function SmartAccessCallbackComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SmartAccessCallbackComponent_Conditional_18_Conditional_3_Template, 2, 1, "div", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.errorCode());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.errorDescription() ? 3 : -1);
  }
}
function SmartAccessCallbackComponent_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r4.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r4.value, " ");
  }
}
function SmartAccessCallbackComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275repeaterCreate(1, SmartAccessCallbackComponent_Conditional_19_For_2_Template, 5, 2, "div", 27, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.summaryRows());
  }
}
function SmartAccessCallbackComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1, " No token, OIDC authorization code, or step-up proof was supplied in the callback URL. ");
    \u0275\u0275elementEnd();
  }
}
function SmartAccessCallbackComponent_Conditional_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function SmartAccessCallbackComponent_Conditional_21_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.copyToken());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.copied() ? "Copied" : "Copy Token", " ");
  }
}
function SmartAccessCallbackComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 40)(2, "span", 31);
    \u0275\u0275text(3, " Decoded Claims Payload ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SmartAccessCallbackComponent_Conditional_21_Conditional_4_Template, 2, 1, "button", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "pre", 42);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.activeBearerToken() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.claimsJson());
  }
}
function SmartAccessCallbackComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 19);
    \u0275\u0275text(1, " Sign In Again ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("href", ctx_r2.signInAgainUrl(), \u0275\u0275sanitizeUrl);
  }
}
var SmartAccessCallbackComponent = class _SmartAccessCallbackComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._clipboard = inject(Clipboard);
    this.rawToken = signal("");
    this.stepUpProof = signal("");
    this.oidcCode = signal("");
    this.oidcState = signal("");
    this.challengeId = signal("");
    this.errorCode = signal("");
    this.errorDescription = signal("");
    this.claims = signal(null);
    this.claimsJson = signal("");
    this.stepUpClaims = signal(null);
    this.stepUpClaimsJson = signal("");
    this.copied = signal(false);
    this.copiedStepUp = signal(false);
    this.summaryRows = signal([]);
  }
  ngOnInit() {
    const qp = this._route.snapshot.queryParamMap;
    const token = (qp.get("token") || "").trim();
    const proof = (qp.get("step_up_proof") || "").trim();
    const code = (qp.get("code") || "").trim();
    const state = (qp.get("state") || "").trim();
    const challengeId = (qp.get("challenge_id") || "").trim();
    const error = (qp.get("error") || "").trim();
    const errorDesc = (qp.get("error_description") || "").trim();
    const flowType = (qp.get("type") || "").trim();
    this.rawToken.set(token);
    this.stepUpProof.set(proof);
    this.oidcCode.set(code);
    this.oidcState.set(state);
    this.challengeId.set(challengeId);
    this.errorCode.set(error);
    this.errorDescription.set(errorDesc);
    const decodedStepUp = this._decodeJwtPayload(proof);
    this.stepUpClaims.set(decodedStepUp);
    if (decodedStepUp) {
      this.stepUpClaimsJson.set(JSON.stringify(decodedStepUp, null, 2));
    }
    const decoded = this._decodeJwtPayload(token || proof);
    this.claims.set(decoded);
    if (decoded) {
      this.claimsJson.set(JSON.stringify(decoded, null, 2));
    }
    const rows = [];
    if (flowType)
      rows.push({ label: "type", value: flowType });
    if (decoded?.email)
      rows.push({ label: "email", value: String(decoded.email) });
    if (decoded?.phone)
      rows.push({ label: "phone", value: String(decoded.phone) });
    if (decoded?.sub)
      rows.push({ label: "sub", value: String(decoded.sub) });
    if (decoded?.accessMode || decoded?.accessType) {
      rows.push({
        label: "accessMode / accessType",
        value: `${decoded.accessMode || "-"} / ${decoded.accessType || "-"}`
      });
    }
    if (decoded?.acr)
      rows.push({ label: "acr", value: String(decoded.acr) });
    if (Array.isArray(decoded?.amr) && decoded.amr.length > 0) {
      rows.push({ label: "amr", value: decoded.amr.join(", ") });
    }
    if (decoded?.p)
      rows.push({ label: "project (p)", value: String(decoded.p) });
    if (decoded?.pf)
      rows.push({ label: "projectFlow (pf)", value: String(decoded.pf) });
    if (decoded?.sid)
      rows.push({ label: "session (sid)", value: String(decoded.sid) });
    if (typeof decoded?.exp === "number") {
      rows.push({ label: "exp", value: new Date(decoded.exp * 1e3).toISOString() });
    }
    if (code)
      rows.push({ label: "oidc code", value: code });
    if (state)
      rows.push({ label: "oidc state", value: state });
    if (challengeId)
      rows.push({ label: "challenge_id", value: challengeId });
    if (decoded?.action_type)
      rows.push({ label: "action_type", value: String(decoded.action_type) });
    if (decoded?.action_hash)
      rows.push({ label: "action_hash", value: String(decoded.action_hash) });
    this.summaryRows.set(rows);
    if (typeof window !== "undefined" && window.location.search && window.history?.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
    }
  }
  activeBearerToken() {
    return this.stepUpProof() || this.rawToken();
  }
  signInAgainUrl() {
    const projectId = this.claims()?.p || this.stepUpClaims()?.aud;
    if (!projectId)
      return "";
    const base = (environment.kycBaseUrl || "https://access.app").replace(/\/+$/, "");
    return `${base}/sign-in/${projectId}`;
  }
  projectDetailRoute() {
    const projectId = this.claims()?.p || this.stepUpClaims()?.aud;
    return projectId ? ["/smart-access/projects", String(projectId)] : ["/smart-access/projects"];
  }
  copyToken() {
    const value = this.activeBearerToken();
    if (!value)
      return;
    this._clipboard.copy(value);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2e3);
  }
  copyStepUpProof() {
    const value = this.stepUpProof();
    if (!value)
      return;
    this._clipboard.copy(value);
    this.copiedStepUp.set(true);
    setTimeout(() => this.copiedStepUp.set(false), 2e3);
  }
  _decodeJwtPayload(token) {
    if (!token)
      return null;
    const parts = token.split(".");
    if (parts.length !== 3 || !parts[1])
      return null;
    try {
      const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
      const binary = atob(padded);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(json);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }
  static {
    this.\u0275fac = function SmartAccessCallbackComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartAccessCallbackComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartAccessCallbackComponent, selectors: [["smart-access-callback"]], decls: 26, vars: 10, consts: [[1, "min-h-screen", "bg-slate-50", "px-4", "py-10", "text-slate-900", "dark:bg-slate-950", "dark:text-slate-100"], [1, "mx-auto", "max-w-3xl", "space-y-6"], ["aria-labelledby", "stepup-proof-heading", 1, "rounded-2xl", "border", "border-emerald-200", "bg-white", "p-6", "shadow-sm", "dark:border-emerald-800/70", "dark:bg-slate-900"], [1, "rounded-2xl", "border", "border-slate-200", "bg-white", "p-6", "shadow-sm", "dark:border-slate-800", "dark:bg-slate-900"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-indigo-200", "bg-indigo-50", "px-3", "py-1", "text-xs", "font-semibold", "text-indigo-700", "dark:border-indigo-800", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "mt-3", "text-2xl", "font-semibold", "tracking-tight", "text-slate-900", "dark:text-white"], [1, "mt-1", "text-sm", "text-slate-600", "dark:text-slate-300"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded-full", "border", "border-rose-200", "bg-rose-50", "px-3", "py-1", "text-xs", "font-semibold", "text-rose-700", "dark:border-rose-800", "dark:bg-rose-950/60", "dark:text-rose-300"], [1, "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-semibold", "text-emerald-700", "dark:border-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "rounded-full", "border", "border-amber-200", "bg-amber-50", "px-3", "py-1", "text-xs", "font-semibold", "text-amber-700", "dark:border-amber-800", "dark:bg-amber-950/60", "dark:text-amber-300"], [1, "rounded-full", "border", "border-amber-200", "bg-amber-50", "px-3", "py-1", "text-xs", "font-semibold", "text-amber-800", "dark:border-amber-800", "dark:bg-amber-950/60", "dark:text-amber-300"], [1, "rounded-full", "border", "border-sky-200", "bg-sky-50", "px-3", "py-1", "text-xs", "font-semibold", "text-sky-700", "dark:border-sky-800", "dark:bg-sky-950/60", "dark:text-sky-300"], [1, "mt-5", "rounded-xl", "border", "border-rose-200", "bg-rose-50", "p-4", "text-sm", "text-rose-800", "dark:border-rose-800", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "mt-6", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "mt-6", "rounded-xl", "border", "border-slate-200", "bg-slate-50", "px-4", "py-3", "text-sm", "text-slate-600", "dark:border-slate-800", "dark:bg-slate-950/60", "dark:text-slate-300"], [1, "mt-6"], [1, "mt-6", "flex", "flex-wrap", "items-center", "gap-3", "border-t", "border-slate-200", "pt-5", "dark:border-slate-800"], [1, "inline-flex", "items-center", "justify-center", "rounded-xl", "bg-indigo-600", "px-4", "py-2", "text-sm", "font-semibold", "text-white", "hover:bg-indigo-700", "transition-colors", 3, "href"], [1, "inline-flex", "items-center", "justify-center", "rounded-xl", "border", "border-slate-300", "bg-white", "px-4", "py-2", "text-sm", "font-medium", "text-slate-700", "transition-colors", "hover:bg-slate-100", "dark:border-slate-700", "dark:bg-slate-800", "dark:text-slate-200", "dark:hover:bg-slate-700", 3, "routerLink"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-semibold", "text-emerald-800", "dark:border-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], ["id", "stepup-proof-heading", 1, "mt-3", "text-xl", "font-semibold", "tracking-tight", "text-slate-900", "dark:text-white"], [1, "font-mono", "text-xs"], [1, "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-semibold", "text-emerald-800", "dark:border-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "rounded-full", "border", "border-sky-200", "bg-sky-50", "px-2.5", "py-1", "font-mono", "text-xs", "font-semibold", "text-sky-800", "dark:border-sky-800", "dark:bg-sky-950/60", "dark:text-sky-300"], [1, "mt-5", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "rounded-xl", "border", "border-slate-200", "bg-slate-50/70", "px-3.5", "py-2.5", "dark:border-slate-800", "dark:bg-slate-950/60"], [1, "rounded-xl", "border", "border-slate-200", "bg-slate-50/70", "px-3.5", "py-2.5", "sm:col-span-2", "dark:border-slate-800", "dark:bg-slate-950/60"], [1, "mt-5"], [1, "mb-2", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-slate-500", "dark:text-slate-400"], ["type", "button", 1, "rounded-lg", "border", "border-emerald-300", "bg-emerald-50", "px-3", "py-1.5", "text-xs", "font-semibold", "text-emerald-900", "transition-colors", "hover:bg-emerald-100", "dark:border-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-200", "dark:hover:bg-emerald-900/60", 3, "click"], [1, "break-all", "rounded-xl", "border", "border-slate-200", "bg-slate-100", "px-3.5", "py-2.5", "font-mono", "text-xs", "text-slate-800", "dark:border-slate-800", "dark:bg-slate-950", "dark:text-slate-200"], [1, "text-[11px]", "font-medium", "uppercase", "tracking-wide", "text-slate-500", "dark:text-slate-400"], [1, "mt-0.5", "break-all", "font-mono", "text-xs", "text-slate-900", "dark:text-slate-100"], [1, "mb-2", "block", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-slate-500", "dark:text-slate-400"], [1, "max-h-72", "overflow-auto", "rounded-xl", "border", "border-slate-200", "bg-slate-900", "p-4", "text-xs", "leading-relaxed", "text-slate-100", "dark:border-slate-800"], [1, "font-semibold"], [1, "mt-1", "text-rose-700", "dark:text-rose-300"], [1, "mb-2", "flex", "items-center", "justify-between", "gap-2"], ["type", "button", 1, "rounded-lg", "border", "border-slate-300", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-slate-700", "transition-colors", "hover:bg-slate-100", "dark:border-slate-700", "dark:bg-slate-800", "dark:text-slate-200", "dark:hover:bg-slate-700"], [1, "max-h-80", "overflow-auto", "rounded-xl", "border", "border-slate-200", "bg-slate-900", "p-4", "text-xs", "leading-relaxed", "text-slate-100", "dark:border-slate-800"], ["type", "button", 1, "rounded-lg", "border", "border-slate-300", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-slate-700", "transition-colors", "hover:bg-slate-100", "dark:border-slate-700", "dark:bg-slate-800", "dark:text-slate-200", "dark:hover:bg-slate-700", 3, "click"]], template: function SmartAccessCallbackComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275template(2, SmartAccessCallbackComponent_Conditional_2_Template, 31, 10, "section", 2);
        \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "div")(6, "div", 5);
        \u0275\u0275text(7, " SmartAccess Test Callback ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "h1", 6);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p", 7);
        \u0275\u0275text(11, " Sandbox and preview landing page for customer SmartAccess projects. Inspects the incoming token without touching Verifik dashboard authentication. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 8);
        \u0275\u0275template(13, SmartAccessCallbackComponent_Conditional_13_Template, 2, 0, "span", 9)(14, SmartAccessCallbackComponent_Conditional_14_Template, 2, 0, "span", 10)(15, SmartAccessCallbackComponent_Conditional_15_Template, 2, 0, "span", 11)(16, SmartAccessCallbackComponent_Conditional_16_Template, 2, 0, "span", 12)(17, SmartAccessCallbackComponent_Conditional_17_Template, 2, 0, "span", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(18, SmartAccessCallbackComponent_Conditional_18_Template, 4, 2, "div", 14)(19, SmartAccessCallbackComponent_Conditional_19_Template, 3, 0, "div", 15)(20, SmartAccessCallbackComponent_Conditional_20_Template, 2, 0, "div", 16)(21, SmartAccessCallbackComponent_Conditional_21_Template, 7, 2, "div", 17);
        \u0275\u0275elementStart(22, "div", 18);
        \u0275\u0275template(23, SmartAccessCallbackComponent_Conditional_23_Template, 2, 1, "a", 19);
        \u0275\u0275elementStart(24, "a", 20);
        \u0275\u0275text(25, " Back to SmartAccess Project ");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        let tmp_3_0;
        let tmp_4_0;
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.stepUpProof() ? 2 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", ctx.errorCode() ? "Authentication Error" : "Customer Redirect Callback", " ");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.errorCode() ? 13 : ctx.rawToken() || ctx.oidcCode() || ctx.stepUpProof() ? 14 : 15);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(((tmp_3_0 = ctx.claims()) == null ? null : tmp_3_0.sandbox) || ((tmp_3_0 = ctx.stepUpClaims()) == null ? null : tmp_3_0.sandbox) ? 16 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(((tmp_4_0 = ctx.claims()) == null ? null : tmp_4_0.acr) === "aal2" || ((tmp_4_0 = ctx.claims()) == null ? null : tmp_4_0.mfaVerified) || ((tmp_4_0 = ctx.stepUpClaims()) == null ? null : tmp_4_0.acr) === "aal2" ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.errorCode() ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.summaryRows().length > 0 ? 19 : !ctx.errorCode() ? 20 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.claimsJson() ? 21 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.signInAgainUrl() ? 23 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", ctx.projectDetailRoute());
      }
    }, dependencies: [CommonModule, UpperCasePipe, RouterLink], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n}\n/*# sourceMappingURL=smart-access-callback.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartAccessCallbackComponent, [{
    type: Component,
    args: [{ selector: "smart-access-callback", standalone: true, imports: [CommonModule, RouterLink], template: `
        <div class="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <div class="mx-auto max-w-3xl space-y-6">
                @if (stepUpProof()) {
                    <section
                        aria-labelledby="stepup-proof-heading"
                        class="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm dark:border-emerald-800/70 dark:bg-slate-900"
                    >
                        <div class="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <div class="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                    AAL2 Step-Up Verification
                                </div>
                                <h2 id="stepup-proof-heading" class="mt-3 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                    Step-Up Proof Received
                                </h2>
                                <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                    Cryptographic <code class="font-mono text-xs">verifik.step_up+jwt</code> proof returned from the hosted step-up challenge.
                                </p>
                            </div>

                            <div class="flex flex-wrap items-center gap-2">
                                <span class="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                    {{ stepUpClaims()?.acr || 'aal2' | uppercase }}
                                </span>
                                @for (method of stepUpClaims()?.amr || []; track method) {
                                    <span class="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-xs font-semibold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                                        {{ method }}
                                    </span>
                                }
                            </div>
                        </div>

                        <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            @if (challengeId() || stepUpClaims()?.step_up_id) {
                                <div class="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                                    <div class="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                        Challenge ID
                                    </div>
                                    <div class="mt-0.5 break-all font-mono text-xs text-slate-900 dark:text-slate-100">
                                        {{ challengeId() || stepUpClaims()?.step_up_id }}
                                    </div>
                                </div>
                            }
                            @if (stepUpClaims()?.action_type) {
                                <div class="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                                    <div class="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                        Action Type
                                    </div>
                                    <div class="mt-0.5 break-all font-mono text-xs text-slate-900 dark:text-slate-100">
                                        {{ stepUpClaims()?.action_type }}
                                    </div>
                                </div>
                            }
                            @if (stepUpClaims()?.action_hash) {
                                <div class="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 sm:col-span-2 dark:border-slate-800 dark:bg-slate-950/60">
                                    <div class="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                        Action Hash
                                    </div>
                                    <div class="mt-0.5 break-all font-mono text-xs text-slate-900 dark:text-slate-100">
                                        {{ stepUpClaims()?.action_hash }}
                                    </div>
                                </div>
                            }
                        </div>

                        <div class="mt-5">
                            <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                                <span class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                    Step-Up Proof JWT
                                </span>
                                <button
                                    type="button"
                                    (click)="copyStepUpProof()"
                                    class="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
                                >
                                    {{ copiedStepUp() ? 'Copied Proof Token' : 'Copy Step-Up Proof' }}
                                </button>
                            </div>
                            <div class="break-all rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                                {{ stepUpProof() }}
                            </div>
                        </div>

                        @if (stepUpClaimsJson()) {
                            <div class="mt-5">
                                <span class="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                    Decoded Step-Up JWT Preview
                                </span>
                                <pre class="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs leading-relaxed text-slate-100 dark:border-slate-800">{{ stepUpClaimsJson() }}</pre>
                            </div>
                        }
                    </section>
                }

                <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div class="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <div class="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                                SmartAccess Test Callback
                            </div>
                            <h1 class="mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                                {{ errorCode() ? 'Authentication Error' : 'Customer Redirect Callback' }}
                            </h1>
                            <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                Sandbox and preview landing page for customer SmartAccess projects. Inspects the incoming token without touching Verifik dashboard authentication.
                            </p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            @if (errorCode()) {
                                <span class="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                                    Error
                                </span>
                            } @else if (rawToken() || oidcCode() || stepUpProof()) {
                                <span class="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                    Authenticated
                                </span>
                            } @else {
                                <span class="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                    Ready
                                </span>
                            }

                            @if (claims()?.sandbox || stepUpClaims()?.sandbox) {
                                <span class="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                    Sandbox Mode
                                </span>
                            }

                            @if (claims()?.acr === 'aal2' || claims()?.mfaVerified || stepUpClaims()?.acr === 'aal2') {
                                <span class="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                                    AAL2 / MFA Verified
                                </span>
                            }
                        </div>
                    </div>

                    @if (errorCode()) {
                        <div class="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                            <div class="font-semibold">{{ errorCode() }}</div>
                            @if (errorDescription()) {
                                <div class="mt-1 text-rose-700 dark:text-rose-300">{{ errorDescription() }}</div>
                            }
                        </div>
                    }

                    @if (summaryRows().length > 0) {
                        <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            @for (row of summaryRows(); track row.label) {
                                <div class="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                                    <div class="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                        {{ row.label }}
                                    </div>
                                    <div class="mt-0.5 break-all font-mono text-xs text-slate-900 dark:text-slate-100">
                                        {{ row.value }}
                                    </div>
                                </div>
                            }
                        </div>
                    } @else if (!errorCode()) {
                        <div class="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                            No token, OIDC authorization code, or step-up proof was supplied in the callback URL.
                        </div>
                    }

                    @if (claimsJson()) {
                        <div class="mt-6">
                            <div class="mb-2 flex items-center justify-between gap-2">
                                <span class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                    Decoded Claims Payload
                                </span>
                                @if (activeBearerToken()) {
                                    <button
                                        type="button"
                                        (click)="copyToken()"
                                        class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                    >
                                        {{ copied() ? 'Copied' : 'Copy Token' }}
                                    </button>
                                }
                            </div>
                            <pre class="max-h-80 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs leading-relaxed text-slate-100 dark:border-slate-800">{{ claimsJson() }}</pre>
                        </div>
                    }

                    <div class="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                        @if (signInAgainUrl()) {
                            <a
                                [href]="signInAgainUrl()"
                                class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
                            >
                                Sign In Again
                            </a>
                        }
                        <a
                            [routerLink]="projectDetailRoute()"
                            class="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                            Back to SmartAccess Project
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `, styles: ["/* angular:styles/component:scss;c6223753b611a4864ce49ae4a635608704a6f9929f75eba36746099a2f54b604;/private/tmp/promote-docs-link/smart-agent/dev/frontend/src/app/modules/smart-access/callback/smart-access-callback.component.ts */\n:host {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n}\n/*# sourceMappingURL=smart-access-callback.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartAccessCallbackComponent, { className: "SmartAccessCallbackComponent", filePath: "src/app/modules/smart-access/callback/smart-access-callback.component.ts", lineNumber: 240 });
})();
export {
  SmartAccessCallbackComponent
};
//# sourceMappingURL=chunk-3AKOTOEV.js.map
