import {
  ProjectFlowOtpEmailEditorComponent
} from "./chunk-F3XM4DOT.js";
import {
  thresholdScoreBarClass
} from "./chunk-X2HAE4SE.js";
import {
  AccessSignInPreviewComponent
} from "./chunk-KMQVGSKM.js";
import "./chunk-UQNS6UTV.js";
import {
  SmartAccessDeveloperKitComponent
} from "./chunk-JMBULPD3.js";
import {
  SmartAccessWebhookConnectComponent,
  isValidWebhookUrl
} from "./chunk-6EVRFW4L.js";
import {
  SmartAccessProjectsService,
  normalizeProjectFlows,
  smartAccessLoginFlow
} from "./chunk-D2J7A7Z7.js";
import {
  flowStatusTranslationKey,
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-O2IC7JLD.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-FPQIH32V.js";
import "./chunk-B2QXEJLA.js";
import "./chunk-ISZHKXZG.js";
import "./chunk-SQ3TT54P.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-J2FMUI47.js";
import "./chunk-K65S2TGO.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatHint,
  MatLabel
} from "./chunk-IA6ACO6P.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HO2MG2BD.js";
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-3IWEH3PB.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  DecimalPipe,
  JsonPipe,
  NgClass,
  UpperCasePipe,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction4,
  ɵɵpureFunction6,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-QFOMXKRG.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/project-detail/smart-access-project-readiness.util.ts
var SMART_ACCESS_DETAIL_TABS = [
  "overview",
  "auth",
  "security",
  "integrations",
  "usage"
];
var isValidDetailTab = (value) => typeof value === "string" && SMART_ACCESS_DETAIL_TABS.includes(value);
var resolveDetailTabForFragment = (fragment) => {
  const clean = String(fragment || "").trim().toLowerCase();
  if (!clean)
    return null;
  if (clean === "webhooks" || clean === "oidc" || clean === "mcp" || clean === "post-login-redirect") {
    return "integrations";
  }
  if (clean === "protection" || clean === "sessions" || clean === "whitelist" || clean === "step-up-playground" || clean === "step-up") {
    return "security";
  }
  if (clean === "auth" || clean === "methods" || clean === "preview" || clean === "branding")
    return "auth";
  if (clean === "usage" || clean === "sandbox")
    return "usage";
  if (clean === "overview")
    return "overview";
  return null;
};
var isValidHttpUrl = (value) => {
  const raw = String(value || "").trim();
  if (!raw)
    return false;
  try {
    const parsed = new URL(raw);
    return (parsed.protocol === "http:" || parsed.protocol === "https:") && Boolean(parsed.hostname);
  } catch {
    return false;
  }
};
var countActiveLoginMethods = (login) => {
  if (!login)
    return 0;
  let count = 0;
  if (login.email)
    count += 1;
  if (login.phone)
    count += 1;
  if (login.magicLink)
    count += 1;
  if (login.allowPasskeys)
    count += 1;
  if (login.faceLiveness)
    count += 1;
  return count;
};
var hasAnyProtectionEnabled = (prot) => {
  if (!prot?.policies)
    return false;
  return Object.values(prot.policies).some((pol) => pol?.action && pol.action !== "off");
};
var evaluateSmartAccessReadiness = ({ project, flow, oidcConfig, webhookSigning, authProtection, incompleteWizard }) => {
  const login = flow?.loginSettings;
  const methodsConfigured = countActiveLoginMethods(login) > 0;
  const redirectConfigured = isValidHttpUrl(flow?.integrations?.redirectUrl);
  const wizardComplete = incompleteWizard === void 0 ? !isIncompleteSmartAccessWizard(project) : !incompleteWizard;
  const accessRuleReviewed = wizardComplete || Boolean(flow?.security?.source);
  const isLive = Boolean(flow?.status && flow.status !== "draft");
  const brandingObj = project?.branding ?? {};
  const btnColor = String(brandingObj["buttonColor"] || "").toLowerCase();
  const hasCustomBranding = Boolean(brandingObj["logo"] || brandingObj["image"] || btnColor && btnColor !== "#3f3f46" && btnColor !== "#2563eb");
  const webhookReady = Boolean(webhookSigning?.webhookId && webhookSigning?.hasSigningSecret);
  const securityHardened = Boolean(login?.mfaPolicy && login.mfaPolicy !== "off" || hasAnyProtectionEnabled(authProtection));
  const oidcEnabled = Boolean(oidcConfig?.enabled);
  const essentialItems = [
    {
      id: "methods",
      tier: "essential",
      completed: methodsConfigured,
      targetTab: "auth",
      actionType: methodsConfigured ? "tab" : "setup",
      setupStep: 1,
      titleKey: "smartAccessProjects.detail.readiness.items.methods.title",
      hintKey: "smartAccessProjects.detail.readiness.items.methods.hint",
      ctaKey: methodsConfigured ? "smartAccessProjects.detail.readiness.reviewCta" : "smartAccessProjects.detail.readiness.items.methods.cta"
    },
    {
      id: "redirect",
      tier: "essential",
      completed: redirectConfigured,
      targetTab: "integrations",
      actionType: "edit_redirect",
      titleKey: "smartAccessProjects.detail.readiness.items.redirect.title",
      hintKey: "smartAccessProjects.detail.readiness.items.redirect.hint",
      ctaKey: redirectConfigured ? "smartAccessProjects.detail.readiness.reviewCta" : "smartAccessProjects.detail.readiness.items.redirect.cta"
    },
    {
      id: "access_rule",
      tier: "essential",
      completed: accessRuleReviewed,
      targetTab: "security",
      actionType: wizardComplete ? "tab" : "setup",
      setupStep: 2,
      titleKey: "smartAccessProjects.detail.readiness.items.accessRule.title",
      hintKey: "smartAccessProjects.detail.readiness.items.accessRule.hint",
      ctaKey: accessRuleReviewed ? "smartAccessProjects.detail.readiness.reviewCta" : "smartAccessProjects.detail.readiness.items.accessRule.cta"
    },
    {
      id: "activate",
      tier: "essential",
      completed: isLive,
      targetTab: "overview",
      actionType: "activate",
      titleKey: "smartAccessProjects.detail.readiness.items.activate.title",
      hintKey: "smartAccessProjects.detail.readiness.items.activate.hint",
      ctaKey: isLive ? "smartAccessProjects.detail.readiness.liveCta" : "smartAccessProjects.detail.readiness.items.activate.cta"
    }
  ];
  const recommendedItems = [
    {
      id: "branding",
      tier: "recommended",
      completed: hasCustomBranding,
      targetTab: "auth",
      actionType: "setup",
      setupStep: 3,
      titleKey: "smartAccessProjects.detail.readiness.items.branding.title",
      hintKey: "smartAccessProjects.detail.readiness.items.branding.hint",
      ctaKey: "smartAccessProjects.detail.readiness.configureCta"
    },
    {
      id: "webhook",
      tier: "recommended",
      completed: webhookReady,
      targetTab: "integrations",
      fragment: "webhooks",
      actionType: "fragment",
      titleKey: "smartAccessProjects.detail.readiness.items.webhook.title",
      hintKey: "smartAccessProjects.detail.readiness.items.webhook.hint",
      ctaKey: "smartAccessProjects.detail.readiness.configureCta"
    },
    {
      id: "protection",
      tier: "recommended",
      completed: securityHardened,
      targetTab: "security",
      fragment: "protection",
      actionType: "fragment",
      titleKey: "smartAccessProjects.detail.readiness.items.protection.title",
      hintKey: "smartAccessProjects.detail.readiness.items.protection.hint",
      ctaKey: "smartAccessProjects.detail.readiness.configureCta"
    },
    {
      id: "oidc",
      tier: "recommended",
      completed: oidcEnabled,
      targetTab: "integrations",
      fragment: "oidc",
      actionType: "fragment",
      titleKey: "smartAccessProjects.detail.readiness.items.oidc.title",
      hintKey: "smartAccessProjects.detail.readiness.items.oidc.hint",
      ctaKey: "smartAccessProjects.detail.readiness.configureCta"
    }
  ];
  const essentialDone = essentialItems.filter((i) => i.completed).length;
  const essentialTotal = essentialItems.length;
  const essentialPct = Math.round(essentialDone / essentialTotal * 100);
  const recommendedDone = recommendedItems.filter((i) => i.completed).length;
  const recommendedTotal = recommendedItems.length;
  return {
    essentialDone,
    essentialTotal,
    essentialPct,
    recommendedDone,
    recommendedTotal,
    isLaunchReady: essentialDone === essentialTotal,
    nextEssential: essentialItems.find((i) => !i.completed) ?? null,
    essentialItems,
    recommendedItems
  };
};

