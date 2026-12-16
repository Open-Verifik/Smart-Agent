import {
  VERIFY_FONT_HREF,
  VERIFY_STYLES,
  VERIFY_STYLE_COLOR_DEFAULTS,
  parseVerifyStyle
} from "./chunk-UQNS6UTV.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  MatButtonModule
} from "./chunk-MRSOK62J.js";
import {
  TranslocoDirective,
  TranslocoModule,
  takeUntilDestroyed
} from "./chunk-MTVFKSFA.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  BehaviorSubject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DestroyRef,
  HostListener,
  HttpClient,
  Injectable,
  Input,
  NgStyle,
  NgTemplateOutlet,
  catchError,
  inject,
  setClassMetadata,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/smart-access-setup.service.ts
var SmartAccessSetupService = class _SmartAccessSetupService {
  constructor() {
    this._http = inject(HttpClient);
    this._projectId$ = new BehaviorSubject("new");
    this._project$ = new BehaviorSubject(null);
    this._stepIndex$ = new BehaviorSubject(0);
    this.projectId = "new";
    this.stepIndex = 0;
    this.project = null;
  }
  get baseUrl() {
    return `${environment.apiUrl}/v3`;
  }
  get authHeaders() {
    const token = localStorage.getItem("accessToken");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  _params(query) {
    const out = {};
    Object.entries(query || {}).forEach(([key, value]) => {
      if (value === void 0 || value === null)
        return;
      out[key] = Array.isArray(value) ? value.map(String) : String(value);
    });
    return out;
  }
  getDefaultProjectShell() {
    return {
      allowedCountries: [],
      branding: this.defaultBranding,
      contactEmail: "",
      dataProtection: {
        address: "",
        address2: "",
        city: "",
        country: "",
        email: "",
        name: "",
        postalCode: ""
      },
      defaultLanguage: "en",
      identifier: "",
      name: "",
      privacyUrl: "",
      status: "draft",
      target: "personal",
      termsAndConditionsUrl: "",
      version: 3,
      projectFlows: []
    };
  }
  defaultLoginFlow() {
    return {
      status: "draft",
      type: "login",
      version: 3,
      loginSettings: {
        allowDirectHumanIdInput: false,
        allowPasskeys: false,
        email: false,
        emailGateway: "none",
        faceLiveness: false,
        magicLink: false,
        magicLinkSameBrowser: true,
        magicLinkTtlSeconds: 600,
        mfaIssuer: "",
        mfaPolicy: "off",
        phone: false,
        phoneGateway: "none",
        requireBiometricStepUp: false,
        searchMode: "FAST",
        showFaceLivenessRecommendation: false
      },
      integrations: {
        redirectUrl: "",
        webhook: null
      },
      oauth: {
        enabled: false,
        redirectUris: [],
        postLogoutRedirectUris: [],
        allowedScopes: ["openid", "profile", "email", "phone", "offline_access"],
        requirePkce: true,
        idTokenTtlSeconds: 3600,
        refreshTokenTtlSeconds: 2592e3
      },
      security: {
        strategy: "whitelist",
        source: null,
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    };
  }
  get defaultBranding() {
    return {
      backgroundColor: "#ffffff",
      buttonColor: "#3f3f46",
      buttonTextColor: "#ffffff",
      image: "",
      imageBackgroundColor: "#ffffff",
      logo: "",
      textColor: "#3f3f46",
      titleColor: "#3f3f46"
    };
  }
  requestProject(id, query = {}) {
    const params = this._params(__spreadValues({
      populates: ["projectFlows"],
      projectFlowType: "login"
    }, query));
    return this._http.get(`${this.baseUrl}/projects/${id}`, {
      params,
      headers: this.authHeaders
    });
  }
  createProject(data) {
    return this._http.post(`${this.baseUrl}/projects`, data, { headers: this.authHeaders }).pipe(catchError((e) => throwError(() => e)));
  }
  updateProject(id, data) {
    return this._http.put(`${this.baseUrl}/projects/${id}`, data, { headers: this.authHeaders }).pipe(catchError((e) => throwError(() => e)));
  }
  /** List webhooks, defaulting to active-only (mirrors legacy `_ObserveWebhook`). */
  listWebhooks(query = {}) {
    return this._http.get(`${environment.apiUrl}/v2/webhooks`, {
      params: this._params(__spreadValues({ where_isActive: true }, query)),
      headers: this.authHeaders
    });
  }
  /**
   * Test an identity / whitelist API URL by issuing GET with the test field as a
   * query param — matching legacy `ProjectService.identityUrlTester` (GET + params).
   */
  testIdentityUrl(opts) {
    return this._http.get(opts.identityUrl, { params: { [opts.testType]: opts.testValue } }).pipe(catchError((e) => throwError(() => e)));
  }
  /** Shared wizard state mirrors enroll SetupService subset. */
  set projectObservable(p) {
    this.project = p;
    this._project$.next(p);
  }
  get project$() {
    return this._project$.asObservable();
  }
  set projectIdObs(id) {
    this.projectId = id;
    this._projectId$.next(id);
  }
  get projectId$() {
    return this._projectId$.asObservable();
  }
  set stepIndexObs(s) {
    this.stepIndex = s;
    this._stepIndex$.next(s);
  }
  get stepIndex$() {
    return this._stepIndex$.asObservable();
  }
  static {
    this.\u0275fac = function SmartAccessSetupService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartAccessSetupService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmartAccessSetupService, factory: _SmartAccessSetupService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartAccessSetupService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/modules/smart-access/projects/setup/preview/access-sign-in-preview.component.ts
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 22);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("src", ctx_r1.effectiveBranding.image, \u0275\u0275sanitizeUrl);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "mat-icon", 25);
    \u0275\u0275text(2, "image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 26);
    \u0275\u0275text(4, "Banner image");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("color", ctx_r1.accessibleBodyColor);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 19);
    \u0275\u0275template(2, AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_ng_container_2_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 21);
    \u0275\u0275template(4, AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_Conditional_4_Template, 1, 1, "img", 22)(5, AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_Conditional_5_Template, 5, 2, "div", 23);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const formTpl_r3 = \u0275\u0275reference(24);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", formTpl_r3);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.effectiveBranding.imageBackgroundColor || (ctx_r1.isDarkSurface ? "#0b1b33" : "#e2e8f0"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.effectiveBranding.image ? 4 : 5);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_22_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_22_ng_container_1_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const formTpl_r3 = \u0275\u0275reference(24);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap("flex min-h-0 flex-1 flex-col items-center justify-center px-4 py-8 " + ctx_r1.contentDeviceClasses());
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", formTpl_r3);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "img", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("rounded-xl", ctx_r1.isDarkSurface)("bg-white", ctx_r1.isDarkSurface)("p-2", ctx_r1.isDarkSurface)("shadow-sm", ctx_r1.isDarkSurface);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.effectiveBranding.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "span", 39);
    \u0275\u0275text(2, "LOGO");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("background-color", ctx_r1.isDarkSurface ? "#0b1b33" : "#f5f5f4")("border", ctx_r1.isDarkSurface ? "1px solid #1e3a5f" : "1px solid #e7e5e4")("color", ctx_r1.accessibleBodyColor);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("border-color", ctx_r1.isDarkSurface ? "#2d5284" : "#d6d3d1")("background-color", ctx_r1.inputBgColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.no_methods"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "button", 47);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.selectTab("email"));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 47);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_0_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.selectTab("phone"));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r1.segmentTrackBg)("border", ctx_r1.segmentTrackBorder)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-input"] : "12px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-input"] : "8px")("color", ctx_r1.activeTab === "email" ? ctx_r1.segmentActiveTextColor : ctx_r1.segmentInactiveTextColor)("background-color", ctx_r1.activeTab === "email" ? ctx_r1.segmentActiveBg : "transparent")("box-shadow", ctx_r1.activeTab === "email" && !ctx_r1.isDarkSurface ? "0 1px 3px rgba(0,0,0,0.08)" : "none");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.email_label"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-input"] : "8px")("color", ctx_r1.activeTab === "phone" ? ctx_r1.segmentActiveTextColor : ctx_r1.segmentInactiveTextColor)("background-color", ctx_r1.activeTab === "phone" ? ctx_r1.segmentActiveBg : "transparent")("box-shadow", ctx_r1.activeTab === "phone" && !ctx_r1.isDarkSurface ? "0 1px 3px rgba(0,0,0,0.08)" : "none");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.phone_label"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(6).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r1.accessiblePrimaryBg)("color", ctx_r1.accessiblePrimaryText)("border", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-border"] : null)("box-shadow", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-shadow"] : null)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-button"] : null)("font-weight", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-weight"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.send_email"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(6).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r1.accessiblePrimaryBg)("color", ctx_r1.accessiblePrimaryText)("border", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-border"] : null)("box-shadow", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-shadow"] : null)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-button"] : null)("font-weight", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-weight"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.send_magic_link"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(6).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r1.secondaryButtonBg)("border", ctx_r1.secondaryButtonBorder)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-secondary-radius"] || ctx_r1.styleVars["--style-radius-button"] : "12px")("color", ctx_r1.accessibleAccentTextColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.send_magic_link"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "label", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, " *");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 50);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Conditional_7_Template, 2, 13, "button", 51)(8, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Conditional_8_Template, 2, 13, "button", 51)(9, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Conditional_9_Template, 2, 9, "button", 45);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.email_label"), "");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.isDarkSurface ? "#f87171" : "#dc2626");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", ctx_r1.inputBgColor)("border", ctx_r1.inputBorderStyle)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-input"] : "10px")("color", ctx_r1.inputPlaceholderColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", "example@email.com", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.emailEnabled ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.magicLinkEnabled && !ctx_r1.emailEnabled ? 8 : ctx_r1.magicLinkEnabled && ctx_r1.emailEnabled ? 9 : -1);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "button", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 61);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(6).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.accessiblePrimaryBg)("color", ctx_r1.accessiblePrimaryText)("border", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-border"] : null)("box-shadow", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-shadow"] : null)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-button"] : null)("font-weight", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-weight"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.sms"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.accessiblePrimaryBg)("color", ctx_r1.accessiblePrimaryText)("border", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-border"] : null)("box-shadow", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-shadow"] : null)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-button"] : null)("font-weight", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-weight"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.whatsapp"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(7).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.whatsapp"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(7).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.sms"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275template(1, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_14_Conditional_1_Template, 1, 1)(2, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_14_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275styleProp("background-color", ctx_r1.accessiblePrimaryBg)("color", ctx_r1.accessiblePrimaryText)("border", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-border"] : null)("box-shadow", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-shadow"] : null)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-button"] : null)("font-weight", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-cta-weight"] : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.phoneChannelLabel === "whatsapp" ? 1 : 2);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "label", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, " *");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 54)(6, "div", 55)(7, "span");
    \u0275\u0275text(8, "+57");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(9, "svg", 56);
    \u0275\u0275element(10, "path", 57);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(11, "div", 58);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_13_Template, 5, 26, "div", 59)(14, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Conditional_14_Template, 3, 13, "button", 60);
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.phone_label"), "");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.isDarkSurface ? "#f87171" : "#dc2626");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", ctx_r1.inputBgColor)("border", ctx_r1.inputBorderStyle)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-input"] : "10px")("color", ctx_r1.accessibleTitleColor);
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("background-color", ctx_r1.inputBgColor)("border", ctx_r1.inputBorderStyle)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-input"] : "10px")("color", ctx_r1.inputPlaceholderColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.phone_label"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.phoneChannelLabel === "both" ? 13 : 14);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_1_Template, 10, 16)(2, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Conditional_2_Template, 15, 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab === "email" && ctx_r1.hasEmailChannel ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab === "phone" && ctx_r1.phoneEnabled ? 2 : -1);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "div", 63);
    \u0275\u0275elementStart(2, "span", 64);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-color", ctx_r1.isDarkSurface ? "#1e3a5f" : "#e2e8f0");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.or_continue"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-color", ctx_r1.isDarkSurface ? "#1e3a5f" : "#e2e8f0");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r1.secondaryButtonBg)("border", ctx_r1.secondaryButtonBorder)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-secondary-radius"] || ctx_r1.styleVars["--style-radius-button"] : "12px")("color", ctx_r1.accessibleAccentTextColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.use_biometrics"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275text(1, " Continue with HumanID (Zero-Knowledge) ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275styleProp("background-color", ctx_r1.secondaryButtonBg)("border", ctx_r1.secondaryButtonBorder)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-secondary-radius"] || ctx_r1.styleVars["--style-radius-button"] : "12px")("color", ctx_r1.accessibleAccentTextColor);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r1.secondaryButtonBg)("border", ctx_r1.secondaryButtonBorder)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-secondary-radius"] || ctx_r1.styleVars["--style-radius-button"] : "12px")("color", ctx_r1.accessibleAccentTextColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.use_passkey"), " ");
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_0_Template, 5, 24, "div", 42)(1, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_1_Template, 3, 2, "div", 43)(2, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_2_Template, 5, 7, "div", 44)(3, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_3_Template, 2, 9, "button", 45)(4, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_4_Template, 2, 8, "button", 45)(5, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Conditional_5_Template, 2, 9, "button", 45);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(ctx_r1.hasEmailChannel && ctx_r1.phoneEnabled ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasEmailChannel || ctx_r1.phoneEnabled ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r1.faceLivenessEnabled || ctx_r1.passkeysEnabled || ctx_r1.humanAuthnEnabled) && (ctx_r1.hasEmailChannel || ctx_r1.phoneEnabled) ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.faceLivenessEnabled ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.humanAuthnEnabled ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.passkeysEnabled ? 5 : -1);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28);
    \u0275\u0275template(2, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_2_Template, 2, 9, "div", 29)(3, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_3_Template, 3, 6, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31)(5, "div", 32);
    \u0275\u0275text(6);
    \u0275\u0275element(7, "br");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 33)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 34);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_14_Template, 3, 7, "div", 35)(15, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Conditional_15_Template, 6, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r1.activeStyleDef ? ctx_r1.cardBg : null)("border", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-card-border"] : null)("box-shadow", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-card-shadow"] : null)("border-radius", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-radius-card"] : null);
    \u0275\u0275classProp("p-7", !!ctx_r1.activeStyleDef);
    \u0275\u0275advance();
    \u0275\u0275classProp("justify-center", !ctx_r1.activeStyleDef || ctx_r1.styleVars["--style-headline-align"] !== "left")("justify-start", ctx_r1.activeStyleDef && ctx_r1.styleVars["--style-headline-align"] === "left");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.effectiveBranding.logo ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("text-align", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-headline-align"] || "center" : "center");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accessibleTitleColor)("font-family", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-display"] : null)("font-weight", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-display-weight"] : null)("letter-spacing", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-display-tracking"] : null)("text-transform", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-display-transform"] : null)("line-height", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-display-line"] : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.title_1"), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.title_2"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("justify-center", !ctx_r1.activeStyleDef || ctx_r1.styleVars["--style-headline-align"] !== "left")("justify-start", ctx_r1.activeStyleDef && ctx_r1.styleVars["--style-headline-align"] === "left");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accessibleBodyColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.no_account"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accessibleAccentTextColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.signIn.register_here"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.hasAnyMethod ? 14 : 15);
  }
}
function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 6)(2, "div", 7)(3, "mat-icon", 8);
    \u0275\u0275text(4, "visibility");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 9)(6, "p", 10);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 11);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 12)(11, "button", 13);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setDeviceType("desktop"));
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 13);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setDeviceType("tablet"));
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 13);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setDeviceType("mobile"));
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 14);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_ng_template_1_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleFullscreen());
    });
    \u0275\u0275elementStart(18, "mat-icon", 15);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(20, "div", 16);
    \u0275\u0275template(21, AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_21_Template, 6, 4, "div", 17)(22, AccessSignInPreviewComponent_ng_container_0_ng_template_1_Conditional_22_Template, 2, 3, "div", 18)(23, AccessSignInPreviewComponent_ng_container_0_ng_template_1_ng_template_23_Template, 16, 42, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.preview.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.preview.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-stone-100", ctx_r1.deviceType === "desktop")("text-stone-900", ctx_r1.deviceType === "desktop")("dark:bg-gray-800", ctx_r1.deviceType === "desktop")("dark:text-white", ctx_r1.deviceType === "desktop")("text-stone-600", ctx_r1.deviceType !== "desktop")("dark:text-stone-300", ctx_r1.deviceType !== "desktop");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.preview.desktop"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-stone-100", ctx_r1.deviceType === "tablet")("text-stone-900", ctx_r1.deviceType === "tablet")("dark:bg-gray-800", ctx_r1.deviceType === "tablet")("dark:text-white", ctx_r1.deviceType === "tablet")("text-stone-600", ctx_r1.deviceType !== "tablet")("dark:text-stone-300", ctx_r1.deviceType !== "tablet");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.preview.tablet"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-stone-100", ctx_r1.deviceType === "mobile")("text-stone-900", ctx_r1.deviceType === "mobile")("dark:bg-gray-800", ctx_r1.deviceType === "mobile")("dark:text-white", ctx_r1.deviceType === "mobile")("text-stone-600", ctx_r1.deviceType !== "mobile")("dark:text-stone-300", ctx_r1.deviceType !== "mobile");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartAccessProjects.preview.mobile"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartAccessProjects.preview.fullscreen"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isFullscreen ? "close" : "open_in_full", " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color-scheme", ctx_r1.isDarkSurface ? "dark" : "light")("background-color", ctx_r1.canvasBg)("font-family", ctx_r1.activeStyleDef ? ctx_r1.styleVars["--style-body-font"] : null);
    \u0275\u0275property("ngStyle", ctx_r1.styleVars);
    \u0275\u0275attribute("data-style", ctx_r1.verifyStyleId || null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.deviceType === "desktop" ? 21 : 22);
  }
}
function AccessSignInPreviewComponent_ng_container_0_Conditional_3_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function AccessSignInPreviewComponent_ng_container_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_Conditional_3_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleFullscreen());
    });
    \u0275\u0275element(1, "div", 66);
    \u0275\u0275elementStart(2, "div", 67);
    \u0275\u0275listener("click", function AccessSignInPreviewComponent_ng_container_0_Conditional_3_Template_div_click_2_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(3, AccessSignInPreviewComponent_ng_container_0_Conditional_3_ng_container_3_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const previewShell_r7 = \u0275\u0275reference(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", previewShell_r7);
  }
}
function AccessSignInPreviewComponent_ng_container_0_Conditional_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function AccessSignInPreviewComponent_ng_container_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275template(1, AccessSignInPreviewComponent_ng_container_0_Conditional_4_ng_container_1_Template, 1, 0, "ng-container", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const previewShell_r7 = \u0275\u0275reference(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", previewShell_r7);
  }
}
function AccessSignInPreviewComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AccessSignInPreviewComponent_ng_container_0_ng_template_1_Template, 25, 52, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, AccessSignInPreviewComponent_ng_container_0_Conditional_3_Template, 4, 1, "div", 3)(4, AccessSignInPreviewComponent_ng_container_0_Conditional_4_Template, 2, 1, "div", 4);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isFullscreen ? 3 : 4);
  }
}
var AccessSignInPreviewComponent = class _AccessSignInPreviewComponent {
  constructor() {
    this.branding = null;
    this._setup = inject(SmartAccessSetupService);
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this.deviceType = "tablet";
    this.isFullscreen = false;
    this.selectedTabOverride = null;
  }
  ngOnInit() {
    this._loadStyleFonts();
    this._setup.stepIndex$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => {
      this._cdr.markForCheck();
    });
    this.form?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => {
      this._cdr.markForCheck();
    });
  }
  /** Currently selected verify style ('a'..'f'), or null when 'none' is chosen. */
  get verifyStyleId() {
    const raw = this.form?.get("projectFlow.onboardingSettings.verifyStyle")?.value;
    return parseVerifyStyle(raw);
  }
  get activeStyleDef() {
    const id = this.verifyStyleId;
    return id ? VERIFY_STYLES[id] : null;
  }
  /** CSS custom properties for the selected verify style. */
  get styleVars() {
    return this.activeStyleDef ? __spreadValues({}, this.activeStyleDef.variables) : {};
  }
  /** Effective branding object: caller/form value layered over style & service defaults. */
  get effectiveBranding() {
    const formBranding = this.form?.get("branding")?.value || {};
    const styleId = this.verifyStyleId;
    const styleDefaults = styleId ? VERIFY_STYLE_COLOR_DEFAULTS[styleId] : {};
    return __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, this._setup.defaultBranding), styleDefaults), this.branding || {}), formBranding);
  }
  get canvasBg() {
    return this.effectiveBranding.backgroundColor || (this.activeStyleDef ? this.styleVars["--style-page"] : "#f8fafc") || "#f8fafc";
  }
  get cardBg() {
    if (this.activeStyleDef) {
      return this.styleVars["--style-card"] || this.canvasBg;
    }
    return this.canvasBg;
  }
  get isDarkSurface() {
    return this.verifyStyleId === "d" || this._relativeLuminance(this.cardBg) < 0.18;
  }
  get accessibleTitleColor() {
    const raw = this.effectiveBranding.titleColor || (this.isDarkSurface ? "#f8fafc" : "#0f172a");
    if (this._contrastRatio(raw, this.cardBg) < 4.5) {
      return this.isDarkSurface ? "#f8fafc" : "#0f172a";
    }
    return raw;
  }
  get accessibleBodyColor() {
    const raw = this.effectiveBranding.textColor || (this.isDarkSurface ? "#cbd5e1" : "#475569");
    if (this._contrastRatio(raw, this.cardBg) < 4.5) {
      return this.isDarkSurface ? "#cbd5e1" : "#475569";
    }
    return raw;
  }
  /** High-contrast accent for text links and secondary buttons against the active card surface. */
  get accessibleAccentTextColor() {
    if (this.verifyStyleId === "d")
      return "#60a5fa";
    if (this.verifyStyleId === "a")
      return "#163300";
    if (this.verifyStyleId === "e")
      return "#151581";
    if (this.verifyStyleId === "f")
      return "#000000";
    if (this.verifyStyleId === "b")
      return "#000000";
    const btnColor = this.effectiveBranding.buttonColor || "#4f46e5";
    if (this._contrastRatio(btnColor, this.cardBg) >= 4.5) {
      return btnColor;
    }
    const btnText = this.effectiveBranding.buttonTextColor || "#ffffff";
    if (this._contrastRatio(btnText, this.cardBg) >= 4.5) {
      return btnText;
    }
    return this.isDarkSurface ? "#60a5fa" : "#4338ca";
  }
  /** High-contrast primary CTA button background and foreground pair (WCAG AA >= 4.5:1). */
  get accessiblePrimaryBg() {
    const raw = this.effectiveBranding.buttonColor || (this.activeStyleDef ? this.styleVars["--style-cta"] : "#4f46e5") || "#4f46e5";
    return raw;
  }
  get accessiblePrimaryText() {
    const bg = this.accessiblePrimaryBg;
    const raw = this.effectiveBranding.buttonTextColor || (this.activeStyleDef ? this.styleVars["--style-cta-text"] : "#ffffff") || "#ffffff";
    if (this._contrastRatio(raw, bg) >= 4.5) {
      return raw;
    }
    return this._relativeLuminance(bg) > 0.35 ? "#0f172a" : "#ffffff";
  }
  get inputBgColor() {
    if (this.verifyStyleId === "d")
      return "#0b1b33";
    if (this.activeStyleDef)
      return this.styleVars["--style-input-bg"] || "#ffffff";
    return this.isDarkSurface ? "#0f172a" : "#ffffff";
  }
  get inputBorderStyle() {
    if (this.verifyStyleId === "d")
      return "1.5px solid #2d5284";
    if (this.verifyStyleId === "f")
      return "1.5px solid #000000";
    if (this.verifyStyleId === "e")
      return "1.5px solid #a1a1cd";
    if (this.activeStyleDef) {
      return "1.5px solid " + (this.styleVars["--style-line"] || "#94a3b8");
    }
    return this.isDarkSurface ? "1.5px solid #334155" : "1.5px solid #94a3b8";
  }
  get inputPlaceholderColor() {
    return this.isDarkSurface ? "#94a3b8" : "#64748b";
  }
  get segmentTrackBg() {
    if (this.verifyStyleId === "d")
      return "#0b1b33";
    if (this.activeStyleDef)
      return this.styleVars["--style-segment"] || "#e2e8f0";
    return this.isDarkSurface ? "#0f172a" : "#f1f5f9";
  }
  get segmentTrackBorder() {
    if (this.verifyStyleId === "d")
      return "1px solid #1e3a5f";
    if (this.verifyStyleId === "f" || this.verifyStyleId === "b")
      return "1.5px solid #000000";
    return this.isDarkSurface ? "1px solid #334155" : "1px solid #e2e8f0";
  }
  get segmentActiveBg() {
    if (this.verifyStyleId === "d")
      return "#1c6cff";
    if (this.activeStyleDef)
      return this.styleVars["--style-segment-on"] || "#ffffff";
    return this.isDarkSurface ? "#1e293b" : "#ffffff";
  }
  get segmentActiveTextColor() {
    if (this.verifyStyleId === "d")
      return "#ffffff";
    if (this.activeStyleDef)
      return this.styleVars["--style-segment-on-text"] || this.accessibleAccentTextColor;
    return this.accessibleAccentTextColor;
  }
  get segmentInactiveTextColor() {
    return this.isDarkSurface ? "#94a3b8" : "#475569";
  }
  get secondaryButtonBorder() {
    if (this.verifyStyleId === "d")
      return "1.5px solid #3b82f6";
    if (this.verifyStyleId === "a")
      return "1.5px solid #163300";
    if (this.verifyStyleId === "e")
      return "1.5px solid #151581";
    if (this.verifyStyleId === "f")
      return "1.5px solid #000000";
    if (this.activeStyleDef) {
      const raw = this.styleVars["--style-secondary-border"];
      if (raw && raw !== "0")
        return raw;
    }
    return "1.5px solid " + this.accessibleAccentTextColor;
  }
  get secondaryButtonBg() {
    return this.isDarkSurface ? "rgba(59, 130, 246, 0.12)" : "transparent";
  }
  _parseHexRgb(hex) {
    const clean = String(hex || "").trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16)
      ];
    }
    if (/^[0-9a-fA-F]{6}$/.test(clean)) {
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16)
      ];
    }
    return null;
  }
  _relativeLuminance(hex) {
    const rgb = this._parseHexRgb(hex);
    if (!rgb)
      return 1;
    const [r, g, b] = rgb.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  _contrastRatio(hex1, hex2) {
    const l1 = this._relativeLuminance(hex1);
    const l2 = this._relativeLuminance(hex2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }
  /** Live login settings group from the wizard form. */
  get loginSettings() {
    return this.form?.get("projectFlow.loginSettings") || null;
  }
  get phoneEnabled() {
    return !!this.loginSettings?.get("phone")?.value;
  }
  get emailEnabled() {
    return !!this.loginSettings?.get("email")?.value;
  }
  get magicLinkEnabled() {
    return !!this.loginSettings?.get("magicLink")?.value;
  }
  get hasEmailChannel() {
    return this.emailEnabled || this.magicLinkEnabled;
  }
  get faceLivenessEnabled() {
    return !!this.loginSettings?.get("faceLiveness")?.value;
  }
  get passkeysEnabled() {
    return !!this.loginSettings?.get("allowPasskeys")?.value;
  }
  get humanAuthnEnabled() {
    return !!this.loginSettings?.get("allowDirectHumanIdInput")?.value;
  }
  /**
   * Active tab for the tab switcher when both email and phone are enabled.
   * Defaults to email when available; user can also click tabs in the preview.
   */
  get activeTab() {
    if (this.selectedTabOverride === "phone" && this.phoneEnabled)
      return "phone";
    if (this.selectedTabOverride === "email" && this.hasEmailChannel)
      return "email";
    return this.hasEmailChannel ? "email" : "phone";
  }
  selectTab(tab) {
    this.selectedTabOverride = tab;
    this._cdr.markForCheck();
  }
  /** Subtitle for the phone tile based on selected gateway. */
  get phoneChannelLabel() {
    const value = `${this.loginSettings?.get("phoneGateway")?.value ?? "none"}`;
    if (value === "whatsapp" || value === "sms" || value === "both")
      return value;
    return "none";
  }
  /** True when no method is enabled — show an empty-state hint. */
  get hasAnyMethod() {
    return this.phoneEnabled || this.hasEmailChannel || this.faceLivenessEnabled || this.passkeysEnabled || this.humanAuthnEnabled;
  }
  /** True when the form's branding contains a banner/background image. */
  get hasBannerImage() {
    return !!this.effectiveBranding.image;
  }
  get buttonStyle() {
    const b = this.effectiveBranding;
    return {
      "background-color": b.buttonColor || "#3f3f46",
      color: b.buttonTextColor || "#ffffff"
    };
  }
  get titleStyle() {
    return { color: this.effectiveBranding.titleColor || "#3f3f46" };
  }
  get textStyle() {
    return { color: this.effectiveBranding.textColor || "#3f3f46" };
  }
  setDeviceType(device) {
    this.deviceType = device;
    this._cdr.markForCheck();
  }
  toggleFullscreen() {
    this.isFullscreen = !this.isFullscreen;
    document.body.style.overflow = this.isFullscreen ? "hidden" : "";
    this._cdr.markForCheck();
  }
  onEscapeClose() {
    if (!this.isFullscreen)
      return;
    this.toggleFullscreen();
  }
  /** Tailwind classes for the inner content's max-width based on the device toggle. */
  contentDeviceClasses() {
    switch (this.deviceType) {
      case "mobile":
        return "max-w-80 w-full mx-auto";
      case "tablet":
        return "max-w-128 w-full mx-auto";
      case "desktop":
      default:
        return "w-full max-w-160 mx-auto";
    }
  }
  _loadStyleFonts() {
    if (typeof document === "undefined" || document.getElementById("verify-style-fonts"))
      return;
    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = "https://fonts.googleapis.com";
    document.head.appendChild(preconnect);
    const files = document.createElement("link");
    files.rel = "preconnect";
    files.href = "https://fonts.gstatic.com";
    files.crossOrigin = "anonymous";
    document.head.appendChild(files);
    const sheet = document.createElement("link");
    sheet.id = "verify-style-fonts";
    sheet.rel = "stylesheet";
    sheet.href = VERIFY_FONT_HREF;
    document.head.appendChild(sheet);
  }
  static {
    this.\u0275fac = function AccessSignInPreviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessSignInPreviewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessSignInPreviewComponent, selectors: [["access-sign-in-preview"]], hostBindings: function AccessSignInPreviewComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function AccessSignInPreviewComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscapeClose();
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { branding: "branding", form: "form" }, decls: 1, vars: 0, consts: [["previewShell", ""], ["formTpl", ""], [4, "transloco"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "access-preview-title", 1, "fixed", "inset-0", "z-[100000]", "flex", "items-center", "justify-center", "p-4", "md:p-6"], [1, "flex", "h-full", "w-full", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-stone-200", "bg-white", "dark:border-gray-700", "dark:bg-gray-900"], [1, "flex", "flex-shrink-0", "flex-wrap", "items-center", "justify-between", "gap-3", "p-4", "md:p-5"], [1, "flex", "items-center", "gap-3"], [1, "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-xl", "bg-stone-100", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-200"], [1, "!h-5", "!w-5"], [1, "flex", "flex-col"], ["id", "access-preview-title", 1, "m-0", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "m-0", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-center", "gap-1"], ["type", "button", 1, "rounded-full", "px-3", "py-1.5", "text-xs", "font-medium", "transition-colors", 3, "click"], ["type", "button", 1, "ml-1", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-full", "bg-stone-100", "transition-colors", "hover:bg-stone-200", "dark:bg-gray-800", "dark:hover:bg-gray-700", 3, "click"], [1, "!h-4", "!w-4", "text-stone-700", "dark:text-stone-200"], [1, "relative", "flex", "min-h-0", "flex-1", "flex-col", "items-stretch", "overflow-auto", "border-t", "border-stone-200", "transition-colors", "duration-200", "dark:border-gray-700", 3, "ngStyle"], [1, "flex", "min-h-0", "flex-1", "flex-row", "overflow-auto"], [3, "class"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "px-6", "py-10"], [4, "ngTemplateOutlet"], [1, "flex", "flex-1", "items-center", "justify-center", "overflow-hidden"], ["alt", "", 1, "h-full", "w-full", "object-cover", 3, "src"], [1, "flex", "flex-col", "items-center", "gap-3", 3, "color"], [1, "flex", "flex-col", "items-center", "gap-3"], [1, "!h-16", "!w-16", "opacity-60"], [1, "text-sm", "font-medium", "opacity-75"], [1, "mx-auto", "w-full", "max-w-md", "space-y-6", "transition-all", "duration-200"], [1, "mb-2", "flex"], [1, "inline-flex", "items-center", "justify-center", "transition-all", "duration-200", 3, "rounded-xl", "bg-white", "p-2", "shadow-sm"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-xl", 3, "background-color", "border", "color"], [1, "mb-3", "space-y-0"], [1, "text-3xl", "font-semibold", "leading-tight", "sm:text-4xl"], [1, "mb-6", "flex", "items-center", "gap-1.5", "text-sm"], [1, "cursor-default", "font-semibold", "underline", "underline-offset-2"], [1, "w-full", "rounded-2xl", "border", "border-dashed", "px-4", "py-6", "text-center", 3, "border-color", "background-color"], [1, "inline-flex", "items-center", "justify-center", "transition-all", "duration-200"], ["alt", "Logo", 1, "h-11", "w-auto", "max-w-[140px]", "object-contain", 3, "src"], [1, "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-xl"], [1, "text-xs", "font-semibold"], [1, "w-full", "rounded-2xl", "border", "border-dashed", "px-4", "py-6", "text-center"], [1, "text-sm", "font-medium"], [1, "mb-2", "flex", "gap-1.5", "rounded-xl", "p-1", 3, "background-color", "border", "border-radius"], [1, "space-y-4"], [1, "my-2", "flex", "items-center", "gap-4"], ["type", "button", 1, "h-12", "w-full", "rounded-xl", "text-base", "font-semibold", "transition-colors", 3, "background-color", "border", "border-radius", "color"], [1, "mb-2", "flex", "gap-1.5", "rounded-xl", "p-1"], ["type", "button", 1, "flex-1", "cursor-pointer", "rounded-lg", "px-4", "py-2.5", "text-center", "text-sm", "font-semibold", "transition-all", "duration-200", 3, "click"], [1, "relative"], [1, "mb-1.5", "block", "text-sm", "font-medium"], [1, "flex", "h-12", "w-full", "items-center", "rounded-lg", "px-4", "text-sm"], ["type", "button", 1, "h-12", "w-full", "rounded-xl", "text-base", "font-semibold", "shadow-sm", "transition-all", "duration-200", 3, "background-color", "color", "border", "box-shadow", "border-radius", "font-weight"], ["type", "button", 1, "h-12", "w-full", "rounded-xl", "text-base", "font-semibold", "shadow-sm", "transition-all", "duration-200"], ["type", "button", 1, "h-12", "w-full", "rounded-xl", "text-base", "font-semibold", "transition-colors"], [1, "flex", "gap-2"], [1, "flex", "h-12", "w-24", "shrink-0", "items-center", "justify-between", "rounded-lg", "px-3", "text-sm", "font-medium"], ["fill", "none", "stroke", "currentColor", "viewBox", "0 0 24 24", "aria-hidden", "true", 1, "h-3.5", "w-3.5", "opacity-75"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M19 9l-7 7-7-7"], [1, "flex", "h-12", "flex-1", "items-center", "rounded-lg", "px-4", "text-sm"], [1, "grid", "grid-cols-2", "gap-3"], ["type", "button", 1, "h-12", "w-full", "rounded-xl", "text-base", "font-semibold", "shadow-sm", 3, "background-color", "color", "border", "box-shadow", "border-radius", "font-weight"], ["type", "button", 1, "h-12", "rounded-xl", "text-base", "font-semibold", "shadow-sm"], ["type", "button", 1, "h-12", "w-full", "rounded-xl", "text-base", "font-semibold", "shadow-sm"], [1, "flex-1", "border-t"], [1, "px-2", "text-xs", "font-medium", "uppercase", "tracking-wider"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "access-preview-title", 1, "fixed", "inset-0", "z-[100000]", "flex", "items-center", "justify-center", "p-4", "md:p-6", 3, "click"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "inset-0", "bg-slate-950/55", "backdrop-blur-[2px]", "dark:bg-black/70"], [1, "relative", "z-10", "flex", "max-h-[90vh]", "max-w-[90vw]", "w-full", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-stone-200", "bg-white", "shadow-2xl", "dark:border-gray-700", "dark:bg-gray-900", 3, "click"]], template: function AccessSignInPreviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AccessSignInPreviewComponent_ng_container_0_Template, 5, 1, "ng-container", 2);
      }
    }, dependencies: [CommonModule, NgTemplateOutlet, NgStyle, MatButtonModule, MatIconModule, MatIcon, TranslocoModule, TranslocoDirective], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessSignInPreviewComponent, [{
    type: Component,
    args: [{ selector: "access-sign-in-preview", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <!-- Shared toolbar + canvas (inline card vs modal panel) -->
    <ng-template #previewShell>
        <!-- Header toolbar -->
        <div class="flex flex-shrink-0 flex-wrap items-center justify-between gap-3 p-4 md:p-5">
            <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-200">
                    <mat-icon class="!h-5 !w-5">visibility</mat-icon>
                </div>
                <div class="flex flex-col">
                    <p id="access-preview-title" class="m-0 text-sm font-semibold text-stone-900 dark:text-white">
                        {{ t('smartAccessProjects.preview.title') }}
                    </p>
                    <p class="m-0 text-xs text-stone-500 dark:text-stone-400">
                        {{ t('smartAccessProjects.preview.subtitle') }}
                    </p>
                </div>
            </div>

            <div class="flex items-center gap-1">
                <button
                    type="button"
                    class="rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
                    [class.bg-stone-100]="deviceType === 'desktop'"
                    [class.text-stone-900]="deviceType === 'desktop'"
                    [class.dark:bg-gray-800]="deviceType === 'desktop'"
                    [class.dark:text-white]="deviceType === 'desktop'"
                    [class.text-stone-600]="deviceType !== 'desktop'"
                    [class.dark:text-stone-300]="deviceType !== 'desktop'"
                    (click)="setDeviceType('desktop')"
                >
                    {{ t('smartAccessProjects.preview.desktop') }}
                </button>
                <button
                    type="button"
                    class="rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
                    [class.bg-stone-100]="deviceType === 'tablet'"
                    [class.text-stone-900]="deviceType === 'tablet'"
                    [class.dark:bg-gray-800]="deviceType === 'tablet'"
                    [class.dark:text-white]="deviceType === 'tablet'"
                    [class.text-stone-600]="deviceType !== 'tablet'"
                    [class.dark:text-stone-300]="deviceType !== 'tablet'"
                    (click)="setDeviceType('tablet')"
                >
                    {{ t('smartAccessProjects.preview.tablet') }}
                </button>
                <button
                    type="button"
                    class="rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
                    [class.bg-stone-100]="deviceType === 'mobile'"
                    [class.text-stone-900]="deviceType === 'mobile'"
                    [class.dark:bg-gray-800]="deviceType === 'mobile'"
                    [class.dark:text-white]="deviceType === 'mobile'"
                    [class.text-stone-600]="deviceType !== 'mobile'"
                    [class.dark:text-stone-300]="deviceType !== 'mobile'"
                    (click)="setDeviceType('mobile')"
                >
                    {{ t('smartAccessProjects.preview.mobile') }}
                </button>
                <button
                    type="button"
                    class="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 transition-colors hover:bg-stone-200 dark:bg-gray-800 dark:hover:bg-gray-700"
                    (click)="toggleFullscreen()"
                    [attr.aria-label]="t('smartAccessProjects.preview.fullscreen')"
                >
                    <mat-icon class="!h-4 !w-4 text-stone-700 dark:text-stone-200">
                        {{ isFullscreen ? 'close' : 'open_in_full' }}
                    </mat-icon>
                </button>
            </div>
        </div>

        <!-- Preview canvas -->
        <div
            class="relative flex min-h-0 flex-1 flex-col items-stretch overflow-auto border-t border-stone-200 transition-colors duration-200 dark:border-gray-700"
            [ngStyle]="styleVars"
            [attr.data-style]="verifyStyleId || null"
            [style.color-scheme]="isDarkSurface ? 'dark' : 'light'"
            [style.background-color]="canvasBg"
            [style.font-family]="activeStyleDef ? styleVars['--style-body-font'] : null"
        >
            @if (deviceType === 'desktop') {
                <!-- Desktop: two-column layout (form left, banner right) -->
                <div class="flex min-h-0 flex-1 flex-row overflow-auto">
                    <!-- Left: sign-in form -->
                    <div class="flex flex-1 flex-col items-center justify-center px-6 py-10">
                        <ng-container *ngTemplateOutlet="formTpl"></ng-container>
                    </div>
                    <!-- Right: banner panel -->
                    <div
                        class="flex flex-1 items-center justify-center overflow-hidden"
                        [style.background-color]="effectiveBranding.imageBackgroundColor || (isDarkSurface ? '#0b1b33' : '#e2e8f0')"
                    >
                        @if (effectiveBranding.image) {
                            <img [src]="effectiveBranding.image" class="h-full w-full object-cover" alt="" />
                        } @else {
                            <div
                                class="flex flex-col items-center gap-3"
                                [style.color]="accessibleBodyColor"
                            >
                                <mat-icon class="!h-16 !w-16 opacity-60">image</mat-icon>
                                <span class="text-sm font-medium opacity-75">Banner image</span>
                            </div>
                        }
                    </div>
                </div>
            } @else {
                <!-- Tablet / Mobile: centered single column -->
                <div [class]="'flex min-h-0 flex-1 flex-col items-center justify-center px-4 py-8 ' + contentDeviceClasses()">
                    <ng-container *ngTemplateOutlet="formTpl"></ng-container>
                </div>
            }

            <!-- Shared form template -->
            <ng-template #formTpl>
                <div
                    class="mx-auto w-full max-w-md space-y-6 transition-all duration-200"
                    [class.p-7]="!!activeStyleDef"
                    [style.background]="activeStyleDef ? cardBg : null"
                    [style.border]="activeStyleDef ? styleVars['--style-card-border'] : null"
                    [style.box-shadow]="activeStyleDef ? styleVars['--style-card-shadow'] : null"
                    [style.border-radius]="activeStyleDef ? styleVars['--style-radius-card'] : null"
                >
                    <!-- Logo -->
                    <div
                        class="mb-2 flex"
                        [class.justify-center]="!activeStyleDef || styleVars['--style-headline-align'] !== 'left'"
                        [class.justify-start]="activeStyleDef && styleVars['--style-headline-align'] === 'left'"
                    >
                        @if (effectiveBranding.logo) {
                            <div
                                class="inline-flex items-center justify-center transition-all duration-200"
                                [class.rounded-xl]="isDarkSurface"
                                [class.bg-white]="isDarkSurface"
                                [class.p-2]="isDarkSurface"
                                [class.shadow-sm]="isDarkSurface"
                            >
                                <img class="h-11 w-auto max-w-[140px] object-contain" [src]="effectiveBranding.logo" alt="Logo" />
                            </div>
                        } @else {
                            <div
                                class="flex h-12 w-12 items-center justify-center rounded-xl"
                                [style.background-color]="isDarkSurface ? '#0b1b33' : '#f5f5f4'"
                                [style.border]="isDarkSurface ? '1px solid #1e3a5f' : '1px solid #e7e5e4'"
                                [style.color]="accessibleBodyColor"
                            >
                                <span class="text-xs font-semibold">LOGO</span>
                            </div>
                        }
                    </div>

                    <!-- Title -->
                    <div
                        class="mb-3 space-y-0"
                        [style.text-align]="activeStyleDef ? styleVars['--style-headline-align'] || 'center' : 'center'"
                    >
                        <div
                            class="text-3xl font-semibold leading-tight sm:text-4xl"
                            [style.color]="accessibleTitleColor"
                            [style.font-family]="activeStyleDef ? styleVars['--style-display'] : null"
                            [style.font-weight]="activeStyleDef ? styleVars['--style-display-weight'] : null"
                            [style.letter-spacing]="activeStyleDef ? styleVars['--style-display-tracking'] : null"
                            [style.text-transform]="activeStyleDef ? styleVars['--style-display-transform'] : null"
                            [style.line-height]="activeStyleDef ? styleVars['--style-display-line'] : null"
                        >
                            {{ t('smartAccessProjects.signIn.title_1') }}<br />
                            {{ t('smartAccessProjects.signIn.title_2') }}
                        </div>
                    </div>

                    <!-- Don't have an account? -->
                    <div
                        class="mb-6 flex items-center gap-1.5 text-sm"
                        [class.justify-center]="!activeStyleDef || styleVars['--style-headline-align'] !== 'left'"
                        [class.justify-start]="activeStyleDef && styleVars['--style-headline-align'] === 'left'"
                    >
                        <span [style.color]="accessibleBodyColor">
                            {{ t('smartAccessProjects.signIn.no_account') }}
                        </span>
                        <span
                            class="cursor-default font-semibold underline underline-offset-2"
                            [style.color]="accessibleAccentTextColor"
                        >
                            {{ t('smartAccessProjects.signIn.register_here') }}
                        </span>
                    </div>

                    @if (!hasAnyMethod) {
                        <!-- Empty state -->
                        <div
                            class="w-full rounded-2xl border border-dashed px-4 py-6 text-center"
                            [style.border-color]="isDarkSurface ? '#2d5284' : '#d6d3d1'"
                            [style.background-color]="inputBgColor"
                        >
                            <div class="text-sm font-medium" [style.color]="accessibleBodyColor">
                                {{ t('smartAccessProjects.signIn.no_methods') }}
                            </div>
                        </div>
                    } @else {
                        <!-- Tab switcher (email + phone both on) -->
                        @if (hasEmailChannel && phoneEnabled) {
                            <div
                                class="mb-2 flex gap-1.5 rounded-xl p-1"
                                [style.background-color]="segmentTrackBg"
                                [style.border]="segmentTrackBorder"
                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-input'] : '12px'"
                            >
                                <button
                                    type="button"
                                    (click)="selectTab('email')"
                                    class="flex-1 cursor-pointer rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition-all duration-200"
                                    [style.border-radius]="activeStyleDef ? styleVars['--style-radius-input'] : '8px'"
                                    [style.color]="activeTab === 'email' ? segmentActiveTextColor : segmentInactiveTextColor"
                                    [style.background-color]="activeTab === 'email' ? segmentActiveBg : 'transparent'"
                                    [style.box-shadow]="activeTab === 'email' && !isDarkSurface ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'"
                                >
                                    {{ t('smartAccessProjects.signIn.email_label') }}
                                </button>
                                <button
                                    type="button"
                                    (click)="selectTab('phone')"
                                    class="flex-1 cursor-pointer rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition-all duration-200"
                                    [style.border-radius]="activeStyleDef ? styleVars['--style-radius-input'] : '8px'"
                                    [style.color]="activeTab === 'phone' ? segmentActiveTextColor : segmentInactiveTextColor"
                                    [style.background-color]="activeTab === 'phone' ? segmentActiveBg : 'transparent'"
                                    [style.box-shadow]="activeTab === 'phone' && !isDarkSurface ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'"
                                >
                                    {{ t('smartAccessProjects.signIn.phone_label') }}
                                </button>
                            </div>
                        }

                        <!-- Input + buttons for email/phone -->
                        @if (hasEmailChannel || phoneEnabled) {
                            <div class="space-y-4">
                                <!-- Email input -->
                                @if (activeTab === 'email' && hasEmailChannel) {
                                    <div class="relative">
                                        <label
                                            class="mb-1.5 block text-sm font-medium"
                                            [style.color]="accessibleBodyColor"
                                        >
                                            {{ t('smartAccessProjects.signIn.email_label') }}<span [style.color]="isDarkSurface ? '#f87171' : '#dc2626'"> *</span>
                                        </label>
                                        <div
                                            class="flex h-12 w-full items-center rounded-lg px-4 text-sm"
                                            [style.background-color]="inputBgColor"
                                            [style.border]="inputBorderStyle"
                                            [style.border-radius]="activeStyleDef ? styleVars['--style-radius-input'] : '10px'"
                                            [style.color]="inputPlaceholderColor"
                                        >
                                            {{ 'example@email.com' }}
                                        </div>
                                    </div>

                                    <!-- Send email button -->
                                    @if (emailEnabled) {
                                        <button
                                            type="button"
                                            class="h-12 w-full rounded-xl text-base font-semibold shadow-sm transition-all duration-200"
                                            [style.background-color]="accessiblePrimaryBg"
                                            [style.color]="accessiblePrimaryText"
                                            [style.border]="activeStyleDef ? styleVars['--style-cta-border'] : null"
                                            [style.box-shadow]="activeStyleDef ? styleVars['--style-cta-shadow'] : null"
                                            [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : null"
                                            [style.font-weight]="activeStyleDef ? styleVars['--style-cta-weight'] : null"
                                        >
                                            {{ t('smartAccessProjects.signIn.send_email') }}
                                        </button>
                                    }

                                    <!-- Magic Link button (primary if email OTP is off, secondary if both are on) -->
                                    @if (magicLinkEnabled && !emailEnabled) {
                                        <button
                                            type="button"
                                            class="h-12 w-full rounded-xl text-base font-semibold shadow-sm transition-all duration-200"
                                            [style.background-color]="accessiblePrimaryBg"
                                            [style.color]="accessiblePrimaryText"
                                            [style.border]="activeStyleDef ? styleVars['--style-cta-border'] : null"
                                            [style.box-shadow]="activeStyleDef ? styleVars['--style-cta-shadow'] : null"
                                            [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : null"
                                            [style.font-weight]="activeStyleDef ? styleVars['--style-cta-weight'] : null"
                                        >
                                            {{ t('smartAccessProjects.signIn.send_magic_link') }}
                                        </button>
                                    } @else if (magicLinkEnabled && emailEnabled) {
                                        <button
                                            type="button"
                                            class="h-12 w-full rounded-xl text-base font-semibold transition-colors"
                                            [style.background-color]="secondaryButtonBg"
                                            [style.border]="secondaryButtonBorder"
                                            [style.border-radius]="activeStyleDef ? styleVars['--style-secondary-radius'] || styleVars['--style-radius-button'] : '12px'"
                                            [style.color]="accessibleAccentTextColor"
                                        >
                                            {{ t('smartAccessProjects.signIn.send_magic_link') }}
                                        </button>
                                    }
                                }

                                <!-- Phone input -->
                                @if (activeTab === 'phone' && phoneEnabled) {
                                    <div class="relative">
                                        <label
                                            class="mb-1.5 block text-sm font-medium"
                                            [style.color]="accessibleBodyColor"
                                        >
                                            {{ t('smartAccessProjects.signIn.phone_label') }}<span [style.color]="isDarkSurface ? '#f87171' : '#dc2626'"> *</span>
                                        </label>
                                        <div class="flex gap-2">
                                            <div
                                                class="flex h-12 w-24 shrink-0 items-center justify-between rounded-lg px-3 text-sm font-medium"
                                                [style.background-color]="inputBgColor"
                                                [style.border]="inputBorderStyle"
                                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-input'] : '10px'"
                                                [style.color]="accessibleTitleColor"
                                            >
                                                <span>+57</span>
                                                <svg class="h-3.5 w-3.5 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                                </svg>
                                            </div>
                                            <div
                                                class="flex h-12 flex-1 items-center rounded-lg px-4 text-sm"
                                                [style.background-color]="inputBgColor"
                                                [style.border]="inputBorderStyle"
                                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-input'] : '10px'"
                                                [style.color]="inputPlaceholderColor"
                                            >
                                                {{ t('smartAccessProjects.signIn.phone_label') }}
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Phone action buttons -->
                                    @if (phoneChannelLabel === 'both') {
                                        <div class="grid grid-cols-2 gap-3">
                                            <button
                                                type="button"
                                                class="h-12 rounded-xl text-base font-semibold shadow-sm"
                                                [style.background-color]="accessiblePrimaryBg"
                                                [style.color]="accessiblePrimaryText"
                                                [style.border]="activeStyleDef ? styleVars['--style-cta-border'] : null"
                                                [style.box-shadow]="activeStyleDef ? styleVars['--style-cta-shadow'] : null"
                                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : null"
                                                [style.font-weight]="activeStyleDef ? styleVars['--style-cta-weight'] : null"
                                            >
                                                {{ t('smartAccessProjects.signIn.sms') }}
                                            </button>
                                            <button
                                                type="button"
                                                class="h-12 rounded-xl text-base font-semibold shadow-sm"
                                                [style.background-color]="accessiblePrimaryBg"
                                                [style.color]="accessiblePrimaryText"
                                                [style.border]="activeStyleDef ? styleVars['--style-cta-border'] : null"
                                                [style.box-shadow]="activeStyleDef ? styleVars['--style-cta-shadow'] : null"
                                                [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : null"
                                                [style.font-weight]="activeStyleDef ? styleVars['--style-cta-weight'] : null"
                                            >
                                                {{ t('smartAccessProjects.signIn.whatsapp') }}
                                            </button>
                                        </div>
                                    } @else {
                                        <button
                                            type="button"
                                            class="h-12 w-full rounded-xl text-base font-semibold shadow-sm"
                                            [style.background-color]="accessiblePrimaryBg"
                                            [style.color]="accessiblePrimaryText"
                                            [style.border]="activeStyleDef ? styleVars['--style-cta-border'] : null"
                                            [style.box-shadow]="activeStyleDef ? styleVars['--style-cta-shadow'] : null"
                                            [style.border-radius]="activeStyleDef ? styleVars['--style-radius-button'] : null"
                                            [style.font-weight]="activeStyleDef ? styleVars['--style-cta-weight'] : null"
                                        >
                                            @if (phoneChannelLabel === 'whatsapp') {
                                                {{ t('smartAccessProjects.signIn.whatsapp') }}
                                            } @else {
                                                {{ t('smartAccessProjects.signIn.sms') }}
                                            }
                                        </button>
                                    }
                                }
                            </div>
                        }

                        <!-- Divider + secondary methods -->
                        @if ((faceLivenessEnabled || passkeysEnabled || humanAuthnEnabled) && (hasEmailChannel || phoneEnabled)) {
                            <div class="my-2 flex items-center gap-4">
                                <div
                                    class="flex-1 border-t"
                                    [style.border-color]="isDarkSurface ? '#1e3a5f' : '#e2e8f0'"
                                ></div>
                                <span
                                    class="px-2 text-xs font-medium uppercase tracking-wider"
                                    [style.color]="accessibleBodyColor"
                                >
                                    {{ t('smartAccessProjects.signIn.or_continue') }}
                                </span>
                                <div
                                    class="flex-1 border-t"
                                    [style.border-color]="isDarkSurface ? '#1e3a5f' : '#e2e8f0'"
                                ></div>
                            </div>
                        }

                        <!-- Face verification button -->
                        @if (faceLivenessEnabled) {
                            <button
                                type="button"
                                class="h-12 w-full rounded-xl text-base font-semibold transition-colors"
                                [style.background-color]="secondaryButtonBg"
                                [style.border]="secondaryButtonBorder"
                                [style.border-radius]="activeStyleDef ? styleVars['--style-secondary-radius'] || styleVars['--style-radius-button'] : '12px'"
                                [style.color]="accessibleAccentTextColor"
                            >
                                {{ t('smartAccessProjects.signIn.use_biometrics') }}
                            </button>
                        }

                        <!-- HumanAuthn (Zero-Knowledge HumanID) button -->
                        @if (humanAuthnEnabled) {
                            <button
                                type="button"
                                class="h-12 w-full rounded-xl text-base font-semibold transition-colors"
                                [style.background-color]="secondaryButtonBg"
                                [style.border]="secondaryButtonBorder"
                                [style.border-radius]="activeStyleDef ? styleVars['--style-secondary-radius'] || styleVars['--style-radius-button'] : '12px'"
                                [style.color]="accessibleAccentTextColor"
                            >
                                Continue with HumanID (Zero-Knowledge)
                            </button>
                        }

                        <!-- Passkey button -->
                        @if (passkeysEnabled) {
                            <button
                                type="button"
                                class="h-12 w-full rounded-xl text-base font-semibold transition-colors"
                                [style.background-color]="secondaryButtonBg"
                                [style.border]="secondaryButtonBorder"
                                [style.border-radius]="activeStyleDef ? styleVars['--style-secondary-radius'] || styleVars['--style-radius-button'] : '12px'"
                                [style.color]="accessibleAccentTextColor"
                            >
                                {{ t('smartAccessProjects.signIn.use_passkey') }}
                            </button>
                        }
                    }
                </div>
            </ng-template>
        </div>
    </ng-template>

    @if (isFullscreen) {
        <!-- Modal: backdrop + centered panel (max 90% viewport) -->
        <div
            class="fixed inset-0 z-[100000] flex items-center justify-center p-4 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="access-preview-title"
            (click)="toggleFullscreen()"
        >
            <div
                class="pointer-events-none absolute inset-0 bg-slate-950/55 backdrop-blur-[2px] dark:bg-black/70"
                aria-hidden="true"
            ></div>
            <div
                class="relative z-10 flex max-h-[90vh] max-w-[90vw] w-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
                (click)="$event.stopPropagation()"
            >
                <ng-container *ngTemplateOutlet="previewShell"></ng-container>
            </div>
        </div>
    } @else {
        <div
            class="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-gray-700 dark:bg-gray-900"
        >
            <ng-container *ngTemplateOutlet="previewShell"></ng-container>
        </div>
    }
</ng-container>
` }]
  }], null, { branding: [{
    type: Input
  }], form: [{
    type: Input
  }], onEscapeClose: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessSignInPreviewComponent, { className: "AccessSignInPreviewComponent", filePath: "src/app/modules/smart-access/projects/setup/preview/access-sign-in-preview.component.ts", lineNumber: 47 });
})();

export {
  SmartAccessSetupService,
  AccessSignInPreviewComponent
};
//# sourceMappingURL=chunk-AVQBRQAV.js.map