// src/app/modules/smart-access/projects/project-detail/access-project-detail.component.ts
var _c0 = (a0, a1, a2, a3) => ({ done: a0, total: a1, recDone: a2, recTotal: a3 });
var _c1 = () => ({ key: "botDetection", label: "botDetection" });
var _c2 = () => ({ key: "credentialStuffing", label: "credentialStuffing" });
var _c3 = () => ({ key: "bruteForce", label: "bruteForce" });
var _c4 = () => ({ key: "disposableEmail", label: "disposableEmail" });
var _c5 = () => ({ key: "riskyNetwork", label: "riskyNetwork" });
var _c6 = () => ({ key: "impossibleTravel", label: "impossibleTravel" });
var _c7 = (a0, a1, a2, a3, a4, a5) => [a0, a1, a2, a3, a4, a5];
var _c8 = () => [1, 6, 24];
var _c9 = () => [];
var _c10 = (a0) => ({ status: a0 });
var _forTrack0 = ($index, $item) => $item.labelKey;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.actionType;
var _forTrack3 = ($index, $item) => $item.key;
var _forTrack4 = ($index, $item) => $item._id;
function AccessProjectDetailComponent_ng_container_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.project()._id);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "button", 20);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_22_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openUsers());
    });
    \u0275\u0275elementStart(2, "mat-icon", 21);
    \u0275\u0275text(3, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 20);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_22_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openRecords());
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 22);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_22_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.incompleteWizard() ? ctx_r0.continueSetup() : ctx_r0.openSetup(0));
    });
    \u0275\u0275elementStart(8, "mat-icon", 21);
    \u0275\u0275text(9, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.viewRecords"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r0.incompleteWizard() ? "smartAccessProjects.setup.continue_setup" : "smartAccessProjects.detail.openSetup"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "mat-spinner", 23);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r0.errorKey()), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31)(1, "mat-icon", 186);
    \u0275\u0275text(2, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.readyBadge"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ready_r5 = \u0275\u0275readContextLet(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ready_r5.essentialDone, " / ", ready_r5.essentialTotal, " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 67);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_21_Template_button_click_0_listener() {
      const nextItem_r7 = \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.handleChecklistAction(nextItem_r7));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon", 187);
    \u0275\u0275text(4, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", t_r3("smartAccessProjects.detail.readiness.nextActionPrefix"), " ", t_r3(ctx.titleKey), "");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "span", 188);
    \u0275\u0275elementStart(2, "span", 189);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-slide-toggle", 190);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_22_Template_mat_slide_toggle_change_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onFlowStatusToggle($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-emerald-500", ctx_r0.loginActive())("bg-amber-400", !ctx_r0.loginActive());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r0.flowStatusKey()), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.loginActive())("disabled", ctx_r0.statusSaving());
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.list.active"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 193);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ready_r5 = \u0275\u0275readContextLet(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ready_r5.essentialDone, "/", ready_r5.essentialTotal, " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 194);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.activeMethodsCount(), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 191);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Template_button_click_0_listener() {
      const tab_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectTab(tab_r10));
    })("keydown", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Template_button_keydown_0_listener($event) {
      const \u0275$index_138_r11 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onWorkspaceTabKeydown($event, \u0275$index_138_r11));
    });
    \u0275\u0275elementStart(1, "mat-icon", 192);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Conditional_5_Template, 2, 2, "span", 193)(6, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Conditional_6_Template, 2, 1, "span", 194);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r10 = ctx.$implicit;
    \u0275\u0275nextContext();
    const ready_r5 = \u0275\u0275readContextLet(4);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("id", "sa-tab-" + tab_r10);
    \u0275\u0275attribute("aria-selected", ctx_r0.activeTab() === tab_r10)("tabindex", ctx_r0.activeTab() === tab_r10 ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.detailTabIcon(tab_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3(ctx_r0.detailTabLabelKey(tab_r10)));
    \u0275\u0275advance();
    \u0275\u0275conditional(tab_r10 === "overview" && !ready_r5.isLaunchReady ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(tab_r10 === "auth" && ctx_r0.activeMethodsCount() > 0 ? 6 : -1);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 46);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r12.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 195);
    \u0275\u0275text(1, "lock_open");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("color", brand_r12.titleColor);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 196);
  }
  if (rf & 2) {
    const sw_r13 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275styleProp("background-color", sw_r13.value);
    \u0275\u0275attribute("title", t_r3(sw_r13.labelKey) + " \xB7 " + sw_r13.value);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.copied"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 197);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_84_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.activateProjectFromChecklist());
    });
    \u0275\u0275elementStart(1, "mat-icon", 198);
    \u0275\u0275text(2, "flash_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.statusSaving());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.items.activate.cta"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_93_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 157);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.doneChip"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_93_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 199)(2, "mat-icon", 200);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 12)(5, "div", 30)(6, "span", 136);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_93_Conditional_8_Template, 2, 1, "span", 157);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 34);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 201);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_93_Template_button_click_11_listener() {
      const item_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.handleChecklistAction(item_r16));
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r16 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("text-emerald-600", item_r16.completed)("dark:text-emerald-400", item_r16.completed)("text-amber-500", !item_r16.completed);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.completed ? "check_circle" : "radio_button_unchecked", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3(item_r16.titleKey), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r16.completed ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(item_r16.hintKey), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", item_r16.id === "activate" && ctx_r0.statusSaving());
    \u0275\u0275attribute("data-checklist-id", item_r16.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3(item_r16.ctaKey), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_102_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 202)(2, "mat-icon", 203);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 12)(5, "div", 54)(6, "span", 204);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 205);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 34);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 206);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_102_Template_button_click_12_listener() {
      const item_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.handleChecklistAction(item_r18));
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r18 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275classProp("text-emerald-600", item_r18.completed)("text-stone-400", !item_r18.completed);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r18.completed ? "check_circle" : "add_circle_outline", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3(item_r18.titleKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(item_r18.completed ? "smartAccessProjects.detail.readiness.doneChip" : "smartAccessProjects.detail.readiness.optionalChip"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(item_r18.hintKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(item_r18.ctaKey), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_163_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 46);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r12.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_164_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 207);
    \u0275\u0275text(1, "lock_open");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("color", brand_r12.titleColor);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_172_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3(ctx), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_173_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_9_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", (tmp_9_0 = ctx_r0.flow()) == null ? null : tmp_9_0.status, " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_174_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-slide-toggle", 190);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_174_Template_mat_slide_toggle_change_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onFlowStatusToggle($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("checked", ctx_r0.loginActive())("disabled", ctx_r0.statusSaving());
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.list.active"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_181_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 208);
  }
  if (rf & 2) {
    const sw_r20 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275styleProp("background-color", sw_r20.value);
    \u0275\u0275attribute("title", t_r3(sw_r20.labelKey) + " \xB7 " + sw_r20.value);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_182_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 209);
    \u0275\u0275element(1, "img", 210);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("background-color", brand_r12.imageBackgroundColor);
    \u0275\u0275advance();
    \u0275\u0275property("src", brand_r12.image, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_191_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_191_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleOtpEmailEditor());
    });
    \u0275\u0275elementStart(1, "mat-icon", 110);
    \u0275\u0275text(2, "email");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.detail.emailTemplate.title"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_197_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 111)(1, "mat-icon", 104);
    \u0275\u0275text(2, "mail");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const login_r22 = \u0275\u0275readContextLet(1);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.email_" + login_r22.emailGateway), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_198_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 111)(1, "mat-icon", 104);
    \u0275\u0275text(2, "phone");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const login_r22 = \u0275\u0275readContextLet(1);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.phone_" + login_r22.phoneGateway), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_199_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 112)(1, "mat-icon", 104);
    \u0275\u0275text(2, "fingerprint");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.biometrics"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_200_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 113)(1, "mat-icon", 104);
    \u0275\u0275text(2, "security");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.passkeys"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_201_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 114)(1, "mat-icon", 104);
    \u0275\u0275text(2, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.magicLink.badge"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_202_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 115)(1, "mat-icon", 104);
    \u0275\u0275text(2, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const login_r22 = \u0275\u0275readContextLet(1);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.mfa.badge_" + login_r22.mfaPolicy), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_203_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 116);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.noMethods"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 213)(1, "mat-form-field", 216)(2, "mat-label");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 217);
    \u0275\u0275elementStart(5, "mat-hint");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 218)(8, "mat-slide-toggle", 219);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.magicLink.ttlLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.magicLink.ttlHint"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.magicLink.sameBrowser"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.saving"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.magicLink.save"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 117)(1, "div", 211)(2, "div")(3, "div", 136);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 34);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-slide-toggle", 212);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Conditional_9_Template, 10, 3, "div", 213);
    \u0275\u0275elementStart(10, "div", 214)(11, "button", 215);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.saveMagicLinkSettings());
    });
    \u0275\u0275template(12, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Conditional_12_Template, 1, 1)(13, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Conditional_13_Template, 1, 1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const mlForm_r24 = ctx;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", mlForm_r24);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.magicLink.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.magicLink.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.magicLink.enabled"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_14_0 = mlForm_r24.get("magicLink")) == null ? null : tmp_14_0.value) ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.magicLinkSaving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.magicLinkSaving() ? 12 : 13);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 225)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 227);
    \u0275\u0275elementStart(4, "mat-hint");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.mfa.issuerLabel"));
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", ((tmp_12_0 = ctx_r0.project()) == null ? null : tmp_12_0.name) || "Verifik");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.mfa.issuerHint"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.saving"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.mfa.save"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 118)(1, "div", 220)(2, "div", 136);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 34);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 183)(7, "mat-form-field", 216)(8, "mat-label");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-select", 221)(11, "mat-option", 222);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-option", 223);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-option", 224);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(17, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Conditional_17_Template, 6, 3, "mat-form-field", 225);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 226)(19, "button", 215);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.saveMfaPolicy());
    });
    \u0275\u0275template(20, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Conditional_20_Template, 1, 1)(21, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Conditional_21_Template, 1, 1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const mfForm_r26 = ctx;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", mfForm_r26);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.mfa.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.mfa.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.mfa.policyLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.mfa.policy_off"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.mfa.policy_optional"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.mfa.policy_required"));
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = mfForm_r26.get("mfaPolicy")) == null ? null : tmp_17_0.value) !== "off" ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.mfaSaving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.mfaSaving() ? 20 : 21);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 119)(1, "project-flow-otp-email-editor", 228);
    \u0275\u0275listener("closed", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Template_project_flow_otp_email_editor_closed_1_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.closeOtpEmailEditor());
    })("saved", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Template_project_flow_otp_email_editor_saved_1_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onOtpEmailSaved());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_10_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_14_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("flowId", ctx_r0.flow()._id)("projectName", ((tmp_10_0 = ctx_r0.project()) == null ? null : tmp_10_0.name) || "Verifik")("branding", ctx_r0.otpEmailBranding())("emailTemplates", (tmp_12_0 = ctx_r0.flow()) == null ? null : tmp_12_0.emailTemplates)("emailTemplateDesign", ((tmp_13_0 = ctx_r0.flow()) == null ? null : tmp_13_0.emailTemplateDesign) || "standard")("isTccOtpEmailClient", ((tmp_14_0 = ctx_r0.flow()) == null ? null : tmp_14_0.isTccOtpEmailClient) === true);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 120)(1, "div", 229)(2, "div", 85)(3, "span", 168);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 230);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 231);
    \u0275\u0275element(8, "div", 232);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const login_r22 = \u0275\u0275readContextLet(1);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.livenessScore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", login_r22.livenessMinScorePct, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", login_r22.livenessMinScorePct, "%");
    \u0275\u0275property("ngClass", ctx_r0.scoreBarClass(login_r22.livenessMinScorePct));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_208_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 121)(1, "div", 233)(2, "h2", 59);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 60);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 234);
    \u0275\u0275element(7, "access-sign-in-preview", 235);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.previewTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.previewSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("form", ctx)("branding", ctx_r0.brandingPreview());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_223_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 123)(1, "mat-icon", 104);
    \u0275\u0275text(2, "api");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.source_API"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_224_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 124)(1, "mat-icon", 104);
    \u0275\u0275text(2, "upload_file");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.source_CSV"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_225_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 114)(1, "mat-icon", 104);
    \u0275\u0275text(2, "how_to_reg");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.source_SMART_ENROLL"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_226_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125)(1, "mat-icon", 104);
    \u0275\u0275text(2, "remove_circle_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.source_NONE"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_227_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 126)(1, "code", 236);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 237);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_227_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r28);
      \u0275\u0275nextContext();
      const security_r29 = \u0275\u0275readContextLet(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyValue(security_r29.apiUrl || ""));
    });
    \u0275\u0275element(4, "mat-icon", 238);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const security_r29 = \u0275\u0275readContextLet(2);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(security_r29.apiUrl);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.detail.copy"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_228_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 127);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.source_SMART_ENROLL_hint"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_229_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 128)(1, "header", 107)(2, "div")(3, "h2", 59);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 60);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 161);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_229_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.saveSessionPolicy());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 83)(10, "mat-form-field", 239)(11, "mat-label");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 240);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-form-field", 239)(15, "mat-label");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "input", 241);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-form-field", 239)(19, "mat-label");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 242);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-form-field", 239)(23, "mat-label");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275element(25, "input", 243);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 244)(27, "div")(28, "p", 245);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 80);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(32, "mat-slide-toggle", 246);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.sessionSaving() || !((tmp_13_0 = ctx_r0.flow()) == null ? null : tmp_13_0._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.save"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.sessionPolicy.accessTokenTtl"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.sessionPolicy.sessionTtl"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.sessionPolicy.idleTimeout"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.sessionPolicy.maxActiveSessions"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.singleSessionOnly"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.singleSessionHint"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_21_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 262);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_21_For_1_Template_button_click_0_listener() {
      const hrs_r34 = \u0275\u0275restoreView(_r33).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r0.setAttackDuration(hrs_r34));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const hrs_r34 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(6);
    \u0275\u0275property("color", ctx_r0.attackModeDurationHours() === hrs_r34 ? "primary" : void 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", hrs_r34, "h ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275repeaterCreate(0, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_21_For_1_Template, 2, 2, "button", 260, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(2, "button", 261);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_21_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.toggleAttackMode(true));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(2, _c8));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.attackModeBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.enableAttackMode"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 263);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.toggleAttackMode(false));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.attackModeBusy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.disableAttackMode"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_For_25_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 265);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const act_r36 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275property("value", act_r36);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.actions." + act_r36), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 225)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-select", 264);
    \u0275\u0275repeaterCreate(4, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_For_25_For_5_Template, 2, 2, "mat-option", 265, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pol_r37 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.protection.policies." + pol_r37.label));
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", pol_r37.key);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.policyActions);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 181)(1, "div", 266)(2, "span", 267);
    \u0275\u0275text(3, " GA Step-Up Authentication API (/v3/auth/step-up) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 268);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_45_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.stepUpApiSnippet));
    });
    \u0275\u0275element(5, "mat-icon", 269);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "pre", 270);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.stepUpApiSnippet);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_For_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 275);
    \u0275\u0275text(1, " DUPLICATED ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_For_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 276);
    \u0275\u0275text(1, " BLOCKED ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 273)(1, "div", 12)(2, "div", 249)(3, "span", 274);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_For_5_Conditional_5_Template, 2, 0, "span", 275)(6, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_For_5_Conditional_6_Template, 2, 0, "span", 276);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 277);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 278);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_For_5_Template_button_click_9_listener() {
      const dev_r40 = \u0275\u0275restoreView(_r39).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r0.toggleDeviceBlock(dev_r40));
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dev_r40 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(dev_r40.deviceLabel || dev_r40.fingerprintHash.slice(0, 12));
    \u0275\u0275advance();
    \u0275\u0275conditional(dev_r40.duplicatedDevice ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(dev_r40.status === "blocked" ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", dev_r40.lastIp || "\u2014", " \xB7 ", dev_r40.loginCount || 1, " logins ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.deviceActionBusyId() === dev_r40._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dev_r40.status === "blocked" ? t_r3("smartAccessProjects.detail.protection.unblockDevice") : t_r3("smartAccessProjects.detail.protection.blockDevice"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 259)(1, "h3", 271);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 272);
    \u0275\u0275repeaterCreate(4, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_For_5_Template, 11, 7, "div", 273, _forTrack4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.trackedDevicesTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.authDevices());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 247)(1, "header", 107)(2, "div")(3, "h2", 59);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 60);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 161);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.saveAuthProtectionPolicies());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 248)(10, "div", 12)(11, "div", 249)(12, "mat-icon", 250);
    \u0275\u0275text(13, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 136);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 251);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "p", 131);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 30);
    \u0275\u0275template(21, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_21_Template, 4, 3)(22, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_22_Template, 2, 2, "button", 252);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 253);
    \u0275\u0275repeaterCreate(24, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_For_25_Template, 6, 2, "mat-form-field", 225, _forTrack3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 254)(27, "div", 255)(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementStart(30, "strong", 256);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementStart(34, "strong", 256);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 30)(37, "button", 257);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.scrollToStepUpPlayground());
    });
    \u0275\u0275elementStart(38, "mat-icon", 21);
    \u0275\u0275text(39, "science");
    \u0275\u0275elementEnd();
    \u0275\u0275text(40, " Open Step-Up Playground ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 258);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.toggleStepUpSnippet());
    });
    \u0275\u0275elementStart(42, "mat-icon", 21);
    \u0275\u0275text(43, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(45, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_45_Template, 8, 1, "div", 181)(46, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Conditional_46_Template, 6, 1, "div", 259);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_26_0;
    let tmp_28_0;
    const prot_r41 = \u0275\u0275nextContext();
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.authProtectionSaving() || !((tmp_15_0 = ctx_r0.flow()) == null ? null : tmp_15_0._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.save"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", prot_r41.attackModeActive ? "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40" : "border-stone-200 bg-stone-50 dark:border-gray-700 dark:bg-gray-900/60");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", prot_r41.attackModeActive ? "text-rose-600" : "text-stone-500");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.attackModeTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", prot_r41.attackModeActive ? "bg-rose-600 text-white" : "bg-stone-200 text-stone-700 dark:bg-gray-700 dark:text-stone-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prot_r41.attackModeActive ? t_r3("smartAccessProjects.detail.protection.attackActive") : t_r3("smartAccessProjects.detail.protection.attackStandby"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.attackModeDesc"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!prot_r41.attackModeActive ? 21 : 22);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction6(25, _c7, \u0275\u0275pureFunction0(19, _c1), \u0275\u0275pureFunction0(20, _c2), \u0275\u0275pureFunction0(21, _c3), \u0275\u0275pureFunction0(22, _c4), \u0275\u0275pureFunction0(23, _c5), \u0275\u0275pureFunction0(24, _c6)));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.blockedDevicesStat"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_26_0 = prot_r41.stats == null ? null : prot_r41.stats.blockedDevicesCount) !== null && tmp_26_0 !== void 0 ? tmp_26_0 : 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.riskEventsStat"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_28_0 = prot_r41.stats == null ? null : prot_r41.stats.recentRiskEvents24h) !== null && tmp_28_0 !== void 0 ? tmp_28_0 : 0);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.protection.stepUpApiSnippet"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showStepUpSnippet() ? 45 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.authDevices().length > 0 ? 46 : -1);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Conditional_0_Template, 47, 32, "section", 247);
  }
  if (rf & 2) {
    let tmp_10_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional((tmp_10_0 = ctx_r0.authProtectionForm()) ? 0 : -1, tmp_10_0);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_257_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 265);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r43 = ctx.$implicit;
    \u0275\u0275property("value", u_r43._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", u_r43.email || u_r43.phone || u_r43.externalUserId || u_r43._id, " ", u_r43.mfaEnabled ? " (MFA active)" : "", " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_257_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 279);
    \u0275\u0275text(2, " Quick-fill Existing Project User ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 280);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_257_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r42);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectStepUpUser($event));
    });
    \u0275\u0275elementStart(4, "option", 281);
    \u0275\u0275text(5, "-- Custom email or AuthUser ID --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(6, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_257_For_7_Template, 2, 3, "option", 265, _forTrack4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r0.stepUpAuthUserId());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.projectAuthUsers());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_272_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 282);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_272_Template_button_click_0_listener() {
      const preset_r45 = \u0275\u0275restoreView(_r44).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectStepUpActionPreset(preset_r45));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r45 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r0.stepUpActionType() === preset_r45.actionType ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200" : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", preset_r45.actionType, " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_278_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 149);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.stepUpMetadataError());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_284_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 152)(1, "input", 283);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_284_Template_input_change_1_listener() {
      const method_r47 = \u0275\u0275restoreView(_r46).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleStepUpMethod(method_r47.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 12)(3, "span", 284);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 285);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const method_r47 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r0.isStepUpMethodSelected(method_r47.id) ? "border-indigo-400 bg-indigo-50/70 text-stone-900 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-stone-100" : "border-stone-200 bg-white text-stone-700 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.isStepUpMethodSelected(method_r47.id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(method_r47.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(method_r47.hint);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_291_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 157);
    \u0275\u0275text(1, " Authorized ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_292_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 286);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_292_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r48);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.authorizeTestCallbackAndRetry());
    });
    \u0275\u0275text(1, " Authorize Callback Origin ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r0.redirectSaving());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_295_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 288);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_295_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.authorizeTestCallbackAndRetry());
    });
    \u0275\u0275text(1, " Authorize Test Callback on Project ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.redirectSaving());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_295_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_295_Conditional_3_Template, 2, 1, "button", 287);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.stepUpCreateError());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.stepUpNeedsCallbackOrigin() ? 3 : -1);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_301_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 162)(1, "div", 170)(2, "div", 30)(3, "span", 289);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 290);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 291);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_301_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.refreshStepUpChallenge());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 292)(11, "div", 293)(12, "div", 12)(13, "span", 294);
    \u0275\u0275text(14, "Challenge ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "code", 295);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 296);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_301_Template_button_click_17_listener($event) {
      const ch_r51 = \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ch_r51.challengeId, $event, "stepup_id"));
    });
    \u0275\u0275elementStart(18, "mat-icon", 297);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 293)(21, "div", 12)(22, "span", 294);
    \u0275\u0275text(23, "Action Hash (SHA-256)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "code", 295);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 298);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_301_Template_button_click_26_listener($event) {
      const ch_r51 = \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ch_r51.actionHash, $event, "stepup_hash"));
    });
    \u0275\u0275elementStart(27, "mat-icon", 297);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 299)(30, "span", 300);
    \u0275\u0275text(31, "Expires At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "code", 301);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "div", 302)(35, "a", 303)(36, "mat-icon", 297);
    \u0275\u0275text(37, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 304);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_301_Template_button_click_39_listener($event) {
      \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.stepUpLaunchUrl(), $event, "stepup_url"));
    });
    \u0275\u0275elementStart(40, "mat-icon", 297);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ch_r51 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" Challenge Created (", \u0275\u0275pipeBind1(5, 14, ch_r51.status), ") ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ch_r51.sandbox ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/80 dark:bg-amber-950/60 dark:text-amber-300" : "border-emerald-300 bg-white text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ch_r51.sandbox ? "Sandbox" : "Live", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.stepUpStatusRefreshing());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.stepUpStatusRefreshing() ? "Refreshing..." : "Refresh Status", " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ch_r51.challengeId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.copiedKey() === "stepup_id" ? "check" : "content_copy");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ch_r51.actionHash);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.copiedKey() === "stepup_hash" ? "check" : "content_copy");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ch_r51.expiresAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("href", ctx_r0.stepUpLaunchUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Launch /step-up/", ch_r51.challengeId, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.copiedKey() === "stepup_url" ? "check" : "content_copy");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedKey() === "stepup_url" ? "Copied Link" : "Copy Challenge Link", " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_330_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.stepUpVerifyError(), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 310);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r52 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r52);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 312);
    \u0275\u0275text(1, "Matched");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 313);
    \u0275\u0275text(1, "Mismatch");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 162)(1, "div", 170)(2, "span", 305)(3, "mat-icon", 104);
    \u0275\u0275text(4, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 54)(7, "span", 290);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 306);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 151)(12, "div", 307)(13, "span", 294);
    \u0275\u0275text(14, "Verified Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 308);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 307)(18, "span", 294);
    \u0275\u0275text(19, "AMR Claims");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 309);
    \u0275\u0275repeaterCreate(21, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_For_22_Template, 2, 1, "span", 310, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 307)(24, "div", 135)(25, "span", 311);
    \u0275\u0275text(26, "Action Hash Match");
    \u0275\u0275elementEnd();
    \u0275\u0275template(27, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_Conditional_27_Template, 2, 0, "span", 312)(28, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_Conditional_28_Template, 2, 0, "span", 313);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "code", 314);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const vr_r53 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", vr_r53.valid ? "Verified AAL2 Proof" : "Invalid Proof", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", vr_r53.sandbox ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/80 dark:bg-amber-950/60 dark:text-amber-300" : "border-emerald-300 bg-white text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", vr_r53.sandbox ? "Sandbox" : "Live", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", vr_r53.acr || "aal2", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(vr_r53.verifiedMethod);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(vr_r53.amr || \u0275\u0275pureFunction0(7, _c9));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.stepUpActionHashMatch() ? 27 : 28);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(vr_r53.actionHash);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_332_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 315);
    \u0275\u0275text(2, " Decoded Proof JWT Claims ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "pre", 316);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "json");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 319);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.developerKit.webhookConnect.invalidUrl"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 317);
    \u0275\u0275listener("ngSubmit", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r54);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.savePostLoginRedirectUrl());
    });
    \u0275\u0275elementStart(1, "input", 318);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r54);
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.redirectUrlDraft.set($event);
      return \u0275\u0275resetView(ctx_r0.redirectUrlError.set(false));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Conditional_2_Template, 2, 1, "span", 319);
    \u0275\u0275elementStart(3, "div", 30)(4, "button", 320);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 321);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r54);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.useTestCallbackForRedirect(false));
    });
    \u0275\u0275text(7, " Use Verifik Test Callback ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 322);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r54);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.editingRedirectUrl.set(false));
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r0.redirectUrlDraft());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.redirectUrlError() ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.redirectSaving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.developerKit.webhookConnect.saveRedirect"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.developerKit.webhookConnect.cancel"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_351_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r55 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 325);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_351_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r55);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.useTestCallbackForRedirect(true));
    });
    \u0275\u0275text(1, " Use Verifik Test Callback ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r0.redirectSaving());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_351_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 170)(1, "a", 323);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_351_Conditional_3_Template, 2, 1, "button", 324);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const integrations_r56 = \u0275\u0275readContextLet(3);
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("href", integrations_r56.redirectUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(integrations_r56.redirectUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(integrations_r56.redirectUrl !== ctx_r0.testCallbackUrl() ? 3 : -1);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 170)(1, "span", 326);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 325);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r57);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.useTestCallbackForRedirect(true));
    });
    \u0275\u0275text(4, " Use Verifik Test Callback ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.noValue"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.redirectSaving());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_359_Template(rf, ctx) {
  if (rf & 1) {
    const _r58 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 327);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_359_Template_button_click_0_listener() {
      const whUrl_r59 = \u0275\u0275restoreView(_r58);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(whUrl_r59));
    });
    \u0275\u0275elementStart(1, "mat-icon", 297);
    \u0275\u0275text(2, "content_copy");
    \u0275\u0275elementEnd()();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_372_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r61 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 263);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_372_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r61);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.sendTestWebhook());
    });
    \u0275\u0275elementStart(1, "mat-icon", 110);
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_10_0;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.webhookTestBusy() || !((tmp_10_0 = ctx_r0.flow()) == null ? null : tmp_10_0._id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.sendTest"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_372_Template(rf, ctx) {
  if (rf & 1) {
    const _r60 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_372_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r60);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.editingWebhookSection.set(!ctx_r0.editingWebhookSection()));
    });
    \u0275\u0275elementStart(2, "mat-icon", 110);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 263);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_372_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r60);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.rotateWebhookSecret());
    });
    \u0275\u0275elementStart(6, "mat-icon", 110);
    \u0275\u0275text(7, "key");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_372_Conditional_9_Template, 4, 2, "button", 252);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_12_0;
    let tmp_13_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.editingWebhookSection() ? "close" : "edit");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.editingWebhookSection() ? t_r3("smartAccessProjects.close") : t_r3("smartAccessProjects.developerKit.webhookConnect.changeEndpoint"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.webhookSigningBusy() || !((tmp_11_0 = ctx_r0.flow()) == null ? null : tmp_11_0._id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((tmp_12_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_12_0.hasSigningSecret) ? t_r3("smartAccessProjects.detail.webhookSigning.rotateSecret") : t_r3("smartAccessProjects.detail.webhookSigning.generateSecret"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_13_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_13_0.webhookActive) ? 9 : -1);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_373_Template(rf, ctx) {
  if (rf & 1) {
    const _r62 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 177)(1, "app-smart-access-webhook-connect", 328);
    \u0275\u0275listener("connected", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_373_Template_app_smart_access_webhook_connect_connected_1_listener($event) {
      \u0275\u0275restoreView(_r62);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onDetailWebhookConnected($event));
    })("cancelled", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_373_Template_app_smart_access_webhook_connect_cancelled_1_listener() {
      \u0275\u0275restoreView(_r62);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.editingWebhookSection.set(false));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_13_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("projectId", ((tmp_9_0 = ctx_r0.project()) == null ? null : tmp_9_0._id) || "")("projectName", (tmp_10_0 = (tmp_10_0 = ctx_r0.project()) == null ? null : tmp_10_0.name) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : null)("flowId", (tmp_11_0 = (tmp_11_0 = ctx_r0.flow()) == null ? null : tmp_11_0._id) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : null)("webhookSigning", ctx_r0.webhookSigningConfig())("showCancel", !!((tmp_13_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_13_0.webhookId));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Template(rf, ctx) {
  if (rf & 1) {
    const _r63 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 178)(1, "div", 12)(2, "p", 329);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 330);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 237);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Template_button_click_6_listener() {
      const newWhSecret_r64 = \u0275\u0275restoreView(_r63);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(newWhSecret_r64));
    });
    \u0275\u0275element(7, "mat-icon", 238);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.webhookSigning.secretOneTime"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 333);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("href", "/smart-monitor/webhooks/" + ctx, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.developerKit.webhookConnect.deliveryLogsLink"), " \u2197 ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Template(rf, ctx) {
  if (rf & 1) {
    const _r65 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 179)(1, "div", 249)(2, "span", 331);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 332);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 30)(7, "button", 258);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r65);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleWebhookVerifySnippet());
    });
    \u0275\u0275elementStart(8, "mat-icon", 21);
    \u0275\u0275text(9, "code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Conditional_11_Template, 2, 2, "a", 333);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_10_0;
    let tmp_12_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.secretLabel"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_10_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_10_0.hasSigningSecret) ? ((tmp_10_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_10_0.signingSecretPreview) || "whsec_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" : t_r3("smartAccessProjects.detail.webhookSigning.notConfigured"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.verifySnippet"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_12_0 = (tmp_12_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_12_0.webhookId) ? 11 : -1, tmp_12_0);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const testRes_r66 = \u0275\u0275nextContext();
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.testDeliveredDetail", \u0275\u0275pureFunction1(1, _c10, testRes_r66.statusCode || 200)), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const testRes_r66 = \u0275\u0275nextContext();
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", testRes_r66.error || t_r3("smartAccessProjects.detail.webhookSigning.testFailedToast"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 180);
    \u0275\u0275template(1, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Conditional_1_Template, 1, 3)(2, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const testRes_r66 = ctx;
    \u0275\u0275property("ngClass", testRes_r66.delivered ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" : "bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275conditional(testRes_r66.delivered ? 1 : 2);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Template(rf, ctx) {
  if (rf & 1) {
    const _r67 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 181)(1, "div", 266)(2, "span", 267);
    \u0275\u0275text(3, " X-Verifik-Signature (Node.js) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 268);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r67);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.webhookVerifySnippet));
    });
    \u0275\u0275element(5, "mat-icon", 269);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "pre", 270);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.webhookVerifySnippet);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r69 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 339)(1, "div", 12)(2, "p", 329);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 330);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 237);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Conditional_23_Template_button_click_6_listener() {
      const newSecret_r70 = \u0275\u0275restoreView(_r69);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.copyValue(newSecret_r70));
    });
    \u0275\u0275element(7, "mat-icon", 238);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.secretOneTime"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 346);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Added ", ctx_r0.testCallbackUrl(), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 347);
    \u0275\u0275text(1, " Already in Redirect URIs ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r68 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 334)(1, "header", 107)(2, "div")(3, "h2", 59);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 60);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 30)(8, "button", 263);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r68);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.rotateOidcSecret());
    });
    \u0275\u0275elementStart(9, "mat-icon", 21);
    \u0275\u0275text(10, "key");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 161);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r68);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.saveOidcConfig());
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 335)(15, "div", 336)(16, "span", 245);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "mat-slide-toggle", 337);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 336)(20, "span", 245);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "mat-slide-toggle", 338);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Conditional_23_Template, 8, 2, "div", 339);
    \u0275\u0275elementStart(24, "div", 335)(25, "div", 340)(26, "div", 12)(27, "span", 341);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "code", 342);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 237);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r68);
      const oidc_r71 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(oidc_r71.clientId));
    });
    \u0275\u0275element(32, "mat-icon", 238);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 340)(34, "div", 12)(35, "span", 341);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "code", 342);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "button", 237);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r68);
      const oidc_r71 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(oidc_r71.jwksUri));
    });
    \u0275\u0275element(40, "mat-icon", 238);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 340)(42, "div", 12)(43, "span", 341);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "code", 342);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 237);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r68);
      const oidc_r71 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(oidc_r71.discoveryUrl));
    });
    \u0275\u0275element(48, "mat-icon", 238);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 340)(50, "div", 12)(51, "span", 341);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "code", 342);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "div", 183)(56, "div", 343)(57, "mat-form-field", 239)(58, "mat-label");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275element(60, "textarea", 344);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 30)(62, "button", 345);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template_button_click_62_listener() {
      \u0275\u0275restoreView(_r68);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.useTestCallbackInOidc());
    });
    \u0275\u0275elementStart(63, "mat-icon", 21);
    \u0275\u0275text(64, "add_link");
    \u0275\u0275elementEnd();
    \u0275\u0275text(65, " Use Verifik Test Callback ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(66, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Conditional_66_Template, 2, 1, "span", 346)(67, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Conditional_67_Template, 2, 0, "span", 347);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "mat-form-field", 239)(69, "mat-label");
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275element(71, "textarea", 348);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_15_0;
    let tmp_17_0;
    let tmp_21_0;
    let tmp_31_0;
    const oidc_r71 = \u0275\u0275nextContext();
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.oidc.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.oidc.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.oidcSaving() || !((tmp_15_0 = ctx_r0.flow()) == null ? null : tmp_15_0._id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.oidc.rotateSecret"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.oidcSaving() || !((tmp_17_0 = ctx_r0.flow()) == null ? null : tmp_17_0._id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.oidc.save"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.enabled"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.requirePkce"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_21_0 = ctx_r0.rotatedClientSecret()) ? 23 : -1, tmp_21_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.clientId"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(oidc_r71.clientId);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.jwksUri"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(oidc_r71.jwksUri);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.discoveryUrl"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(oidc_r71.discoveryUrl);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.clientSecret"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", oidc_r71.hasClientSecret ? oidc_r71.clientSecretPreview || "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" : t_r3("smartAccessProjects.detail.oidc.publicClient"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.redirectUris"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.oidcSaving() || !((tmp_31_0 = ctx_r0.flow()) == null ? null : tmp_31_0._id));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.oidcTestCallbackNotice() === "added" ? 66 : ctx_r0.oidcTestCallbackNotice() === "exists" ? 67 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.oidc.postLogoutRedirectUris"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_0_Template, 72, 22, "section", 334);
  }
  if (rf & 2) {
    let tmp_10_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional((tmp_10_0 = ctx_r0.oidcForm()) ? 0 : -1, tmp_10_0);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_382_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 350);
    \u0275\u0275text(1, " SANDBOX ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_382_Template(rf, ctx) {
  if (rf & 1) {
    const _r72 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 70)(1, "header", 107)(2, "div")(3, "div", 249)(4, "h2", 59);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 349);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_382_Conditional_8_Template, 2, 0, "span", 350);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 60);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 351)(12, "span", 189);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-slide-toggle", 190);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_382_Template_mat_slide_toggle_change_14_listener($event) {
      \u0275\u0275restoreView(_r72);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onSandboxModeToggle($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 352)(16, "div", 353)(17, "span", 354);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 355);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "number");
    \u0275\u0275pipe(22, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 356);
    \u0275\u0275element(24, "div", 357);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 358)(26, "div", 359)(27, "span", 294);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 360);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 359)(33, "span", 294);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 360);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 359)(39, "span", 294);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 360);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 359)(45, "span", 294);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 361);
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "number");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const usage_r73 = ctx;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", usage_r73.period, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(usage_r73.sandboxMode ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", usage_r73.plan.name, " \xB7 ", t_r3("smartAccessProjects.detail.usage.subtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.sandboxToggle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", usage_r73.sandboxMode)("disabled", ctx_r0.sandboxModeBusy());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.mauProgress"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(21, 21, usage_r73.live.uniqueMau), " / ", \u0275\u0275pipeBind1(22, 23, usage_r73.plan.mauIncluded), " MAU ");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", usage_r73.live.mauUtilizationPct, "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.returningMau"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 25, usage_r73.live.returningMau), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.totalLogins"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 27, usage_r73.live.totalLogins), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.stepUps"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(43, 29, usage_r73.live.stepUpCompleted), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.sandboxLogins"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(49, 31, usage_r73.sandbox.totalLogins), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2)(3)(4);
    \u0275\u0275elementStart(5, "div", 24)(6, "div", 25)(7, "div", 26)(8, "div", 27);
    \u0275\u0275element(9, "progress", 28);
    \u0275\u0275elementStart(10, "span", 29);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 12)(13, "div", 30);
    \u0275\u0275template(14, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_14_Template, 4, 1, "span", 31)(15, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_15_Template, 2, 2, "span", 32);
    \u0275\u0275elementStart(16, "span", 33);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "p", 34);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 35);
    \u0275\u0275template(21, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_21_Template, 5, 2, "button", 36)(22, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_22_Template, 5, 8, "div", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 38);
    \u0275\u0275repeaterCreate(24, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Template, 7, 7, "button", 39, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 40);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_26_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("overview"));
    });
    \u0275\u0275elementStart(27, "div", 41)(28, "div", 42)(29, "section", 43)(30, "div", 44)(31, "div", 45);
    \u0275\u0275template(32, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_32_Template, 1, 1, "img", 46)(33, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_33_Template, 2, 2, "mat-icon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 48)(35, "span", 49);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "h2", 50);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p", 34);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 51)(42, "div", 52);
    \u0275\u0275repeaterCreate(43, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_44_Template, 1, 3, "span", 53, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 54)(46, "button", 55);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(3));
    });
    \u0275\u0275elementStart(47, "mat-icon", 56);
    \u0275\u0275text(48, "palette");
    \u0275\u0275elementEnd();
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 57);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(52, "section", 58)(53, "div")(54, "h2", 59);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "p", 60);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 61)(59, "code", 62);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "button", 63);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_61_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.liveUrl(), $event, "liveUrl"));
    });
    \u0275\u0275elementStart(62, "mat-icon", 64);
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(64, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_64_Template, 2, 1, "span", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 66)(66, "button", 67);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openLive());
    });
    \u0275\u0275elementStart(67, "mat-icon", 68);
    \u0275\u0275text(68, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "button", 69);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_70_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275elementStart(71, "mat-icon", 68);
    \u0275\u0275text(72, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275text(73);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(74, "section", 70)(75, "header", 71)(76, "div")(77, "div", 30)(78, "h2", 59);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "span", 72);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "p", 60);
    \u0275\u0275text(83);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(84, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_84_Template, 4, 2, "button", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "div", 74)(86, "div", 75)(87, "h3", 76);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "span", 77);
    \u0275\u0275text(90);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(91, "div", 78);
    \u0275\u0275repeaterCreate(92, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_93_Template, 13, 13, "div", 79, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "div")(95, "div", 75)(96, "h3", 76);
    \u0275\u0275text(97);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "span", 80);
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(100, "div", 81);
    \u0275\u0275repeaterCreate(101, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_102_Template, 14, 9, "div", 82, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(103, "div", 83)(104, "button", 84);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_104_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275elementStart(105, "div")(106, "div", 85)(107, "span", 86);
    \u0275\u0275text(108);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "mat-icon", 87);
    \u0275\u0275text(110, "fingerprint");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(111, "p", 88);
    \u0275\u0275text(112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "p", 60);
    \u0275\u0275text(114);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(115, "span", 89);
    \u0275\u0275text(116);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(117, "button", 84);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_117_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("security"));
    });
    \u0275\u0275elementStart(118, "div")(119, "div", 85)(120, "span", 86);
    \u0275\u0275text(121);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(122, "mat-icon", 87);
    \u0275\u0275text(123, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(124, "p", 90);
    \u0275\u0275text(125);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(126, "p", 60);
    \u0275\u0275text(127);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(128, "span", 89);
    \u0275\u0275text(129);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(130, "button", 84);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_130_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("integrations"));
    });
    \u0275\u0275elementStart(131, "div")(132, "div", 85)(133, "span", 86);
    \u0275\u0275text(134);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(135, "mat-icon", 91);
    \u0275\u0275text(136, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(137, "p", 92);
    \u0275\u0275text(138);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(139, "p", 60);
    \u0275\u0275text(140);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(141, "span", 89);
    \u0275\u0275text(142);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(143, "button", 84);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_143_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("usage"));
    });
    \u0275\u0275elementStart(144, "div")(145, "div", 85)(146, "span", 86);
    \u0275\u0275text(147);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(148, "mat-icon", 91);
    \u0275\u0275text(149, "bar_chart");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(150, "p", 88);
    \u0275\u0275text(151);
    \u0275\u0275pipe(152, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(153, "p", 60);
    \u0275\u0275text(154);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(155, "span", 89);
    \u0275\u0275text(156);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(157, "div", 40);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_157_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275elementStart(158, "div", 41)(159, "section", 93)(160, "div", 94)(161, "div", 95)(162, "div", 96);
    \u0275\u0275template(163, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_163_Template, 1, 1, "img", 46)(164, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_164_Template, 2, 2, "mat-icon", 97);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(165, "div", 12)(166, "p", 98);
    \u0275\u0275text(167);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(168, "p", 99);
    \u0275\u0275text(169);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(170, "div", 100)(171, "span", 101);
    \u0275\u0275template(172, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_172_Template, 1, 1)(173, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_173_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(174, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_174_Template, 1, 3, "mat-slide-toggle", 102);
    \u0275\u0275elementStart(175, "button", 103);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_175_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(3));
    });
    \u0275\u0275elementStart(176, "mat-icon", 104);
    \u0275\u0275text(177, "palette");
    \u0275\u0275elementEnd();
    \u0275\u0275text(178);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(179, "div", 52);
    \u0275\u0275repeaterCreate(180, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_181_Template, 1, 3, "span", 105, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(182, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_182_Template, 2, 3, "div", 106);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(183, "section", 70)(184, "header", 107)(185, "div")(186, "h2", 59);
    \u0275\u0275text(187);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(188, "p", 60);
    \u0275\u0275text(189);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(190, "div", 15);
    \u0275\u0275template(191, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_191_Template, 4, 1, "button", 108);
    \u0275\u0275elementStart(192, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_192_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(1));
    });
    \u0275\u0275elementStart(193, "mat-icon", 110);
    \u0275\u0275text(194, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(195);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(196, "div", 15);
    \u0275\u0275template(197, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_197_Template, 4, 1, "span", 111)(198, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_198_Template, 4, 1, "span", 111)(199, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_199_Template, 4, 1, "span", 112)(200, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_200_Template, 4, 1, "span", 113)(201, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_201_Template, 4, 1, "span", 114)(202, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_202_Template, 4, 1, "span", 115)(203, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_203_Template, 2, 1, "span", 116);
    \u0275\u0275elementEnd();
    \u0275\u0275template(204, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Template, 14, 7, "div", 117)(205, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Template, 22, 10, "div", 118)(206, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Template, 2, 6, "div", 119)(207, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Template, 9, 5, "div", 120);
    \u0275\u0275elementEnd();
    \u0275\u0275template(208, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_208_Template, 8, 4, "section", 121);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(209, "div", 40);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_209_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("security"));
    });
    \u0275\u0275elementStart(210, "div", 41)(211, "section", 122)(212, "header", 107)(213, "div")(214, "h2", 59);
    \u0275\u0275text(215);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(216, "p", 60);
    \u0275\u0275text(217);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(218, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_218_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(2));
    });
    \u0275\u0275elementStart(219, "mat-icon", 110);
    \u0275\u0275text(220, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(221);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(222, "div", 15);
    \u0275\u0275template(223, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_223_Template, 4, 1, "span", 123)(224, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_224_Template, 4, 1, "span", 124)(225, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_225_Template, 4, 1, "span", 114)(226, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_226_Template, 4, 1, "span", 125);
    \u0275\u0275elementEnd();
    \u0275\u0275template(227, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_227_Template, 5, 2, "div", 126)(228, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_228_Template, 2, 1, "p", 127);
    \u0275\u0275elementEnd();
    \u0275\u0275template(229, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_229_Template, 33, 11, "section", 128)(230, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Template, 1, 1);
    \u0275\u0275elementStart(231, "section", 129)(232, "header", 71)(233, "div")(234, "div", 30)(235, "span", 130);
    \u0275\u0275text(236, " AAL2 Step-Up Playground ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(237, "h2", 59);
    \u0275\u0275text(238, " Interactive Step-Up Playground ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(239, "p", 131);
    \u0275\u0275text(240, " Create an action-bound challenge via ");
    \u0275\u0275elementStart(241, "code", 132);
    \u0275\u0275text(242, "POST /v3/auth/step-up");
    \u0275\u0275elementEnd();
    \u0275\u0275text(243, ", complete it on the hosted ");
    \u0275\u0275elementStart(244, "code", 132);
    \u0275\u0275text(245, "/step-up/:challengeId");
    \u0275\u0275elementEnd();
    \u0275\u0275text(246, " page, and verify the returned ");
    \u0275\u0275elementStart(247, "code", 132);
    \u0275\u0275text(248, "verifik.step_up+jwt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(249, " proof token. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(250, "div", 133)(251, "div", 134)(252, "div", 135)(253, "h3", 136);
    \u0275\u0275text(254, "1. Create Step-Up Challenge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(255, "span", 137);
    \u0275\u0275text(256, "POST /v3/auth/step-up");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(257, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_257_Template, 8, 1, "div");
    \u0275\u0275elementStart(258, "div", 138)(259, "div")(260, "label", 139);
    \u0275\u0275text(261, " AuthUser ID ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(262, "input", 140);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_ngModelChange_262_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpAuthUserId.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpCreateError.set(null));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(263, "div")(264, "label", 141);
    \u0275\u0275text(265, " User Email ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(266, "input", 142);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_ngModelChange_266_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpEmail.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpCreateError.set(null));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(267, "div")(268, "label", 143);
    \u0275\u0275text(269, " Action Type ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(270, "div", 144);
    \u0275\u0275repeaterCreate(271, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_272_Template, 2, 2, "button", 145, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(273, "input", 146);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_ngModelChange_273_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpActionType.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpCreateError.set(null));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(274, "div")(275, "label", 147);
    \u0275\u0275text(276, " Action Metadata (JSON) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(277, "textarea", 148);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_textarea_ngModelChange_277_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpActionMetadataText.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpMetadataError.set(null));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(278, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_278_Template, 2, 1, "p", 149);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(279, "div")(280, "span", 150);
    \u0275\u0275text(281, " Allowed Step-Up Methods ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(282, "div", 151);
    \u0275\u0275repeaterCreate(283, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_284_Template, 7, 4, "label", 152, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(285, "div", 153)(286, "label", 154)(287, "span", 155)(288, "input", 156);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_change_288_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.stepUpIncludeReturnUrl.set($event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(289, "span");
    \u0275\u0275text(290, "Redirect back to Test Callback");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(291, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_291_Template, 2, 0, "span", 157)(292, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_292_Template, 2, 1, "button", 158);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(293, "code", 159);
    \u0275\u0275text(294);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(295, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_295_Template, 4, 2, "div", 160);
    \u0275\u0275elementStart(296, "div", 30)(297, "button", 161);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_297_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.createStepUpChallenge());
    });
    \u0275\u0275elementStart(298, "mat-icon", 21);
    \u0275\u0275text(299, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(300);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(301, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_301_Template, 43, 16, "div", 162);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(302, "div", 134)(303, "div", 135)(304, "h3", 136);
    \u0275\u0275text(305, "2. Verify Proof Token");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(306, "span", 137);
    \u0275\u0275text(307, "POST /v3/auth/step-up/verify");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(308, "div")(309, "label", 163);
    \u0275\u0275text(310, " Step-Up Proof JWT (");
    \u0275\u0275elementStart(311, "code", 132);
    \u0275\u0275text(312, "step_up_proof");
    \u0275\u0275elementEnd();
    \u0275\u0275text(313, ") ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(314, "textarea", 164);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_textarea_ngModelChange_314_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpProofTokenInput.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpVerifyError.set(null));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(315, "label", 165)(316, "input", 156);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_change_316_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.stepUpVerifyMatchAction.set($event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(317, "span");
    \u0275\u0275text(318, "Enforce ");
    \u0275\u0275elementStart(319, "code", 132);
    \u0275\u0275text(320, "expectedActionType");
    \u0275\u0275elementEnd();
    \u0275\u0275text(321, " & ");
    \u0275\u0275elementStart(322, "code", 132);
    \u0275\u0275text(323, "expectedActionHash");
    \u0275\u0275elementEnd();
    \u0275\u0275text(324, " match");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(325, "div", 30)(326, "button", 161);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_326_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.verifyStepUpProof());
    });
    \u0275\u0275elementStart(327, "mat-icon", 21);
    \u0275\u0275text(328, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(329);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(330, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_330_Template, 2, 1, "div", 160)(331, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_331_Template, 31, 8, "div", 162)(332, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_332_Template, 6, 3, "div");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(333, "div", 40);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_333_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("integrations"));
    });
    \u0275\u0275elementStart(334, "div", 41)(335, "section", 166)(336, "header", 107)(337, "div")(338, "h2", 59);
    \u0275\u0275text(339);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(340, "p", 60);
    \u0275\u0275text(341);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(342, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_342_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.startEditPostLoginRedirect());
    });
    \u0275\u0275elementStart(343, "mat-icon", 110);
    \u0275\u0275text(344);
    \u0275\u0275elementEnd();
    \u0275\u0275text(345);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(346, "div", 138)(347, "div", 167)(348, "span", 168);
    \u0275\u0275text(349);
    \u0275\u0275elementEnd();
    \u0275\u0275template(350, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_350_Template, 10, 5, "form", 169)(351, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_351_Template, 4, 3, "div", 170)(352, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template, 5, 2, "div", 170);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(353, "div", 167)(354, "span", 168);
    \u0275\u0275text(355);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(356, "div", 135)(357, "span", 171);
    \u0275\u0275text(358);
    \u0275\u0275elementEnd();
    \u0275\u0275template(359, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_359_Template, 3, 0, "button", 172);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(360, "div", 173)(361, "div", 174)(362, "div", 12)(363, "div", 30)(364, "mat-icon", 175);
    \u0275\u0275text(365, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(366, "h3", 136);
    \u0275\u0275text(367);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(368, "span", 176);
    \u0275\u0275text(369);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(370, "p", 60);
    \u0275\u0275text(371);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(372, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_372_Template, 10, 5, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275template(373, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_373_Template, 2, 5, "div", 177)(374, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Template, 8, 2, "div", 178)(375, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Template, 12, 4, "div", 179)(376, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Template, 3, 2, "div", 180)(377, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Template, 8, 1, "div", 181);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(378, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Template, 1, 1);
    \u0275\u0275elementStart(379, "app-smart-access-developer-kit", 182);
    \u0275\u0275listener("navigateSection", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_app_smart_access_developer_kit_navigateSection_379_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.handleDeveloperKitNavigate($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(380, "div", 40);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_380_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("usage"));
    });
    \u0275\u0275elementStart(381, "div", 41);
    \u0275\u0275template(382, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_382_Template, 50, 33, "section", 70);
    \u0275\u0275elementStart(383, "div", 183)(384, "button", 184);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_384_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openRecords());
    });
    \u0275\u0275elementStart(385, "div")(386, "span", 136);
    \u0275\u0275text(387);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(388, "p", 34);
    \u0275\u0275text(389);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(390, "mat-icon", 185);
    \u0275\u0275text(391, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(392, "button", 184);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_392_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openUsers());
    });
    \u0275\u0275elementStart(393, "div")(394, "span", 136);
    \u0275\u0275text(395);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(396, "p", 34);
    \u0275\u0275text(397);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(398, "mat-icon", 185);
    \u0275\u0275text(399, "arrow_forward");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_17_0;
    let tmp_25_0;
    let tmp_42_0;
    let tmp_55_0;
    let tmp_58_0;
    let tmp_59_0;
    let tmp_62_0;
    let tmp_63_0;
    let tmp_75_0;
    let tmp_76_0;
    let tmp_93_0;
    let tmp_94_0;
    let tmp_95_0;
    let tmp_97_0;
    let tmp_106_0;
    let tmp_107_0;
    let tmp_120_0;
    let tmp_122_0;
    let tmp_128_0;
    let tmp_129_0;
    let tmp_139_0;
    let tmp_140_0;
    let tmp_142_0;
    let tmp_143_0;
    let tmp_145_0;
    let tmp_146_0;
    let tmp_147_0;
    let tmp_148_0;
    let tmp_149_0;
    let tmp_151_0;
    let tmp_153_0;
    let tmp_159_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    const brand_r74 = \u0275\u0275storeLet(ctx_r0.brandingPreview());
    \u0275\u0275advance();
    const login_r75 = \u0275\u0275storeLet(ctx_r0.loginPreview());
    \u0275\u0275advance();
    const security_r76 = \u0275\u0275storeLet(ctx_r0.securityPreview());
    \u0275\u0275advance();
    const integrations_r77 = \u0275\u0275storeLet(ctx_r0.integrationsPreview());
    \u0275\u0275advance();
    const ready_r78 = \u0275\u0275storeLet(ctx_r0.readiness());
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("--sa-ring-value", ready_r78.essentialPct);
    \u0275\u0275property("value", ready_r78.essentialPct);
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.detail.readiness.progressAria"))("aria-valuetext", ready_r78.essentialDone + " / " + ready_r78.essentialTotal);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ready_r78.essentialPct, "%");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ready_r78.isLaunchReady ? 14 : 15);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3(ready_r78.isLaunchReady ? "smartAccessProjects.detail.readiness.titleReady" : "smartAccessProjects.detail.readiness.titleIncomplete"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.subtitle", \u0275\u0275pureFunction4(169, _c0, ready_r78.essentialDone, ready_r78.essentialTotal, ready_r78.recommendedDone, ready_r78.recommendedTotal)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_16_0 = ready_r78.nextEssential) ? 21 : -1, tmp_16_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_17_0 = ctx_r0.flow()) == null ? null : tmp_17_0._id) ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.detail.workspace.tablistAria"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.detailTabs);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-labelledby", "sa-tab-overview")("hidden", ctx_r0.activeTab() !== "overview" ? "until-found" : null);
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("background-color", brand_r74.imageBackgroundColor);
    \u0275\u0275advance();
    \u0275\u0275conditional(brand_r74.logo ? 32 : 33);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.brandSummaryTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_25_0 = ctx_r0.project()) == null ? null : tmp_25_0.name) || t_r3("smartAccessProjects.detail.untitled"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.brandSummarySubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.swatchEntries());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.editBrand"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.tabs.auth"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.liveUrl"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.liveUrlSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.liveUrl());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.detail.copy"));
    \u0275\u0275advance();
    \u0275\u0275classProp("text-emerald-600", ctx_r0.copiedKey() === "liveUrl");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedKey() === "liveUrl" ? "check" : "content_copy", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.copiedKey() === "liveUrl" ? 64 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.list.menuLiveSignIn"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.previewTitle"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.checklistTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", ready_r78.essentialDone, " / ", ready_r78.essentialTotal, " ", t_r3("smartAccessProjects.detail.readiness.essentialBadge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.checklistSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.loginActive() && ((tmp_42_0 = ctx_r0.flow()) == null ? null : tmp_42_0._id) ? 84 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.essentialsHeading"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ready_r78.essentialPct, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ready_r78.essentialItems);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.recommendedHeading"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ready_r78.recommendedDone, " / ", ready_r78.recommendedTotal, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ready_r78.recommendedItems);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.methodsTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.activeMethodsCount(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", login_r75.livenessMinScorePct, "% / ", login_r75.searchMinScorePct, "% ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.methodsCta"), " \u2192 ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.securityTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.source_" + security_r76.source), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(((tmp_55_0 = ctx_r0.authProtectionConfig()) == null ? null : tmp_55_0.attackMode == null ? null : tmp_55_0.attackMode.enabled) ? "smartAccessProjects.detail.protection.attackActive" : "smartAccessProjects.detail.protection.attackStandby"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.securityCta"), " \u2192 ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.integrationsTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ((tmp_58_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_58_0.webhookName) || (integrations_r77.redirectUrl ? "HTTPS + Webhooks" : t_r3("smartAccessProjects.detail.noValue")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_59_0 = ctx_r0.oidcConfig()) == null ? null : tmp_59_0.enabled) ? "OIDC \xB7 MCP" : "MCP Ready", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.integrationsCta"), " \u2192 ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.usageTitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(152, 167, (tmp_62_0 = (tmp_62_0 = ctx_r0.usageSummary()) == null ? null : tmp_62_0.live == null ? null : tmp_62_0.live.uniqueMau) !== null && tmp_62_0 !== void 0 ? tmp_62_0 : 0), " MAU ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((tmp_63_0 = ctx_r0.usageSummary()) == null ? null : tmp_63_0.sandboxMode) ? "SANDBOX" : ((tmp_63_0 = ctx_r0.usageSummary()) == null ? null : tmp_63_0.plan == null ? null : tmp_63_0.plan.name) || "Production", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.usageCta"), " \u2192 ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", "sa-tab-auth")("hidden", ctx_r0.activeTab() !== "auth" ? "until-found" : null);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", brand_r74.backgroundColor);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", brand_r74.imageBackgroundColor);
    \u0275\u0275advance();
    \u0275\u0275conditional(brand_r74.logo ? 163 : 164);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", brand_r74.textColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.overline"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", brand_r74.titleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.project().name || t_r3("smartAccessProjects.detail.untitled"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.loginActive() ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" : "bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_75_0 = ctx_r0.flowStatusKey()) ? 172 : 173, tmp_75_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_76_0 = ctx_r0.flow()) == null ? null : tmp_76_0._id) ? 174 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", brand_r74.buttonColor)("color", brand_r74.buttonTextColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.editBrand"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.swatchEntries());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(brand_r74.image ? 182 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.channelsTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.channelsSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(login_r75.email && login_r75.emailGateway === "mailgun" ? 191 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.editSection"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(login_r75.email ? 197 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.phone ? 198 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.faceLiveness ? 199 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.allowPasskeys ? 200 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.magicLink ? 201 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.mfaPolicy !== "off" ? 202 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!login_r75.email && !login_r75.phone && !login_r75.faceLiveness && !login_r75.allowPasskeys && !login_r75.magicLink ? 203 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_93_0 = ctx_r0.magicLinkForm()) ? 204 : -1, tmp_93_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_94_0 = ctx_r0.mfaForm()) ? 205 : -1, tmp_94_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showOtpEmailEditor() && ((tmp_95_0 = ctx_r0.flow()) == null ? null : tmp_95_0._id) ? 206 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.faceLiveness ? 207 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_97_0 = ctx_r0.previewForm()) ? 208 : -1, tmp_97_0);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", "sa-tab-security")("hidden", ctx_r0.activeTab() !== "security" ? "until-found" : null);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.securityTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.securitySubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.editSection"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(security_r76.source === "API" ? 223 : security_r76.source === "CSV" ? 224 : security_r76.source === "SMART_ENROLL" ? 225 : 226);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(security_r76.source === "API" && security_r76.apiUrl ? 227 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(security_r76.source === "SMART_ENROLL" ? 228 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_106_0 = ctx_r0.sessionPolicyForm()) ? 229 : -1, tmp_106_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_107_0 = ctx_r0.authProtectionConfig()) ? 230 : -1, tmp_107_0);
    \u0275\u0275advance(27);
    \u0275\u0275conditional(ctx_r0.projectAuthUsers().length > 0 ? 257 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r0.stepUpAuthUserId());
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r0.stepUpEmail());
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r0.stepUpActionPresets);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r0.stepUpActionType());
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r0.stepUpActionMetadataText());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.stepUpMetadataError() ? 278 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r0.stepUpMethodOptions);
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r0.stepUpIncludeReturnUrl());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.isTestCallbackAuthorized() ? 291 : 292);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.testCallbackUrl(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.stepUpCreateError() ? 295 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.stepUpCreating() || !((tmp_120_0 = ctx_r0.project()) == null ? null : tmp_120_0._id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stepUpCreating() ? "Creating Challenge..." : "Create Step-Up Challenge", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_122_0 = ctx_r0.stepUpChallenge()) ? 301 : -1, tmp_122_0);
    \u0275\u0275advance(13);
    \u0275\u0275property("ngModel", ctx_r0.stepUpProofTokenInput());
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r0.stepUpVerifyMatchAction());
    \u0275\u0275advance(10);
    \u0275\u0275property("disabled", ctx_r0.stepUpVerifying() || !ctx_r0.stepUpProofTokenInput().trim());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stepUpVerifying() ? "Verifying..." : "Verify Proof Token", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.stepUpVerifyError() ? 330 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_128_0 = ctx_r0.stepUpVerifyResult()) ? 331 : -1, tmp_128_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_129_0 = ctx_r0.stepUpDecodedClaims()) ? 332 : -1, tmp_129_0);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", "sa-tab-integrations")("hidden", ctx_r0.activeTab() !== "integrations" ? "until-found" : null);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.integrationsTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.integrationsSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.editingRedirectUrl() ? "close" : "edit");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.editingRedirectUrl() ? t_r3("smartAccessProjects.close") : t_r3("smartAccessProjects.detail.editSection"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.setup.whitelist.redirect_url"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.editingRedirectUrl() ? 350 : integrations_r77.redirectUrl ? 351 : 352);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.setup.whitelist.webhook"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((tmp_139_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_139_0.webhookUrl) || ((tmp_139_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_139_0.webhookName) || t_r3("smartAccessProjects.detail.noValue"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_140_0 = (tmp_140_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_140_0.webhookUrl) ? 359 : -1, tmp_140_0);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ((tmp_142_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_142_0.webhookId) ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_143_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_143_0.webhookId) ? t_r3("smartAccessProjects.list.active") : t_r3("smartAccessProjects.detail.webhookSigning.notConfigured"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_145_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_145_0.webhookId) ? 372 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!((tmp_146_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_146_0.webhookId) || ctx_r0.editingWebhookSection() ? 373 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_147_0 = ctx_r0.rotatedWebhookSecret()) ? 374 : -1, tmp_147_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_148_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_148_0.webhookId) || ((tmp_148_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_148_0.hasSigningSecret) ? 375 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_149_0 = ctx_r0.webhookTestResult()) ? 376 : -1, tmp_149_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showWebhookVerifySnippet() ? 377 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_151_0 = ctx_r0.oidcConfig()) ? 378 : -1, tmp_151_0);
    \u0275\u0275advance();
    \u0275\u0275property("project", ctx_r0.project())("projectId", ((tmp_153_0 = ctx_r0.project()) == null ? null : tmp_153_0._id) || "")("flow", ctx_r0.flow())("webhookSigning", ctx_r0.webhookSigningConfig())("oidcConfig", ctx_r0.oidcConfig());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", "sa-tab-usage")("hidden", ctx_r0.activeTab() !== "usage" ? "until-found" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_159_0 = ctx_r0.usageSummary()) ? 382 : -1, tmp_159_0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.viewRecords"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.recordsShortcut"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.users.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.summary.usersShortcut"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "div", 4)(5, "a", 5);
    \u0275\u0275text(6, "Verifik");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "mat-icon", 6);
    \u0275\u0275elementStart(8, "a", 7);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "mat-icon", 6);
    \u0275\u0275elementStart(11, "span", 8);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 9)(14, "div", 10)(15, "button", 11)(16, "mat-icon");
    \u0275\u0275text(17, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 12)(19, "h1", 13);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, AccessProjectDetailComponent_ng_container_0_Conditional_21_Template, 2, 1, "p", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, AccessProjectDetailComponent_ng_container_0_Conditional_22_Template, 11, 3, "div", 15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "main", 16)(24, "div", 17);
    \u0275\u0275template(25, AccessProjectDetailComponent_ng_container_0_Conditional_25_Template, 2, 0, "div", 18)(26, AccessProjectDetailComponent_ng_container_0_Conditional_26_Template, 2, 1, "div", 19)(27, AccessProjectDetailComponent_ng_container_0_Conditional_27_Template, 400, 174);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_5_0;
    let tmp_6_0;
    const t_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((tmp_3_0 = ctx_r0.project()) == null ? null : tmp_3_0.name) || ((tmp_3_0 = ctx_r0.project()) == null ? null : tmp_3_0._id) || t_r3("smartAccessProjects.detail.untitled"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.backToList"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ((tmp_5_0 = ctx_r0.project()) == null ? null : tmp_5_0.name) || ((tmp_5_0 = ctx_r0.project()) == null ? null : tmp_5_0._id), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_6_0 = ctx_r0.project()) == null ? null : tmp_6_0._id) ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.project() && !ctx_r0.loading() ? 22 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.loading() ? 25 : ctx_r0.errorKey() ? 26 : ctx_r0.project() ? 27 : -1);
  }
}
var AccessProjectDetailComponent = class _AccessProjectDetailComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartAccessProjectsService);
    this._clipboard = inject(Clipboard);
    this._transloco = inject(TranslocoService);
    this._snack = inject(MatSnackBar);
    this._fb = inject(FormBuilder);
    this._pendingFragment = null;
    this._scrollTimer = null;
    this.project = signal(null);
    this.loading = signal(true);
    this.statusSaving = signal(false);
    this.sessionSaving = signal(false);
    this.oidcSaving = signal(false);
    this.magicLinkSaving = signal(false);
    this.mfaSaving = signal(false);
    this.errorKey = signal(null);
    this.showOtpEmailEditor = signal(false);
    this.previewForm = signal(null);
    this.sessionPolicyForm = signal(null);
    this.magicLinkForm = signal(null);
    this.mfaForm = signal(null);
    this.oidcConfig = signal(null);
    this.oidcForm = signal(null);
    this.rotatedClientSecret = signal(null);
    this.webhookSigningConfig = signal(null);
    this.rotatedWebhookSecret = signal(null);
    this.webhookSigningBusy = signal(false);
    this.webhookTestBusy = signal(false);
    this.showWebhookVerifySnippet = signal(false);
    this.webhookTestResult = signal(null);
    this.editingRedirectUrl = signal(false);
    this.redirectUrlDraft = signal("");
    this.redirectSaving = signal(false);
    this.redirectUrlError = signal(false);
    this.editingWebhookSection = signal(false);
    this.authProtectionConfig = signal(null);
    this.authProtectionForm = signal(null);
    this.authProtectionSaving = signal(false);
    this.attackModeBusy = signal(false);
    this.attackModeDurationHours = signal(1);
    this.authDevices = signal([]);
    this.deviceActionBusyId = signal(null);
    this.showStepUpSnippet = signal(false);
    this.usageSummary = signal(null);
    this.sandboxModeBusy = signal(false);
    this.activeTab = signal("overview");
    this.copiedKey = signal(null);
    this._copyTimer = null;
    this.oidcTestCallbackNotice = signal(null);
    this.projectAuthUsers = signal([]);
    this.stepUpAuthUserId = signal("");
    this.stepUpEmail = signal("");
    this.stepUpActionType = signal("wire_transfer");
    this.stepUpActionMetadataText = signal('{\n  "amount": 2500,\n  "currency": "USD"\n}');
    this.stepUpMetadataError = signal(null);
    this.stepUpAllowedMethods = signal(["totp", "passkey"]);
    this.stepUpIncludeReturnUrl = signal(true);
    this.stepUpCreating = signal(false);
    this.stepUpCreateError = signal(null);
    this.stepUpNeedsCallbackOrigin = signal(false);
    this.stepUpChallenge = signal(null);
    this.stepUpStatusRefreshing = signal(false);
    this.stepUpProofTokenInput = signal("");
    this.stepUpVerifyMatchAction = signal(true);
    this.stepUpVerifying = signal(false);
    this.stepUpVerifyError = signal(null);
    this.stepUpVerifyResult = signal(null);
    this.stepUpActionPresets = [
      { actionType: "wire_transfer", metadata: { amount: 2500, currency: "USD" } },
      { actionType: "change_email", metadata: { newEmail: "security@example.com" } },
      { actionType: "delete_account", metadata: { confirmScope: "permanent" } },
      { actionType: "export_keys", metadata: { format: "pem", scope: "production" } }
    ];
    this.stepUpMethodOptions = [
      { id: "totp", label: "TOTP / Recovery", hint: "6-digit code or 8-char recovery" },
      { id: "passkey", label: "Passkey", hint: "WebAuthn / FIDO2 credential" },
      { id: "face_liveness", label: "Face Liveness", hint: "Live selfie + 1:1 face match" },
      { id: "human_id", label: "HumanID (ZKP)", hint: "Zero-Knowledge HumanAuthn proof" },
      {
        id: "kyc",
        label: "Gov KYC",
        hint: "Live: fresh KYC within 15 min (single-use); demoMode / sandbox emits sandbox: true"
      }
    ];
    this.detailTabs = SMART_ACCESS_DETAIL_TABS;
    this.policyActions = ["off", "log", "challenge", "verify", "block"];
    this.stepUpApiSnippet = `// 1. Create action-bound step-up challenge
const res = await fetch('https://api.verifik.co/v3/auth/step-up', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer <OPERATOR_JWT>',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    projectId: '<PROJECT_ID>',
    authUserId: '<AUTH_USER_ID>',
    actionType: 'wire_transfer',
    actionMetadata: { amount: 2500, currency: 'USD' },
    allowedMethods: ['passkey', 'totp'],
  }),
});
// 2. Verify returned ES256 proofToken via /.well-known/jwks.json or POST /v3/auth/step-up/verify`;
    this.webhookVerifySnippet = `import crypto from 'crypto';

function verifyVerifikWebhook(rawBody, signatureHeader, secret) {
  const parts = Object.fromEntries(
    signatureHeader.split(',').map((p) => p.split('='))
  );
  const expected = crypto
    .createHmac('sha256', secret)
    .update(\`\${parts.t}.\${rawBody}\`)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(parts.v1 || '', 'hex'),
    Buffer.from(expected, 'hex')
  );
}`;
    this.flow = computed(() => smartAccessLoginFlow(this.project()));
    this.incompleteWizard = computed(() => isIncompleteSmartAccessWizard(this.project()));
    this.loginActive = computed(() => {
      const f = this.flow();
      return !!f?.status && f.status !== "draft";
    });
    this.activeMethodsCount = computed(() => countActiveLoginMethods(this.flow()?.loginSettings));
    this.readiness = computed(() => evaluateSmartAccessReadiness({
      project: this.project(),
      flow: this.flow(),
      oidcConfig: this.oidcConfig(),
      webhookSigning: this.webhookSigningConfig(),
      authProtection: this.authProtectionConfig(),
      incompleteWizard: this.incompleteWizard()
    }));
    this.liveUrl = computed(() => {
      const p = this.project();
      const base = `${environment.kycBaseUrl ?? ""}`.replace(/\/+$/, "");
      if (!p || !base)
        return "";
      return `${base}/sign-in/${p._id}`;
    });
    this.brandingPreview = computed(() => {
      const b = this.project()?.branding ?? {};
      return {
        logo: b["logo"],
        image: b["image"],
        titleColor: b["titleColor"] || "#0f172a",
        textColor: b["textColor"] || b["txtColor"] || "#475569",
        buttonColor: b["buttonColor"] || "#2563eb",
        buttonTextColor: b["buttonTextColor"] || b["buttonTxtColor"] || "#ffffff",
        backgroundColor: b["backgroundColor"] || b["bgColor"] || "#ffffff",
        imageBackgroundColor: b["imageBackgroundColor"] || "#ffffff"
      };
    });
    this.swatchEntries = computed(() => {
      const b = this.brandingPreview();
      return [
        { labelKey: "smartAccessProjects.detail.brand.titleColor", value: b.titleColor },
        { labelKey: "smartAccessProjects.detail.brand.textColor", value: b.textColor },
        { labelKey: "smartAccessProjects.detail.brand.buttonColor", value: b.buttonColor },
        { labelKey: "smartAccessProjects.detail.brand.buttonTextColor", value: b.buttonTextColor },
        { labelKey: "smartAccessProjects.detail.brand.backgroundColor", value: b.backgroundColor },
        { labelKey: "smartAccessProjects.detail.brand.imageBackgroundColor", value: b.imageBackgroundColor }
      ];
    });
    this.loginPreview = computed(() => {
      const ls = this.flow()?.loginSettings ?? {};
      const pct = (v) => typeof v === "number" ? Math.round(v * 100) : 0;
      return {
        email: !!ls.email,
        emailGateway: ls.emailGateway || "none",
        phone: !!ls.phone,
        phoneGateway: ls.phoneGateway || "none",
        faceLiveness: !!ls.faceLiveness,
        livenessMinScorePct: pct(ls.livenessMinScore),
        searchMinScorePct: pct(ls.searchMinScore),
        searchMode: ls.searchMode || "FAST",
        allowPasskeys: !!ls.allowPasskeys,
        magicLink: !!ls.magicLink,
        magicLinkTtlSeconds: typeof ls.magicLinkTtlSeconds === "number" ? ls.magicLinkTtlSeconds : 600,
        magicLinkSameBrowser: ls.magicLinkSameBrowser !== false,
        mfaPolicy: ls.mfaPolicy === "required" || ls.mfaPolicy === "optional" ? ls.mfaPolicy : "off",
        showFaceLivenessRecommendation: !!ls.showFaceLivenessRecommendation
      };
    });
    this.securityPreview = computed(() => {
      const s = this.flow()?.security ?? {};
      return { source: s.source ?? null, apiUrl: s.apiUrl ?? "", strategy: s.strategy ?? "whitelist" };
    });
    this.integrationsPreview = computed(() => {
      const i = this.flow()?.integrations ?? {};
      return { redirectUrl: i.redirectUrl ?? "", webhook: i.webhook ?? null };
    });
    this.testCallbackUrl = computed(() => {
      if (typeof window !== "undefined" && window.location?.origin) {
        return `${window.location.origin}/smart-access-callback`;
      }
      return "https://verifik.app/smart-access-callback";
    });
    this.isTestCallbackAuthorized = computed(() => {
      const callbackUrl = this.testCallbackUrl();
      let targetOrigin = "";
      try {
        targetOrigin = new URL(callbackUrl).origin;
      } catch {
        return false;
      }
      const candidates = [];
      const redirectUrl = this.integrationsPreview().redirectUrl;
      if (redirectUrl)
        candidates.push(redirectUrl);
      const oidcUris = this.oidcConfig()?.redirectUris ?? [];
      for (const u of oidcUris) {
        if (u)
          candidates.push(u);
      }
      return candidates.some((raw) => {
        try {
          return new URL(raw).origin === targetOrigin;
        } catch {
          return false;
        }
      });
    });
    this.stepUpLaunchUrl = computed(() => {
      const ch = this.stepUpChallenge();
      if (!ch?.challengeId)
        return "";
      const base = `${environment.kycBaseUrl ?? "https://access.app"}`.replace(/\/+$/, "");
      const rawUrl = ch.challengeUrl || `${base}/step-up/${encodeURIComponent(ch.challengeId)}`;
      try {
        const parsed = new URL(rawUrl);
        if (this.stepUpIncludeReturnUrl()) {
          parsed.searchParams.set("returnUrl", this.testCallbackUrl());
        }
        return parsed.toString();
      } catch {
        const qs = this.stepUpIncludeReturnUrl() ? `?returnUrl=${encodeURIComponent(this.testCallbackUrl())}` : "";
        return `${rawUrl}${qs}`;
      }
    });
    this.stepUpDecodedClaims = computed(() => this._decodeJwtPayload(this.stepUpProofTokenInput()));
    this.stepUpActionHashMatch = computed(() => {
      const res = this.stepUpVerifyResult();
      if (!res)
        return null;
      const ch = this.stepUpChallenge();
      if (!ch?.actionHash)
        return true;
      return res.actionHash === ch.actionHash;
    });
    this.otpEmailBranding = computed(() => {
      const b = this.brandingPreview();
      return {
        logo: b.logo,
        name: this.project()?.name,
        buttonColor: b.buttonColor,
        buttonTextColor: b.buttonTextColor
      };
    });
  }
  ngOnInit() {
    const initialTab = this._route.snapshot.queryParamMap.get("tab");
    if (isValidDetailTab(initialTab)) {
      this.activeTab.set(initialTab);
    }
    this._fragmentSub = this._route.fragment.subscribe((frag) => {
      const tabForFrag = resolveDetailTabForFragment(frag);
      if (tabForFrag) {
        this.activeTab.set(tabForFrag);
      }
      this._pendingFragment = frag || null;
      if (frag && !this.loading()) {
        this._scheduleFragmentScroll();
      }
    });
    this._paramSub = this._route.paramMap.subscribe((pm) => {
      const id = pm.get("projectId");
      if (!id) {
        void this._router.navigate(["/smart-access/projects"]);
        return;
      }
      this._projectsService.getProject(id).subscribe({
        next: (proj) => {
          if (!proj) {
            this.errorKey.set("smartAccessProjects.projectNotFound");
          } else {
            this.project.set(proj);
            this.previewForm.set(this._buildPreviewForm(proj));
            this.sessionPolicyForm.set(this._buildSessionPolicyForm(proj));
            this.magicLinkForm.set(this._buildMagicLinkForm(proj));
            this.mfaForm.set(this._buildMfaForm(proj));
            const flowId = smartAccessLoginFlow(proj)?._id;
            if (flowId) {
              this._loadOidcConfig(flowId);
              this._loadWebhookSigningConfig(flowId);
              this._loadAuthProtection(flowId);
            }
            if (proj._id) {
              this._loadUsageSummary(proj._id);
              this._loadProjectAuthUsers(proj._id);
            }
          }
          this.loading.set(false);
          this._scheduleFragmentScroll();
        },
        error: () => {
          this.errorKey.set("smartAccessProjects.loadError");
          this.loading.set(false);
        }
      });
    });
  }
  ngOnDestroy() {
    this._paramSub?.unsubscribe();
    this._fragmentSub?.unsubscribe();
    if (this._scrollTimer)
      clearTimeout(this._scrollTimer);
    if (this._copyTimer)
      clearTimeout(this._copyTimer);
  }
  flowStatusKey() {
    return flowStatusTranslationKey(this.flow()?.status, "smartAccessProjects.list");
  }
  selectTab(tab, syncUrl = true) {
    this.activeTab.set(tab);
    if (syncUrl) {
      void this._router.navigate([], {
        relativeTo: this._route,
        queryParams: { tab },
        queryParamsHandling: "merge",
        replaceUrl: true
      });
    }
  }
  onWorkspaceTabKeydown(event, index) {
    let next = index;
    if (event.key === "ArrowRight")
      next = (index + 1) % this.detailTabs.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + this.detailTabs.length) % this.detailTabs.length;
    else if (event.key === "Home")
      next = 0;
    else if (event.key === "End")
      next = this.detailTabs.length - 1;
    else
      return;
    event.preventDefault();
    const nextTab = this.detailTabs[next];
    this.selectTab(nextTab);
    const tablist = event.currentTarget?.closest('[role="tablist"]');
    const buttons = tablist?.querySelectorAll('[role="tab"]');
    const targetBtn = buttons?.[next];
    if (targetBtn) {
      targetBtn.focus();
      targetBtn.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  detailTabLabelKey(tab) {
    return `smartAccessProjects.detail.workspace.tabs.${tab}`;
  }
  detailTabIcon(tab) {
    const icons = {
      overview: "dashboard",
      auth: "fingerprint",
      security: "verified_user",
      integrations: "link",
      usage: "bar_chart"
    };
    return icons[tab];
  }
  handleChecklistAction(item) {
    if (item.actionType === "setup") {
      this.openSetup(item.setupStep ?? 0);
      return;
    }
    if (item.actionType === "activate") {
      if (!this.loginActive()) {
        this.activateProjectFromChecklist();
      } else {
        this.selectTab("overview");
      }
      return;
    }
    if (item.actionType === "edit_redirect") {
      this.selectTab("integrations");
      this.redirectUrlError.set(false);
      this.redirectUrlDraft.set(this.integrationsPreview().redirectUrl || "");
      this.editingRedirectUrl.set(true);
      this._pendingFragment = "post-login-redirect";
      this._scheduleFragmentScroll();
      return;
    }
    if (item.actionType === "fragment" && item.fragment) {
      this.selectTab(item.targetTab);
      this._pendingFragment = item.fragment;
      this._scheduleFragmentScroll();
      return;
    }
    this.selectTab(item.targetTab);
  }
  activateProjectFromChecklist() {
    this._persistFlowStatus("active");
  }
  _persistFlowStatus(nextStatus, onError) {
    const proj = this.project();
    const flow = this.flow();
    if (!proj || !flow?._id || this.statusSaving()) {
      onError?.();
      return;
    }
    this.statusSaving.set(true);
    this._projectsService.updateProjectFlow(flow._id, { status: nextStatus }).subscribe({
      next: (res) => {
        const status = res?.data?.status ?? nextStatus;
        this.project.update((current) => {
          if (!current)
            return current;
          const flows = normalizeProjectFlows(current.projectFlows).map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { status }) : f);
          return __spreadProps(__spreadValues({}, current), {
            status: status === "active" ? "active" : current.status,
            projectFlows: flows
          });
        });
        this.statusSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.statusUpdated"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: () => {
        onError?.();
        this.statusSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  onFlowStatusToggle(event) {
    if (this.statusSaving()) {
      event.source.checked = !event.source.checked;
      return;
    }
    const nextStatus = event.checked ? "active" : "draft";
    this._persistFlowStatus(nextStatus, () => {
      event.source.checked = !event.source.checked;
    });
  }
  openSetup(step = 0) {
    const id = this.project()?._id;
    if (!id)
      return;
    void this._router.navigate(["/smart-access/projects", id, "setup", step]);
  }
  continueSetup() {
    this.openSetup(resumeStepIndex(this.project()));
  }
  openRecords() {
    const id = this.project()?._id;
    if (!id)
      return;
    void this._router.navigate(["/smart-access/projects", id, "records"]);
  }
  openUsers() {
    const id = this.project()?._id;
    if (!id)
      return;
    void this._router.navigate(["/smart-access/projects", id, "users"]);
  }
  handleDeveloperKitNavigate(target) {
    if (target === "apiKeys") {
      void this._router.navigate(["/settings/api-keys"]);
      return;
    }
    if (target === "setup") {
      this.openSetup(0);
      return;
    }
    if (target === "users") {
      this.openUsers();
      return;
    }
    const tab = resolveDetailTabForFragment(target);
    if (tab) {
      this.selectTab(tab);
    }
    this._pendingFragment = target;
    this._scheduleFragmentScroll();
  }
  _scheduleFragmentScroll() {
    const targetId = this._pendingFragment;
    if (!targetId)
      return;
    if (this._scrollTimer)
      clearTimeout(this._scrollTimer);
    this._scrollTimer = setTimeout(() => {
      this._scrollTimer = null;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        this._pendingFragment = null;
      }
    }, 80);
  }
  saveMagicLinkSettings() {
    const flow = this.flow();
    const form = this.magicLinkForm();
    if (!flow?._id || !form || this.magicLinkSaving())
      return;
    const raw = form.getRawValue();
    const ttlRaw = Number(raw.magicLinkTtlSeconds);
    const magicLinkTtlSeconds = Number.isFinite(ttlRaw) ? Math.min(3600, Math.max(120, Math.trunc(ttlRaw))) : 600;
    const nextLoginSettings = __spreadProps(__spreadValues({}, flow.loginSettings ?? {}), {
      magicLink: !!raw.magicLink,
      magicLinkTtlSeconds,
      magicLinkSameBrowser: !!raw.magicLinkSameBrowser
    });
    form.patchValue({
      magicLink: nextLoginSettings.magicLink,
      magicLinkTtlSeconds,
      magicLinkSameBrowser: nextLoginSettings.magicLinkSameBrowser
    });
    this.magicLinkSaving.set(true);
    this._projectsService.updateProjectFlow(flow._id, { loginSettings: nextLoginSettings }).subscribe({
      next: (res) => {
        const updated = res?.data?.loginSettings ?? nextLoginSettings;
        this.project.update((current) => {
          if (!current)
            return current;
          const flows = normalizeProjectFlows(current.projectFlows).map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { loginSettings: updated }) : f);
          const nextProj = __spreadProps(__spreadValues({}, current), { projectFlows: flows });
          this.previewForm.set(this._buildPreviewForm(nextProj));
          return nextProj;
        });
        this.magicLinkSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.magicLink.savedToast"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: () => {
        this.magicLinkSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  saveMfaPolicy() {
    const flow = this.flow();
    const form = this.mfaForm();
    if (!flow?._id || !form || this.mfaSaving())
      return;
    const raw = form.getRawValue();
    const mfaPolicy = raw.mfaPolicy === "required" || raw.mfaPolicy === "optional" ? raw.mfaPolicy : "off";
    const mfaIssuer = `${raw.mfaIssuer ?? ""}`.trim().slice(0, 64);
    const nextLoginSettings = __spreadProps(__spreadValues({}, flow.loginSettings ?? {}), {
      mfaPolicy,
      mfaIssuer
    });
    this.mfaSaving.set(true);
    this._projectsService.updateProjectFlow(flow._id, { loginSettings: nextLoginSettings }).subscribe({
      next: (res) => {
        const updated = res?.data?.loginSettings ?? nextLoginSettings;
        this.project.update((current) => {
          if (!current)
            return current;
          const flows = normalizeProjectFlows(current.projectFlows).map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { loginSettings: updated }) : f);
          return __spreadProps(__spreadValues({}, current), { projectFlows: flows });
        });
        this.mfaSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.mfa.savedToast"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: () => {
        this.mfaSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  saveSessionPolicy() {
    const flow = this.flow();
    const form = this.sessionPolicyForm();
    if (!flow?._id || !form || this.sessionSaving())
      return;
    const raw = form.getRawValue();
    const clamp = (val, min, max, fallback) => {
      const num = Number(val);
      if (!Number.isFinite(num))
        return fallback;
      return Math.min(max, Math.max(min, Math.trunc(num)));
    };
    const sessionSettings = {
      accessTokenTtlSeconds: clamp(raw.accessTokenTtlSeconds, 60, 86400, 900),
      sessionTtlSeconds: clamp(raw.sessionTtlSeconds, 300, 2592e3, 86400),
      idleTimeoutSeconds: clamp(raw.idleTimeoutSeconds, 0, 86400, 0),
      maxActiveSessions: clamp(raw.maxActiveSessions, 1, 100, 10),
      singleSessionOnly: !!raw.singleSessionOnly
    };
    form.patchValue(sessionSettings);
    this.sessionSaving.set(true);
    this._projectsService.updateProjectFlow(flow._id, { sessionSettings }).subscribe({
      next: (res) => {
        const updated = res?.data?.sessionSettings ?? sessionSettings;
        this.project.update((current) => {
          if (!current)
            return current;
          const flows = normalizeProjectFlows(current.projectFlows).map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { sessionSettings: updated }) : f);
          return __spreadProps(__spreadValues({}, current), { projectFlows: flows });
        });
        this.sessionSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.sessionPolicy.savedToast"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: () => {
        this.sessionSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  saveOidcConfig() {
    const flow = this.flow();
    const form = this.oidcForm();
    if (!flow?._id || !form || this.oidcSaving())
      return;
    const raw = form.getRawValue();
    const parseLines = (text) => String(text || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    this.oidcSaving.set(true);
    this._projectsService.updateOidcClientConfig(flow._id, {
      enabled: !!raw.enabled,
      requirePkce: !!raw.requirePkce,
      redirectUris: parseLines(raw.redirectUrisText),
      postLogoutRedirectUris: parseLines(raw.postLogoutRedirectUrisText)
    }).subscribe({
      next: (res) => {
        this.oidcConfig.set(res.data);
        this.oidcForm.set(this._buildOidcForm(res.data));
        this.oidcSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.oidc.savedToast"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: (err) => {
        this.oidcSaving.set(false);
        this._snack.open(err?.error?.message || this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3500 });
      }
    });
  }
  rotateOidcSecret() {
    const flow = this.flow();
    if (!flow?._id || this.oidcSaving())
      return;
    this.oidcSaving.set(true);
    this._projectsService.rotateOidcClientSecret(flow._id).subscribe({
      next: (res) => {
        this.rotatedClientSecret.set(res.data.clientSecret);
        this.oidcConfig.update((c) => c ? __spreadProps(__spreadValues({}, c), {
          hasClientSecret: true,
          clientSecretPreview: res.data.clientSecretPreview
        }) : c);
        this.oidcSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.oidc.secretRotatedToast"), this._transloco.translate("close"), { duration: 3e3 });
      },
      error: () => {
        this.oidcSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  startEditPostLoginRedirect() {
    const nextOpen = !this.editingRedirectUrl();
    this.redirectUrlError.set(false);
    this.redirectUrlDraft.set(this.integrationsPreview().redirectUrl || "");
    this.editingRedirectUrl.set(nextOpen);
  }
  useTestCallbackForRedirect(saveImmediately = false) {
    const url = this.testCallbackUrl();
    this.redirectUrlError.set(false);
    this.redirectUrlDraft.set(url);
    if (saveImmediately) {
      this.savePostLoginRedirectUrl();
    } else {
      this.editingRedirectUrl.set(true);
    }
  }
  useTestCallbackInOidc() {
    const form = this.oidcForm();
    if (!form)
      return;
    const url = this.testCallbackUrl();
    const currentText = String(form.get("redirectUrisText")?.value || "");
    const lines = currentText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.includes(url)) {
      this.oidcTestCallbackNotice.set("exists");
      this._snack.open("Verifik Test Callback is already in OIDC Redirect URIs.", this._transloco.translate("close"), {
        duration: 2500
      });
      return;
    }
    const updatedText = [...lines, url].join("\n");
    form.patchValue({ redirectUrisText: updatedText });
    this.oidcTestCallbackNotice.set("added");
    this.saveOidcConfig();
  }
  savePostLoginRedirectUrl() {
    const flow = this.flow();
    if (!flow?._id || this.redirectSaving())
      return;
    const cleanUrl = this.redirectUrlDraft().trim();
    if (cleanUrl && !isValidWebhookUrl(cleanUrl)) {
      this.redirectUrlError.set(true);
      return;
    }
    this.redirectUrlError.set(false);
    this.redirectSaving.set(true);
    this._projectsService.linkFlowIntegrations(flow._id, { redirectUrl: cleanUrl }).subscribe({
      next: () => {
        this.project.update((cur) => {
          if (!cur)
            return cur;
          const flows = normalizeProjectFlows(cur.projectFlows).map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { integrations: __spreadProps(__spreadValues({}, f.integrations), { redirectUrl: cleanUrl }) }) : f);
          return __spreadProps(__spreadValues({}, cur), { projectFlows: flows });
        });
        this.redirectSaving.set(false);
        this.editingRedirectUrl.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.redirectSavedToast"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: () => {
        this.redirectSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  onDetailWebhookConnected(event) {
    const flowId = this.flow()?._id;
    this.webhookSigningConfig.set(event.webhookSigning);
    this.editingWebhookSection.set(false);
    this.webhookTestResult.set(null);
    if (event.rotatedSecret) {
      this.rotatedWebhookSecret.set(event.rotatedSecret);
    }
    if (flowId && event.webhookId) {
      this.project.update((cur) => {
        if (!cur)
          return cur;
        const flows = normalizeProjectFlows(cur.projectFlows).map((f) => f._id === flowId ? __spreadProps(__spreadValues({}, f), { webhook: event.webhookId, integrations: __spreadProps(__spreadValues({}, f.integrations), { webhook: event.webhookId }) }) : f);
        return __spreadProps(__spreadValues({}, cur), { projectFlows: flows });
      });
    }
    this._snack.open(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.connectedToast"), this._transloco.translate("close"), { duration: 3e3 });
  }
  _loadOidcConfig(flowId) {
    this._projectsService.getOidcClientConfig(flowId).subscribe({
      next: (res) => {
        if (res?.data) {
          this.oidcConfig.set(res.data);
          this.oidcForm.set(this._buildOidcForm(res.data));
          this._scheduleFragmentScroll();
        }
      },
      error: () => {
        this.oidcConfig.set(null);
      }
    });
  }
  _loadWebhookSigningConfig(flowId) {
    this._projectsService.getWebhookSigningConfig(flowId).subscribe({
      next: (res) => {
        if (res?.data) {
          this.webhookSigningConfig.set(res.data);
        }
      },
      error: () => {
        this.webhookSigningConfig.set(null);
      }
    });
  }
  rotateWebhookSecret() {
    const flow = this.flow();
    if (!flow?._id || this.webhookSigningBusy())
      return;
    this.webhookSigningBusy.set(true);
    this._projectsService.rotateWebhookSigningSecret(flow._id).subscribe({
      next: (res) => {
        this.rotatedWebhookSecret.set(res.data.signingSecret);
        this.webhookSigningConfig.update((c) => c ? __spreadProps(__spreadValues({}, c), {
          hasSigningSecret: true,
          signingSecretPreview: res.data.signingSecretPreview
        }) : {
          projectFlowId: flow._id,
          projectId: this.project()?._id || null,
          webhookId: null,
          webhookName: "",
          webhookUrl: "",
          webhookActive: false,
          hasSigningSecret: true,
          signingSecretPreview: res.data.signingSecretPreview,
          subscribedEvents: [],
          availableEvents: []
        });
        this.webhookSigningBusy.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.webhookSigning.rotatedToast"), this._transloco.translate("close"), { duration: 3e3 });
      },
      error: () => {
        this.webhookSigningBusy.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  sendTestWebhook() {
    const flow = this.flow();
    if (!flow?._id || this.webhookTestBusy())
      return;
    this.webhookTestBusy.set(true);
    this.webhookTestResult.set(null);
    this._projectsService.sendTestAuthWebhook(flow._id).subscribe({
      next: (res) => {
        this.webhookTestResult.set(res.data);
        this.webhookTestBusy.set(false);
        this._snack.open(this._transloco.translate(res.data.delivered ? "smartAccessProjects.detail.webhookSigning.testDeliveredToast" : "smartAccessProjects.detail.webhookSigning.testFailedToast"), this._transloco.translate("close"), { duration: 3e3 });
      },
      error: () => {
        this.webhookTestBusy.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  toggleWebhookVerifySnippet() {
    this.showWebhookVerifySnippet.update((v) => !v);
  }
  toggleStepUpSnippet() {
    this.showStepUpSnippet.update((v) => !v);
  }
  scrollToStepUpPlayground() {
    this._pendingFragment = "step-up-playground";
    this._scheduleFragmentScroll();
  }
  selectStepUpUser(userId) {
    this.stepUpAuthUserId.set(userId);
    const match = this.projectAuthUsers().find((u) => u._id === userId);
    if (match?.email) {
      this.stepUpEmail.set(match.email);
    }
    this.stepUpCreateError.set(null);
  }
  selectStepUpActionPreset(preset) {
    this.stepUpActionType.set(preset.actionType);
    this.stepUpActionMetadataText.set(JSON.stringify(preset.metadata, null, 2));
    this.stepUpMetadataError.set(null);
    this.stepUpCreateError.set(null);
  }
  isStepUpMethodSelected(method) {
    return this.stepUpAllowedMethods().includes(method);
  }
  toggleStepUpMethod(method) {
    this.stepUpAllowedMethods.update((current) => {
      if (current.includes(method)) {
        return current.length > 1 ? current.filter((m) => m !== method) : current;
      }
      return [...current, method];
    });
    this.stepUpCreateError.set(null);
  }
  authorizeTestCallbackAndRetry() {
    const flow = this.flow();
    if (!flow?._id || this.redirectSaving())
      return;
    const cleanUrl = this.testCallbackUrl();
    this.redirectSaving.set(true);
    this._projectsService.linkFlowIntegrations(flow._id, { redirectUrl: cleanUrl }).subscribe({
      next: () => {
        this.project.update((cur) => {
          if (!cur)
            return cur;
          const flows = normalizeProjectFlows(cur.projectFlows).map((f) => f._id === flow._id ? __spreadProps(__spreadValues({}, f), { integrations: __spreadProps(__spreadValues({}, f.integrations), { redirectUrl: cleanUrl }) }) : f);
          return __spreadProps(__spreadValues({}, cur), { projectFlows: flows });
        });
        this.redirectSaving.set(false);
        this.stepUpNeedsCallbackOrigin.set(false);
        this.stepUpCreateError.set(null);
        this._snack.open("Test callback URL added to project redirect settings.", this._transloco.translate("close"), {
          duration: 2500
        });
      },
      error: () => {
        this.redirectSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  createStepUpChallenge() {
    const proj = this.project();
    if (!proj?._id || this.stepUpCreating())
      return;
    const actionType = this.stepUpActionType().trim();
    if (!actionType) {
      this.stepUpCreateError.set("Action type is required.");
      return;
    }
    const authUserId = this.stepUpAuthUserId().trim();
    const email = this.stepUpEmail().trim();
    if (!authUserId && !email) {
      this.stepUpCreateError.set("Provide an AuthUser ID or user email for the step-up subject.");
      return;
    }
    const methods = this.stepUpAllowedMethods();
    if (methods.length === 0) {
      this.stepUpCreateError.set("Select at least one allowed step-up verification method.");
      return;
    }
    let actionMetadata = {};
    const rawMeta = this.stepUpActionMetadataText().trim();
    if (rawMeta) {
      try {
        const parsed = JSON.parse(rawMeta);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          this.stepUpMetadataError.set("Action metadata must be a JSON object.");
          return;
        }
        actionMetadata = parsed;
        this.stepUpMetadataError.set(null);
      } catch {
        this.stepUpMetadataError.set("Invalid JSON in Action Metadata.");
        return;
      }
    } else {
      this.stepUpMetadataError.set(null);
    }
    this.stepUpCreating.set(true);
    this.stepUpCreateError.set(null);
    this.stepUpNeedsCallbackOrigin.set(false);
    this._projectsService.createStepUpChallenge(__spreadValues(__spreadProps(__spreadValues(__spreadValues({
      projectId: proj._id,
      projectFlowId: this.flow()?._id || void 0
    }, authUserId ? { authUserId } : {}), email ? { email } : {}), {
      actionType,
      actionMetadata,
      allowedMethods: methods
    }), this.stepUpIncludeReturnUrl() ? { returnUrl: this.testCallbackUrl() } : {})).subscribe({
      next: (res) => {
        this.stepUpChallenge.set(res.data);
        this.stepUpCreating.set(false);
      },
      error: (err) => {
        this.stepUpCreating.set(false);
        const msg = err?.error?.message || "Failed to create step-up challenge.";
        if (msg.includes("invalid_return_url")) {
          this.stepUpNeedsCallbackOrigin.set(true);
          this.stepUpCreateError.set(`Return URL origin is not whitelisted on this project flow yet. Click "Authorize Test Callback" to add ${this.testCallbackUrl()}.`);
        } else {
          this.stepUpCreateError.set(msg);
        }
      }
    });
  }
  refreshStepUpChallenge() {
    const ch = this.stepUpChallenge();
    if (!ch?.challengeId || this.stepUpStatusRefreshing())
      return;
    this.stepUpStatusRefreshing.set(true);
    this._projectsService.getStepUpChallenge(ch.challengeId).subscribe({
      next: (res) => {
        this.stepUpChallenge.set(res.data);
        this.stepUpStatusRefreshing.set(false);
      },
      error: () => {
        this.stepUpStatusRefreshing.set(false);
      }
    });
  }
  verifyStepUpProof() {
    const proofToken = this.stepUpProofTokenInput().trim();
    if (!proofToken || this.stepUpVerifying()) {
      if (!proofToken)
        this.stepUpVerifyError.set("Paste a step_up_proof JWT to verify.");
      return;
    }
    this.stepUpVerifying.set(true);
    this.stepUpVerifyError.set(null);
    this.stepUpVerifyResult.set(null);
    const activeChallenge = this.stepUpChallenge();
    const matchAction = this.stepUpVerifyMatchAction();
    let expectedActionMetadata;
    if (matchAction && !activeChallenge?.actionHash && this.stepUpActionMetadataText().trim()) {
      try {
        const parsed = JSON.parse(this.stepUpActionMetadataText().trim());
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          expectedActionMetadata = parsed;
        }
      } catch {
      }
    }
    this._projectsService.verifyStepUpProof(__spreadValues(__spreadValues(__spreadValues({
      proofToken
    }, matchAction && activeChallenge?.actionType ? { expectedActionType: activeChallenge.actionType } : matchAction && this.stepUpActionType().trim() ? { expectedActionType: this.stepUpActionType().trim() } : {}), matchAction && activeChallenge?.actionHash ? { expectedActionHash: activeChallenge.actionHash } : {}), expectedActionMetadata ? { expectedActionMetadata } : {})).subscribe({
      next: (res) => {
        this.stepUpVerifyResult.set(res.data);
        this.stepUpVerifying.set(false);
      },
      error: (err) => {
        this.stepUpVerifyError.set(err?.error?.message || "Step-up proof verification failed.");
        this.stepUpVerifying.set(false);
      }
    });
  }
  _loadProjectAuthUsers(projectId) {
    this._projectsService.listAuthUsers(projectId, 1, 25).subscribe({
      next: (res) => {
        const users = res?.data ?? [];
        this.projectAuthUsers.set(users);
        if (!this.stepUpAuthUserId() && !this.stepUpEmail() && users.length > 0) {
          const first = users[0];
          this.stepUpAuthUserId.set(first._id);
          if (first.email)
            this.stepUpEmail.set(first.email);
        }
      },
      error: () => {
        this.projectAuthUsers.set([]);
      }
    });
  }
  _decodeJwtPayload(token) {
    const clean = String(token || "").trim();
    if (!clean)
      return null;
    const parts = clean.split(".");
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
  setAttackDuration(hours) {
    this.attackModeDurationHours.set(hours);
  }
  _loadAuthProtection(flowId) {
    this._projectsService.getAuthProtectionConfig(flowId).subscribe({
      next: (res) => {
        if (res?.data) {
          this.authProtectionConfig.set(res.data);
          this.authProtectionForm.set(this._buildAuthProtectionForm(res.data));
          this._scheduleFragmentScroll();
        }
      },
      error: () => {
        this.authProtectionConfig.set(null);
      }
    });
    this._projectsService.listAuthDevices(flowId, 1, 10).subscribe({
      next: (res) => {
        this.authDevices.set(res?.data ?? []);
      },
      error: () => {
        this.authDevices.set([]);
      }
    });
  }
  _buildAuthProtectionForm(cfg) {
    return this._fb.group({
      botDetection: [cfg.policies?.botDetection?.action || "off"],
      credentialStuffing: [cfg.policies?.credentialStuffing?.action || "off"],
      bruteForce: [cfg.policies?.bruteForce?.action || "off"],
      disposableEmail: [cfg.policies?.disposableEmail?.action || "off"],
      riskyNetwork: [cfg.policies?.riskyNetwork?.action || "off"],
      impossibleTravel: [cfg.policies?.impossibleTravel?.action || "off"]
    });
  }
  saveAuthProtectionPolicies() {
    const flow = this.flow();
    const form = this.authProtectionForm();
    if (!flow?._id || !form || this.authProtectionSaving())
      return;
    const raw = form.getRawValue();
    this.authProtectionSaving.set(true);
    this._projectsService.updateAuthProtectionConfig(flow._id, {
      policies: {
        botDetection: { action: raw["botDetection"] },
        credentialStuffing: { action: raw["credentialStuffing"] },
        bruteForce: { action: raw["bruteForce"] },
        disposableEmail: { action: raw["disposableEmail"] },
        riskyNetwork: { action: raw["riskyNetwork"] },
        impossibleTravel: { action: raw["impossibleTravel"] }
      }
    }).subscribe({
      next: (res) => {
        this.authProtectionConfig.set(res.data);
        this.authProtectionForm.set(this._buildAuthProtectionForm(res.data));
        this.authProtectionSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.detail.protection.savedToast"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: () => {
        this.authProtectionSaving.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  toggleAttackMode(enable) {
    const flow = this.flow();
    if (!flow?._id || this.attackModeBusy())
      return;
    this.attackModeBusy.set(true);
    this._projectsService.setAttackMode(flow._id, {
      enabled: enable,
      durationHours: this.attackModeDurationHours()
    }).subscribe({
      next: (res) => {
        this.authProtectionConfig.set(res.data);
        this.attackModeBusy.set(false);
        this._snack.open(this._transloco.translate(enable ? "smartAccessProjects.detail.protection.attackModeEnabledToast" : "smartAccessProjects.detail.protection.attackModeDisabledToast"), this._transloco.translate("close"), { duration: 3e3 });
      },
      error: () => {
        this.attackModeBusy.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  toggleDeviceBlock(device) {
    const flow = this.flow();
    if (!flow?._id || this.deviceActionBusyId())
      return;
    this.deviceActionBusyId.set(device._id);
    const obs = device.status === "blocked" ? this._projectsService.unblockAuthDevice(flow._id, device._id) : this._projectsService.blockAuthDevice(flow._id, device._id);
    obs.subscribe({
      next: (res) => {
        this.authDevices.update((list) => list.map((d) => d._id === device._id ? res.data : d));
        this.deviceActionBusyId.set(null);
      },
      error: () => {
        this.deviceActionBusyId.set(null);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  _loadUsageSummary(projectId) {
    this._projectsService.getAuthUsageSummary(projectId).subscribe({
      next: (res) => {
        if (res?.data) {
          this.usageSummary.set(res.data);
        }
      },
      error: () => {
        this.usageSummary.set(null);
      }
    });
  }
  onSandboxModeToggle(event) {
    if (this.sandboxModeBusy()) {
      event.source.checked = !event.source.checked;
      return;
    }
    const nextVal = event.checked;
    this.sandboxModeBusy.set(true);
    this._projectsService.setSandboxMode(nextVal).subscribe({
      next: (res) => {
        const enabled = res?.data?.sandboxMode ?? nextVal;
        this.usageSummary.update((u) => u ? __spreadProps(__spreadValues({}, u), { sandboxMode: enabled }) : u);
        this.sandboxModeBusy.set(false);
        this._snack.open(this._transloco.translate(enabled ? "smartAccessProjects.detail.usage.sandboxEnabledToast" : "smartAccessProjects.detail.usage.sandboxDisabledToast"), this._transloco.translate("close"), { duration: 2500 });
      },
      error: () => {
        event.source.checked = !event.source.checked;
        this.sandboxModeBusy.set(false);
        this._snack.open(this._transloco.translate("smartAccessProjects.setup.api_error"), this._transloco.translate("close"), { duration: 3e3 });
      }
    });
  }
  _buildOidcForm(cfg) {
    return this._fb.group({
      enabled: [!!cfg.enabled],
      requirePkce: [cfg.requirePkce !== false],
      redirectUrisText: [(cfg.redirectUris || []).join("\n")],
      postLogoutRedirectUrisText: [(cfg.postLogoutRedirectUris || []).join("\n")]
    });
  }
  openLive() {
    const url = this.liveUrl();
    if (!url || typeof window === "undefined")
      return;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  copyValue(value, event, feedbackKey) {
    event?.stopPropagation();
    if (!value)
      return;
    this._clipboard.copy(value);
    if (feedbackKey) {
      if (this._copyTimer)
        clearTimeout(this._copyTimer);
      this.copiedKey.set(feedbackKey);
      this._copyTimer = setTimeout(() => {
        this.copiedKey.set(null);
        this._copyTimer = null;
      }, 1800);
    }
  }
  scoreBarClass(percent) {
    return thresholdScoreBarClass(percent);
  }
  emptyOr(v) {
    const s = `${v ?? ""}`.trim();
    return s || this._transloco.translate("smartAccessProjects.detail.noValue");
  }
  toggleOtpEmailEditor() {
    this.showOtpEmailEditor.update((v) => !v);
  }
  closeOtpEmailEditor() {
    this.showOtpEmailEditor.set(false);
  }
  onOtpEmailSaved() {
    const id = this.project()?._id;
    if (!id)
      return;
    this._projectsService.getProject(id).subscribe({
      next: (proj) => this.project.set(proj),
      error: () => {
      }
    });
  }
  /**
   * Build a minimal reactive form from project data so the sign-in preview
   * component can read login settings without needing the full setup wizard form.
   */
  _buildPreviewForm(proj) {
    const flow = smartAccessLoginFlow(proj);
    const ls = flow?.loginSettings ?? {};
    return this._fb.group({
      projectFlow: this._fb.group({
        loginSettings: this._fb.group({
          email: [!!ls.email],
          emailGateway: [ls.emailGateway || "none"],
          magicLink: [!!ls.magicLink],
          magicLinkTtlSeconds: [ls.magicLinkTtlSeconds ?? 600],
          magicLinkSameBrowser: [ls.magicLinkSameBrowser !== false],
          phone: [!!ls.phone],
          phoneGateway: [ls.phoneGateway || "none"],
          faceLiveness: [!!ls.faceLiveness],
          allowPasskeys: [!!ls.allowPasskeys],
          livenessMinScore: [ls.livenessMinScore ?? 0.65],
          searchMinScore: [ls.searchMinScore ?? 0.85],
          searchMode: [ls.searchMode || "FAST"],
          showFaceLivenessRecommendation: [!!ls.showFaceLivenessRecommendation]
        })
      })
    });
  }
  _buildSessionPolicyForm(proj) {
    const flow = smartAccessLoginFlow(proj);
    const s = flow?.sessionSettings ?? {};
    return this._fb.group({
      accessTokenTtlSeconds: [s.accessTokenTtlSeconds ?? 900],
      sessionTtlSeconds: [s.sessionTtlSeconds ?? 86400],
      idleTimeoutSeconds: [s.idleTimeoutSeconds ?? 0],
      maxActiveSessions: [s.maxActiveSessions ?? 10],
      singleSessionOnly: [!!s.singleSessionOnly]
    });
  }
  _buildMagicLinkForm(proj) {
    const flow = smartAccessLoginFlow(proj);
    const ls = flow?.loginSettings ?? {};
    return this._fb.group({
      magicLink: [!!ls.magicLink],
      magicLinkTtlSeconds: [ls.magicLinkTtlSeconds ?? 600],
      magicLinkSameBrowser: [ls.magicLinkSameBrowser !== false]
    });
  }
  _buildMfaForm(proj) {
    const flow = smartAccessLoginFlow(proj);
    const ls = flow?.loginSettings ?? {};
    return this._fb.group({
      mfaPolicy: [ls.mfaPolicy === "required" || ls.mfaPolicy === "optional" ? ls.mfaPolicy : "off"],
      mfaIssuer: [ls.mfaIssuer ?? ""]
    });
  }
  static {
    this.\u0275fac = function AccessProjectDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessProjectDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectDetailComponent, selectors: [["smart-access-project-detail"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/90", "bg-white/90", "px-5", "py-6", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-950/90", "md:px-8", "md:py-8"], [1, "mx-auto", "max-w-5xl"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-2", "text-stone-400"], ["routerLink", "/smart-access/projects", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], [1, "cursor-default", "text-stone-600", "dark:text-stone-300"], [1, "mt-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["mat-icon-button", "", "type", "button", "routerLink", "/smart-access/projects", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "font-mono", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "gap-2"], [1, "flex", "flex-auto", "flex-col", "px-5", "pt-6", "pb-24", "md:px-8", "md:pt-8", "md:pb-24"], [1, "mx-auto", "w-full", "max-w-5xl"], [1, "flex", "justify-center", "py-20"], [1, "rounded-2xl", "border", "border-red-200/90", "bg-red-50/90", "p-4", "text-sm", "text-red-800", "dark:border-red-900/50", "dark:bg-red-950/40", "dark:text-red-300"], ["mat-stroked-button", "", "type", "button", 1, "shrink-0", "rounded-xl", 3, "click"], [1, "!h-4", "!w-4", "mr-1"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "shrink-0", "rounded-xl", 3, "click"], ["diameter", "40"], [1, "md:sticky", "md:top-0", "md:z-20", "-mx-2", "rounded-2xl", "border", "border-stone-200/90", "bg-white/95", "px-4", "pt-3.5", "shadow-sm", "backdrop-blur-md", "dark:border-gray-800", "dark:bg-gray-900/95", "sm:mx-0", "sm:px-5"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-3"], [1, "flex", "min-w-0", "items-center", "gap-3.5"], [1, "sa-ring-wrap"], ["max", "100", 1, "sa-readiness-ring", 3, "value"], ["aria-hidden", "true", 1, "sa-ring-content"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-emerald-100", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-amber-100", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-amber-800", "dark:bg-amber-950/60", "dark:text-amber-300"], [1, "text-sm", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl", "!text-xs"], [1, "inline-flex", "items-center", "gap-2", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "px-3", "py-1.5", "dark:border-gray-700", "dark:bg-gray-950/60"], ["role", "tablist", 1, "sa-workspace-tablist"], ["type", "button", "role", "tab", 1, "sa-workspace-tab", 3, "id"], ["role", "tabpanel", 1, "sa-tabpanel-shell", 3, "beforematch"], [1, "sa-tabpanel-inner"], [1, "grid", "grid-cols-1", "gap-5", "lg:grid-cols-12"], [1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "dark:border-gray-700", "dark:bg-gray-900/40", "lg:col-span-5"], [1, "flex", "items-start", "gap-3.5"], [1, "flex", "h-12", "w-12", "shrink-0", "items-center", "justify-center", "overflow-hidden", "rounded-xl", "border", "border-black/10"], ["alt", "", 1, "h-full", "w-full", "object-contain", 3, "src"], [1, "!h-6", "!w-6", 3, "color"], [1, "min-w-0", "flex-1"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "mt-0.5", "truncate", "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-stone-100", "pt-3", "dark:border-gray-800"], [1, "flex", "items-center", "gap-1"], [1, "h-5", "w-5", "rounded-full", "border", "border-black/10", 3, "background-color"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["mat-stroked-button", "", "type", "button", 1, "!min-h-[30px]", "!rounded-lg", "!px-2.5", "!text-xs", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "mr-1"], ["mat-button", "", "type", "button", 1, "!min-h-[30px]", "!rounded-lg", "!px-2.5", "!text-xs", 3, "click"], [1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "dark:border-gray-700", "dark:bg-gray-900/40", "lg:col-span-7"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-3", "flex", "min-w-0", "items-center", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-stone-800", "dark:text-stone-200"], ["mat-icon-button", "", "type", "button", 1, "!h-8", "!w-8", "shrink-0", 3, "click"], [1, "icon-size-4"], [1, "mt-1", "inline-block", "text-[11px]", "font-medium", "text-emerald-600", "dark:text-emerald-400"], [1, "mt-4", "flex", "flex-wrap", "gap-2"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl", "!text-xs", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "mr-1"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", "!text-xs", 3, "click"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "mb-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "rounded-full", "bg-stone-100", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl", "!text-xs", 3, "disabled"], [1, "mb-5"], [1, "mb-2.5", "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-600", "dark:text-stone-300"], [1, "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "divide-y", "divide-stone-100", "overflow-hidden", "rounded-xl", "border", "border-stone-200/80", "dark:divide-gray-800", "dark:border-gray-800"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "bg-white", "px-4", "py-4", "dark:bg-gray-900/50"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "grid", "grid-cols-1", "gap-3", "md:grid-cols-2"], [1, "flex", "items-start", "justify-between", "gap-3", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-3.5", "dark:border-gray-800", "dark:bg-gray-900/40"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "lg:grid-cols-4"], ["type", "button", 1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-4", "text-left", "transition", "hover:border-primary-300", "hover:shadow-sm", "dark:border-gray-700", "dark:bg-gray-900/40", "dark:hover:border-primary-700", 3, "click"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "text-stone-500", "dark:text-stone-400"], [1, "!h-4", "!w-4", "!text-[18px]", "text-primary-600", "dark:text-primary-400"], [1, "mt-2", "text-lg", "font-bold", "text-stone-900", "dark:text-white"], [1, "mt-3", "text-xs", "font-semibold", "text-primary-600", "dark:text-primary-400"], [1, "mt-2", "text-sm", "font-bold", "text-stone-900", "dark:text-white"], [1, "!h-4", "!w-4", "!text-[18px]", "!leading-none", "text-primary-600", "dark:text-primary-400"], [1, "mt-2", "truncate", "text-sm", "font-bold", "text-stone-900", "dark:text-white"], [1, "overflow-hidden", "rounded-3xl", "border", "border-stone-200/90", "dark:border-gray-700"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-6", "p-6", "md:p-8"], [1, "flex", "items-start", "gap-4"], [1, "flex", "h-16", "w-16", "items-center", "justify-center", "overflow-hidden", "rounded-2xl", "border", "border-black/5", "shrink-0"], [1, "!h-7", "!w-7", 3, "color"], [1, "text-xs", "font-semibold", "uppercase", "tracking-widest", "mb-1"], [1, "text-2xl", "font-semibold", "leading-tight"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], [3, "checked", "disabled"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", "shadow-sm", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/10", 3, "background-color"], [1, "h-24", "w-full", "overflow-hidden", 3, "background-color"], [1, "mb-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "click"], [1, "!h-4", "!w-4"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-blue-200", "bg-blue-50", "px-3", "py-1", "text-xs", "font-medium", "text-blue-700", "dark:border-blue-900", "dark:bg-blue-950/40", "dark:text-blue-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-purple-200", "bg-purple-50", "px-3", "py-1", "text-xs", "font-medium", "text-purple-700", "dark:border-purple-900", "dark:bg-purple-950/40", "dark:text-purple-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1", "text-xs", "font-medium", "text-stone-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-indigo-200", "bg-indigo-50", "px-3", "py-1", "text-xs", "font-medium", "text-indigo-700", "dark:border-indigo-900", "dark:bg-indigo-950/40", "dark:text-indigo-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-medium", "text-emerald-700", "dark:border-emerald-900", "dark:bg-emerald-950/40", "dark:text-emerald-200"], [1, "text-sm", "text-stone-400", "dark:text-stone-500"], [1, "mt-5", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-4", "dark:border-gray-700/80", "dark:bg-gray-900/50", 3, "formGroup"], [1, "mt-4", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-4", "dark:border-gray-700/80", "dark:bg-gray-900/50", 3, "formGroup"], [1, "mt-5"], [1, "mt-5", "grid", "grid-cols-1", "gap-3"], ["id", "auth-preview", 1, "scroll-mt-24", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "dark:border-gray-700", "dark:bg-gray-900/40", "overflow-hidden"], ["id", "whitelist", 1, "scroll-mt-24", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-teal-200", "bg-teal-50", "px-3", "py-1", "text-xs", "font-medium", "text-teal-700", "dark:border-teal-900", "dark:bg-teal-950/40", "dark:text-teal-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-orange-200", "bg-orange-50", "px-3", "py-1", "text-xs", "font-medium", "text-orange-700", "dark:border-orange-900", "dark:bg-orange-950/40", "dark:text-orange-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1", "text-xs", "font-medium", "text-stone-500", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-400"], [1, "mt-4", "flex", "min-w-0", "items-center", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "mt-3", "text-xs", "text-stone-500", "dark:text-stone-400"], ["id", "sessions", 1, "scroll-mt-24", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40", 3, "formGroup"], ["id", "step-up-playground", 1, "scroll-mt-24", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200", "bg-indigo-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "mt-1", "text-xs", "text-stone-600", "dark:text-stone-400"], [1, "font-mono"], [1, "grid", "grid-cols-1", "gap-6", "lg:grid-cols-2"], [1, "space-y-4", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-4", "dark:border-gray-700", "dark:bg-gray-900/60"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "font-mono", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], ["for", "sa-stepup-authuser", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-authuser", "type", "text", "placeholder", "67...", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["for", "sa-stepup-email", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-email", "type", "email", "placeholder", "user@example.com", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["for", "sa-stepup-action-type", 1, "mb-1.5", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "mb-2", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-1", "font-mono", "text-[11px]", "font-medium", "transition", 3, "ngClass"], ["id", "sa-stepup-action-type", "type", "text", "placeholder", "custom_action_type", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["for", "sa-stepup-metadata", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-metadata", "rows", "4", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], [1, "mt-1", "text-xs", "text-rose-700", "dark:text-rose-300"], [1, "mb-1.5", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "grid", "grid-cols-1", "gap-2", "sm:grid-cols-2"], [1, "flex", "cursor-pointer", "items-start", "gap-2", "rounded-lg", "border", "px-2.5", "py-2", "text-xs", "transition", 3, "ngClass"], [1, "rounded-lg", "border", "border-stone-200", "bg-white", "px-3", "py-2.5", "text-xs", "dark:border-gray-700", "dark:bg-gray-950"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2", "font-medium", "text-stone-800", "dark:text-stone-200"], ["type", "checkbox", 1, "rounded", "border-stone-300", "text-indigo-600", "focus:ring-indigo-500", 3, "change", "checked"], [1, "rounded-full", "bg-emerald-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], ["type", "button", 1, "rounded-full", "border", "border-amber-300", "bg-amber-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-amber-900", "hover:bg-amber-100", "dark:border-amber-700", "dark:bg-amber-950/60", "dark:text-amber-200", 3, "disabled"], [1, "mt-1", "block", "truncate", "font-mono", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "rounded-lg", "border", "border-rose-200", "bg-rose-50", "px-3", "py-2", "text-xs", "text-rose-800", "dark:border-rose-800", "dark:bg-rose-950/40", "dark:text-rose-200"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-full", 3, "click", "disabled"], [1, "space-y-3", "rounded-xl", "border", "border-emerald-200", "bg-emerald-50/70", "p-3.5", "text-xs", "dark:border-emerald-800/70", "dark:bg-emerald-950/30"], ["for", "sa-stepup-proof-input", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-proof-input", "rows", "4", "placeholder", "eyJhbGciOiJFUzI1NiIsInR5cCI6InZlcmlmaWsuc3RlcF91cCtqd3QifQ...", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], [1, "flex", "cursor-pointer", "items-center", "gap-2", "text-xs", "text-stone-700", "dark:text-stone-300"], ["id", "post-login-redirect", 1, "scroll-mt-24", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "flex", "flex-col", "gap-1", "rounded-xl", "bg-stone-50", "px-3", "py-2", "dark:bg-gray-900/40"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], ["novalidate", "", 1, "mt-1", "flex", "flex-col", "gap-2"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "truncate", "text-sm", "text-stone-800", "dark:text-stone-100"], ["mat-icon-button", "", "type", "button", 1, "!h-7", "!w-7", "shrink-0"], ["id", "webhooks", 1, "mt-4", "scroll-mt-24", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-4", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "!h-4", "!w-4", "text-primary-600"], [1, "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "mt-3"], [1, "mt-3", "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-amber-300", "bg-amber-50", "px-4", "py-3", "text-xs", "text-amber-900", "dark:border-amber-800", "dark:bg-amber-950/40", "dark:text-amber-200"], [1, "mt-3", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-xl", "bg-white", "px-3", "py-2", "text-xs", "dark:bg-gray-800/80"], [1, "mt-2", "rounded-lg", "px-3", "py-2", "text-xs", 3, "ngClass"], [1, "mt-3", "rounded-xl", "bg-stone-900", "p-3", "text-stone-100"], ["variant", "embedded", 1, "block", "scroll-mt-24", 3, "navigateSection", "project", "projectId", "flow", "webhookSigning", "oidcConfig"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2"], ["type", "button", 1, "flex", "items-center", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "text-left", "transition", "hover:border-primary-300", "hover:shadow-sm", "dark:border-gray-700", "dark:bg-gray-900/40", "dark:hover:border-primary-700", 3, "click"], [1, "text-stone-400"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!leading-none"], [1, "!h-4", "!w-4", "!text-[16px]", "ml-1"], [1, "h-2", "w-2", "rounded-full"], [1, "text-xs", "font-medium", "text-stone-700", "dark:text-stone-200"], [3, "change", "checked", "disabled"], ["type", "button", "role", "tab", 1, "sa-workspace-tab", 3, "click", "keydown", "id"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "rounded-full", "bg-amber-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "text-amber-800", "dark:bg-amber-950/60", "dark:text-amber-300"], [1, "rounded-full", "bg-stone-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "text-stone-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "!h-6", "!w-6"], [1, "h-5", "w-5", "rounded-full", "border", "border-black/10"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-xl", "!text-xs", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]", "!leading-none", "mr-1"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3"], [1, "mt-0.5", "!h-5", "!w-5", "shrink-0", "!text-[20px]"], ["mat-stroked-button", "", "type", "button", 1, "shrink-0", "!min-h-[36px]", "!rounded-lg", "!px-3.5", "!text-xs", 3, "click", "disabled"], [1, "flex", "min-w-0", "items-start", "gap-2.5"], [1, "mt-0.5", "!h-4", "!w-4", "shrink-0", "!text-[18px]"], [1, "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "rounded-full", "bg-stone-200/80", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-400"], ["mat-button", "", "color", "primary", "type", "button", 1, "shrink-0", "!min-h-[28px]", "!px-2", "!text-xs", 3, "click"], [1, "!h-7", "!w-7"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/10"], [1, "h-24", "w-full", "overflow-hidden"], ["alt", "", 1, "h-full", "w-full", "object-cover", "object-center", 3, "src"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], ["formControlName", "magicLink", "color", "primary"], [1, "mt-4", "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "items-center"], [1, "mt-3", "flex", "justify-end"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click", "disabled"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "type", "number", "min", "120", "max", "3600", "formControlName", "magicLinkTtlSeconds"], [1, "flex", "items-center"], ["formControlName", "magicLinkSameBrowser", "color", "primary"], [1, "mb-3"], ["formControlName", "mfaPolicy"], ["value", "off"], ["value", "optional"], ["value", "required"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], [1, "mt-4", "flex", "justify-end"], ["matInput", "", "maxlength", "64", "formControlName", "mfaIssuer", 3, "placeholder"], [3, "closed", "saved", "flowId", "projectName", "branding", "emailTemplates", "emailTemplateDesign", "isTccOtpEmailClient"], [1, "rounded-xl", "bg-stone-50", "px-3", "py-3", "dark:bg-gray-900/40"], [1, "text-sm", "font-bold", "text-stone-800", "dark:text-stone-100"], [1, "mt-2", "h-1.5", "w-full", "overflow-hidden", "rounded-full", "bg-stone-200", "dark:bg-gray-700"], [1, "h-full", "rounded-full", "transition-all", 3, "ngClass"], [1, "px-6", "pt-6", "pb-4"], [1, "preview-container"], [3, "form", "branding"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-stone-700", "dark:text-stone-300"], ["mat-icon-button", "", "type", "button", 3, "click"], ["svgIcon", "mat_outline:content_copy", 1, "icon-size-5"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "number", "min", "60", "max", "86400", "formControlName", "accessTokenTtlSeconds"], ["matInput", "", "type", "number", "min", "300", "max", "2592000", "formControlName", "sessionTtlSeconds"], ["matInput", "", "type", "number", "min", "0", "max", "86400", "formControlName", "idleTimeoutSeconds"], ["matInput", "", "type", "number", "min", "1", "max", "100", "formControlName", "maxActiveSessions"], [1, "mt-4", "flex", "items-center", "justify-between", "rounded-xl", "bg-stone-50", "px-4", "py-3", "dark:bg-gray-900/60"], [1, "text-sm", "font-medium", "text-stone-800", "dark:text-stone-100"], ["formControlName", "singleSessionOnly"], ["id", "protection", 1, "scroll-mt-24", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40", 3, "formGroup"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "px-4", "py-3", 3, "ngClass"], [1, "flex", "items-center", "gap-2"], [1, "!h-4", "!w-4", 3, "ngClass"], [1, "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", 3, "ngClass"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "disabled"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2", "lg:grid-cols-3"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-xl", "bg-stone-50", "px-3", "py-2", "text-xs", "dark:bg-gray-900/60"], [1, "flex", "flex-wrap", "items-center", "gap-4", "text-stone-600", "dark:text-stone-300"], [1, "text-stone-900", "dark:text-white"], ["mat-stroked-button", "", "type", "button", 1, "!text-xs", "rounded-full", 3, "click"], ["mat-button", "", "type", "button", 1, "!text-xs", 3, "click"], [1, "mt-4"], ["mat-stroked-button", "", "type", "button", 1, "!min-w-0", "!px-3", "rounded-full", "text-xs", 3, "color"], ["mat-flat-button", "", "color", "warn", "type", "button", 1, "rounded-full", 3, "click", "disabled"], ["mat-stroked-button", "", "type", "button", 1, "!min-w-0", "!px-3", "rounded-full", "text-xs", 3, "click", "color"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "click", "disabled"], [3, "formControlName"], [3, "value"], [1, "mb-2", "flex", "items-center", "justify-between"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-400"], ["mat-icon-button", "", "type", "button", 1, "!text-stone-300", 3, "click"], ["svgIcon", "mat_outline:content_copy", 1, "icon-size-4"], [1, "overflow-x-auto", "text-[11px]", "leading-relaxed", "font-mono"], [1, "mb-2", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "divide-y", "divide-stone-200", "rounded-xl", "border", "border-stone-200", "dark:divide-gray-700", "dark:border-gray-700"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "px-3", "py-2", "text-xs"], [1, "font-medium", "text-stone-900", "dark:text-white"], [1, "rounded-full", "bg-amber-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-amber-800", "dark:bg-amber-950/60", "dark:text-amber-300"], [1, "rounded-full", "bg-rose-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-rose-800", "dark:bg-rose-950/60", "dark:text-rose-300"], [1, "text-stone-500", "dark:text-stone-400"], ["mat-stroked-button", "", "type", "button", 1, "!text-xs", "rounded-full", 3, "click", "disabled"], ["for", "sa-stepup-user-select", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-user-select", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["value", ""], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-1", "font-mono", "text-[11px]", "font-medium", "transition", 3, "click", "ngClass"], ["type", "checkbox", 1, "mt-0.5", "rounded", "border-stone-300", "text-indigo-600", "focus:ring-indigo-500", 3, "change", "checked"], [1, "block", "font-semibold"], [1, "block", "text-[11px]", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "rounded-full", "border", "border-amber-300", "bg-amber-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-amber-900", "hover:bg-amber-100", "dark:border-amber-700", "dark:bg-amber-950/60", "dark:text-amber-200", 3, "click", "disabled"], ["type", "button", 1, "mt-2", "rounded-lg", "bg-rose-700", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-white", "hover:bg-rose-800", 3, "disabled"], ["type", "button", 1, "mt-2", "rounded-lg", "bg-rose-700", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-white", "hover:bg-rose-800", 3, "click", "disabled"], [1, "font-semibold", "text-emerald-900", "dark:text-emerald-200"], [1, "inline-flex", "items-center", "rounded-full", "border", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", 3, "ngClass"], ["type", "button", 1, "rounded-lg", "border", "border-emerald-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-emerald-800", "hover:bg-emerald-100", "dark:border-emerald-700", "dark:bg-gray-900", "dark:text-emerald-200", "dark:hover:bg-gray-800", 3, "click", "disabled"], [1, "space-y-1.5"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-lg", "bg-white", "px-2.5", "py-1.5", "dark:bg-gray-900"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "block", "truncate", "font-mono", "text-xs", "text-stone-900", "dark:text-stone-100"], ["mat-icon-button", "", "type", "button", "aria-label", "Copy challenge ID", 3, "click"], [1, "!h-4", "!w-4", "!text-sm"], ["mat-icon-button", "", "type", "button", "aria-label", "Copy action hash", 3, "click"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-lg", "bg-white", "px-2.5", "py-1.5", "dark:bg-gray-900"], [1, "text-[11px]", "font-medium", "text-stone-600", "dark:text-stone-400"], [1, "font-mono", "text-[11px]", "text-stone-900", "dark:text-stone-100"], [1, "flex", "flex-wrap", "items-center", "gap-2", "pt-1"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-indigo-600", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "hover:bg-indigo-700", 3, "href"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-stone-800", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-emerald-600", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-white"], [1, "rounded-full", "bg-sky-100", "px-2", "py-0.5", "font-mono", "text-[11px]", "font-semibold", "text-sky-800", "dark:bg-sky-950/60", "dark:text-sky-200"], [1, "rounded-lg", "bg-white", "px-2.5", "py-1.5", "dark:bg-gray-900"], [1, "font-mono", "font-semibold", "text-stone-900", "dark:text-stone-100"], [1, "mt-0.5", "flex", "flex-wrap", "gap-1"], [1, "rounded", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[11px]", "text-stone-800", "dark:bg-gray-800", "dark:text-stone-200"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "font-semibold", "text-emerald-700", "dark:text-emerald-300"], [1, "font-semibold", "text-rose-700", "dark:text-rose-300"], [1, "mt-0.5", "block", "break-all", "font-mono", "text-[11px]", "text-stone-800", "dark:text-stone-200"], [1, "mb-1", "block", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "max-h-56", "overflow-auto", "rounded-xl", "border", "border-stone-200", "bg-stone-900", "p-3", "font-mono", "text-[11px]", "leading-relaxed", "text-stone-100", "dark:border-gray-700"], ["novalidate", "", 1, "mt-1", "flex", "flex-col", "gap-2", 3, "ngSubmit"], ["type", "url", "name", "redirectUrlDraft", "placeholder", "https://app.yourapp.com/auth/callback", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-2.5", "py-1.5", "text-sm", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], [1, "text-xs", "text-rose-600", "dark:text-rose-400"], ["mat-flat-button", "", "color", "primary", "type", "submit", 1, "!min-h-[30px]", "!rounded-lg", "!px-3", "!text-xs", 3, "disabled"], ["mat-stroked-button", "", "type", "button", 1, "!min-h-[30px]", "!rounded-lg", "!px-3", "!text-xs", 3, "click"], ["mat-button", "", "type", "button", 1, "!min-h-[30px]", "!text-xs", 3, "click"], ["target", "_blank", "rel", "noopener noreferrer", 1, "min-w-0", "truncate", "text-sm", "text-primary-600", "hover:underline", "dark:text-primary-400", 3, "href"], ["type", "button", 1, "shrink-0", "rounded-lg", "border", "border-stone-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "disabled"], ["type", "button", 1, "shrink-0", "rounded-lg", "border", "border-stone-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click", "disabled"], [1, "text-sm", "text-stone-500"], ["mat-icon-button", "", "type", "button", 1, "!h-7", "!w-7", "shrink-0", 3, "click"], [3, "connected", "cancelled", "projectId", "projectName", "flowId", "webhookSigning", "showCancel"], [1, "font-semibold"], [1, "mt-1", "block", "break-all", "font-mono"], [1, "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "font-mono", "text-stone-800", "dark:text-stone-100"], ["target", "_blank", "rel", "noopener noreferrer", 1, "text-xs", "font-medium", "text-stone-500", "underline-offset-2", "hover:text-stone-800", "hover:underline", "dark:text-stone-400", "dark:hover:text-stone-200", 3, "href"], ["id", "oidc", 1, "scroll-mt-24", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "dark:border-gray-700", "dark:bg-gray-900/40", 3, "formGroup"], [1, "mb-4", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "flex", "items-center", "justify-between", "rounded-xl", "bg-stone-50", "px-4", "py-3", "dark:bg-gray-900/60"], ["formControlName", "enabled"], ["formControlName", "requirePkce"], [1, "mb-4", "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-amber-300", "bg-amber-50", "px-4", "py-3", "text-xs", "text-amber-900", "dark:border-amber-800", "dark:bg-amber-950/40", "dark:text-amber-200"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500"], [1, "block", "truncate", "font-mono", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "flex", "flex-col", "gap-2"], ["matInput", "", "rows", "3", "formControlName", "redirectUrisText", "placeholder", "https://yourapp.com/callback"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-lg", "!text-xs", 3, "click", "disabled"], [1, "text-xs", "font-medium", "text-emerald-700", "dark:text-emerald-300"], [1, "text-xs", "text-stone-600", "dark:text-stone-400"], ["matInput", "", "rows", "3", "formControlName", "postLogoutRedirectUrisText", "placeholder", "https://yourapp.com/"], [1, "rounded-full", "bg-stone-100", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], [1, "rounded-full", "bg-amber-100", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "text-amber-800", "dark:bg-amber-950/60", "dark:text-amber-300"], [1, "flex", "items-center", "gap-2", "rounded-xl", "bg-stone-50", "px-3", "py-2", "dark:bg-gray-900/60"], [1, "mb-4", "rounded-xl", "bg-stone-50", "p-3", "dark:bg-gray-900/60"], [1, "flex", "items-center", "justify-between", "text-xs"], [1, "font-medium", "text-stone-700", "dark:text-stone-200"], [1, "font-mono", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-2", "h-2", "w-full", "overflow-hidden", "rounded-full", "bg-stone-200", "dark:bg-gray-700"], [1, "h-full", "rounded-full", "bg-primary-600", "transition-all"], [1, "grid", "grid-cols-2", "gap-3", "sm:grid-cols-4"], [1, "rounded-xl", "bg-stone-50", "px-3", "py-2.5", "dark:bg-gray-900/50"], [1, "mt-0.5", "block", "text-base", "font-bold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "block", "text-base", "font-bold", "text-amber-600", "dark:text-amber-300"]], template: function AccessProjectDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, AccessProjectDetailComponent_ng_container_0_Template, 28, 7, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      UpperCasePipe,
      JsonPipe,
      DecimalPipe,
      FormsModule,
      \u0275NgNoValidate,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      NumberValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      MaxLengthValidator,
      MinValidator,
      MaxValidator,
      NgModel,
      NgForm,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      RouterModule,
      RouterLink,
      ClipboardModule,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatHint,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatSlideToggleModule,
      MatSlideToggle,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      AccessSignInPreviewComponent,
      ProjectFlowOtpEmailEditorComponent,
      SmartAccessDeveloperKitComponent,
      SmartAccessWebhookConnectComponent
    ], styles: ['\n\n@property --sa-ring-value { syntax: "<number>"; inherits: true; initial-value: 0; }\n[_nghost-%COMP%] {\n  display: block;\n}\n.sa-ring-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%] {\n  --sa-ring-size: 62px;\n  --sa-ring-thickness: 6px;\n  --sa-ring-track: rgb(229 231 235);\n  --sa-ring-fill: #2563eb;\n  --sa-ring-value: 0;\n  width: var(--sa-ring-size);\n  height: var(--sa-ring-size);\n  appearance: none;\n  border-radius: 50%;\n  background: conic-gradient(var(--sa-ring-fill) calc(var(--sa-ring-value) * 1%), var(--sa-ring-track) 0);\n  background-clip: border-area;\n  border: var(--sa-ring-thickness) solid transparent;\n  background-origin: border-box;\n  transition: --sa-ring-value 0s ease-in-out;\n}\n.dark[_nghost-%COMP%]   progress.sa-readiness-ring[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   progress.sa-readiness-ring[_ngcontent-%COMP%] {\n  --sa-ring-track: rgb(55 65 81);\n  --sa-ring-fill: #60a5fa;\n}\nprogress.sa-readiness-ring[value="100"][_ngcontent-%COMP%] {\n  --sa-ring-fill: #10b981;\n}\n.dark[_nghost-%COMP%]   progress.sa-readiness-ring[value="100"][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   progress.sa-readiness-ring[value="100"][_ngcontent-%COMP%] {\n  --sa-ring-fill: #34d399;\n}\n@media (prefers-reduced-motion: no-preference) {\n  progress.sa-readiness-ring[_ngcontent-%COMP%] {\n    transition-duration: 0.4s;\n  }\n}\n@media (forced-colors: active) {\n  progress.sa-readiness-ring[_ngcontent-%COMP%] {\n    forced-color-adjust: none;\n    --sa-ring-fill: CanvasText;\n    --sa-ring-track: Canvas;\n  }\n}\n@supports not (background-clip: border-area) {\n  progress.sa-readiness-ring[_ngcontent-%COMP%] {\n    mask-image: radial-gradient(transparent calc(50% - var(--sa-ring-thickness)), black calc(50% - var(--sa-ring-thickness) + 0.5px));\n    border: 0;\n  }\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%]::-webkit-progress-bar {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%]::-webkit-progress-value {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%]::-moz-progress-bar {\n  display: none;\n  background: none;\n}\n.sa-ring-content[_ngcontent-%COMP%] {\n  position: absolute;\n  font-size: 0.78rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .sa-ring-content[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-ring-content[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.sa-workspace-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  gap: 0.25rem;\n  scrollbar-width: none;\n  scroll-snap-type: inline proximity;\n  border-bottom: 1px solid rgba(231, 229, 228, 0.9);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tablist[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-workspace-tablist[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(31, 41, 55);\n}\n.sa-workspace-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.sa-workspace-tab[_ngcontent-%COMP%] {\n  position: relative;\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  appearance: none;\n  border: 0;\n  background: transparent;\n  padding: 0.75rem 0.9rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  white-space: nowrap;\n  scroll-snap-align: start;\n  color: rgb(100, 116, 139);\n  cursor: pointer;\n  transition: color 140ms ease;\n}\n.sa-workspace-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%] {\n  color: rgb(156, 163, 175);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(248, 250, 252);\n}\n.sa-workspace-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(37, 99, 235);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\n.sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(255, 255, 255);\n}\n.sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.5rem 0;\n  border-block-end: 2.5px solid #2563eb;\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  border-block-end-color: #60a5fa;\n}\n.sa-tabpanel-shell[_ngcontent-%COMP%] {\n  display: block;\n}\n.sa-tabpanel-shell[hidden=until-found][_ngcontent-%COMP%] {\n  content-visibility: hidden;\n}\n.sa-tabpanel-inner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding-top: 1.5rem;\n}\n.preview-container[_ngcontent-%COMP%] {\n  height: 760px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.preview-container[_ngcontent-%COMP%]   access-sign-in-preview[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  display: block;\n}\n/*# sourceMappingURL=access-project-detail.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessProjectDetailComponent, [{
    type: Component,
    args: [{ selector: "smart-access-project-detail", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      RouterModule,
      ClipboardModule,
      MatButtonModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSnackBarModule,
      TranslocoModule,
      AccessSignInPreviewComponent,
      ProjectFlowOtpEmailEditorComponent,
      SmartAccessDeveloperKitComponent,
      SmartAccessWebhookConnectComponent
    ], template: `<ng-container *transloco="let t">
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">

        <!-- \u2500\u2500 Sticky header \u2500\u2500 -->
        <header class="border-b border-stone-200/90 bg-white/90 px-5 py-6 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 md:px-8 md:py-8">
            <div class="mx-auto max-w-5xl">
                <!-- Breadcrumb -->
                <div class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400">
                    <a routerLink="/chat" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">Verifik</a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a routerLink="/smart-access/projects" class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300">
                        {{ t('smartAccessProjects.title') }}
                    </a>
                    <mat-icon class="icon-size-4 mx-2 text-stone-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <span class="cursor-default text-stone-600 dark:text-stone-300">
                        {{ project()?.name || project()?._id || t('smartAccessProjects.detail.untitled') }}
                    </span>
                </div>

                <!-- Title row -->
                <div class="mt-5 flex flex-wrap items-start justify-between gap-4">
                    <div class="flex min-w-0 items-start gap-3">
                        <button
                            mat-icon-button
                            type="button"
                            routerLink="/smart-access/projects"
                            class="shrink-0 !text-stone-600 dark:!text-stone-300"
                            [attr.aria-label]="t('smartAccessProjects.backToList')"
                        >
                            <mat-icon>arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <h1 class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl">
                                {{ project()?.name || project()?._id }}
                            </h1>
                            @if (project()?._id) {
                                <p class="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">{{ project()!._id }}</p>
                            }
                        </div>
                    </div>
                    @if (project() && !loading()) {
                        <div class="flex flex-wrap gap-2">
                            <button mat-stroked-button type="button" class="shrink-0 rounded-xl" (click)="openUsers()">
                                <mat-icon class="!h-4 !w-4 mr-1">group</mat-icon>
                                {{ t('smartAccessProjects.users.title') }}
                            </button>
                            <button mat-stroked-button type="button" class="shrink-0 rounded-xl" (click)="openRecords()">
                                {{ t('smartAccessProjects.viewRecords') }}
                            </button>
                            <button
                                mat-flat-button
                                color="primary"
                                type="button"
                                class="shrink-0 rounded-xl"
                                (click)="incompleteWizard() ? continueSetup() : openSetup(0)"
                            >
                                <mat-icon class="!h-4 !w-4 mr-1">tune</mat-icon>
                                {{ t(incompleteWizard() ? 'smartAccessProjects.setup.continue_setup' : 'smartAccessProjects.detail.openSetup') }}
                            </button>
                        </div>
                    }
                </div>
            </div>
        </header>

        <!-- \u2500\u2500 Main content \u2500\u2500 -->
        <main class="flex flex-auto flex-col px-5 pt-6 pb-24 md:px-8 md:pt-8 md:pb-24">
            <div class="mx-auto w-full max-w-5xl">

                @if (loading()) {
                    <div class="flex justify-center py-20">
                        <mat-spinner diameter="40"></mat-spinner>
                    </div>
                } @else if (errorKey()) {
                    <div class="rounded-2xl border border-red-200/90 bg-red-50/90 p-4 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
                        {{ t(errorKey()!) }}
                    </div>
                } @else if (project()) {
                    @let brand = brandingPreview();
                    @let login = loginPreview();
                    @let security = securityPreview();
                    @let integrations = integrationsPreview();
                    @let ready = readiness();

                    <!-- \u2500\u2500 Sticky Launch Readiness Strip + 5-Tab Bar \u2500\u2500 -->
                    <div class="md:sticky md:top-0 md:z-20 -mx-2 rounded-2xl border border-stone-200/90 bg-white/95 px-4 pt-3.5 shadow-sm backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/95 sm:mx-0 sm:px-5">
                        <div class="flex flex-wrap items-center justify-between gap-4 pb-3">
                            <!-- Ring + Readiness Copy -->
                            <div class="flex min-w-0 items-center gap-3.5">
                                <div class="sa-ring-wrap">
                                    <progress
                                        class="sa-readiness-ring"
                                        [value]="ready.essentialPct"
                                        max="100"
                                        [style.--sa-ring-value]="ready.essentialPct"
                                        [attr.aria-label]="t('smartAccessProjects.detail.readiness.progressAria')"
                                        [attr.aria-valuetext]="ready.essentialDone + ' / ' + ready.essentialTotal"
                                    ></progress>
                                    <span class="sa-ring-content" aria-hidden="true">{{ ready.essentialPct }}%</span>
                                </div>
                                <div class="min-w-0">
                                    <div class="flex flex-wrap items-center gap-2">
                                        @if (ready.isLaunchReady) {
                                            <span class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !leading-none">verified_user</mat-icon>
                                                {{ t('smartAccessProjects.detail.readiness.readyBadge') }}
                                            </span>
                                        } @else {
                                            <span class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                                {{ ready.essentialDone }} / {{ ready.essentialTotal }}
                                            </span>
                                        }
                                        <span class="text-sm font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t(ready.isLaunchReady ? 'smartAccessProjects.detail.readiness.titleReady' : 'smartAccessProjects.detail.readiness.titleIncomplete') }}
                                        </span>
                                    </div>
                                    <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                        {{ t('smartAccessProjects.detail.readiness.subtitle', {
                                            done: ready.essentialDone,
                                            total: ready.essentialTotal,
                                            recDone: ready.recommendedDone,
                                            recTotal: ready.recommendedTotal
                                        }) }}
                                    </p>
                                </div>
                            </div>

                            <!-- Next Action CTA + Status Toggle -->
                            <div class="flex flex-wrap items-center gap-2.5">
                                @if (ready.nextEssential; as nextItem) {
                                    <button
                                        mat-flat-button
                                        color="primary"
                                        type="button"
                                        class="!rounded-xl !text-xs"
                                        (click)="handleChecklistAction(nextItem)"
                                    >
                                        <span>{{ t('smartAccessProjects.detail.readiness.nextActionPrefix') }} {{ t(nextItem.titleKey) }}</span>
                                        <mat-icon class="!h-4 !w-4 !text-[16px] ml-1">arrow_forward</mat-icon>
                                    </button>
                                }
                                @if (flow()?._id) {
                                    <div class="inline-flex items-center gap-2 rounded-xl border border-stone-200/80 bg-stone-50 px-3 py-1.5 dark:border-gray-700 dark:bg-gray-950/60">
                                        <span
                                            class="h-2 w-2 rounded-full"
                                            [class.bg-emerald-500]="loginActive()"
                                            [class.bg-amber-400]="!loginActive()"
                                        ></span>
                                        <span class="text-xs font-medium text-stone-700 dark:text-stone-200">
                                            {{ t(flowStatusKey()) }}
                                        </span>
                                        <mat-slide-toggle
                                            [checked]="loginActive()"
                                            [disabled]="statusSaving()"
                                            (change)="onFlowStatusToggle($event)"
                                            [attr.aria-label]="t('smartAccessProjects.list.active')"
                                        ></mat-slide-toggle>
                                    </div>
                                }
                            </div>
                        </div>

                        <!-- Single-Row Scroll-Snap Accessible Tablist -->
                        <div
                            role="tablist"
                            class="sa-workspace-tablist"
                            [attr.aria-label]="t('smartAccessProjects.detail.workspace.tablistAria')"
                        >
                            @for (tab of detailTabs; track tab; let idx = $index) {
                                <button
                                    type="button"
                                    role="tab"
                                    class="sa-workspace-tab"
                                    [id]="'sa-tab-' + tab"
                                    [attr.aria-selected]="activeTab() === tab"
                                    [attr.tabindex]="activeTab() === tab ? 0 : -1"
                                    (click)="selectTab(tab)"
                                    (keydown)="onWorkspaceTabKeydown($event, idx)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px]">{{ detailTabIcon(tab) }}</mat-icon>
                                    <span>{{ t(detailTabLabelKey(tab)) }}</span>
                                    @if (tab === 'overview' && !ready.isLaunchReady) {
                                        <span class="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                            {{ ready.essentialDone }}/{{ ready.essentialTotal }}
                                        </span>
                                    }
                                    @if (tab === 'auth' && activeMethodsCount() > 0) {
                                        <span class="rounded-full bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                            {{ activeMethodsCount() }}
                                        </span>
                                    }
                                </button>
                            }
                        </div>
                    </div>

                    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                         TAB 1: OVERVIEW (Identity, Live URL, Checklist, Summary Tiles)
                    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                    <div
                        role="tabpanel"
                        class="sa-tabpanel-shell"
                        [attr.aria-labelledby]="'sa-tab-overview'"
                        [attr.hidden]="activeTab() !== 'overview' ? 'until-found' : null"
                        (beforematch)="selectTab('overview')"
                    >
                        <div class="sa-tabpanel-inner">
                            <!-- Compact Brand Identity + Live Sign-In URL Row -->
                            <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
                                <section class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 dark:border-gray-700 dark:bg-gray-900/40 lg:col-span-5">
                                    <div class="flex items-start gap-3.5">
                                        <div
                                            class="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/10"
                                            [style.background-color]="brand.imageBackgroundColor"
                                        >
                                            @if (brand.logo) {
                                                <img [src]="brand.logo" alt="" class="h-full w-full object-contain" />
                                            } @else {
                                                <mat-icon class="!h-6 !w-6" [style.color]="brand.titleColor">lock_open</mat-icon>
                                            }
                                        </div>
                                        <div class="min-w-0 flex-1">
                                            <span class="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.workspace.brandSummaryTitle') }}
                                            </span>
                                            <h2 class="mt-0.5 truncate text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                {{ project()?.name || t('smartAccessProjects.detail.untitled') }}
                                            </h2>
                                            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.workspace.brandSummarySubtitle') }}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3 dark:border-gray-800">
                                        <div class="flex items-center gap-1">
                                            @for (sw of swatchEntries(); track sw.labelKey) {
                                                <span
                                                    class="h-5 w-5 rounded-full border border-black/10"
                                                    [style.background-color]="sw.value"
                                                    [attr.title]="t(sw.labelKey) + ' \xB7 ' + sw.value"
                                                ></span>
                                            }
                                        </div>
                                        <div class="flex flex-wrap items-center gap-1.5">
                                            <button mat-stroked-button type="button" class="!min-h-[30px] !rounded-lg !px-2.5 !text-xs" (click)="openSetup(3)">
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] mr-1">palette</mat-icon>
                                                {{ t('smartAccessProjects.detail.editBrand') }}
                                            </button>
                                            <button mat-button type="button" class="!min-h-[30px] !rounded-lg !px-2.5 !text-xs" (click)="selectTab('auth')">
                                                {{ t('smartAccessProjects.detail.workspace.tabs.auth') }}
                                            </button>
                                        </div>
                                    </div>
                                </section>

                                <section class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 dark:border-gray-700 dark:bg-gray-900/40 lg:col-span-7">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartAccessProjects.detail.liveUrl') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.liveUrlSubtitle') }}
                                        </p>
                                        <div class="mt-3 flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <code class="min-w-0 flex-1 break-all text-xs text-stone-800 dark:text-stone-200">{{ liveUrl() }}</code>
                                            <button
                                                mat-icon-button
                                                type="button"
                                                class="!h-8 !w-8 shrink-0"
                                                (click)="copyValue(liveUrl(), $event, 'liveUrl')"
                                                [attr.aria-label]="t('smartAccessProjects.detail.copy')"
                                            >
                                                <mat-icon class="icon-size-4" [class.text-emerald-600]="copiedKey() === 'liveUrl'">
                                                    {{ copiedKey() === 'liveUrl' ? 'check' : 'content_copy' }}
                                                </mat-icon>
                                            </button>
                                        </div>
                                        @if (copiedKey() === 'liveUrl') {
                                            <span class="mt-1 inline-block text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                                                {{ t('smartAccessProjects.detail.workspace.copied') }}
                                            </span>
                                        }
                                    </div>
                                    <div class="mt-4 flex flex-wrap gap-2">
                                        <button mat-flat-button color="primary" type="button" class="!rounded-xl !text-xs" (click)="openLive()">
                                            <mat-icon class="!h-4 !w-4 !text-[16px] mr-1">open_in_new</mat-icon>
                                            {{ t('smartAccessProjects.list.menuLiveSignIn') }}
                                        </button>
                                        <button mat-stroked-button type="button" class="!rounded-xl !text-xs" (click)="selectTab('auth')">
                                            <mat-icon class="!h-4 !w-4 !text-[16px] mr-1">visibility</mat-icon>
                                            {{ t('smartAccessProjects.detail.previewTitle') }}
                                        </button>
                                    </div>
                                </section>
                            </div>

                            <!-- Launch Checklist Card -->
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div class="flex flex-wrap items-center gap-2">
                                            <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.readiness.checklistTitle') }}
                                            </h2>
                                            <span class="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-700 dark:bg-gray-800 dark:text-stone-300">
                                                {{ ready.essentialDone }} / {{ ready.essentialTotal }} {{ t('smartAccessProjects.detail.readiness.essentialBadge') }}
                                            </span>
                                        </div>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.readiness.checklistSubtitle') }}
                                        </p>
                                    </div>
                                    @if (!loginActive() && flow()?._id) {
                                        <button
                                            mat-flat-button
                                            color="primary"
                                            type="button"
                                            class="!rounded-xl !text-xs"
                                            [disabled]="statusSaving()"
                                            (click)="activateProjectFromChecklist()"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !leading-none mr-1">flash_on</mat-icon>
                                            {{ t('smartAccessProjects.detail.readiness.items.activate.cta') }}
                                        </button>
                                    }
                                </header>

                                <!-- Tier 1: Required Launch Essentials -->
                                <div class="mb-5">
                                    <div class="mb-2.5 flex items-center justify-between">
                                        <h3 class="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                                            {{ t('smartAccessProjects.detail.readiness.essentialsHeading') }}
                                        </h3>
                                        <span class="text-xs font-medium text-stone-500 dark:text-stone-400">
                                            {{ ready.essentialPct }}%
                                        </span>
                                    </div>
                                    <div class="divide-y divide-stone-100 overflow-hidden rounded-xl border border-stone-200/80 dark:divide-gray-800 dark:border-gray-800">
                                        @for (item of ready.essentialItems; track item.id) {
                                            <div class="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-4 dark:bg-gray-900/50">
                                                <div class="flex min-w-0 flex-1 items-start gap-3">
                                                    <mat-icon
                                                        class="mt-0.5 !h-5 !w-5 shrink-0 !text-[20px]"
                                                        [class.text-emerald-600]="item.completed"
                                                        [class.dark:text-emerald-400]="item.completed"
                                                        [class.text-amber-500]="!item.completed"
                                                    >
                                                        {{ item.completed ? 'check_circle' : 'radio_button_unchecked' }}
                                                    </mat-icon>
                                                    <div class="min-w-0">
                                                        <div class="flex flex-wrap items-center gap-2">
                                                            <span class="text-sm font-semibold text-stone-900 dark:text-white">
                                                                {{ t(item.titleKey) }}
                                                            </span>
                                                            @if (item.completed) {
                                                                <span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                                                    {{ t('smartAccessProjects.detail.readiness.doneChip') }}
                                                                </span>
                                                            }
                                                        </div>
                                                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                                            {{ t(item.hintKey) }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <button
                                                    [attr.data-checklist-id]="item.id"
                                                    mat-stroked-button
                                                    type="button"
                                                    class="shrink-0 !min-h-[36px] !rounded-lg !px-3.5 !text-xs"
                                                    [disabled]="item.id === 'activate' && statusSaving()"
                                                    (click)="handleChecklistAction(item)"
                                                >
                                                    {{ t(item.ctaKey) }}
                                                </button>
                                            </div>
                                        }
                                    </div>
                                </div>

                                <!-- Tier 2: Recommended Upgrades -->
                                <div>
                                    <div class="mb-2.5 flex items-center justify-between">
                                        <h3 class="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                                            {{ t('smartAccessProjects.detail.readiness.recommendedHeading') }}
                                        </h3>
                                        <span class="text-xs text-stone-500 dark:text-stone-400">
                                            {{ ready.recommendedDone }} / {{ ready.recommendedTotal }}
                                        </span>
                                    </div>
                                    <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                        @for (item of ready.recommendedItems; track item.id) {
                                            <div class="flex items-start justify-between gap-3 rounded-xl border border-stone-200/80 bg-stone-50/70 p-3.5 dark:border-gray-800 dark:bg-gray-900/40">
                                                <div class="flex min-w-0 items-start gap-2.5">
                                                    <mat-icon
                                                        class="mt-0.5 !h-4 !w-4 shrink-0 !text-[18px]"
                                                        [class.text-emerald-600]="item.completed"
                                                        [class.text-stone-400]="!item.completed"
                                                    >
                                                        {{ item.completed ? 'check_circle' : 'add_circle_outline' }}
                                                    </mat-icon>
                                                    <div class="min-w-0">
                                                        <div class="flex flex-wrap items-center gap-1.5">
                                                            <span class="text-xs font-semibold text-stone-900 dark:text-white">
                                                                {{ t(item.titleKey) }}
                                                            </span>
                                                            <span class="rounded-full bg-stone-200/80 px-1.5 py-0.5 text-[10px] font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-400">
                                                                {{ t(item.completed ? 'smartAccessProjects.detail.readiness.doneChip' : 'smartAccessProjects.detail.readiness.optionalChip') }}
                                                            </span>
                                                        </div>
                                                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                                            {{ t(item.hintKey) }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <button
                                                    mat-button
                                                    color="primary"
                                                    type="button"
                                                    class="shrink-0 !min-h-[28px] !px-2 !text-xs"
                                                    (click)="handleChecklistAction(item)"
                                                >
                                                    {{ t(item.ctaKey) }}
                                                </button>
                                            </div>
                                        }
                                    </div>
                                </div>
                            </section>

                            <!-- 4 Click-to-Jump Summary Tiles -->
                            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <button
                                    type="button"
                                    (click)="selectTab('auth')"
                                    class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 text-left transition hover:border-primary-300 hover:shadow-sm dark:border-gray-700 dark:bg-gray-900/40 dark:hover:border-primary-700"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.methodsTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] text-primary-600 dark:text-primary-400">fingerprint</mat-icon>
                                        </div>
                                        <p class="mt-2 text-lg font-bold text-stone-900 dark:text-white">
                                            {{ activeMethodsCount() }}
                                        </p>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ login.livenessMinScorePct }}% / {{ login.searchMinScorePct }}%
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-primary-600 dark:text-primary-400">
                                        {{ t('smartAccessProjects.detail.workspace.summary.methodsCta') }} \u2192
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    (click)="selectTab('security')"
                                    class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 text-left transition hover:border-primary-300 hover:shadow-sm dark:border-gray-700 dark:bg-gray-900/40 dark:hover:border-primary-700"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.securityTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] text-primary-600 dark:text-primary-400">verified_user</mat-icon>
                                        </div>
                                        <p class="mt-2 text-sm font-bold text-stone-900 dark:text-white">
                                            {{ t('smartAccessProjects.detail.source_' + security.source) }}
                                        </p>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t(authProtectionConfig()?.attackMode?.enabled ? 'smartAccessProjects.detail.protection.attackActive' : 'smartAccessProjects.detail.protection.attackStandby') }}
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-primary-600 dark:text-primary-400">
                                        {{ t('smartAccessProjects.detail.workspace.summary.securityCta') }} \u2192
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    (click)="selectTab('integrations')"
                                    class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 text-left transition hover:border-primary-300 hover:shadow-sm dark:border-gray-700 dark:bg-gray-900/40 dark:hover:border-primary-700"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.integrationsTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] !leading-none text-primary-600 dark:text-primary-400">link</mat-icon>
                                        </div>
                                        <p class="mt-2 truncate text-sm font-bold text-stone-900 dark:text-white">
                                            {{ webhookSigningConfig()?.webhookName || (integrations.redirectUrl ? 'HTTPS + Webhooks' : t('smartAccessProjects.detail.noValue')) }}
                                        </p>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ oidcConfig()?.enabled ? 'OIDC \xB7 MCP' : 'MCP Ready' }}
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-primary-600 dark:text-primary-400">
                                        {{ t('smartAccessProjects.detail.workspace.summary.integrationsCta') }} \u2192
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    (click)="selectTab('usage')"
                                    class="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 text-left transition hover:border-primary-300 hover:shadow-sm dark:border-gray-700 dark:bg-gray-900/40 dark:hover:border-primary-700"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.usageTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] !leading-none text-primary-600 dark:text-primary-400">bar_chart</mat-icon>
                                        </div>
                                        <p class="mt-2 text-lg font-bold text-stone-900 dark:text-white">
                                            {{ (usageSummary()?.live?.uniqueMau ?? 0) | number }} MAU
                                        </p>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ usageSummary()?.sandboxMode ? 'SANDBOX' : (usageSummary()?.plan?.name || 'Production') }}
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-primary-600 dark:text-primary-400">
                                        {{ t('smartAccessProjects.detail.workspace.summary.usageCta') }} \u2192
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                         TAB 2: AUTH & BRANDING (Brand Hero, Login Methods, Magic Link, MFA, Preview)
                    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                    <div
                        role="tabpanel"
                        class="sa-tabpanel-shell"
                        [attr.aria-labelledby]="'sa-tab-auth'"
                        [attr.hidden]="activeTab() !== 'auth' ? 'until-found' : null"
                        (beforematch)="selectTab('auth')"
                    >
                        <div class="sa-tabpanel-inner">
                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             1. Brand hero
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        <section
                            class="overflow-hidden rounded-3xl border border-stone-200/90 dark:border-gray-700"
                            [style.background-color]="brand.backgroundColor"
                        >
                            <div class="flex flex-wrap items-start justify-between gap-6 p-6 md:p-8">
                                <div class="flex items-start gap-4">
                                    <!-- Logo tile -->
                                    <div
                                        class="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-black/5 shrink-0"
                                        [style.background-color]="brand.imageBackgroundColor"
                                    >
                                        @if (brand.logo) {
                                            <img [src]="brand.logo" alt="" class="h-full w-full object-contain" />
                                        } @else {
                                            <mat-icon class="!h-7 !w-7" [style.color]="brand.titleColor">lock_open</mat-icon>
                                        }
                                    </div>

                                    <!-- Title + meta -->
                                    <div class="min-w-0">
                                        <p class="text-xs font-semibold uppercase tracking-widest mb-1" [style.color]="brand.textColor">
                                            {{ t('smartAccessProjects.detail.overline') }}
                                        </p>
                                        <p class="text-2xl font-semibold leading-tight" [style.color]="brand.titleColor">
                                            {{ project()!.name || t('smartAccessProjects.detail.untitled') }}
                                        </p>
                                        <div class="mt-3 flex flex-wrap items-center gap-2">
                                            <!-- Status chip -->
                                            <span
                                                class="rounded-full px-3 py-1 text-xs font-semibold"
                                                [ngClass]="loginActive()
                                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                                    : 'bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'"
                                            >
                                                @if (flowStatusKey(); as statusKey) {
                                                    {{ t(statusKey) }}
                                                } @else {
                                                    {{ flow()?.status }}
                                                }
                                            </span>
                                            @if (flow()?._id) {
                                                <mat-slide-toggle
                                                    [checked]="loginActive()"
                                                    [disabled]="statusSaving()"
                                                    (change)="onFlowStatusToggle($event)"
                                                    [attr.aria-label]="t('smartAccessProjects.list.active')"
                                                ></mat-slide-toggle>
                                            }
                                            <!-- Edit branding pill -->
                                            <button
                                                type="button"
                                                class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold shadow-sm"
                                                [style.background-color]="brand.buttonColor"
                                                [style.color]="brand.buttonTextColor"
                                                (click)="openSetup(3)"
                                            >
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">palette</mat-icon>
                                                {{ t('smartAccessProjects.detail.editBrand') }}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <!-- Color swatches -->
                                <div class="flex items-center gap-1">
                                    @for (sw of swatchEntries(); track sw.labelKey) {
                                        <span
                                            class="h-6 w-6 rounded-full border border-black/10"
                                            [style.background-color]="sw.value"
                                            [attr.title]="t(sw.labelKey) + ' \xB7 ' + sw.value"
                                        ></span>
                                    }
                                </div>
                            </div>

                            <!-- Banner image strip -->
                            @if (brand.image) {
                                <div class="h-24 w-full overflow-hidden" [style.background-color]="brand.imageBackgroundColor">
                                    <img [src]="brand.image" alt="" class="h-full w-full object-cover object-center" />
                                </div>
                            }
                        </section>

                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             3. Login channels
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                            <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                        {{ t('smartAccessProjects.detail.channelsTitle') }}
                                    </h2>
                                    <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        {{ t('smartAccessProjects.detail.channelsSubtitle') }}
                                    </p>
                                </div>
                                <div class="flex flex-wrap gap-2">
                                    @if (login.email && login.emailGateway === 'mailgun') {
                                        <button
                                            mat-stroked-button
                                            type="button"
                                            class="rounded-full"
                                            (click)="toggleOtpEmailEditor()"
                                        >
                                            <mat-icon class="!h-4 !w-4">email</mat-icon>
                                            {{ t('smartEnrollProjects.detail.emailTemplate.title') }}
                                        </button>
                                    }
                                    <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(1)">
                                        <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                        {{ t('smartAccessProjects.detail.editSection') }}
                                    </button>
                                </div>
                            </header>

                            <!-- Method chips -->
                            <div class="flex flex-wrap gap-2">
                                @if (login.email) {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">mail</mat-icon>
                                        {{ t('smartAccessProjects.detail.email_' + login.emailGateway) }}
                                    </span>
                                }
                                @if (login.phone) {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">phone</mat-icon>
                                        {{ t('smartAccessProjects.detail.phone_' + login.phoneGateway) }}
                                    </span>
                                }
                                @if (login.faceLiveness) {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">fingerprint</mat-icon>
                                        {{ t('smartAccessProjects.detail.biometrics') }}
                                    </span>
                                }
                                @if (login.allowPasskeys) {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">security</mat-icon>
                                        {{ t('smartAccessProjects.detail.passkeys') }}
                                    </span>
                                }
                                @if (login.magicLink) {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">auto_awesome</mat-icon>
                                        {{ t('smartAccessProjects.detail.magicLink.badge') }}
                                    </span>
                                }
                                @if (login.mfaPolicy !== 'off') {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">shield</mat-icon>
                                        {{ t('smartAccessProjects.detail.mfa.badge_' + login.mfaPolicy) }}
                                    </span>
                                }
                                @if (!login.email && !login.phone && !login.faceLiveness && !login.allowPasskeys && !login.magicLink) {
                                    <span class="text-sm text-stone-400 dark:text-stone-500">
                                        {{ t('smartAccessProjects.detail.noMethods') }}
                                    </span>
                                }
                            </div>

                            <!-- Magic Link quick config -->
                            @if (magicLinkForm(); as mlForm) {
                                <div class="mt-5 rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-gray-700/80 dark:bg-gray-900/50" [formGroup]="mlForm">
                                    <div class="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <div class="text-sm font-semibold text-stone-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.magicLink.title') }}
                                            </div>
                                            <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.magicLink.subtitle') }}
                                            </p>
                                        </div>
                                        <mat-slide-toggle formControlName="magicLink" color="primary">
                                            {{ t('smartAccessProjects.detail.magicLink.enabled') }}
                                        </mat-slide-toggle>
                                    </div>

                                    @if (mlForm.get('magicLink')?.value) {
                                        <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 items-center">
                                            <mat-form-field appearance="outline" class="w-full">
                                                <mat-label>{{ t('smartAccessProjects.detail.magicLink.ttlLabel') }}</mat-label>
                                                <input matInput type="number" min="120" max="3600" formControlName="magicLinkTtlSeconds" />
                                                <mat-hint>{{ t('smartAccessProjects.detail.magicLink.ttlHint') }}</mat-hint>
                                            </mat-form-field>

                                            <div class="flex items-center">
                                                <mat-slide-toggle formControlName="magicLinkSameBrowser" color="primary">
                                                    {{ t('smartAccessProjects.detail.magicLink.sameBrowser') }}
                                                </mat-slide-toggle>
                                            </div>
                                        </div>
                                    }

                                    <div class="mt-3 flex justify-end">
                                        <button
                                            mat-stroked-button
                                            type="button"
                                            class="rounded-xl"
                                            [disabled]="magicLinkSaving()"
                                            (click)="saveMagicLinkSettings()"
                                        >
                                            @if (magicLinkSaving()) {
                                                {{ t('smartAccessProjects.detail.sessionPolicy.saving') }}
                                            } @else {
                                                {{ t('smartAccessProjects.detail.magicLink.save') }}
                                            }
                                        </button>
                                    </div>
                                </div>
                            }

                            <!-- Authenticator MFA (TOTP) policy config -->
                            @if (mfaForm(); as mfForm) {
                                <div class="mt-4 rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-gray-700/80 dark:bg-gray-900/50" [formGroup]="mfForm">
                                    <div class="mb-3">
                                        <div class="text-sm font-semibold text-stone-900 dark:text-white">
                                            {{ t('smartAccessProjects.detail.mfa.title') }}
                                        </div>
                                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.mfa.subtitle') }}
                                        </p>
                                    </div>

                                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <mat-form-field appearance="outline" class="w-full">
                                            <mat-label>{{ t('smartAccessProjects.detail.mfa.policyLabel') }}</mat-label>
                                            <mat-select formControlName="mfaPolicy">
                                                <mat-option value="off">{{ t('smartAccessProjects.detail.mfa.policy_off') }}</mat-option>
                                                <mat-option value="optional">{{ t('smartAccessProjects.detail.mfa.policy_optional') }}</mat-option>
                                                <mat-option value="required">{{ t('smartAccessProjects.detail.mfa.policy_required') }}</mat-option>
                                            </mat-select>
                                        </mat-form-field>

                                        @if (mfForm.get('mfaPolicy')?.value !== 'off') {
                                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                                <mat-label>{{ t('smartAccessProjects.detail.mfa.issuerLabel') }}</mat-label>
                                                <input matInput maxlength="64" formControlName="mfaIssuer" [placeholder]="project()?.name || 'Verifik'" />
                                                <mat-hint>{{ t('smartAccessProjects.detail.mfa.issuerHint') }}</mat-hint>
                                            </mat-form-field>
                                        }
                                    </div>

                                    <div class="mt-4 flex justify-end">
                                        <button
                                            mat-stroked-button
                                            type="button"
                                            class="rounded-xl"
                                            [disabled]="mfaSaving()"
                                            (click)="saveMfaPolicy()"
                                        >
                                            @if (mfaSaving()) {
                                                {{ t('smartAccessProjects.detail.sessionPolicy.saving') }}
                                            } @else {
                                                {{ t('smartAccessProjects.detail.mfa.save') }}
                                            }
                                        </button>
                                    </div>
                                </div>
                            }

                            @if (showOtpEmailEditor() && flow()?._id) {
                                <div class="mt-5">
                                    <project-flow-otp-email-editor
                                        [flowId]="flow()!._id!"
                                        [projectName]="project()?.name || 'Verifik'"
                                        [branding]="otpEmailBranding()"
                                        [emailTemplates]="flow()?.emailTemplates"
                                        [emailTemplateDesign]="flow()?.emailTemplateDesign || 'standard'"
                                        [isTccOtpEmailClient]="flow()?.isTccOtpEmailClient === true"
                                        (closed)="closeOtpEmailEditor()"
                                        (saved)="onOtpEmailSaved()"
                                    />
                                </div>
                            }

                            <!-- Biometrics scores -->
                            @if (login.faceLiveness) {
                                <div class="mt-5 grid grid-cols-1 gap-3">
                                    <!-- Liveness score -->
                                    <div class="rounded-xl bg-stone-50 px-3 py-3 dark:bg-gray-900/40">
                                        <div class="flex items-center justify-between">
                                            <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.livenessScore') }}
                                            </span>
                                            <span class="text-sm font-bold text-stone-800 dark:text-stone-100">
                                                {{ login.livenessMinScorePct }}%
                                            </span>
                                        </div>
                                        <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-gray-700">
                                            <div
                                                class="h-full rounded-full transition-all"
                                                [ngClass]="scoreBarClass(login.livenessMinScorePct)"
                                                [style.width.%]="login.livenessMinScorePct"
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            }
                        </section>

                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             6. Sign-in preview
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        @if (previewForm(); as form) {
                            <section id="auth-preview" class="scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white dark:border-gray-700 dark:bg-gray-900/40 overflow-hidden">
                                <div class="px-6 pt-6 pb-4">
                                    <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                        {{ t('smartAccessProjects.detail.previewTitle') }}
                                    </h2>
                                    <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        {{ t('smartAccessProjects.detail.previewSubtitle') }}
                                    </p>
                                </div>
                                <div class="preview-container">
                                    <access-sign-in-preview
                                        [form]="form"
                                        [branding]="brandingPreview()"
                                    ></access-sign-in-preview>
                                </div>
                            </section>
                        }
                        </div>
                    </div>

                    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                         TAB 3: SECURITY & SESSIONS (Whitelist, Session Policy, Bot Shield, Devices)
                    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                    <div
                        role="tabpanel"
                        class="sa-tabpanel-shell"
                        [attr.aria-labelledby]="'sa-tab-security'"
                        [attr.hidden]="activeTab() !== 'security' ? 'until-found' : null"
                        (beforematch)="selectTab('security')"
                    >
                        <div class="sa-tabpanel-inner">
                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             4. Connect database (whitelist mode)
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        <section id="whitelist" class="scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                            <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                        {{ t('smartAccessProjects.detail.securityTitle') }}
                                    </h2>
                                    <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        {{ t('smartAccessProjects.detail.securitySubtitle') }}
                                    </p>
                                </div>
                                <button mat-stroked-button type="button" class="rounded-full" (click)="openSetup(2)">
                                    <mat-icon class="!h-4 !w-4">edit</mat-icon>
                                    {{ t('smartAccessProjects.detail.editSection') }}
                                </button>
                            </header>

                            <div class="flex flex-wrap gap-2">
                                <!-- Source mode badge -->
                                @if (security.source === 'API') {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">api</mat-icon>
                                        {{ t('smartAccessProjects.detail.source_API') }}
                                    </span>
                                } @else if (security.source === 'CSV') {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">upload_file</mat-icon>
                                        {{ t('smartAccessProjects.detail.source_CSV') }}
                                    </span>
                                } @else if (security.source === 'SMART_ENROLL') {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">how_to_reg</mat-icon>
                                        {{ t('smartAccessProjects.detail.source_SMART_ENROLL') }}
                                    </span>
                                } @else {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-500 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-400">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">remove_circle_outline</mat-icon>
                                        {{ t('smartAccessProjects.detail.source_NONE') }}
                                    </span>
                                }
                            </div>

                            <!-- API URL detail (only when source = API) -->
                            @if (security.source === 'API' && security.apiUrl) {
                                <div class="mt-4 flex min-w-0 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                    <code class="min-w-0 flex-1 break-all text-xs text-stone-700 dark:text-stone-300">{{ security.apiUrl }}</code>
                                    <button
                                        mat-icon-button
                                        type="button"
                                        (click)="copyValue(security.apiUrl || '')"
                                        [attr.aria-label]="t('smartAccessProjects.detail.copy')"
                                    >
                                        <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                    </button>
                                </div>
                            }

                            <!-- Smart Enroll info -->
                            @if (security.source === 'SMART_ENROLL') {
                                <p class="mt-3 text-xs text-stone-500 dark:text-stone-400">
                                    {{ t('smartAccessProjects.detail.source_SMART_ENROLL_hint') }}
                                </p>
                            }
                        </section>

                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             5b. Session Policy
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        @if (sessionPolicyForm(); as spForm) {
                            <section id="sessions" class="scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40" [formGroup]="spForm">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            {{ t('smartAccessProjects.detail.sessionPolicy.title') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.sessionPolicy.subtitle') }}
                                        </p>
                                    </div>
                                    <button
                                        mat-flat-button
                                        color="primary"
                                        type="button"
                                        class="rounded-full"
                                        [disabled]="sessionSaving() || !flow()?._id"
                                        (click)="saveSessionPolicy()"
                                    >
                                        {{ t('smartAccessProjects.detail.sessionPolicy.save') }}
                                    </button>
                                </header>

                                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                        <mat-label>{{ t('smartAccessProjects.detail.sessionPolicy.accessTokenTtl') }}</mat-label>
                                        <input matInput type="number" min="60" max="86400" formControlName="accessTokenTtlSeconds" />
                                    </mat-form-field>

                                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                        <mat-label>{{ t('smartAccessProjects.detail.sessionPolicy.sessionTtl') }}</mat-label>
                                        <input matInput type="number" min="300" max="2592000" formControlName="sessionTtlSeconds" />
                                    </mat-form-field>

                                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                        <mat-label>{{ t('smartAccessProjects.detail.sessionPolicy.idleTimeout') }}</mat-label>
                                        <input matInput type="number" min="0" max="86400" formControlName="idleTimeoutSeconds" />
                                    </mat-form-field>

                                    <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                        <mat-label>{{ t('smartAccessProjects.detail.sessionPolicy.maxActiveSessions') }}</mat-label>
                                        <input matInput type="number" min="1" max="100" formControlName="maxActiveSessions" />
                                    </mat-form-field>
                                </div>

                                <div class="mt-4 flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3 dark:bg-gray-900/60">
                                    <div>
                                        <p class="text-sm font-medium text-stone-800 dark:text-stone-100">
                                            {{ t('smartAccessProjects.detail.sessionPolicy.singleSessionOnly') }}
                                        </p>
                                        <p class="text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.sessionPolicy.singleSessionHint') }}
                                        </p>
                                    </div>
                                    <mat-slide-toggle formControlName="singleSessionOnly"></mat-slide-toggle>
                                </div>
                            </section>
                        }

                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             5d. Bot & Fraud Protection (6 Policies), Attack Mode & GA Step-Up
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        @if (authProtectionConfig(); as prot) {
                            @if (authProtectionForm(); as protForm) {
                                <section id="protection" class="scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40" [formGroup]="protForm">
                                    <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.protection.title') }}
                                            </h2>
                                            <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.protection.subtitle') }}
                                            </p>
                                        </div>
                                        <button
                                            mat-flat-button
                                            color="primary"
                                            type="button"
                                            class="rounded-full"
                                            [disabled]="authProtectionSaving() || !flow()?._id"
                                            (click)="saveAuthProtectionPolicies()"
                                        >
                                            {{ t('smartAccessProjects.detail.protection.save') }}
                                        </button>
                                    </header>

                                    <!-- One-Click Attack Mode -->
                                    <div
                                        class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3"
                                        [ngClass]="
                                            prot.attackModeActive
                                                ? 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40'
                                                : 'border-stone-200 bg-stone-50 dark:border-gray-700 dark:bg-gray-900/60'
                                        "
                                    >
                                        <div class="min-w-0">
                                            <div class="flex items-center gap-2">
                                                <mat-icon
                                                    class="!h-4 !w-4"
                                                    [ngClass]="prot.attackModeActive ? 'text-rose-600' : 'text-stone-500'"
                                                >shield</mat-icon>
                                                <span class="text-sm font-semibold text-stone-900 dark:text-white">
                                                    {{ t('smartAccessProjects.detail.protection.attackModeTitle') }}
                                                </span>
                                                <span
                                                    class="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase"
                                                    [ngClass]="
                                                        prot.attackModeActive
                                                            ? 'bg-rose-600 text-white'
                                                            : 'bg-stone-200 text-stone-700 dark:bg-gray-700 dark:text-stone-200'
                                                    "
                                                >
                                                    {{
                                                        prot.attackModeActive
                                                            ? t('smartAccessProjects.detail.protection.attackActive')
                                                            : t('smartAccessProjects.detail.protection.attackStandby')
                                                    }}
                                                </span>
                                            </div>
                                            <p class="mt-1 text-xs text-stone-600 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.protection.attackModeDesc') }}
                                            </p>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-2">
                                            @if (!prot.attackModeActive) {
                                                @for (hrs of [1, 6, 24]; track hrs) {
                                                    <button
                                                        mat-stroked-button
                                                        type="button"
                                                        class="!min-w-0 !px-3 rounded-full text-xs"
                                                        [color]="attackModeDurationHours() === hrs ? 'primary' : undefined"
                                                        (click)="setAttackDuration(hrs)"
                                                    >
                                                        {{ hrs }}h
                                                    </button>
                                                }
                                                <button
                                                    mat-flat-button
                                                    color="warn"
                                                    type="button"
                                                    class="rounded-full"
                                                    [disabled]="attackModeBusy()"
                                                    (click)="toggleAttackMode(true)"
                                                >
                                                    {{ t('smartAccessProjects.detail.protection.enableAttackMode') }}
                                                </button>
                                            } @else {
                                                <button
                                                    mat-stroked-button
                                                    type="button"
                                                    class="rounded-full"
                                                    [disabled]="attackModeBusy()"
                                                    (click)="toggleAttackMode(false)"
                                                >
                                                    {{ t('smartAccessProjects.detail.protection.disableAttackMode') }}
                                                </button>
                                            }
                                        </div>
                                    </div>

                                    <!-- 6 Policy Matrix -->
                                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                        @for (
                                            pol of [
                                                { key: 'botDetection', label: 'botDetection' },
                                                { key: 'credentialStuffing', label: 'credentialStuffing' },
                                                { key: 'bruteForce', label: 'bruteForce' },
                                                { key: 'disposableEmail', label: 'disposableEmail' },
                                                { key: 'riskyNetwork', label: 'riskyNetwork' },
                                                { key: 'impossibleTravel', label: 'impossibleTravel' }
                                            ];
                                            track pol.key
                                        ) {
                                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-full">
                                                <mat-label>{{ t('smartAccessProjects.detail.protection.policies.' + pol.label) }}</mat-label>
                                                <mat-select [formControlName]="pol.key">
                                                    @for (act of policyActions; track act) {
                                                        <mat-option [value]="act">
                                                            {{ t('smartAccessProjects.detail.protection.actions.' + act) }}
                                                        </mat-option>
                                                    }
                                                </mat-select>
                                            </mat-form-field>
                                        }
                                    </div>

                                    <!-- 24h Risk Summary & Step-Up Quick Reference -->
                                    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2 text-xs dark:bg-gray-900/60">
                                        <div class="flex flex-wrap items-center gap-4 text-stone-600 dark:text-stone-300">
                                            <span>
                                                {{ t('smartAccessProjects.detail.protection.blockedDevicesStat') }}:
                                                <strong class="text-stone-900 dark:text-white">{{ prot.stats?.blockedDevicesCount ?? 0 }}</strong>
                                            </span>
                                            <span>
                                                {{ t('smartAccessProjects.detail.protection.riskEventsStat') }}:
                                                <strong class="text-stone-900 dark:text-white">{{ prot.stats?.recentRiskEvents24h ?? 0 }}</strong>
                                            </span>
                                        </div>
                                        <div class="flex flex-wrap items-center gap-2">
                                            <button mat-stroked-button type="button" class="!text-xs rounded-full" (click)="scrollToStepUpPlayground()">
                                                <mat-icon class="!h-4 !w-4 mr-1">science</mat-icon>
                                                Open Step-Up Playground
                                            </button>
                                            <button mat-button type="button" class="!text-xs" (click)="toggleStepUpSnippet()">
                                                <mat-icon class="!h-4 !w-4 mr-1">verified</mat-icon>
                                                {{ t('smartAccessProjects.detail.protection.stepUpApiSnippet') }}
                                            </button>
                                        </div>
                                    </div>

                                    @if (showStepUpSnippet()) {
                                        <div class="mt-3 rounded-xl bg-stone-900 p-3 text-stone-100">
                                            <div class="mb-2 flex items-center justify-between">
                                                <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-400">
                                                    GA Step-Up Authentication API (/v3/auth/step-up)
                                                </span>
                                                <button
                                                    mat-icon-button
                                                    type="button"
                                                    class="!text-stone-300"
                                                    (click)="copyValue(stepUpApiSnippet)"
                                                >
                                                    <mat-icon class="icon-size-4" svgIcon="mat_outline:content_copy"></mat-icon>
                                                </button>
                                            </div>
                                            <pre class="overflow-x-auto text-[11px] leading-relaxed font-mono">{{ stepUpApiSnippet }}</pre>
                                        </div>
                                    }

                                    <!-- Tracked Devices & Blocklist -->
                                    @if (authDevices().length > 0) {
                                        <div class="mt-4">
                                            <h3 class="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.protection.trackedDevicesTitle') }}
                                            </h3>
                                            <div class="divide-y divide-stone-200 rounded-xl border border-stone-200 dark:divide-gray-700 dark:border-gray-700">
                                                @for (dev of authDevices(); track dev._id) {
                                                    <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs">
                                                        <div class="min-w-0">
                                                            <div class="flex items-center gap-2">
                                                                <span class="font-medium text-stone-900 dark:text-white">{{ dev.deviceLabel || dev.fingerprintHash.slice(0, 12) }}</span>
                                                                @if (dev.duplicatedDevice) {
                                                                    <span class="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                                                        DUPLICATED
                                                                    </span>
                                                                }
                                                                @if (dev.status === 'blocked') {
                                                                    <span class="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                                                                        BLOCKED
                                                                    </span>
                                                                }
                                                            </div>
                                                            <span class="text-stone-500 dark:text-stone-400">
                                                                {{ dev.lastIp || '\u2014' }} \xB7 {{ dev.loginCount || 1 }} logins
                                                            </span>
                                                        </div>
                                                        <button
                                                            mat-stroked-button
                                                            type="button"
                                                            class="!text-xs rounded-full"
                                                            [disabled]="deviceActionBusyId() === dev._id"
                                                            (click)="toggleDeviceBlock(dev)"
                                                        >
                                                            {{
                                                                dev.status === 'blocked'
                                                                    ? t('smartAccessProjects.detail.protection.unblockDevice')
                                                                    : t('smartAccessProjects.detail.protection.blockDevice')
                                                            }}
                                                        </button>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    }
                                </section>
                            }
                        }

                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             4c. Interactive Step-Up Playground
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        <section id="step-up-playground" class="scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                            <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-300">
                                            AAL2 Step-Up Playground
                                        </span>
                                        <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                            Interactive Step-Up Playground
                                        </h2>
                                    </div>
                                    <p class="mt-1 text-xs text-stone-600 dark:text-stone-400">
                                        Create an action-bound challenge via <code class="font-mono">POST /v3/auth/step-up</code>, complete it on the hosted <code class="font-mono">/step-up/:challengeId</code> page, and verify the returned <code class="font-mono">verifik.step_up+jwt</code> proof token.
                                    </p>
                                </div>
                            </header>

                            <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
                                <!-- Left Column: Create Challenge Form + Result -->
                                <div class="space-y-4 rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-gray-700 dark:bg-gray-900/60">
                                    <div class="flex items-center justify-between gap-2">
                                        <h3 class="text-sm font-semibold text-stone-900 dark:text-white">1. Create Step-Up Challenge</h3>
                                        <span class="font-mono text-[11px] text-stone-500 dark:text-stone-400">POST /v3/auth/step-up</span>
                                    </div>

                                    @if (projectAuthUsers().length > 0) {
                                        <div>
                                            <label for="sa-stepup-user-select" class="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                                                Quick-fill Existing Project User
                                            </label>
                                            <select
                                                id="sa-stepup-user-select"
                                                [ngModel]="stepUpAuthUserId()"
                                                (ngModelChange)="selectStepUpUser($event)"
                                                class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100"
                                            >
                                                <option value="">-- Custom email or AuthUser ID --</option>
                                                @for (u of projectAuthUsers(); track u._id) {
                                                    <option [value]="u._id">
                                                        {{ u.email || u.phone || u.externalUserId || u._id }}
                                                        {{ u.mfaEnabled ? ' (MFA active)' : '' }}
                                                    </option>
                                                }
                                            </select>
                                        </div>
                                    }

                                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <div>
                                            <label for="sa-stepup-authuser" class="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                                                AuthUser ID
                                            </label>
                                            <input
                                                id="sa-stepup-authuser"
                                                type="text"
                                                placeholder="67..."
                                                [ngModel]="stepUpAuthUserId()"
                                                (ngModelChange)="stepUpAuthUserId.set($event); stepUpCreateError.set(null)"
                                                class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-900 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100"
                                            />
                                        </div>
                                        <div>
                                            <label for="sa-stepup-email" class="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                                                User Email
                                            </label>
                                            <input
                                                id="sa-stepup-email"
                                                type="email"
                                                placeholder="user@example.com"
                                                [ngModel]="stepUpEmail()"
                                                (ngModelChange)="stepUpEmail.set($event); stepUpCreateError.set(null)"
                                                class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100"
                                            />
                                        </div>
                                    </div>

                                    <!-- Action Type Presets + Custom Input -->
                                    <div>
                                        <label for="sa-stepup-action-type" class="mb-1.5 block text-xs font-medium text-stone-700 dark:text-stone-300">
                                            Action Type
                                        </label>
                                        <div class="mb-2 flex flex-wrap gap-1.5">
                                            @for (preset of stepUpActionPresets; track preset.actionType) {
                                                <button
                                                    type="button"
                                                    (click)="selectStepUpActionPreset(preset)"
                                                    class="rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition"
                                                    [ngClass]="
                                                        stepUpActionType() === preset.actionType
                                                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
                                                            : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300 dark:hover:bg-gray-800'
                                                    "
                                                >
                                                    {{ preset.actionType }}
                                                </button>
                                            }
                                        </div>
                                        <input
                                            id="sa-stepup-action-type"
                                            type="text"
                                            placeholder="custom_action_type"
                                            [ngModel]="stepUpActionType()"
                                            (ngModelChange)="stepUpActionType.set($event); stepUpCreateError.set(null)"
                                            class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-900 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100"
                                        />
                                    </div>

                                    <!-- Action Metadata JSON -->
                                    <div>
                                        <label for="sa-stepup-metadata" class="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                                            Action Metadata (JSON)
                                        </label>
                                        <textarea
                                            id="sa-stepup-metadata"
                                            rows="4"
                                            [ngModel]="stepUpActionMetadataText()"
                                            (ngModelChange)="stepUpActionMetadataText.set($event); stepUpMetadataError.set(null)"
                                            class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-900 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100"
                                        ></textarea>
                                        @if (stepUpMetadataError()) {
                                            <p class="mt-1 text-xs text-rose-700 dark:text-rose-300">{{ stepUpMetadataError() }}</p>
                                        }
                                    </div>

                                    <!-- Allowed Methods Checkboxes -->
                                    <div>
                                        <span class="mb-1.5 block text-xs font-medium text-stone-700 dark:text-stone-300">
                                            Allowed Step-Up Methods
                                        </span>
                                        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                            @for (method of stepUpMethodOptions; track method.id) {
                                                <label
                                                    class="flex cursor-pointer items-start gap-2 rounded-lg border px-2.5 py-2 text-xs transition"
                                                    [ngClass]="
                                                        isStepUpMethodSelected(method.id)
                                                            ? 'border-indigo-400 bg-indigo-50/70 text-stone-900 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-stone-100'
                                                            : 'border-stone-200 bg-white text-stone-700 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-300'
                                                    "
                                                >
                                                    <input
                                                        type="checkbox"
                                                        [checked]="isStepUpMethodSelected(method.id)"
                                                        (change)="toggleStepUpMethod(method.id)"
                                                        class="mt-0.5 rounded border-stone-300 text-indigo-600 focus:ring-indigo-500"
                                                    />
                                                    <span class="min-w-0">
                                                        <span class="block font-semibold">{{ method.label }}</span>
                                                        <span class="block text-[11px] text-stone-500 dark:text-stone-400">{{ method.hint }}</span>
                                                    </span>
                                                </label>
                                            }
                                        </div>
                                    </div>

                                    <!-- Return URL toggle & callback origin indicator -->
                                    <div class="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-xs dark:border-gray-700 dark:bg-gray-950">
                                        <label class="flex cursor-pointer items-center justify-between gap-2">
                                            <span class="flex items-center gap-2 font-medium text-stone-800 dark:text-stone-200">
                                                <input
                                                    type="checkbox"
                                                    [checked]="stepUpIncludeReturnUrl()"
                                                    (change)="stepUpIncludeReturnUrl.set($any($event.target).checked)"
                                                    class="rounded border-stone-300 text-indigo-600 focus:ring-indigo-500"
                                                />
                                                <span>Redirect back to Test Callback</span>
                                            </span>
                                            @if (isTestCallbackAuthorized()) {
                                                <span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                                    Authorized
                                                </span>
                                            } @else {
                                                <button
                                                    type="button"
                                                    (click)="authorizeTestCallbackAndRetry()"
                                                    [disabled]="redirectSaving()"
                                                    class="rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
                                                >
                                                    Authorize Callback Origin
                                                </button>
                                            }
                                        </label>
                                        <code class="mt-1 block truncate font-mono text-[11px] text-stone-500 dark:text-stone-400">
                                            {{ testCallbackUrl() }}
                                        </code>
                                    </div>

                                    @if (stepUpCreateError()) {
                                        <div class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                                            <p>{{ stepUpCreateError() }}</p>
                                            @if (stepUpNeedsCallbackOrigin()) {
                                                <button
                                                    type="button"
                                                    (click)="authorizeTestCallbackAndRetry()"
                                                    [disabled]="redirectSaving()"
                                                    class="mt-2 rounded-lg bg-rose-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-800"
                                                >
                                                    Authorize Test Callback on Project
                                                </button>
                                            }
                                        </div>
                                    }

                                    <div class="flex flex-wrap items-center gap-2">
                                        <button
                                            mat-flat-button
                                            color="primary"
                                            type="button"
                                            class="rounded-full"
                                            [disabled]="stepUpCreating() || !project()?._id"
                                            (click)="createStepUpChallenge()"
                                        >
                                            <mat-icon class="!h-4 !w-4 mr-1">bolt</mat-icon>
                                            {{ stepUpCreating() ? 'Creating Challenge...' : 'Create Step-Up Challenge' }}
                                        </button>
                                    </div>

                                    @if (stepUpChallenge(); as ch) {
                                        <div class="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs dark:border-emerald-800/70 dark:bg-emerald-950/30">
                                            <div class="flex flex-wrap items-center justify-between gap-2">
                                                <div class="flex flex-wrap items-center gap-2">
                                                    <span class="font-semibold text-emerald-900 dark:text-emerald-200">
                                                        Challenge Created ({{ ch.status | uppercase }})
                                                    </span>
                                                    <span
                                                        class="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                                                        [ngClass]="
                                                            ch.sandbox
                                                                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/80 dark:bg-amber-950/60 dark:text-amber-300'
                                                                : 'border-emerald-300 bg-white text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                        "
                                                    >
                                                        {{ ch.sandbox ? 'Sandbox' : 'Live' }}
                                                    </span>
                                                </div>
                                                <button
                                                    type="button"
                                                    (click)="refreshStepUpChallenge()"
                                                    [disabled]="stepUpStatusRefreshing()"
                                                    class="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-medium text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-gray-900 dark:text-emerald-200 dark:hover:bg-gray-800"
                                                >
                                                    {{ stepUpStatusRefreshing() ? 'Refreshing...' : 'Refresh Status' }}
                                                </button>
                                            </div>

                                            <div class="space-y-1.5">
                                                <div class="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 dark:bg-gray-900">
                                                    <div class="min-w-0">
                                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Challenge ID</span>
                                                        <code class="block truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ ch.challengeId }}</code>
                                                    </div>
                                                    <button mat-icon-button type="button" (click)="copyValue(ch.challengeId, $event, 'stepup_id')" aria-label="Copy challenge ID">
                                                        <mat-icon class="!h-4 !w-4 !text-sm">{{ copiedKey() === 'stepup_id' ? 'check' : 'content_copy' }}</mat-icon>
                                                    </button>
                                                </div>

                                                <div class="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 dark:bg-gray-900">
                                                    <div class="min-w-0">
                                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Action Hash (SHA-256)</span>
                                                        <code class="block truncate font-mono text-xs text-stone-900 dark:text-stone-100">{{ ch.actionHash }}</code>
                                                    </div>
                                                    <button mat-icon-button type="button" (click)="copyValue(ch.actionHash, $event, 'stepup_hash')" aria-label="Copy action hash">
                                                        <mat-icon class="!h-4 !w-4 !text-sm">{{ copiedKey() === 'stepup_hash' ? 'check' : 'content_copy' }}</mat-icon>
                                                    </button>
                                                </div>

                                                <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 dark:bg-gray-900">
                                                    <span class="text-[11px] font-medium text-stone-600 dark:text-stone-400">Expires At</span>
                                                    <code class="font-mono text-[11px] text-stone-900 dark:text-stone-100">{{ ch.expiresAt }}</code>
                                                </div>
                                            </div>

                                            <div class="flex flex-wrap items-center gap-2 pt-1">
                                                <a
                                                    [href]="stepUpLaunchUrl()"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                                                >
                                                    <mat-icon class="!h-4 !w-4 !text-sm">open_in_new</mat-icon>
                                                    Launch /step-up/{{ ch.challengeId }}
                                                </a>
                                                <button
                                                    type="button"
                                                    (click)="copyValue(stepUpLaunchUrl(), $event, 'stepup_url')"
                                                    class="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                                                >
                                                    <mat-icon class="!h-4 !w-4 !text-sm">{{ copiedKey() === 'stepup_url' ? 'check' : 'content_copy' }}</mat-icon>
                                                    {{ copiedKey() === 'stepup_url' ? 'Copied Link' : 'Copy Challenge Link' }}
                                                </button>
                                            </div>
                                        </div>
                                    }
                                </div>

                                <!-- Right Column: Verify Proof Token Panel -->
                                <div class="space-y-4 rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-gray-700 dark:bg-gray-900/60">
                                    <div class="flex items-center justify-between gap-2">
                                        <h3 class="text-sm font-semibold text-stone-900 dark:text-white">2. Verify Proof Token</h3>
                                        <span class="font-mono text-[11px] text-stone-500 dark:text-stone-400">POST /v3/auth/step-up/verify</span>
                                    </div>

                                    <div>
                                        <label for="sa-stepup-proof-input" class="mb-1 block text-xs font-medium text-stone-700 dark:text-stone-300">
                                            Step-Up Proof JWT (<code class="font-mono">step_up_proof</code>)
                                        </label>
                                        <textarea
                                            id="sa-stepup-proof-input"
                                            rows="4"
                                            placeholder="eyJhbGciOiJFUzI1NiIsInR5cCI6InZlcmlmaWsuc3RlcF91cCtqd3QifQ..."
                                            [ngModel]="stepUpProofTokenInput()"
                                            (ngModelChange)="stepUpProofTokenInput.set($event); stepUpVerifyError.set(null)"
                                            class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-900 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100"
                                        ></textarea>
                                    </div>

                                    <label class="flex cursor-pointer items-center gap-2 text-xs text-stone-700 dark:text-stone-300">
                                        <input
                                            type="checkbox"
                                            [checked]="stepUpVerifyMatchAction()"
                                            (change)="stepUpVerifyMatchAction.set($any($event.target).checked)"
                                            class="rounded border-stone-300 text-indigo-600 focus:ring-indigo-500"
                                        />
                                        <span>Enforce <code class="font-mono">expectedActionType</code> &amp; <code class="font-mono">expectedActionHash</code> match</span>
                                    </label>

                                    <div class="flex flex-wrap items-center gap-2">
                                        <button
                                            mat-flat-button
                                            color="primary"
                                            type="button"
                                            class="rounded-full"
                                            [disabled]="stepUpVerifying() || !stepUpProofTokenInput().trim()"
                                            (click)="verifyStepUpProof()"
                                        >
                                            <mat-icon class="!h-4 !w-4 mr-1">verified_user</mat-icon>
                                            {{ stepUpVerifying() ? 'Verifying...' : 'Verify Proof Token' }}
                                        </button>
                                    </div>

                                    @if (stepUpVerifyError()) {
                                        <div class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                                            {{ stepUpVerifyError() }}
                                        </div>
                                    }

                                    @if (stepUpVerifyResult(); as vr) {
                                        <div class="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs dark:border-emerald-800/70 dark:bg-emerald-950/30">
                                            <div class="flex flex-wrap items-center justify-between gap-2">
                                                <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">check_circle</mat-icon>
                                                    {{ vr.valid ? 'Verified AAL2 Proof' : 'Invalid Proof' }}
                                                </span>
                                                <div class="flex flex-wrap items-center gap-1.5">
                                                    <span
                                                        class="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                                                        [ngClass]="
                                                            vr.sandbox
                                                                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/80 dark:bg-amber-950/60 dark:text-amber-300'
                                                                : 'border-emerald-300 bg-white text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                        "
                                                    >
                                                        {{ vr.sandbox ? 'Sandbox' : 'Live' }}
                                                    </span>
                                                    <span class="rounded-full bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
                                                        {{ vr.acr || 'aal2' }}
                                                    </span>
                                                </div>
                                            </div>

                                            <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                                <div class="rounded-lg bg-white px-2.5 py-1.5 dark:bg-gray-900">
                                                    <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Verified Method</span>
                                                    <span class="font-mono font-semibold text-stone-900 dark:text-stone-100">{{ vr.verifiedMethod }}</span>
                                                </div>
                                                <div class="rounded-lg bg-white px-2.5 py-1.5 dark:bg-gray-900">
                                                    <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">AMR Claims</span>
                                                    <div class="mt-0.5 flex flex-wrap gap-1">
                                                        @for (a of vr.amr || []; track a) {
                                                            <span class="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[11px] text-stone-800 dark:bg-gray-800 dark:text-stone-200">{{ a }}</span>
                                                        }
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="rounded-lg bg-white px-2.5 py-1.5 dark:bg-gray-900">
                                                <div class="flex items-center justify-between gap-2">
                                                    <span class="text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">Action Hash Match</span>
                                                    @if (stepUpActionHashMatch()) {
                                                        <span class="font-semibold text-emerald-700 dark:text-emerald-300">Matched</span>
                                                    } @else {
                                                        <span class="font-semibold text-rose-700 dark:text-rose-300">Mismatch</span>
                                                    }
                                                </div>
                                                <code class="mt-0.5 block break-all font-mono text-[11px] text-stone-800 dark:text-stone-200">{{ vr.actionHash }}</code>
                                            </div>
                                        </div>
                                    }

                                    @if (stepUpDecodedClaims(); as decoded) {
                                        <div>
                                            <span class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                                Decoded Proof JWT Claims
                                            </span>
                                            <pre class="max-h-56 overflow-auto rounded-xl border border-stone-200 bg-stone-900 p-3 font-mono text-[11px] leading-relaxed text-stone-100 dark:border-gray-700">{{ decoded | json }}</pre>
                                        </div>
                                    }
                                </div>
                            </div>
                        </section>
                        </div>
                    </div>

                    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                         TAB 4: INTEGRATIONS & MCP (Post-login Redirect, Webhooks, OIDC, MCP)
                    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                    <div
                        role="tabpanel"
                        class="sa-tabpanel-shell"
                        [attr.aria-labelledby]="'sa-tab-integrations'"
                        [attr.hidden]="activeTab() !== 'integrations' ? 'until-found' : null"
                        (beforematch)="selectTab('integrations')"
                    >
                        <div class="sa-tabpanel-inner">
                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             5. Post-login (integrations)
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        <section id="post-login-redirect" class="scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                            <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                        {{ t('smartAccessProjects.detail.integrationsTitle') }}
                                    </h2>
                                    <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        {{ t('smartAccessProjects.detail.integrationsSubtitle') }}
                                    </p>
                                </div>
                                <button mat-stroked-button type="button" class="rounded-full" (click)="startEditPostLoginRedirect()">
                                    <mat-icon class="!h-4 !w-4">{{ editingRedirectUrl() ? 'close' : 'edit' }}</mat-icon>
                                    {{ editingRedirectUrl() ? t('smartAccessProjects.close') : t('smartAccessProjects.detail.editSection') }}
                                </button>
                            </header>

                            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                    <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                        {{ t('smartAccessProjects.setup.whitelist.redirect_url') }}
                                    </span>
                                    @if (editingRedirectUrl()) {
                                        <form class="mt-1 flex flex-col gap-2" (ngSubmit)="savePostLoginRedirectUrl()" novalidate>
                                            <input
                                                type="url"
                                                name="redirectUrlDraft"
                                                placeholder="https://app.yourapp.com/auth/callback"
                                                [ngModel]="redirectUrlDraft()"
                                                (ngModelChange)="redirectUrlDraft.set($event); redirectUrlError.set(false)"
                                                class="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-sm text-stone-900 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100"
                                            />
                                            @if (redirectUrlError()) {
                                                <span class="text-xs text-rose-600 dark:text-rose-400">
                                                    {{ t('smartAccessProjects.developerKit.webhookConnect.invalidUrl') }}
                                                </span>
                                            }
                                            <div class="flex flex-wrap items-center gap-2">
                                                <button mat-flat-button color="primary" type="submit" class="!min-h-[30px] !rounded-lg !px-3 !text-xs" [disabled]="redirectSaving()">
                                                    {{ t('smartAccessProjects.developerKit.webhookConnect.saveRedirect') }}
                                                </button>
                                                <button
                                                    mat-stroked-button
                                                    type="button"
                                                    class="!min-h-[30px] !rounded-lg !px-3 !text-xs"
                                                    (click)="useTestCallbackForRedirect(false)"
                                                >
                                                    Use Verifik Test Callback
                                                </button>
                                                <button mat-button type="button" class="!min-h-[30px] !text-xs" (click)="editingRedirectUrl.set(false)">
                                                    {{ t('smartAccessProjects.developerKit.webhookConnect.cancel') }}
                                                </button>
                                            </div>
                                        </form>
                                    } @else if (integrations.redirectUrl) {
                                        <div class="flex flex-wrap items-center justify-between gap-2">
                                            <a
                                                [href]="integrations.redirectUrl"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                class="min-w-0 truncate text-sm text-primary-600 hover:underline dark:text-primary-400"
                                            >{{ integrations.redirectUrl }}</a>
                                            @if (integrations.redirectUrl !== testCallbackUrl()) {
                                                <button
                                                    type="button"
                                                    class="shrink-0 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                                    [disabled]="redirectSaving()"
                                                    (click)="useTestCallbackForRedirect(true)"
                                                >
                                                    Use Verifik Test Callback
                                                </button>
                                            }
                                        </div>
                                    } @else {
                                        <div class="flex flex-wrap items-center justify-between gap-2">
                                            <span class="text-sm text-stone-500">{{ t('smartAccessProjects.detail.noValue') }}</span>
                                            <button
                                                type="button"
                                                class="shrink-0 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200 dark:hover:bg-gray-700"
                                                [disabled]="redirectSaving()"
                                                (click)="useTestCallbackForRedirect(true)"
                                            >
                                                Use Verifik Test Callback
                                            </button>
                                        </div>
                                    }
                                </div>
                                <div class="flex flex-col gap-1 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/40">
                                    <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                        {{ t('smartAccessProjects.setup.whitelist.webhook') }}
                                    </span>
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="truncate text-sm text-stone-800 dark:text-stone-100">
                                            {{
                                                webhookSigningConfig()?.webhookUrl
                                                    || webhookSigningConfig()?.webhookName
                                                    || t('smartAccessProjects.detail.noValue')
                                            }}
                                        </span>
                                        @if (webhookSigningConfig()?.webhookUrl; as whUrl) {
                                            <button mat-icon-button type="button" class="!h-7 !w-7 shrink-0" (click)="copyValue(whUrl)">
                                                <mat-icon class="!h-4 !w-4 !text-sm">content_copy</mat-icon>
                                            </button>
                                        }
                                    </div>
                                </div>
                            </div>

                            <!-- Signed auth.* Webhooks (HMAC-SHA256) -->
                            <div id="webhooks" class="mt-4 scroll-mt-24 rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-gray-700 dark:bg-gray-900/40">
                                <div class="flex flex-wrap items-start justify-between gap-3">
                                    <div class="min-w-0">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <mat-icon class="!h-4 !w-4 text-primary-600">verified_user</mat-icon>
                                            <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.webhookSigning.title') }}
                                            </h3>
                                            <span
                                                class="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                                [ngClass]="
                                                    webhookSigningConfig()?.webhookId
                                                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                        : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                                                "
                                            >
                                                {{
                                                    webhookSigningConfig()?.webhookId
                                                        ? t('smartAccessProjects.list.active')
                                                        : t('smartAccessProjects.detail.webhookSigning.notConfigured')
                                                }}
                                            </span>
                                        </div>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.webhookSigning.subtitle') }}
                                        </p>
                                    </div>
                                    @if (webhookSigningConfig()?.webhookId) {
                                        <div class="flex flex-wrap items-center gap-2">
                                            <button
                                                mat-stroked-button
                                                type="button"
                                                class="rounded-full"
                                                (click)="editingWebhookSection.set(!editingWebhookSection())"
                                            >
                                                <mat-icon class="!h-4 !w-4">{{ editingWebhookSection() ? 'close' : 'edit' }}</mat-icon>
                                                {{
                                                    editingWebhookSection()
                                                        ? t('smartAccessProjects.close')
                                                        : t('smartAccessProjects.developerKit.webhookConnect.changeEndpoint')
                                                }}
                                            </button>
                                            <button
                                                mat-stroked-button
                                                type="button"
                                                class="rounded-full"
                                                [disabled]="webhookSigningBusy() || !flow()?._id"
                                                (click)="rotateWebhookSecret()"
                                            >
                                                <mat-icon class="!h-4 !w-4">key</mat-icon>
                                                {{
                                                    webhookSigningConfig()?.hasSigningSecret
                                                        ? t('smartAccessProjects.detail.webhookSigning.rotateSecret')
                                                        : t('smartAccessProjects.detail.webhookSigning.generateSecret')
                                                }}
                                            </button>
                                            @if (webhookSigningConfig()?.webhookActive) {
                                                <button
                                                    mat-stroked-button
                                                    type="button"
                                                    class="rounded-full"
                                                    [disabled]="webhookTestBusy() || !flow()?._id"
                                                    (click)="sendTestWebhook()"
                                                >
                                                    <mat-icon class="!h-4 !w-4">send</mat-icon>
                                                    {{ t('smartAccessProjects.detail.webhookSigning.sendTest') }}
                                                </button>
                                            }
                                        </div>
                                    }
                                </div>

                                @if (!webhookSigningConfig()?.webhookId || editingWebhookSection()) {
                                    <div class="mt-3">
                                        <app-smart-access-webhook-connect
                                            [projectId]="project()?._id || ''"
                                            [projectName]="project()?.name ?? null"
                                            [flowId]="flow()?._id ?? null"
                                            [webhookSigning]="webhookSigningConfig()"
                                            [showCancel]="!!webhookSigningConfig()?.webhookId"
                                            (connected)="onDetailWebhookConnected($event)"
                                            (cancelled)="editingWebhookSection.set(false)"
                                        ></app-smart-access-webhook-connect>
                                    </div>
                                }

                                @if (rotatedWebhookSecret(); as newWhSecret) {
                                    <div class="mt-3 flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                                        <div class="min-w-0">
                                            <p class="font-semibold">{{ t('smartAccessProjects.detail.webhookSigning.secretOneTime') }}</p>
                                            <code class="mt-1 block break-all font-mono">{{ newWhSecret }}</code>
                                        </div>
                                        <button mat-icon-button type="button" (click)="copyValue(newWhSecret)">
                                            <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                        </button>
                                    </div>
                                }

                                @if (webhookSigningConfig()?.webhookId || webhookSigningConfig()?.hasSigningSecret) {
                                    <div class="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs dark:bg-gray-800/80">
                                        <div class="flex items-center gap-2">
                                            <span class="font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.webhookSigning.secretLabel') }}:
                                            </span>
                                            <code class="font-mono text-stone-800 dark:text-stone-100">
                                                {{
                                                    webhookSigningConfig()?.hasSigningSecret
                                                        ? (webhookSigningConfig()?.signingSecretPreview || 'whsec_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022')
                                                        : t('smartAccessProjects.detail.webhookSigning.notConfigured')
                                                }}
                                            </code>
                                        </div>
                                        <div class="flex flex-wrap items-center gap-2">
                                            <button
                                                mat-button
                                                type="button"
                                                class="!text-xs"
                                                (click)="toggleWebhookVerifySnippet()"
                                            >
                                                <mat-icon class="!h-4 !w-4 mr-1">code</mat-icon>
                                                {{ t('smartAccessProjects.detail.webhookSigning.verifySnippet') }}
                                            </button>
                                            @if (webhookSigningConfig()?.webhookId; as whId) {
                                                <a
                                                    [href]="'/smart-monitor/webhooks/' + whId"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="text-xs font-medium text-stone-500 underline-offset-2 hover:text-stone-800 hover:underline dark:text-stone-400 dark:hover:text-stone-200"
                                                >
                                                    {{ t('smartAccessProjects.developerKit.webhookConnect.deliveryLogsLink') }} \u2197
                                                </a>
                                            }
                                        </div>
                                    </div>
                                }

                                @if (webhookTestResult(); as testRes) {
                                    <div
                                        class="mt-2 rounded-lg px-3 py-2 text-xs"
                                        [ngClass]="
                                            testRes.delivered
                                                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                                : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                                        "
                                    >
                                        @if (testRes.delivered) {
                                            {{ t('smartAccessProjects.detail.webhookSigning.testDeliveredDetail', { status: testRes.statusCode || 200 }) }}
                                        } @else {
                                            {{ testRes.error || t('smartAccessProjects.detail.webhookSigning.testFailedToast') }}
                                        }
                                    </div>
                                }

                                @if (showWebhookVerifySnippet()) {
                                    <div class="mt-3 rounded-xl bg-stone-900 p-3 text-stone-100">
                                        <div class="mb-2 flex items-center justify-between">
                                            <span class="text-[11px] font-semibold uppercase tracking-wide text-stone-400">
                                                X-Verifik-Signature (Node.js)
                                            </span>
                                            <button
                                                mat-icon-button
                                                type="button"
                                                class="!text-stone-300"
                                                (click)="copyValue(webhookVerifySnippet)"
                                            >
                                                <mat-icon class="icon-size-4" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                        <pre class="overflow-x-auto text-[11px] leading-relaxed font-mono">{{ webhookVerifySnippet }}</pre>
                                    </div>
                                }
                            </div>
                        </section>

                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             5c. OAuth 2.0 / OIDC Provider
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        @if (oidcConfig(); as oidc) {
                            @if (oidcForm(); as oForm) {
                                <section id="oidc" class="scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40" [formGroup]="oForm">
                                    <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.oidc.title') }}
                                            </h2>
                                            <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                                {{ t('smartAccessProjects.detail.oidc.subtitle') }}
                                            </p>
                                        </div>
                                        <div class="flex flex-wrap items-center gap-2">
                                            <button
                                                mat-stroked-button
                                                type="button"
                                                class="rounded-full"
                                                [disabled]="oidcSaving() || !flow()?._id"
                                                (click)="rotateOidcSecret()"
                                            >
                                                <mat-icon class="!h-4 !w-4 mr-1">key</mat-icon>
                                                {{ t('smartAccessProjects.detail.oidc.rotateSecret') }}
                                            </button>
                                            <button
                                                mat-flat-button
                                                color="primary"
                                                type="button"
                                                class="rounded-full"
                                                [disabled]="oidcSaving() || !flow()?._id"
                                                (click)="saveOidcConfig()"
                                            >
                                                {{ t('smartAccessProjects.detail.oidc.save') }}
                                            </button>
                                        </div>
                                    </header>

                                    <div class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <div class="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3 dark:bg-gray-900/60">
                                            <span class="text-sm font-medium text-stone-800 dark:text-stone-100">{{ t('smartAccessProjects.detail.oidc.enabled') }}</span>
                                            <mat-slide-toggle formControlName="enabled"></mat-slide-toggle>
                                        </div>
                                        <div class="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3 dark:bg-gray-900/60">
                                            <span class="text-sm font-medium text-stone-800 dark:text-stone-100">{{ t('smartAccessProjects.detail.oidc.requirePkce') }}</span>
                                            <mat-slide-toggle formControlName="requirePkce"></mat-slide-toggle>
                                        </div>
                                    </div>

                                    @if (rotatedClientSecret(); as newSecret) {
                                        <div class="mb-4 flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                                            <div class="min-w-0">
                                                <p class="font-semibold">{{ t('smartAccessProjects.detail.oidc.secretOneTime') }}</p>
                                                <code class="mt-1 block break-all font-mono">{{ newSecret }}</code>
                                            </div>
                                            <button mat-icon-button type="button" (click)="copyValue(newSecret)">
                                                <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                    }

                                    <div class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <div class="min-w-0">
                                                <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500">{{ t('smartAccessProjects.detail.oidc.clientId') }}</span>
                                                <code class="block truncate font-mono text-xs text-stone-800 dark:text-stone-200">{{ oidc.clientId }}</code>
                                            </div>
                                            <button mat-icon-button type="button" (click)="copyValue(oidc.clientId)">
                                                <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                        <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <div class="min-w-0">
                                                <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500">{{ t('smartAccessProjects.detail.oidc.jwksUri') }}</span>
                                                <code class="block truncate font-mono text-xs text-stone-800 dark:text-stone-200">{{ oidc.jwksUri }}</code>
                                            </div>
                                            <button mat-icon-button type="button" (click)="copyValue(oidc.jwksUri)">
                                                <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                        <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <div class="min-w-0">
                                                <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500">{{ t('smartAccessProjects.detail.oidc.discoveryUrl') }}</span>
                                                <code class="block truncate font-mono text-xs text-stone-800 dark:text-stone-200">{{ oidc.discoveryUrl }}</code>
                                            </div>
                                            <button mat-icon-button type="button" (click)="copyValue(oidc.discoveryUrl)">
                                                <mat-icon class="icon-size-5" svgIcon="mat_outline:content_copy"></mat-icon>
                                            </button>
                                        </div>
                                        <div class="flex items-center justify-between gap-2 rounded-xl bg-stone-100 px-3 py-2 dark:bg-gray-800">
                                            <div class="min-w-0">
                                                <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500">{{ t('smartAccessProjects.detail.oidc.clientSecret') }}</span>
                                                <code class="block truncate font-mono text-xs text-stone-800 dark:text-stone-200">
                                                    {{ oidc.hasClientSecret ? (oidc.clientSecretPreview || '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022') : t('smartAccessProjects.detail.oidc.publicClient') }}
                                                </code>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div class="flex flex-col gap-2">
                                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                                <mat-label>{{ t('smartAccessProjects.detail.oidc.redirectUris') }}</mat-label>
                                                <textarea matInput rows="3" formControlName="redirectUrisText" placeholder="https://yourapp.com/callback"></textarea>
                                            </mat-form-field>
                                            <div class="flex flex-wrap items-center gap-2">
                                                <button
                                                    mat-stroked-button
                                                    type="button"
                                                    class="!rounded-lg !text-xs"
                                                    [disabled]="oidcSaving() || !flow()?._id"
                                                    (click)="useTestCallbackInOidc()"
                                                >
                                                    <mat-icon class="!h-4 !w-4 mr-1">add_link</mat-icon>
                                                    Use Verifik Test Callback
                                                </button>
                                                @if (oidcTestCallbackNotice() === 'added') {
                                                    <span class="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                                                        Added {{ testCallbackUrl() }}
                                                    </span>
                                                } @else if (oidcTestCallbackNotice() === 'exists') {
                                                    <span class="text-xs text-stone-600 dark:text-stone-400">
                                                        Already in Redirect URIs
                                                    </span>
                                                }
                                            </div>
                                        </div>

                                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                            <mat-label>{{ t('smartAccessProjects.detail.oidc.postLogoutRedirectUris') }}</mat-label>
                                            <textarea matInput rows="3" formControlName="postLogoutRedirectUrisText" placeholder="https://yourapp.com/"></textarea>
                                        </mat-form-field>
                                    </div>
                                </section>
                            }
                        }

                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             5c-b. SmartAccess MCP Server & AI Agent Tools
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        <app-smart-access-developer-kit
                            class="block scroll-mt-24"
                            variant="embedded"
                            [project]="project()"
                            [projectId]="project()?._id || ''"
                            [flow]="flow()"
                            [webhookSigning]="webhookSigningConfig()"
                            [oidcConfig]="oidcConfig()"
                            (navigateSection)="handleDeveloperKitNavigate($event)"
                        ></app-smart-access-developer-kit>
                        </div>
                    </div>

                    <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                         TAB 5: USAGE & SANDBOX (MAU + Records / Users Shortcuts)
                    \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                    <div
                        role="tabpanel"
                        class="sa-tabpanel-shell"
                        [attr.aria-labelledby]="'sa-tab-usage'"
                        [attr.hidden]="activeTab() !== 'usage' ? 'until-found' : null"
                        (beforematch)="selectTab('usage')"
                    >
                        <div class="sa-tabpanel-inner">
                        <!-- \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                             5e. Monthly Active Users (MAU) & Zero-Cost Sandbox Mode
                        \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 -->
                        @if (usageSummary(); as usage) {
                            <section class="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/40">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div class="flex items-center gap-2">
                                            <h2 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.usage.title') }}
                                            </h2>
                                            <span class="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300">
                                                {{ usage.period }}
                                            </span>
                                            @if (usage.sandboxMode) {
                                                <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                                    SANDBOX
                                                </span>
                                            }
                                        </div>
                                        <p class="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            {{ usage.plan.name }} \xB7 {{ t('smartAccessProjects.detail.usage.subtitle') }}
                                        </p>
                                    </div>
                                    <div class="flex items-center gap-2 rounded-xl bg-stone-50 px-3 py-2 dark:bg-gray-900/60">
                                        <span class="text-xs font-medium text-stone-700 dark:text-stone-200">
                                            {{ t('smartAccessProjects.detail.usage.sandboxToggle') }}
                                        </span>
                                        <mat-slide-toggle
                                            [checked]="usage.sandboxMode"
                                            [disabled]="sandboxModeBusy()"
                                            (change)="onSandboxModeToggle($event)"
                                        ></mat-slide-toggle>
                                    </div>
                                </header>

                                <!-- MAU Utilization Bar -->
                                <div class="mb-4 rounded-xl bg-stone-50 p-3 dark:bg-gray-900/60">
                                    <div class="flex items-center justify-between text-xs">
                                        <span class="font-medium text-stone-700 dark:text-stone-200">
                                            {{ t('smartAccessProjects.detail.usage.mauProgress') }}
                                        </span>
                                        <span class="font-mono font-semibold text-stone-900 dark:text-white">
                                            {{ usage.live.uniqueMau | number }} / {{ usage.plan.mauIncluded | number }} MAU
                                        </span>
                                    </div>
                                    <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-gray-700">
                                        <div
                                            class="h-full rounded-full bg-primary-600 transition-all"
                                            [style.width.%]="usage.live.mauUtilizationPct"
                                        ></div>
                                    </div>
                                </div>

                                <!-- Metric Grid -->
                                <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    <div class="rounded-xl bg-stone-50 px-3 py-2.5 dark:bg-gray-900/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.usage.returningMau') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold text-stone-900 dark:text-white">
                                            {{ usage.live.returningMau | number }}
                                        </span>
                                    </div>
                                    <div class="rounded-xl bg-stone-50 px-3 py-2.5 dark:bg-gray-900/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.usage.totalLogins') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold text-stone-900 dark:text-white">
                                            {{ usage.live.totalLogins | number }}
                                        </span>
                                    </div>
                                    <div class="rounded-xl bg-stone-50 px-3 py-2.5 dark:bg-gray-900/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.usage.stepUps') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold text-stone-900 dark:text-white">
                                            {{ usage.live.stepUpCompleted | number }}
                                        </span>
                                    </div>
                                    <div class="rounded-xl bg-stone-50 px-3 py-2.5 dark:bg-gray-900/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.usage.sandboxLogins') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold text-amber-600 dark:text-amber-300">
                                            {{ usage.sandbox.totalLogins | number }}
                                        </span>
                                    </div>
                                </div>
                            </section>
                        }

                            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <button
                                    type="button"
                                    (click)="openRecords()"
                                    class="flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white p-5 text-left transition hover:border-primary-300 hover:shadow-sm dark:border-gray-700 dark:bg-gray-900/40 dark:hover:border-primary-700"
                                >
                                    <div>
                                        <span class="text-sm font-semibold text-stone-900 dark:text-white">
                                            {{ t('smartAccessProjects.viewRecords') }}
                                        </span>
                                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.workspace.summary.recordsShortcut') }}
                                        </p>
                                    </div>
                                    <mat-icon class="text-stone-400">arrow_forward</mat-icon>
                                </button>
                                <button
                                    type="button"
                                    (click)="openUsers()"
                                    class="flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white p-5 text-left transition hover:border-primary-300 hover:shadow-sm dark:border-gray-700 dark:bg-gray-900/40 dark:hover:border-primary-700"
                                >
                                    <div>
                                        <span class="text-sm font-semibold text-stone-900 dark:text-white">
                                            {{ t('smartAccessProjects.users.title') }}
                                        </span>
                                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                                            {{ t('smartAccessProjects.detail.workspace.summary.usersShortcut') }}
                                        </p>
                                    </div>
                                    <mat-icon class="text-stone-400">arrow_forward</mat-icon>
                                </button>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-access/projects/project-detail/access-project-detail.component.scss */\n@property --sa-ring-value { syntax: "<number>"; inherits: true; initial-value: 0; }\n:host {\n  display: block;\n}\n.sa-ring-wrap {\n  position: relative;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\nprogress.sa-readiness-ring {\n  --sa-ring-size: 62px;\n  --sa-ring-thickness: 6px;\n  --sa-ring-track: rgb(229 231 235);\n  --sa-ring-fill: #2563eb;\n  --sa-ring-value: 0;\n  width: var(--sa-ring-size);\n  height: var(--sa-ring-size);\n  appearance: none;\n  border-radius: 50%;\n  background: conic-gradient(var(--sa-ring-fill) calc(var(--sa-ring-value) * 1%), var(--sa-ring-track) 0);\n  background-clip: border-area;\n  border: var(--sa-ring-thickness) solid transparent;\n  background-origin: border-box;\n  transition: --sa-ring-value 0s ease-in-out;\n}\n:host-context(.dark) progress.sa-readiness-ring {\n  --sa-ring-track: rgb(55 65 81);\n  --sa-ring-fill: #60a5fa;\n}\nprogress.sa-readiness-ring[value="100"] {\n  --sa-ring-fill: #10b981;\n}\n:host-context(.dark) progress.sa-readiness-ring[value="100"] {\n  --sa-ring-fill: #34d399;\n}\n@media (prefers-reduced-motion: no-preference) {\n  progress.sa-readiness-ring {\n    transition-duration: 0.4s;\n  }\n}\n@media (forced-colors: active) {\n  progress.sa-readiness-ring {\n    forced-color-adjust: none;\n    --sa-ring-fill: CanvasText;\n    --sa-ring-track: Canvas;\n  }\n}\n@supports not (background-clip: border-area) {\n  progress.sa-readiness-ring {\n    mask-image: radial-gradient(transparent calc(50% - var(--sa-ring-thickness)), black calc(50% - var(--sa-ring-thickness) + 0.5px));\n    border: 0;\n  }\n}\nprogress.sa-readiness-ring::-webkit-progress-bar {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring::-webkit-progress-value {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring::-moz-progress-bar {\n  display: none;\n  background: none;\n}\n.sa-ring-content {\n  position: absolute;\n  font-size: 0.78rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: rgb(15, 23, 42);\n}\n:host-context(.dark) .sa-ring-content {\n  color: rgb(248, 250, 252);\n}\n.sa-workspace-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  gap: 0.25rem;\n  scrollbar-width: none;\n  scroll-snap-type: inline proximity;\n  border-bottom: 1px solid rgba(231, 229, 228, 0.9);\n}\n:host-context(.dark) .sa-workspace-tablist {\n  border-bottom-color: rgb(31, 41, 55);\n}\n.sa-workspace-tablist::-webkit-scrollbar {\n  display: none;\n}\n.sa-workspace-tab {\n  position: relative;\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  appearance: none;\n  border: 0;\n  background: transparent;\n  padding: 0.75rem 0.9rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  white-space: nowrap;\n  scroll-snap-align: start;\n  color: rgb(100, 116, 139);\n  cursor: pointer;\n  transition: color 140ms ease;\n}\n.sa-workspace-tab:hover {\n  color: rgb(15, 23, 42);\n}\n:host-context(.dark) .sa-workspace-tab {\n  color: rgb(156, 163, 175);\n}\n:host-context(.dark) .sa-workspace-tab:hover {\n  color: rgb(248, 250, 252);\n}\n.sa-workspace-tab:focus-visible {\n  outline: 2px solid rgb(37, 99, 235);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\n.sa-workspace-tab[aria-selected=true] {\n  color: rgb(15, 23, 42);\n}\n:host-context(.dark) .sa-workspace-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n.sa-workspace-tab[aria-selected=true]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.5rem 0;\n  border-block-end: 2.5px solid #2563eb;\n}\n:host-context(.dark) .sa-workspace-tab[aria-selected=true]::after {\n  border-block-end-color: #60a5fa;\n}\n.sa-tabpanel-shell {\n  display: block;\n}\n.sa-tabpanel-shell[hidden=until-found] {\n  content-visibility: hidden;\n}\n.sa-tabpanel-inner {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding-top: 1.5rem;\n}\n.preview-container {\n  height: 760px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.preview-container access-sign-in-preview {\n  flex: 1;\n  min-height: 0;\n  display: block;\n}\n/*# sourceMappingURL=access-project-detail.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectDetailComponent, { className: "AccessProjectDetailComponent", filePath: "src/app/modules/smart-access/projects/project-detail/access-project-detail.component.ts", lineNumber: 121 });
})();
export {
  AccessProjectDetailComponent
};
//# sourceMappingURL=chunk-V32IW7QS.js.map
