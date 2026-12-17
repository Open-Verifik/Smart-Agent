import {
  ProjectFlowOtpEmailEditorComponent
} from "./chunk-ULJNGSAO.js";
import {
  thresholdScoreBarClass
} from "./chunk-X2HAE4SE.js";
import {
  AccessSignInPreviewComponent
} from "./chunk-XREFDSKR.js";
import "./chunk-UQNS6UTV.js";
import {
  SmartAccessDeveloperKitComponent
} from "./chunk-HSVGCXRT.js";
import {
  SmartAccessWebhookConnectComponent,
  isValidWebhookUrl
} from "./chunk-NRUNOF35.js";
import {
  flowStatusTranslationKey,
  isIncompleteSmartAccessWizard,
  resumeStepIndex
} from "./chunk-H3FBMRRA.js";
import {
  SmartAccessProjectsService,
  normalizeProjectFlows,
  smartAccessLoginFlow
} from "./chunk-R6ED63XQ.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
import "./chunk-WHLWPUT4.js";
import "./chunk-KEYNDOVH.js";
import "./chunk-QDNISMRT.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import "./chunk-H7FI7BE5.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatHint,
  MatLabel
} from "./chunk-CF4IDGAL.js";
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
} from "./chunk-HJZ4SAGZ.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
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
} from "./chunk-H6CGBOPK.js";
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
    \u0275\u0275elementStart(0, "p", 15);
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
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 21);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_22_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openUsers());
    });
    \u0275\u0275elementStart(2, "mat-icon", 22);
    \u0275\u0275text(3, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 21);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_22_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openRecords());
    });
    \u0275\u0275elementStart(7, "mat-icon", 22);
    \u0275\u0275text(8, "fact_check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 23);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_22_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.incompleteWizard() ? ctx_r0.continueSetup() : ctx_r0.openSetup(0));
    });
    \u0275\u0275elementStart(12, "mat-icon", 24);
    \u0275\u0275text(13, "tune");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.users.title"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.viewRecords"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3(ctx_r0.incompleteWizard() ? "smartAccessProjects.setup.continue_setup" : "smartAccessProjects.detail.openSetup"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "mat-spinner", 25);
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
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
    \u0275\u0275elementStart(0, "span", 32)(1, "mat-icon", 189);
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
    \u0275\u0275elementStart(0, "span", 33);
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
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_21_Template_button_click_0_listener() {
      const nextItem_r7 = \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.handleChecklistAction(nextItem_r7));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon", 24);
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
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275element(1, "span", 190);
    \u0275\u0275elementStart(2, "span", 191);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-slide-toggle", 192);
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
    \u0275\u0275classProp("bg-emerald-500", ctx_r0.loginActive())("bg-zinc-400", !ctx_r0.loginActive());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r0.flowStatusKey()), " ");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.loginActive())("disabled", ctx_r0.statusSaving());
    \u0275\u0275attribute("aria-label", t_r3("smartAccessProjects.list.active"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 194);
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
    \u0275\u0275elementStart(0, "span", 195);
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
    \u0275\u0275elementStart(0, "button", 193);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Template_button_click_0_listener() {
      const tab_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectTab(tab_r10));
    })("keydown", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Template_button_keydown_0_listener($event) {
      const \u0275$index_147_r11 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onWorkspaceTabKeydown($event, \u0275$index_147_r11));
    });
    \u0275\u0275elementStart(1, "mat-icon", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Conditional_5_Template, 2, 2, "span", 194)(6, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Conditional_6_Template, 2, 1, "span", 195);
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
    \u0275\u0275element(0, "img", 47);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r12.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 196);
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
    \u0275\u0275element(0, "span", 197);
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
    \u0275\u0275elementStart(0, "span", 66);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.workspace.copied"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 198);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_86_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.activateProjectFromChecklist());
    });
    \u0275\u0275elementStart(1, "mat-icon", 199);
    \u0275\u0275text(2, "flash_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.statusSaving());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.readiness.items.activate.cta"));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_95_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 202);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.doneChip"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_95_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 77)(1, "div", 200)(2, "mat-icon", 201);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 13)(5, "div", 16)(6, "span", 187);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_95_Conditional_8_Template, 2, 1, "span", 202);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 35);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 203);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_95_Template_button_click_11_listener() {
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
    \u0275\u0275classProp("text-emerald-600", item_r16.completed)("dark:text-emerald-400", item_r16.completed)("text-indigo-500", !item_r16.completed)("dark:text-indigo-400", !item_r16.completed);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_104_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 80)(1, "div", 204)(2, "mat-icon", 205);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 13)(5, "div", 55)(6, "span", 206);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 207);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 35);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 208);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_104_Template_button_click_12_listener() {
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
    \u0275\u0275classProp("text-emerald-600", item_r18.completed)("text-zinc-400", !item_r18.completed);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_165_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 47);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", brand_r12.logo, \u0275\u0275sanitizeUrl);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_166_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 209);
    \u0275\u0275text(1, "lock_open");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const brand_r12 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("color", brand_r12.titleColor);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_174_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3(ctx), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_175_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    let tmp_9_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", (tmp_9_0 = ctx_r0.flow()) == null ? null : tmp_9_0.status, " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_176_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-slide-toggle", 192);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_176_Template_mat_slide_toggle_change_0_listener($event) {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_183_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 210);
  }
  if (rf & 2) {
    const sw_r20 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275styleProp("background-color", sw_r20.value);
    \u0275\u0275attribute("title", t_r3(sw_r20.labelKey) + " \xB7 " + sw_r20.value);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_184_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 211);
    \u0275\u0275element(1, "img", 212);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_193_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_193_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_199_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 111)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_200_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 111)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_201_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 112)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_202_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 112)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_203_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 113)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 114)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 115);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.noMethods"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 216)(1, "mat-form-field", 219)(2, "mat-label");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 220);
    \u0275\u0275elementStart(5, "mat-hint");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 221)(8, "mat-slide-toggle", 222);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.saving"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.magicLink.save"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 116)(1, "div", 213)(2, "div")(3, "div", 137);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 214);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-slide-toggle", 215);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Conditional_9_Template, 10, 3, "div", 216);
    \u0275\u0275elementStart(10, "div", 217)(11, "button", 218);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.saveMagicLinkSettings());
    });
    \u0275\u0275template(12, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Conditional_12_Template, 1, 1)(13, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Conditional_13_Template, 1, 1);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 228)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 230);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.sessionPolicy.saving"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.mfa.save"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 117)(1, "div", 223)(2, "div", 137);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 214);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 185)(7, "mat-form-field", 219)(8, "mat-label");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-select", 224)(11, "mat-option", 225);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-option", 226);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-option", 227);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(17, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Conditional_17_Template, 6, 3, "mat-form-field", 228);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 229)(19, "button", 218);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.saveMfaPolicy());
    });
    \u0275\u0275template(20, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Conditional_20_Template, 1, 1)(21, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Conditional_21_Template, 1, 1);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_208_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 118)(1, "project-flow-otp-email-editor", 231);
    \u0275\u0275listener("closed", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_208_Template_project_flow_otp_email_editor_closed_1_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.closeOtpEmailEditor());
    })("saved", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_208_Template_project_flow_otp_email_editor_saved_1_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_209_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 119)(1, "div", 232)(2, "div", 83)(3, "span", 233);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 234);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 235);
    \u0275\u0275element(8, "div", 236);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_210_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 120)(1, "div", 237)(2, "h2", 122);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 123);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 238);
    \u0275\u0275element(7, "access-sign-in-preview", 239);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_225_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 124)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_226_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_227_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 113)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_228_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 126)(1, "mat-icon", 103);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_229_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 127)(1, "code", 240);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 241);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_229_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r28);
      \u0275\u0275nextContext();
      const security_r29 = \u0275\u0275readContextLet(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyValue(security_r29.apiUrl || ""));
    });
    \u0275\u0275element(4, "mat-icon", 242);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 128);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.source_SMART_ENROLL_hint"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_231_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 129)(1, "header", 106)(2, "div")(3, "h2", 122);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 123);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 162);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_231_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.saveSessionPolicy());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 81)(10, "mat-form-field", 243)(11, "mat-label");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275element(13, "input", 244);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-form-field", 243)(15, "mat-label");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "input", 245);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-form-field", 243)(19, "mat-label");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 246);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "mat-form-field", 243)(23, "mat-label");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275element(25, "input", 247);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 248)(27, "div")(28, "p", 249);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 250);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(32, "mat-slide-toggle", 251);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_21_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 267);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_21_For_1_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275repeaterCreate(0, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_21_For_1_Template, 2, 2, "button", 265, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(2, "button", 266);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_21_Template_button_click_2_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 268);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_22_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_For_25_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 270);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-form-field", 228)(1, "mat-label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-select", 269);
    \u0275\u0275repeaterCreate(4, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_For_25_For_5_Template, 2, 2, "mat-option", 270, \u0275\u0275repeaterTrackByIdentity);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 183)(1, "div", 271)(2, "span", 272);
    \u0275\u0275text(3, " GA Step-Up Authentication API (/v3/auth/step-up) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 273);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_45_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.stepUpApiSnippet));
    });
    \u0275\u0275element(5, "mat-icon", 274);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "pre", 275);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.stepUpApiSnippet);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_For_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 280);
    \u0275\u0275text(1, " DUPLICATED ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_For_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 281);
    \u0275\u0275text(1, " BLOCKED ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 278)(1, "div", 13)(2, "div", 254)(3, "span", 279);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_For_5_Conditional_5_Template, 2, 0, "span", 280)(6, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_For_5_Conditional_6_Template, 2, 0, "span", 281);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 282);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 283);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_For_5_Template_button_click_9_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 264)(1, "h3", 276);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 277);
    \u0275\u0275repeaterCreate(4, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_For_5_Template, 11, 7, "div", 278, _forTrack4);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 252)(1, "header", 106)(2, "div")(3, "h2", 122);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 123);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 162);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.saveAuthProtectionPolicies());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 253)(10, "div", 13)(11, "div", 254)(12, "mat-icon", 255);
    \u0275\u0275text(13, "shield");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 137);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 256);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "p", 132);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 16);
    \u0275\u0275template(21, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_21_Template, 4, 3)(22, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_22_Template, 2, 2, "button", 257);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 258);
    \u0275\u0275repeaterCreate(24, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_For_25_Template, 6, 2, "mat-form-field", 228, _forTrack3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 259)(27, "div", 260)(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementStart(30, "strong", 261);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275elementStart(34, "strong", 261);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 16)(37, "button", 262);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.scrollToStepUpPlayground());
    });
    \u0275\u0275elementStart(38, "mat-icon", 163);
    \u0275\u0275text(39, "science");
    \u0275\u0275elementEnd();
    \u0275\u0275text(40, " Open Step-Up Playground ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 263);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.toggleStepUpSnippet());
    });
    \u0275\u0275elementStart(42, "mat-icon", 163);
    \u0275\u0275text(43, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(45, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_45_Template, 8, 1, "div", 183)(46, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Conditional_46_Template, 6, 1, "div", 264);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Conditional_0_Template, 47, 32, "section", 252);
  }
  if (rf & 2) {
    let tmp_10_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional((tmp_10_0 = ctx_r0.authProtectionForm()) ? 0 : -1, tmp_10_0);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_259_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 270);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_259_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 284);
    \u0275\u0275text(2, " Quick-fill Existing Project User ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 285);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_259_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r42);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectStepUpUser($event));
    });
    \u0275\u0275elementStart(4, "option", 286);
    \u0275\u0275text(5, "-- Custom email or AuthUser ID --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(6, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_259_For_7_Template, 2, 3, "option", 270, _forTrack4);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_274_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 287);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_274_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_280_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 150);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.stepUpMetadataError());
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_286_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 153)(1, "input", 288);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_For_286_Template_input_change_1_listener() {
      const method_r47 = \u0275\u0275restoreView(_r46).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleStepUpMethod(method_r47.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 13)(3, "span", 289);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 290);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_293_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 158);
    \u0275\u0275text(1, " Authorized ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_294_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 291);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_294_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_297_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 293);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_297_Conditional_3_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_297_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 161)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_297_Conditional_3_Template, 2, 1, "button", 292);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_303_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 164)(1, "div", 172)(2, "span", 294);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 295);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_303_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.refreshStepUpChallenge());
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 296)(8, "div", 297)(9, "div", 13)(10, "span", 298);
    \u0275\u0275text(11, "Challenge ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "code", 299);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 300);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_303_Template_button_click_14_listener($event) {
      const ch_r51 = \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ch_r51.challengeId, $event, "stepup_id"));
    });
    \u0275\u0275elementStart(15, "mat-icon", 301);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 297)(18, "div", 13)(19, "span", 298);
    \u0275\u0275text(20, "Action Hash (SHA-256)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "code", 299);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 302);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_303_Template_button_click_23_listener($event) {
      const ch_r51 = \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ch_r51.actionHash, $event, "stepup_hash"));
    });
    \u0275\u0275elementStart(24, "mat-icon", 301);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 303)(27, "span", 304);
    \u0275\u0275text(28, "Expires At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "code", 305);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 306)(32, "a", 307)(33, "mat-icon", 308);
    \u0275\u0275text(34, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "button", 309);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_303_Template_button_click_36_listener($event) {
      \u0275\u0275restoreView(_r50);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.stepUpLaunchUrl(), $event, "stepup_url"));
    });
    \u0275\u0275elementStart(37, "mat-icon", 301);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ch_r51 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Challenge Created (", \u0275\u0275pipeBind1(4, 12, ch_r51.status), ") ");
    \u0275\u0275advance(2);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_332_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 161);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.stepUpVerifyError(), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 315);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r52 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r52);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 317);
    \u0275\u0275text(1, "Matched");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 318);
    \u0275\u0275text(1, "Mismatch");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 164)(1, "div", 172)(2, "span", 310)(3, "mat-icon", 103);
    \u0275\u0275text(4, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 311);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 152)(9, "div", 312)(10, "span", 298);
    \u0275\u0275text(11, "Verified Method");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 313);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 312)(15, "span", 298);
    \u0275\u0275text(16, "AMR Claims");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 314);
    \u0275\u0275repeaterCreate(18, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_For_19_Template, 2, 1, "span", 315, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 312)(21, "div", 136)(22, "span", 316);
    \u0275\u0275text(23, "Action Hash Match");
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_Conditional_24_Template, 2, 0, "span", 317)(25, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_Conditional_25_Template, 2, 0, "span", 318);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "code", 319);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const vr_r53 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", vr_r53.valid ? "Verified AAL2 Proof" : "Invalid Proof", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", vr_r53.acr || "aal2", " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(vr_r53.verifiedMethod);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(vr_r53.amr || \u0275\u0275pureFunction0(5, _c9));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.stepUpActionHashMatch() ? 24 : 25);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(vr_r53.actionHash);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_334_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 320);
    \u0275\u0275text(2, " Decoded Proof JWT Claims ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "pre", 321);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "json");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx));
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 324);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.developerKit.webhookConnect.invalidUrl"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 322);
    \u0275\u0275listener("ngSubmit", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r54);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.savePostLoginRedirectUrl());
    });
    \u0275\u0275elementStart(1, "input", 323);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r54);
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.redirectUrlDraft.set($event);
      return \u0275\u0275resetView(ctx_r0.redirectUrlError.set(false));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Conditional_2_Template, 2, 1, "span", 324);
    \u0275\u0275elementStart(3, "div", 16)(4, "button", 325);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 326);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r54);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.useTestCallbackForRedirect(false));
    });
    \u0275\u0275text(7, " Use Verifik Test Callback ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 327);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template_button_click_8_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_353_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r55 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 330);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_353_Conditional_3_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_353_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 172)(1, "a", 328);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_353_Conditional_3_Template, 2, 1, "button", 329);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_354_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 172)(1, "span", 331);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 330);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_354_Template_button_click_3_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_361_Template(rf, ctx) {
  if (rf & 1) {
    const _r58 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 332);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_361_Template_button_click_0_listener() {
      const whUrl_r59 = \u0275\u0275restoreView(_r58);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(whUrl_r59));
    });
    \u0275\u0275elementStart(1, "mat-icon", 301);
    \u0275\u0275text(2, "content_copy");
    \u0275\u0275elementEnd()();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r61 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 268);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Conditional_9_Template_button_click_0_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Template(rf, ctx) {
  if (rf & 1) {
    const _r60 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r60);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.editingWebhookSection.set(!ctx_r0.editingWebhookSection()));
    });
    \u0275\u0275elementStart(2, "mat-icon", 110);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 268);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r60);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.rotateWebhookSecret());
    });
    \u0275\u0275elementStart(6, "mat-icon", 110);
    \u0275\u0275text(7, "key");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Conditional_9_Template, 4, 2, "button", 257);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Template(rf, ctx) {
  if (rf & 1) {
    const _r62 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 179)(1, "app-smart-access-webhook-connect", 333);
    \u0275\u0275listener("connected", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Template_app_smart_access_webhook_connect_connected_1_listener($event) {
      \u0275\u0275restoreView(_r62);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onDetailWebhookConnected($event));
    })("cancelled", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Template_app_smart_access_webhook_connect_cancelled_1_listener() {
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Template(rf, ctx) {
  if (rf & 1) {
    const _r63 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 180)(1, "div", 13)(2, "p", 334);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 335);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 241);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Template_button_click_6_listener() {
      const newWhSecret_r64 = \u0275\u0275restoreView(_r63);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(newWhSecret_r64));
    });
    \u0275\u0275element(7, "mat-icon", 242);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 338);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Template(rf, ctx) {
  if (rf & 1) {
    const _r65 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 181)(1, "div", 254)(2, "span", 336);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 337);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 16)(7, "button", 263);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r65);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleWebhookVerifySnippet());
    });
    \u0275\u0275elementStart(8, "mat-icon", 163);
    \u0275\u0275text(9, "code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Conditional_11_Template, 2, 2, "a", 338);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const testRes_r66 = \u0275\u0275nextContext();
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.testDeliveredDetail", \u0275\u0275pureFunction1(1, _c10, testRes_r66.statusCode || 200)), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const testRes_r66 = \u0275\u0275nextContext();
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", testRes_r66.error || t_r3("smartAccessProjects.detail.webhookSigning.testFailedToast"), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 182);
    \u0275\u0275template(1, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_1_Template, 1, 3)(2, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const testRes_r66 = ctx;
    \u0275\u0275property("ngClass", testRes_r66.delivered ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200" : "bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275conditional(testRes_r66.delivered ? 1 : 2);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_379_Template(rf, ctx) {
  if (rf & 1) {
    const _r67 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 183)(1, "div", 271)(2, "span", 272);
    \u0275\u0275text(3, " X-Verifik-Signature (Node.js) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 273);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_379_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r67);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.webhookVerifySnippet));
    });
    \u0275\u0275element(5, "mat-icon", 274);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "pre", 275);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.webhookVerifySnippet);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r69 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 344)(1, "div", 13)(2, "p", 334);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 335);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 241);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Conditional_23_Template_button_click_6_listener() {
      const newSecret_r70 = \u0275\u0275restoreView(_r69);
      const ctx_r0 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r0.copyValue(newSecret_r70));
    });
    \u0275\u0275element(7, "mat-icon", 242);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 351);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Added ", ctx_r0.testCallbackUrl(), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 352);
    \u0275\u0275text(1, " Already in Redirect URIs ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r68 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 339)(1, "header", 106)(2, "div")(3, "h2", 122);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 123);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 16)(8, "button", 268);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r68);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.rotateOidcSecret());
    });
    \u0275\u0275elementStart(9, "mat-icon", 163);
    \u0275\u0275text(10, "key");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 162);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r68);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.saveOidcConfig());
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 340)(15, "div", 341)(16, "span", 249);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "mat-slide-toggle", 342);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 341)(20, "span", 249);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "mat-slide-toggle", 343);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Conditional_23_Template, 8, 2, "div", 344);
    \u0275\u0275elementStart(24, "div", 340)(25, "div", 345)(26, "div", 13)(27, "span", 346);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "code", 347);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 241);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r68);
      const oidc_r71 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(oidc_r71.clientId));
    });
    \u0275\u0275element(32, "mat-icon", 242);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 345)(34, "div", 13)(35, "span", 346);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "code", 347);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "button", 241);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r68);
      const oidc_r71 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(oidc_r71.jwksUri));
    });
    \u0275\u0275element(40, "mat-icon", 242);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 345)(42, "div", 13)(43, "span", 346);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "code", 347);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "button", 241);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r68);
      const oidc_r71 = \u0275\u0275nextContext();
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyValue(oidc_r71.discoveryUrl));
    });
    \u0275\u0275element(48, "mat-icon", 242);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 345)(50, "div", 13)(51, "span", 346);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "code", 347);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "div", 185)(56, "div", 348)(57, "mat-form-field", 243)(58, "mat-label");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275element(60, "textarea", 349);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 16)(62, "button", 350);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template_button_click_62_listener() {
      \u0275\u0275restoreView(_r68);
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.useTestCallbackInOidc());
    });
    \u0275\u0275elementStart(63, "mat-icon", 163);
    \u0275\u0275text(64, "add_link");
    \u0275\u0275elementEnd();
    \u0275\u0275text(65, " Use Verifik Test Callback ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(66, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Conditional_66_Template, 2, 1, "span", 351)(67, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Conditional_67_Template, 2, 0, "span", 352);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "mat-form-field", 243)(69, "mat-label");
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275element(71, "textarea", 353);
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
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Conditional_0_Template, 72, 22, "section", 339);
  }
  if (rf & 2) {
    let tmp_10_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional((tmp_10_0 = ctx_r0.oidcForm()) ? 0 : -1, tmp_10_0);
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_384_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 355);
    \u0275\u0275text(1, " SANDBOX ");
    \u0275\u0275elementEnd();
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_384_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 357)(1, "mat-icon", 369);
    \u0275\u0275text(2, "science");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 370);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", t_r3("smartAccessProjects.detail.usage.sandboxToggle"), " \xB7 SANDBOX");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_384_Template(rf, ctx) {
  if (rf & 1) {
    const _r72 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 68)(1, "header", 106)(2, "div")(3, "div", 254)(4, "h2", 60);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 354);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_384_Conditional_8_Template, 2, 0, "span", 355);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 61);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 356)(12, "span", 191);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "mat-slide-toggle", 192);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_384_Template_mat_slide_toggle_change_14_listener($event) {
      \u0275\u0275restoreView(_r72);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.onSandboxModeToggle($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(15, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_384_Conditional_15_Template, 5, 1, "div", 357);
    \u0275\u0275elementStart(16, "div", 358)(17, "div", 359)(18, "span", 360);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 361);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "number");
    \u0275\u0275pipe(23, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 362);
    \u0275\u0275element(25, "div", 363);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 364)(27, "div", 365)(28, "span", 366);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 367);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 365)(34, "span", 366);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 367);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 365)(40, "span", 366);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span", 367);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 365)(46, "span", 366);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 368);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "number");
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
    \u0275\u0275advance();
    \u0275\u0275conditional(usage_r73.sandboxMode ? 15 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.mauProgress"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(22, 22, usage_r73.live.uniqueMau), " / ", \u0275\u0275pipeBind1(23, 24, usage_r73.plan.mauIncluded), " MAU ");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", usage_r73.live.mauUtilizationPct, "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.returningMau"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 26, usage_r73.live.returningMau), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.totalLogins"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 28, usage_r73.live.totalLogins), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.stepUps"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 30, usage_r73.live.stepUpCompleted), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.usage.sandboxLogins"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(50, 32, usage_r73.sandbox.totalLogins), " ");
  }
}
function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2)(3)(4);
    \u0275\u0275elementStart(5, "div", 26)(6, "div", 27)(7, "div", 28)(8, "div", 29);
    \u0275\u0275element(9, "progress", 30);
    \u0275\u0275elementStart(10, "span", 31);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 13)(13, "div", 16);
    \u0275\u0275template(14, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_14_Template, 4, 1, "span", 32)(15, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_15_Template, 2, 2, "span", 33);
    \u0275\u0275elementStart(16, "span", 34);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "p", 35);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 36);
    \u0275\u0275template(21, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_21_Template, 5, 2, "button", 37)(22, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_22_Template, 5, 8, "div", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 39);
    \u0275\u0275repeaterCreate(24, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_25_Template, 7, 7, "button", 40, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 41);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_26_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("overview"));
    });
    \u0275\u0275elementStart(27, "div", 42)(28, "div", 43)(29, "section", 44)(30, "div", 45)(31, "div", 46);
    \u0275\u0275template(32, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_32_Template, 1, 1, "img", 47)(33, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_33_Template, 2, 2, "mat-icon", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 49)(35, "span", 50);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "h2", 51);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p", 35);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 52)(42, "div", 53);
    \u0275\u0275repeaterCreate(43, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_44_Template, 1, 3, "span", 54, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 55)(46, "button", 56);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(3));
    });
    \u0275\u0275elementStart(47, "mat-icon", 57);
    \u0275\u0275text(48, "palette");
    \u0275\u0275elementEnd();
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 58);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(52, "section", 59)(53, "div")(54, "h2", 60);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "p", 61);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 62)(59, "code", 63);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "button", 64);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_61_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyValue(ctx_r0.liveUrl(), $event, "liveUrl"));
    });
    \u0275\u0275elementStart(62, "mat-icon", 65);
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(64, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_64_Template, 2, 1, "span", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "div", 67)(66, "button", 23);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openLive());
    });
    \u0275\u0275elementStart(67, "mat-icon", 24);
    \u0275\u0275text(68, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "span");
    \u0275\u0275text(70);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "button", 21);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_71_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275elementStart(72, "mat-icon", 22);
    \u0275\u0275text(73, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "span");
    \u0275\u0275text(75);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(76, "section", 68)(77, "header", 69)(78, "div")(79, "div", 16)(80, "h2", 60);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "span", 70);
    \u0275\u0275text(83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(84, "p", 61);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(86, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_86_Template, 5, 2, "button", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "div", 72)(88, "div", 73)(89, "h3", 74);
    \u0275\u0275text(90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "span", 75);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "div", 76);
    \u0275\u0275repeaterCreate(94, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_95_Template, 13, 15, "div", 77, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(96, "div")(97, "div", 73)(98, "h3", 74);
    \u0275\u0275text(99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "span", 78);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(102, "div", 79);
    \u0275\u0275repeaterCreate(103, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_104_Template, 14, 9, "div", 80, _forTrack1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(105, "div", 81)(106, "button", 82);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_106_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275elementStart(107, "div")(108, "div", 83)(109, "span", 84);
    \u0275\u0275text(110);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "mat-icon", 85);
    \u0275\u0275text(112, "fingerprint");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(113, "p", 86);
    \u0275\u0275text(114);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(115, "p", 87);
    \u0275\u0275text(116);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(117, "span", 88);
    \u0275\u0275text(118);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(119, "button", 82);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_119_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("security"));
    });
    \u0275\u0275elementStart(120, "div")(121, "div", 83)(122, "span", 84);
    \u0275\u0275text(123);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(124, "mat-icon", 85);
    \u0275\u0275text(125, "verified_user");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(126, "p", 89);
    \u0275\u0275text(127);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(128, "p", 61);
    \u0275\u0275text(129);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(130, "span", 88);
    \u0275\u0275text(131);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(132, "button", 82);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_132_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("integrations"));
    });
    \u0275\u0275elementStart(133, "div")(134, "div", 83)(135, "span", 84);
    \u0275\u0275text(136);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(137, "mat-icon", 90);
    \u0275\u0275text(138, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(139, "p", 91);
    \u0275\u0275text(140);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(141, "p", 61);
    \u0275\u0275text(142);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(143, "span", 88);
    \u0275\u0275text(144);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(145, "button", 82);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_145_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("usage"));
    });
    \u0275\u0275elementStart(146, "div")(147, "div", 83)(148, "span", 84);
    \u0275\u0275text(149);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(150, "mat-icon", 90);
    \u0275\u0275text(151, "bar_chart");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(152, "p", 86);
    \u0275\u0275text(153);
    \u0275\u0275pipe(154, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(155, "p", 61);
    \u0275\u0275text(156);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(157, "span", 88);
    \u0275\u0275text(158);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(159, "div", 41);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_159_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("auth"));
    });
    \u0275\u0275elementStart(160, "div", 42)(161, "section", 92)(162, "div", 93)(163, "div", 94)(164, "div", 95);
    \u0275\u0275template(165, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_165_Template, 1, 1, "img", 47)(166, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_166_Template, 2, 2, "mat-icon", 96);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(167, "div", 13)(168, "p", 97);
    \u0275\u0275text(169);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(170, "p", 98);
    \u0275\u0275text(171);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(172, "div", 99)(173, "span", 100);
    \u0275\u0275template(174, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_174_Template, 1, 1)(175, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_175_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(176, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_176_Template, 1, 3, "mat-slide-toggle", 101);
    \u0275\u0275elementStart(177, "button", 102);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_177_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(3));
    });
    \u0275\u0275elementStart(178, "mat-icon", 103);
    \u0275\u0275text(179, "palette");
    \u0275\u0275elementEnd();
    \u0275\u0275text(180);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(181, "div", 53);
    \u0275\u0275repeaterCreate(182, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_183_Template, 1, 3, "span", 104, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(184, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_184_Template, 2, 3, "div", 105);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(185, "section", 68)(186, "header", 106)(187, "div")(188, "h2", 60);
    \u0275\u0275text(189);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(190, "p", 61);
    \u0275\u0275text(191);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(192, "div", 107);
    \u0275\u0275template(193, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_193_Template, 4, 1, "button", 108);
    \u0275\u0275elementStart(194, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_194_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(1));
    });
    \u0275\u0275elementStart(195, "mat-icon", 110);
    \u0275\u0275text(196, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(197);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(198, "div", 107);
    \u0275\u0275template(199, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_199_Template, 4, 1, "span", 111)(200, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_200_Template, 4, 1, "span", 111)(201, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_201_Template, 4, 1, "span", 112)(202, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_202_Template, 4, 1, "span", 112)(203, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_203_Template, 4, 1, "span", 113)(204, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_204_Template, 4, 1, "span", 114)(205, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_205_Template, 2, 1, "span", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275template(206, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_206_Template, 14, 7, "div", 116)(207, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_207_Template, 22, 10, "div", 117)(208, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_208_Template, 2, 6, "div", 118)(209, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_209_Template, 9, 5, "div", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275template(210, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_210_Template, 8, 4, "section", 120);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(211, "div", 41);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_211_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("security"));
    });
    \u0275\u0275elementStart(212, "div", 42)(213, "section", 121)(214, "header", 106)(215, "div")(216, "h2", 122);
    \u0275\u0275text(217);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(218, "p", 123);
    \u0275\u0275text(219);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(220, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_220_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSetup(2));
    });
    \u0275\u0275elementStart(221, "mat-icon", 110);
    \u0275\u0275text(222, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(223);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(224, "div", 107);
    \u0275\u0275template(225, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_225_Template, 4, 1, "span", 124)(226, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_226_Template, 4, 1, "span", 125)(227, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_227_Template, 4, 1, "span", 113)(228, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_228_Template, 4, 1, "span", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275template(229, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_229_Template, 5, 2, "div", 127)(230, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_230_Template, 2, 1, "p", 128);
    \u0275\u0275elementEnd();
    \u0275\u0275template(231, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_231_Template, 33, 11, "section", 129)(232, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_232_Template, 1, 1);
    \u0275\u0275elementStart(233, "section", 130)(234, "header", 69)(235, "div")(236, "div", 16)(237, "span", 131);
    \u0275\u0275text(238, " AAL2 Step-Up Sandbox ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(239, "h2", 122);
    \u0275\u0275text(240, " Interactive Step-Up Playground ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(241, "p", 132);
    \u0275\u0275text(242, " Create an action-bound challenge via ");
    \u0275\u0275elementStart(243, "code", 133);
    \u0275\u0275text(244, "POST /v3/auth/step-up");
    \u0275\u0275elementEnd();
    \u0275\u0275text(245, ", complete it on the hosted ");
    \u0275\u0275elementStart(246, "code", 133);
    \u0275\u0275text(247, "/step-up/:challengeId");
    \u0275\u0275elementEnd();
    \u0275\u0275text(248, " page, and verify the returned ");
    \u0275\u0275elementStart(249, "code", 133);
    \u0275\u0275text(250, "verifik.step_up+jwt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(251, " proof token. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(252, "div", 134)(253, "div", 135)(254, "div", 136)(255, "h3", 137);
    \u0275\u0275text(256, "1. Create Step-Up Challenge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(257, "span", 138);
    \u0275\u0275text(258, "POST /v3/auth/step-up");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(259, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_259_Template, 8, 1, "div");
    \u0275\u0275elementStart(260, "div", 139)(261, "div")(262, "label", 140);
    \u0275\u0275text(263, " AuthUser ID ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(264, "input", 141);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_ngModelChange_264_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpAuthUserId.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpCreateError.set(null));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(265, "div")(266, "label", 142);
    \u0275\u0275text(267, " User Email ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(268, "input", 143);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_ngModelChange_268_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpEmail.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpCreateError.set(null));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(269, "div")(270, "label", 144);
    \u0275\u0275text(271, " Action Type ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(272, "div", 145);
    \u0275\u0275repeaterCreate(273, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_274_Template, 2, 2, "button", 146, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(275, "input", 147);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_ngModelChange_275_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpActionType.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpCreateError.set(null));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(276, "div")(277, "label", 148);
    \u0275\u0275text(278, " Action Metadata (JSON) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(279, "textarea", 149);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_textarea_ngModelChange_279_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpActionMetadataText.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpMetadataError.set(null));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(280, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_280_Template, 2, 1, "p", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(281, "div")(282, "span", 151);
    \u0275\u0275text(283, " Allowed Step-Up Methods ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(284, "div", 152);
    \u0275\u0275repeaterCreate(285, AccessProjectDetailComponent_ng_container_0_Conditional_27_For_286_Template, 7, 4, "label", 153, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(287, "div", 154)(288, "label", 155)(289, "span", 156)(290, "input", 157);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_change_290_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.stepUpIncludeReturnUrl.set($event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(291, "span");
    \u0275\u0275text(292, "Redirect back to Test Callback");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(293, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_293_Template, 2, 0, "span", 158)(294, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_294_Template, 2, 1, "button", 159);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(295, "code", 160);
    \u0275\u0275text(296);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(297, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_297_Template, 4, 2, "div", 161);
    \u0275\u0275elementStart(298, "div", 16)(299, "button", 162);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_299_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.createStepUpChallenge());
    });
    \u0275\u0275elementStart(300, "mat-icon", 163);
    \u0275\u0275text(301, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(302);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(303, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_303_Template, 40, 14, "div", 164);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(304, "div", 135)(305, "div", 136)(306, "h3", 137);
    \u0275\u0275text(307, "2. Verify Proof Token");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(308, "span", 138);
    \u0275\u0275text(309, "POST /v3/auth/step-up/verify");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(310, "div")(311, "label", 165);
    \u0275\u0275text(312, " Step-Up Proof JWT (");
    \u0275\u0275elementStart(313, "code", 133);
    \u0275\u0275text(314, "step_up_proof");
    \u0275\u0275elementEnd();
    \u0275\u0275text(315, ") ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(316, "textarea", 166);
    \u0275\u0275listener("ngModelChange", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_textarea_ngModelChange_316_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.stepUpProofTokenInput.set($event);
      return \u0275\u0275resetView(ctx_r0.stepUpVerifyError.set(null));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(317, "label", 167)(318, "input", 157);
    \u0275\u0275listener("change", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_input_change_318_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.stepUpVerifyMatchAction.set($event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(319, "span");
    \u0275\u0275text(320, "Enforce ");
    \u0275\u0275elementStart(321, "code", 133);
    \u0275\u0275text(322, "expectedActionType");
    \u0275\u0275elementEnd();
    \u0275\u0275text(323, " & ");
    \u0275\u0275elementStart(324, "code", 133);
    \u0275\u0275text(325, "expectedActionHash");
    \u0275\u0275elementEnd();
    \u0275\u0275text(326, " match");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(327, "div", 16)(328, "button", 162);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_328_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.verifyStepUpProof());
    });
    \u0275\u0275elementStart(329, "mat-icon", 163);
    \u0275\u0275text(330, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275text(331);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(332, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_332_Template, 2, 1, "div", 161)(333, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_333_Template, 28, 6, "div", 164)(334, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_334_Template, 6, 3, "div");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(335, "div", 41);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_335_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("integrations"));
    });
    \u0275\u0275elementStart(336, "div", 42)(337, "section", 168)(338, "header", 106)(339, "div")(340, "h2", 122);
    \u0275\u0275text(341);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(342, "p", 123);
    \u0275\u0275text(343);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(344, "button", 109);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_344_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.startEditPostLoginRedirect());
    });
    \u0275\u0275elementStart(345, "mat-icon", 110);
    \u0275\u0275text(346);
    \u0275\u0275elementEnd();
    \u0275\u0275text(347);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(348, "div", 139)(349, "div", 169)(350, "span", 170);
    \u0275\u0275text(351);
    \u0275\u0275elementEnd();
    \u0275\u0275template(352, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_352_Template, 10, 5, "form", 171)(353, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_353_Template, 4, 3, "div", 172)(354, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_354_Template, 5, 2, "div", 172);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(355, "div", 169)(356, "span", 170);
    \u0275\u0275text(357);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(358, "div", 136)(359, "span", 173);
    \u0275\u0275text(360);
    \u0275\u0275elementEnd();
    \u0275\u0275template(361, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_361_Template, 3, 0, "button", 174);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(362, "div", 175)(363, "div", 176)(364, "div", 13)(365, "div", 16)(366, "mat-icon", 177);
    \u0275\u0275text(367, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(368, "h3", 137);
    \u0275\u0275text(369);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(370, "span", 178);
    \u0275\u0275text(371);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(372, "p", 123);
    \u0275\u0275text(373);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(374, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_374_Template, 10, 5, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(375, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_375_Template, 2, 5, "div", 179)(376, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_376_Template, 8, 2, "div", 180)(377, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_377_Template, 12, 4, "div", 181)(378, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_378_Template, 3, 2, "div", 182)(379, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_379_Template, 8, 1, "div", 183);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(380, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_380_Template, 1, 1);
    \u0275\u0275elementStart(381, "app-smart-access-developer-kit", 184);
    \u0275\u0275listener("navigateSection", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_app_smart_access_developer_kit_navigateSection_381_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.handleDeveloperKitNavigate($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(382, "div", 41);
    \u0275\u0275listener("beforematch", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_div_beforematch_382_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTab("usage"));
    });
    \u0275\u0275elementStart(383, "div", 42);
    \u0275\u0275template(384, AccessProjectDetailComponent_ng_container_0_Conditional_27_Conditional_384_Template, 51, 34, "section", 68);
    \u0275\u0275elementStart(385, "div", 185)(386, "button", 186);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_386_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openRecords());
    });
    \u0275\u0275elementStart(387, "div")(388, "span", 187);
    \u0275\u0275text(389);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(390, "p", 35);
    \u0275\u0275text(391);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(392, "mat-icon", 188);
    \u0275\u0275text(393, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(394, "button", 186);
    \u0275\u0275listener("click", function AccessProjectDetailComponent_ng_container_0_Conditional_27_Template_button_click_394_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openUsers());
    });
    \u0275\u0275elementStart(395, "div")(396, "span", 187);
    \u0275\u0275text(397);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(398, "p", 35);
    \u0275\u0275text(399);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(400, "mat-icon", 188);
    \u0275\u0275text(401, "arrow_forward");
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
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.list.menuLiveSignIn"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartAccessProjects.detail.previewTitle"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.checklistTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", ready_r78.essentialDone, " / ", ready_r78.essentialTotal, " ", t_r3("smartAccessProjects.detail.readiness.essentialBadge"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.readiness.checklistSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.loginActive() && ((tmp_42_0 = ctx_r0.flow()) == null ? null : tmp_42_0._id) ? 86 : -1);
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
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(154, 167, (tmp_62_0 = (tmp_62_0 = ctx_r0.usageSummary()) == null ? null : tmp_62_0.live == null ? null : tmp_62_0.live.uniqueMau) !== null && tmp_62_0 !== void 0 ? tmp_62_0 : 0), " MAU ");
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
    \u0275\u0275conditional(brand_r74.logo ? 165 : 166);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", brand_r74.textColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.overline"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", brand_r74.titleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.project().name || t_r3("smartAccessProjects.detail.untitled"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.loginActive() ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_75_0 = ctx_r0.flowStatusKey()) ? 174 : 175, tmp_75_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_76_0 = ctx_r0.flow()) == null ? null : tmp_76_0._id) ? 176 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", brand_r74.buttonColor)("color", brand_r74.buttonTextColor);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.editBrand"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.swatchEntries());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(brand_r74.image ? 184 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.channelsTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.channelsSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(login_r75.email && login_r75.emailGateway === "mailgun" ? 193 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.editSection"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(login_r75.email ? 199 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.phone ? 200 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.faceLiveness ? 201 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.allowPasskeys ? 202 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.magicLink ? 203 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.mfaPolicy !== "off" ? 204 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!login_r75.email && !login_r75.phone && !login_r75.faceLiveness && !login_r75.allowPasskeys && !login_r75.magicLink ? 205 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_93_0 = ctx_r0.magicLinkForm()) ? 206 : -1, tmp_93_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_94_0 = ctx_r0.mfaForm()) ? 207 : -1, tmp_94_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showOtpEmailEditor() && ((tmp_95_0 = ctx_r0.flow()) == null ? null : tmp_95_0._id) ? 208 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(login_r75.faceLiveness ? 209 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_97_0 = ctx_r0.previewForm()) ? 210 : -1, tmp_97_0);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", "sa-tab-security")("hidden", ctx_r0.activeTab() !== "security" ? "until-found" : null);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.securityTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.securitySubtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.editSection"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(security_r76.source === "API" ? 225 : security_r76.source === "CSV" ? 226 : security_r76.source === "SMART_ENROLL" ? 227 : 228);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(security_r76.source === "API" && security_r76.apiUrl ? 229 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(security_r76.source === "SMART_ENROLL" ? 230 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_106_0 = ctx_r0.sessionPolicyForm()) ? 231 : -1, tmp_106_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_107_0 = ctx_r0.authProtectionConfig()) ? 232 : -1, tmp_107_0);
    \u0275\u0275advance(27);
    \u0275\u0275conditional(ctx_r0.projectAuthUsers().length > 0 ? 259 : -1);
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
    \u0275\u0275conditional(ctx_r0.stepUpMetadataError() ? 280 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r0.stepUpMethodOptions);
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r0.stepUpIncludeReturnUrl());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.isTestCallbackAuthorized() ? 293 : 294);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.testCallbackUrl(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.stepUpCreateError() ? 297 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.stepUpCreating() || !((tmp_120_0 = ctx_r0.project()) == null ? null : tmp_120_0._id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stepUpCreating() ? "Creating Challenge..." : "Create Step-Up Challenge", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_122_0 = ctx_r0.stepUpChallenge()) ? 303 : -1, tmp_122_0);
    \u0275\u0275advance(13);
    \u0275\u0275property("ngModel", ctx_r0.stepUpProofTokenInput());
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r0.stepUpVerifyMatchAction());
    \u0275\u0275advance(10);
    \u0275\u0275property("disabled", ctx_r0.stepUpVerifying() || !ctx_r0.stepUpProofTokenInput().trim());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.stepUpVerifying() ? "Verifying..." : "Verify Proof Token", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.stepUpVerifyError() ? 332 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_128_0 = ctx_r0.stepUpVerifyResult()) ? 333 : -1, tmp_128_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_129_0 = ctx_r0.stepUpDecodedClaims()) ? 334 : -1, tmp_129_0);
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
    \u0275\u0275conditional(ctx_r0.editingRedirectUrl() ? 352 : integrations_r77.redirectUrl ? 353 : 354);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.setup.whitelist.webhook"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ((tmp_139_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_139_0.webhookUrl) || ((tmp_139_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_139_0.webhookName) || t_r3("smartAccessProjects.detail.noValue"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_140_0 = (tmp_140_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_140_0.webhookUrl) ? 361 : -1, tmp_140_0);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ((tmp_142_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_142_0.webhookId) ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_143_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_143_0.webhookId) ? t_r3("smartAccessProjects.list.active") : t_r3("smartAccessProjects.detail.webhookSigning.notConfigured"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartAccessProjects.detail.webhookSigning.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_145_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_145_0.webhookId) ? 374 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!((tmp_146_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_146_0.webhookId) || ctx_r0.editingWebhookSection() ? 375 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_147_0 = ctx_r0.rotatedWebhookSecret()) ? 376 : -1, tmp_147_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_148_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_148_0.webhookId) || ((tmp_148_0 = ctx_r0.webhookSigningConfig()) == null ? null : tmp_148_0.hasSigningSecret) ? 377 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_149_0 = ctx_r0.webhookTestResult()) ? 378 : -1, tmp_149_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.showWebhookVerifySnippet() ? 379 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_151_0 = ctx_r0.oidcConfig()) ? 380 : -1, tmp_151_0);
    \u0275\u0275advance();
    \u0275\u0275property("project", ctx_r0.project())("projectId", ((tmp_153_0 = ctx_r0.project()) == null ? null : tmp_153_0._id) || "")("flow", ctx_r0.flow())("webhookSigning", ctx_r0.webhookSigningConfig())("oidcConfig", ctx_r0.oidcConfig());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", "sa-tab-usage")("hidden", ctx_r0.activeTab() !== "usage" ? "until-found" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_159_0 = ctx_r0.usageSummary()) ? 384 : -1, tmp_159_0);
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
    \u0275\u0275elementStart(13, "div", 9)(14, "div", 10)(15, "button", 11)(16, "mat-icon", 12);
    \u0275\u0275text(17, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 13)(19, "h1", 14);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, AccessProjectDetailComponent_ng_container_0_Conditional_21_Template, 2, 1, "p", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, AccessProjectDetailComponent_ng_container_0_Conditional_22_Template, 16, 3, "div", 16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "main", 17)(24, "div", 18);
    \u0275\u0275template(25, AccessProjectDetailComponent_ng_container_0_Conditional_25_Template, 2, 0, "div", 19)(26, AccessProjectDetailComponent_ng_container_0_Conditional_26_Template, 2, 1, "div", 20)(27, AccessProjectDetailComponent_ng_container_0_Conditional_27_Template, 402, 174);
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessProjectDetailComponent, selectors: [["smart-access-project-detail"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "px-5", "py-5", "dark:border-zinc-800", "dark:bg-zinc-950", "md:px-8", "md:py-6"], [1, "mx-auto", "max-w-5xl"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-1.5", "text-zinc-400"], ["routerLink", "/smart-access/projects", 1, "cursor-pointer", "text-zinc-600", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "cursor-default", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-4"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", "routerLink", "/smart-access/projects", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-xs", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "min-w-0"], [1, "truncate", "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "mt-0.5", "font-mono", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "flex", "flex-auto", "flex-col", "px-5", "pt-6", "pb-24", "md:px-8", "md:pt-8", "md:pb-24"], [1, "mx-auto", "w-full", "max-w-5xl"], [1, "flex", "justify-center", "py-20"], [1, "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50/90", "p-4", "text-sm", "text-rose-800", "dark:border-rose-900/50", "dark:bg-rose-950/40", "dark:text-rose-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-xs", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"], ["diameter", "40"], [1, "md:sticky", "md:top-0", "md:z-20", "-mx-2", "rounded-2xl", "border", "border-zinc-200/85", "bg-white/95", "px-4", "pt-3.5", "shadow-xs", "backdrop-blur-md", "dark:border-zinc-800", "dark:bg-zinc-900/95", "sm:mx-0", "sm:px-5"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-4", "pb-3"], [1, "flex", "min-w-0", "items-center", "gap-3.5"], [1, "sa-ring-wrap"], ["max", "100", 1, "sa-readiness-ring", 3, "value"], ["aria-hidden", "true", 1, "sa-ring-content"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200/80", "bg-emerald-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/50", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/50", "dark:text-indigo-300"], [1, "text-sm", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white"], [1, "inline-flex", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50", "px-3", "py-1.5", "dark:border-zinc-700", "dark:bg-zinc-950/60"], ["role", "tablist", 1, "sa-workspace-tablist"], ["type", "button", "role", "tab", 1, "sa-workspace-tab", 3, "id"], ["role", "tabpanel", 1, "sa-tabpanel-shell", 3, "beforematch"], [1, "sa-tabpanel-inner"], [1, "grid", "grid-cols-1", "gap-5", "lg:grid-cols-12"], [1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "lg:col-span-5"], [1, "flex", "items-start", "gap-3.5"], [1, "flex", "h-12", "w-12", "shrink-0", "items-center", "justify-center", "overflow-hidden", "rounded-xl", "border", "border-black/10"], ["alt", "", 1, "h-full", "w-full", "object-contain", 3, "src"], [1, "!h-6", "!w-6", 3, "color"], [1, "min-w-0", "flex-1"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-0.5", "truncate", "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-zinc-100", "pt-3", "dark:border-zinc-800"], [1, "flex", "items-center", "gap-1"], [1, "h-5", "w-5", "rounded-full", "border", "border-black/10", 3, "background-color"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], ["mat-stroked-button", "", "type", "button", 1, "!min-h-[30px]", "!rounded-lg", "!px-2.5", "!text-xs", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "mr-1"], ["mat-button", "", "type", "button", 1, "!min-h-[30px]", "!rounded-lg", "!px-2.5", "!text-xs", 3, "click"], [1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "lg:col-span-7"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "flex", "min-w-0", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-2", "dark:border-zinc-800", "dark:bg-zinc-950/70"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-zinc-800", "dark:text-zinc-200"], ["mat-icon-button", "", "type", "button", 1, "!h-8", "!w-8", "shrink-0", 3, "click"], [1, "icon-size-4"], [1, "mt-1", "inline-block", "text-[11px]", "font-medium", "text-emerald-600", "dark:text-emerald-400"], [1, "mt-4", "flex", "flex-wrap", "gap-2"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "mb-5", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "rounded-full", "bg-zinc-100", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "tabular-nums", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "disabled"], [1, "mb-5"], [1, "mb-2.5", "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:text-zinc-300"], [1, "text-xs", "font-medium", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "divide-y", "divide-zinc-100", "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "dark:divide-zinc-800", "dark:border-zinc-800"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "bg-white", "px-4", "py-4", "dark:bg-zinc-900/60"], [1, "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "grid", "grid-cols-1", "gap-3", "md:grid-cols-2"], [1, "flex", "items-start", "justify-between", "gap-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "lg:grid-cols-4"], ["type", "button", 1, "flex", "flex-col", "justify-between", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-4", "text-left", "shadow-xs", "transition", "hover:border-zinc-400", "hover:shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:hover:border-zinc-600", 3, "click"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "text-zinc-500", "dark:text-zinc-400"], [1, "!h-4", "!w-4", "!text-[18px]", "text-zinc-700", "dark:text-zinc-300"], [1, "mt-2", "text-lg", "font-bold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "mt-1", "text-xs", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-3", "text-xs", "font-semibold", "text-zinc-900", "dark:text-zinc-200"], [1, "mt-2", "text-sm", "font-bold", "text-zinc-900", "dark:text-white"], [1, "!h-4", "!w-4", "!text-[18px]", "!leading-none", "text-zinc-700", "dark:text-zinc-300"], [1, "mt-2", "truncate", "text-sm", "font-bold", "text-zinc-900", "dark:text-white"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "shadow-xs", "dark:border-zinc-800"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-6", "p-6", "md:p-8"], [1, "flex", "items-start", "gap-4"], [1, "flex", "h-16", "w-16", "items-center", "justify-center", "overflow-hidden", "rounded-2xl", "border", "border-black/5", "shrink-0"], [1, "!h-7", "!w-7", 3, "color"], [1, "text-xs", "font-semibold", "uppercase", "tracking-widest", "mb-1"], [1, "text-2xl", "font-semibold", "leading-tight"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", 3, "ngClass"], [3, "checked", "disabled"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", "shadow-sm", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/10", 3, "background-color"], [1, "h-24", "w-full", "overflow-hidden", 3, "background-color"], [1, "mb-4", "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "flex-wrap", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "click"], [1, "!h-4", "!w-4"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-blue-200", "bg-blue-50", "px-3", "py-1", "text-xs", "font-medium", "text-blue-700", "dark:border-blue-900", "dark:bg-blue-950/40", "dark:text-blue-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-3", "py-1", "text-xs", "font-medium", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/40", "dark:text-indigo-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-indigo-200", "bg-indigo-50", "px-3", "py-1", "text-xs", "font-medium", "text-indigo-700", "dark:border-indigo-900", "dark:bg-indigo-950/40", "dark:text-indigo-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-3", "py-1", "text-xs", "font-medium", "text-emerald-700", "dark:border-emerald-900", "dark:bg-emerald-950/40", "dark:text-emerald-200"], [1, "text-sm", "text-stone-400", "dark:text-stone-500"], [1, "mt-5", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/50", 3, "formGroup"], [1, "mt-4", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-950/50", 3, "formGroup"], [1, "mt-5"], [1, "mt-5", "grid", "grid-cols-1", "gap-3"], ["id", "auth-preview", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", "overflow-hidden"], ["id", "whitelist", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-teal-200", "bg-teal-50", "px-3", "py-1", "text-xs", "font-medium", "text-teal-700", "dark:border-teal-900", "dark:bg-teal-950/40", "dark:text-teal-200"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-blue-200/80", "bg-blue-50", "px-3", "py-1", "text-xs", "font-medium", "text-blue-700", "dark:border-blue-900/60", "dark:bg-blue-950/40", "dark:text-blue-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1", "text-xs", "font-medium", "text-stone-500", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-400"], [1, "mt-4", "flex", "min-w-0", "items-center", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "mt-3", "text-xs", "text-stone-500", "dark:text-stone-400"], ["id", "sessions", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", 3, "formGroup"], ["id", "step-up-playground", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-indigo-200", "bg-indigo-50", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-indigo-700", "dark:border-indigo-800/70", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "mt-1", "text-xs", "text-stone-600", "dark:text-stone-400"], [1, "font-mono"], [1, "grid", "grid-cols-1", "gap-6", "lg:grid-cols-2"], [1, "space-y-4", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-4", "dark:border-gray-700", "dark:bg-gray-900/60"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "font-mono", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], ["for", "sa-stepup-authuser", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-authuser", "type", "text", "placeholder", "67...", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["for", "sa-stepup-email", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-email", "type", "email", "placeholder", "user@example.com", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["for", "sa-stepup-action-type", 1, "mb-1.5", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "mb-2", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-1", "font-mono", "text-[11px]", "font-medium", "transition", 3, "ngClass"], ["id", "sa-stepup-action-type", "type", "text", "placeholder", "custom_action_type", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["for", "sa-stepup-metadata", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-metadata", "rows", "4", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], [1, "mt-1", "text-xs", "text-rose-700", "dark:text-rose-300"], [1, "mb-1.5", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "grid", "grid-cols-1", "gap-2", "sm:grid-cols-2"], [1, "flex", "cursor-pointer", "items-start", "gap-2", "rounded-lg", "border", "px-2.5", "py-2", "text-xs", "transition", 3, "ngClass"], [1, "rounded-lg", "border", "border-stone-200", "bg-white", "px-3", "py-2.5", "text-xs", "dark:border-gray-700", "dark:bg-gray-950"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "gap-2"], [1, "flex", "items-center", "gap-2", "font-medium", "text-stone-800", "dark:text-stone-200"], ["type", "checkbox", 1, "rounded", "border-stone-300", "text-indigo-600", "focus:ring-indigo-500", 3, "change", "checked"], [1, "rounded-full", "bg-emerald-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/60", "dark:text-emerald-300"], ["type", "button", 1, "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-indigo-800", "transition-colors", "hover:bg-indigo-100", "dark:border-indigo-800", "dark:bg-indigo-950/60", "dark:text-indigo-200", 3, "disabled"], [1, "mt-1", "block", "truncate", "font-mono", "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "rounded-lg", "border", "border-rose-200", "bg-rose-50", "px-3", "py-2", "text-xs", "text-rose-800", "dark:border-rose-800", "dark:bg-rose-950/40", "dark:text-rose-200"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-full", 3, "click", "disabled"], [1, "!h-4", "!w-4", "mr-1"], [1, "space-y-3", "rounded-xl", "border", "border-emerald-200", "bg-emerald-50/70", "p-3.5", "text-xs", "dark:border-emerald-800/70", "dark:bg-emerald-950/30"], ["for", "sa-stepup-proof-input", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-proof-input", "rows", "4", "placeholder", "eyJhbGciOiJFUzI1NiIsInR5cCI6InZlcmlmaWsuc3RlcF91cCtqd3QifQ...", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "font-mono", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], [1, "flex", "cursor-pointer", "items-center", "gap-2", "text-xs", "text-stone-700", "dark:text-stone-300"], ["id", "post-login-redirect", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "flex-col", "gap-1", "rounded-xl", "bg-stone-50", "px-3", "py-2", "dark:bg-gray-900/40"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], ["novalidate", "", 1, "mt-1", "flex", "flex-col", "gap-2"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "truncate", "text-sm", "text-stone-800", "dark:text-stone-100"], ["mat-icon-button", "", "type", "button", 1, "!h-7", "!w-7", "shrink-0"], ["id", "webhooks", 1, "mt-4", "scroll-mt-24", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-4", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "!h-4", "!w-4", "text-primary-600"], [1, "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "mt-3"], [1, "mt-3", "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-3", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "mt-3", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-xl", "bg-white", "px-3", "py-2", "text-xs", "dark:bg-gray-800/80"], [1, "mt-2", "rounded-lg", "px-3", "py-2", "text-xs", 3, "ngClass"], [1, "mt-3", "rounded-xl", "bg-stone-900", "p-3", "text-stone-100"], ["variant", "embedded", 1, "block", "scroll-mt-24", 3, "navigateSection", "project", "projectId", "flow", "webhookSigning", "oidcConfig"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2"], ["type", "button", 1, "flex", "items-center", "justify-between", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-5", "text-left", "shadow-xs", "transition", "hover:border-zinc-400", "hover:shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90", "dark:hover:border-zinc-600", 3, "click"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "text-zinc-400"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!leading-none"], [1, "h-2", "w-2", "rounded-full"], [1, "text-xs", "font-medium", "text-zinc-700", "dark:text-zinc-200"], [3, "change", "checked", "disabled"], ["type", "button", "role", "tab", 1, "sa-workspace-tab", 3, "click", "keydown", "id"], [1, "rounded-full", "bg-indigo-50", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "tabular-nums", "text-indigo-700", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "rounded-full", "bg-zinc-100", "px-1.5", "py-0.5", "text-[10px]", "font-semibold", "tabular-nums", "text-zinc-700", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "!h-6", "!w-6"], [1, "h-5", "w-5", "rounded-full", "border", "border-black/10"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]", "!leading-none", "!text-white", "dark:!text-zinc-900"], [1, "flex", "min-w-0", "flex-1", "items-start", "gap-3"], [1, "mt-0.5", "!h-5", "!w-5", "shrink-0", "!text-[20px]"], [1, "rounded-full", "bg-emerald-50", "border", "border-emerald-200/80", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-emerald-700", "dark:border-emerald-900/60", "dark:bg-emerald-950/60", "dark:text-emerald-300"], ["mat-stroked-button", "", "type", "button", 1, "shrink-0", "!min-h-[36px]", "!rounded-lg", "!px-3.5", "!text-xs", 3, "click", "disabled"], [1, "flex", "min-w-0", "items-start", "gap-2.5"], [1, "mt-0.5", "!h-4", "!w-4", "shrink-0", "!text-[18px]"], [1, "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "rounded-full", "bg-zinc-200/80", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-zinc-600", "dark:bg-zinc-800", "dark:text-zinc-400"], ["mat-button", "", "color", "primary", "type", "button", 1, "shrink-0", "!min-h-[28px]", "!px-2", "!text-xs", 3, "click"], [1, "!h-7", "!w-7"], [1, "h-6", "w-6", "rounded-full", "border", "border-black/10"], [1, "h-24", "w-full", "overflow-hidden"], ["alt", "", 1, "h-full", "w-full", "object-cover", "object-center", 3, "src"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], ["formControlName", "magicLink", "color", "primary"], [1, "mt-4", "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2", "items-center"], [1, "mt-3", "flex", "justify-end"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click", "disabled"], ["appearance", "outline", 1, "w-full"], ["matInput", "", "type", "number", "min", "120", "max", "3600", "formControlName", "magicLinkTtlSeconds"], [1, "flex", "items-center"], ["formControlName", "magicLinkSameBrowser", "color", "primary"], [1, "mb-3"], ["formControlName", "mfaPolicy"], ["value", "off"], ["value", "optional"], ["value", "required"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], [1, "mt-4", "flex", "justify-end"], ["matInput", "", "maxlength", "64", "formControlName", "mfaIssuer", 3, "placeholder"], [3, "closed", "saved", "flowId", "projectName", "branding", "emailTemplates", "emailTemplateDesign", "isTccOtpEmailClient"], [1, "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-3", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "text-sm", "font-bold", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-2", "h-1.5", "w-full", "overflow-hidden", "rounded-full", "bg-zinc-200", "dark:bg-zinc-800"], [1, "h-full", "rounded-full", "transition-all", 3, "ngClass"], [1, "px-6", "pt-6", "pb-4"], [1, "preview-container"], [3, "form", "branding"], [1, "min-w-0", "flex-1", "break-all", "text-xs", "text-stone-700", "dark:text-stone-300"], ["mat-icon-button", "", "type", "button", 3, "click"], ["svgIcon", "mat_outline:content_copy", 1, "icon-size-5"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "number", "min", "60", "max", "86400", "formControlName", "accessTokenTtlSeconds"], ["matInput", "", "type", "number", "min", "300", "max", "2592000", "formControlName", "sessionTtlSeconds"], ["matInput", "", "type", "number", "min", "0", "max", "86400", "formControlName", "idleTimeoutSeconds"], ["matInput", "", "type", "number", "min", "1", "max", "100", "formControlName", "maxActiveSessions"], [1, "mt-4", "flex", "items-center", "justify-between", "rounded-xl", "bg-stone-50", "px-4", "py-3", "dark:bg-gray-900/60"], [1, "text-sm", "font-medium", "text-stone-800", "dark:text-stone-100"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], ["formControlName", "singleSessionOnly"], ["id", "protection", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", 3, "formGroup"], [1, "mb-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "px-4", "py-3", 3, "ngClass"], [1, "flex", "items-center", "gap-2"], [1, "!h-4", "!w-4", 3, "ngClass"], [1, "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", 3, "ngClass"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "disabled"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2", "lg:grid-cols-3"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-2", "text-xs", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "flex-wrap", "items-center", "gap-4", "text-zinc-600", "dark:text-zinc-300"], [1, "tabular-nums", "text-zinc-900", "dark:text-white"], ["mat-stroked-button", "", "type", "button", 1, "!text-xs", "rounded-full", 3, "click"], ["mat-button", "", "type", "button", 1, "!text-xs", 3, "click"], [1, "mt-4"], ["mat-stroked-button", "", "type", "button", 1, "!min-w-0", "!px-3", "rounded-full", "text-xs", 3, "color"], ["mat-flat-button", "", "color", "warn", "type", "button", 1, "rounded-full", 3, "click", "disabled"], ["mat-stroked-button", "", "type", "button", 1, "!min-w-0", "!px-3", "rounded-full", "text-xs", 3, "click", "color"], ["mat-stroked-button", "", "type", "button", 1, "rounded-full", 3, "click", "disabled"], [3, "formControlName"], [3, "value"], [1, "mb-2", "flex", "items-center", "justify-between"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-400"], ["mat-icon-button", "", "type", "button", 1, "!text-stone-300", 3, "click"], ["svgIcon", "mat_outline:content_copy", 1, "icon-size-4"], [1, "overflow-x-auto", "text-[11px]", "leading-relaxed", "font-mono"], [1, "mb-2", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "divide-y", "divide-stone-200", "rounded-xl", "border", "border-stone-200", "dark:divide-gray-700", "dark:border-gray-700"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "px-3", "py-2", "text-xs"], [1, "font-medium", "text-stone-900", "dark:text-white"], [1, "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/50", "dark:text-indigo-300"], [1, "rounded-full", "bg-rose-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-rose-800", "dark:bg-rose-950/60", "dark:text-rose-300"], [1, "text-stone-500", "dark:text-stone-400"], ["mat-stroked-button", "", "type", "button", 1, "!text-xs", "rounded-full", 3, "click", "disabled"], ["for", "sa-stepup-user-select", 1, "mb-1", "block", "text-xs", "font-medium", "text-stone-700", "dark:text-stone-300"], ["id", "sa-stepup-user-select", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-2", "text-xs", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], ["value", ""], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-1", "font-mono", "text-[11px]", "font-medium", "transition", 3, "click", "ngClass"], ["type", "checkbox", 1, "mt-0.5", "rounded", "border-stone-300", "text-indigo-600", "focus:ring-indigo-500", 3, "change", "checked"], [1, "block", "font-semibold"], [1, "block", "text-[11px]", "text-stone-500", "dark:text-stone-400"], ["type", "button", 1, "rounded-full", "border", "border-indigo-200/90", "bg-indigo-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-indigo-800", "transition-colors", "hover:bg-indigo-100", "dark:border-indigo-800", "dark:bg-indigo-950/60", "dark:text-indigo-200", 3, "click", "disabled"], ["type", "button", 1, "mt-2", "rounded-lg", "bg-rose-700", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-white", "hover:bg-rose-800", 3, "disabled"], ["type", "button", 1, "mt-2", "rounded-lg", "bg-rose-700", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-white", "hover:bg-rose-800", 3, "click", "disabled"], [1, "font-semibold", "text-emerald-900", "dark:text-emerald-200"], ["type", "button", 1, "rounded-lg", "border", "border-emerald-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-emerald-800", "hover:bg-emerald-100", "dark:border-emerald-700", "dark:bg-gray-900", "dark:text-emerald-200", "dark:hover:bg-gray-800", 3, "click", "disabled"], [1, "space-y-1.5"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-lg", "bg-white", "px-2.5", "py-1.5", "dark:bg-gray-900"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "block", "truncate", "font-mono", "text-xs", "text-stone-900", "dark:text-stone-100"], ["mat-icon-button", "", "type", "button", "aria-label", "Copy challenge ID", 3, "click"], [1, "!h-4", "!w-4", "!text-sm"], ["mat-icon-button", "", "type", "button", "aria-label", "Copy action hash", 3, "click"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-lg", "bg-white", "px-2.5", "py-1.5", "dark:bg-gray-900"], [1, "text-[11px]", "font-medium", "text-stone-600", "dark:text-stone-400"], [1, "font-mono", "text-[11px]", "text-stone-900", "dark:text-stone-100"], [1, "flex", "flex-wrap", "items-center", "gap-2", "pt-1"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-zinc-900", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "href"], [1, "!h-4", "!w-4", "!text-sm", "!text-white", "dark:!text-zinc-900"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-300", "bg-white", "px-3", "py-1.5", "text-xs", "font-medium", "text-stone-800", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-emerald-600", "px-2.5", "py-0.5", "text-[11px]", "font-semibold", "text-white"], [1, "rounded-full", "bg-sky-100", "px-2", "py-0.5", "font-mono", "text-[11px]", "font-semibold", "text-sky-800", "dark:bg-sky-950/60", "dark:text-sky-200"], [1, "rounded-lg", "bg-white", "px-2.5", "py-1.5", "dark:bg-gray-900"], [1, "font-mono", "font-semibold", "text-stone-900", "dark:text-stone-100"], [1, "mt-0.5", "flex", "flex-wrap", "gap-1"], [1, "rounded", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[11px]", "text-stone-800", "dark:bg-gray-800", "dark:text-stone-200"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "font-semibold", "text-emerald-700", "dark:text-emerald-300"], [1, "font-semibold", "text-rose-700", "dark:text-rose-300"], [1, "mt-0.5", "block", "break-all", "font-mono", "text-[11px]", "text-stone-800", "dark:text-stone-200"], [1, "mb-1", "block", "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "max-h-56", "overflow-auto", "rounded-xl", "border", "border-stone-200", "bg-stone-900", "p-3", "font-mono", "text-[11px]", "leading-relaxed", "text-stone-100", "dark:border-gray-700"], ["novalidate", "", 1, "mt-1", "flex", "flex-col", "gap-2", 3, "ngSubmit"], ["type", "url", "name", "redirectUrlDraft", "placeholder", "https://app.yourapp.com/auth/callback", 1, "w-full", "rounded-lg", "border", "border-stone-300", "bg-white", "px-2.5", "py-1.5", "text-sm", "text-stone-900", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", 3, "ngModelChange", "ngModel"], [1, "text-xs", "text-rose-600", "dark:text-rose-400"], ["mat-flat-button", "", "color", "primary", "type", "submit", 1, "!min-h-[30px]", "!rounded-lg", "!px-3", "!text-xs", 3, "disabled"], ["mat-stroked-button", "", "type", "button", 1, "!min-h-[30px]", "!rounded-lg", "!px-3", "!text-xs", 3, "click"], ["mat-button", "", "type", "button", 1, "!min-h-[30px]", "!text-xs", 3, "click"], ["target", "_blank", "rel", "noopener noreferrer", 1, "min-w-0", "truncate", "text-sm", "text-primary-600", "hover:underline", "dark:text-primary-400", 3, "href"], ["type", "button", 1, "shrink-0", "rounded-lg", "border", "border-stone-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "disabled"], ["type", "button", 1, "shrink-0", "rounded-lg", "border", "border-stone-300", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-700", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", "dark:hover:bg-gray-700", 3, "click", "disabled"], [1, "text-sm", "text-stone-500"], ["mat-icon-button", "", "type", "button", 1, "!h-7", "!w-7", "shrink-0", 3, "click"], [3, "connected", "cancelled", "projectId", "projectName", "flowId", "webhookSigning", "showCancel"], [1, "font-semibold"], [1, "mt-1", "block", "break-all", "font-mono"], [1, "font-semibold", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "font-mono", "text-stone-800", "dark:text-stone-100"], ["target", "_blank", "rel", "noopener noreferrer", 1, "text-xs", "font-medium", "text-stone-500", "underline-offset-2", "hover:text-stone-800", "hover:underline", "dark:text-stone-400", "dark:hover:text-stone-200", 3, "href"], ["id", "oidc", 1, "scroll-mt-24", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-6", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90", 3, "formGroup"], [1, "mb-4", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "flex", "items-center", "justify-between", "rounded-xl", "bg-stone-50", "px-4", "py-3", "dark:bg-gray-900/60"], ["formControlName", "enabled"], ["formControlName", "requirePkce"], [1, "mb-4", "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-3", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-xl", "bg-stone-100", "px-3", "py-2", "dark:bg-gray-800"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-stone-500"], [1, "block", "truncate", "font-mono", "text-xs", "text-stone-800", "dark:text-stone-200"], [1, "flex", "flex-col", "gap-2"], ["matInput", "", "rows", "3", "formControlName", "redirectUrisText", "placeholder", "https://yourapp.com/callback"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-lg", "!text-xs", 3, "click", "disabled"], [1, "text-xs", "font-medium", "text-emerald-700", "dark:text-emerald-300"], [1, "text-xs", "text-stone-600", "dark:text-stone-400"], ["matInput", "", "rows", "3", "formControlName", "postLogoutRedirectUrisText", "placeholder", "https://yourapp.com/"], [1, "rounded-full", "bg-zinc-100", "px-2.5", "py-0.5", "text-[11px]", "font-medium", "tabular-nums", "text-zinc-600", "dark:bg-zinc-800", "dark:text-zinc-300"], [1, "rounded-full", "border", "border-indigo-200/80", "bg-indigo-50", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "text-indigo-700", "dark:border-indigo-900/60", "dark:bg-indigo-950/50", "dark:text-indigo-300"], [1, "flex", "items-center", "gap-2", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-2", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "mb-4", "flex", "items-center", "gap-2.5", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-2.5", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "mb-4", "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-950/60"], [1, "flex", "items-center", "justify-between", "text-xs"], [1, "font-medium", "text-zinc-700", "dark:text-zinc-200"], [1, "font-mono", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "mt-2", "h-2", "w-full", "overflow-hidden", "rounded-full", "bg-zinc-200", "dark:bg-zinc-800"], [1, "h-full", "rounded-full", "bg-zinc-900", "transition-all", "dark:bg-zinc-100"], [1, "grid", "grid-cols-2", "gap-3", "sm:grid-cols-4"], [1, "rounded-xl", "border", "border-zinc-200/80", "bg-zinc-50", "px-3", "py-2.5", "dark:border-zinc-800", "dark:bg-zinc-950/50"], [1, "block", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-0.5", "block", "text-base", "font-bold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "block", "text-base", "font-bold", "tabular-nums", "text-indigo-600", "dark:text-indigo-300"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "text-indigo-600", "dark:text-indigo-400"], [1, "font-medium"]], template: function AccessProjectDetailComponent_Template(rf, ctx) {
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
    ], styles: ['\n\n@property --sa-ring-value { syntax: "<number>"; inherits: true; initial-value: 0; }\n[_nghost-%COMP%] {\n  display: block;\n}\n.sa-ring-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%] {\n  --sa-ring-size: 62px;\n  --sa-ring-thickness: 6px;\n  --sa-ring-track: rgb(228 228 231);\n  --sa-ring-fill: #18181b;\n  --sa-ring-value: 0;\n  width: var(--sa-ring-size);\n  height: var(--sa-ring-size);\n  appearance: none;\n  border-radius: 50%;\n  background: conic-gradient(var(--sa-ring-fill) calc(var(--sa-ring-value) * 1%), var(--sa-ring-track) 0);\n  background-clip: border-area;\n  border: var(--sa-ring-thickness) solid transparent;\n  background-origin: border-box;\n  transition: --sa-ring-value 0s ease-in-out;\n}\n.dark[_nghost-%COMP%]   progress.sa-readiness-ring[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   progress.sa-readiness-ring[_ngcontent-%COMP%] {\n  --sa-ring-track: rgb(39 39 42);\n  --sa-ring-fill: #f4f4f5;\n}\nprogress.sa-readiness-ring[value="100"][_ngcontent-%COMP%] {\n  --sa-ring-fill: #10b981;\n}\n.dark[_nghost-%COMP%]   progress.sa-readiness-ring[value="100"][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   progress.sa-readiness-ring[value="100"][_ngcontent-%COMP%] {\n  --sa-ring-fill: #34d399;\n}\n@media (prefers-reduced-motion: no-preference) {\n  progress.sa-readiness-ring[_ngcontent-%COMP%] {\n    transition-duration: 0.4s;\n  }\n}\n@media (forced-colors: active) {\n  progress.sa-readiness-ring[_ngcontent-%COMP%] {\n    forced-color-adjust: none;\n    --sa-ring-fill: CanvasText;\n    --sa-ring-track: Canvas;\n  }\n}\n@supports not (background-clip: border-area) {\n  progress.sa-readiness-ring[_ngcontent-%COMP%] {\n    mask-image: radial-gradient(transparent calc(50% - var(--sa-ring-thickness)), black calc(50% - var(--sa-ring-thickness) + 0.5px));\n    border: 0;\n  }\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%]::-webkit-progress-bar {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%]::-webkit-progress-value {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring[_ngcontent-%COMP%]::-moz-progress-bar {\n  display: none;\n  background: none;\n}\n.sa-ring-content[_ngcontent-%COMP%] {\n  position: absolute;\n  font-size: 0.78rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: rgb(24, 24, 27);\n}\n.dark[_nghost-%COMP%]   .sa-ring-content[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-ring-content[_ngcontent-%COMP%] {\n  color: rgb(250, 250, 250);\n}\n.sa-workspace-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  gap: 0.25rem;\n  scrollbar-width: none;\n  scroll-snap-type: inline proximity;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tablist[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-workspace-tablist[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(39, 39, 42);\n}\n.sa-workspace-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.sa-workspace-tab[_ngcontent-%COMP%] {\n  position: relative;\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  appearance: none;\n  border: 0;\n  background: transparent;\n  padding: 0.75rem 0.9rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  white-space: nowrap;\n  scroll-snap-align: start;\n  color: rgb(113, 113, 122);\n  cursor: pointer;\n  transition: color 140ms ease;\n}\n.sa-workspace-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(24, 24, 27);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .sa-workspace-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(250, 250, 250);\n}\n.sa-workspace-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(24, 24, 27);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\n.sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(24, 24, 27);\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: rgb(255, 255, 255);\n}\n.sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.5rem 0;\n  border-block-end: 2px solid #18181b;\n}\n.dark[_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%]::after, .dark   [_nghost-%COMP%]   .sa-workspace-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  border-block-end-color: #f4f4f5;\n}\n.sa-tabpanel-shell[_ngcontent-%COMP%] {\n  display: block;\n}\n.sa-tabpanel-shell[hidden=until-found][_ngcontent-%COMP%] {\n  content-visibility: hidden;\n}\n.sa-tabpanel-inner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding-top: 1.5rem;\n}\n.preview-container[_ngcontent-%COMP%] {\n  height: 760px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.preview-container[_ngcontent-%COMP%]   access-sign-in-preview[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  display: block;\n}\n/*# sourceMappingURL=access-project-detail.component.css.map */'] });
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
    <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">

        <!-- \u2500\u2500 Sticky header \u2500\u2500 -->
        <header class="border-b border-zinc-200/80 bg-white px-5 py-5 dark:border-zinc-800 dark:bg-zinc-950 md:px-8 md:py-6">
            <div class="mx-auto max-w-5xl">
                <!-- Breadcrumb -->
                <div class="flex flex-wrap items-center text-xs font-medium leading-none text-zinc-500 dark:text-zinc-400">
                    <a routerLink="/chat" class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">Verifik</a>
                    <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <a routerLink="/smart-access/projects" class="cursor-pointer text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">
                        {{ t('smartAccessProjects.title') }}
                    </a>
                    <mat-icon class="icon-size-4 mx-1.5 text-zinc-400" svgIcon="heroicons_solid:chevron-right"></mat-icon>
                    <span class="cursor-default font-semibold text-zinc-900 dark:text-white">
                        {{ project()?.name || project()?._id || t('smartAccessProjects.detail.untitled') }}
                    </span>
                </div>

                <!-- Title row -->
                <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div class="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            routerLink="/smart-access/projects"
                            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                            [attr.aria-label]="t('smartAccessProjects.backToList')"
                        >
                            <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">arrow_back</mat-icon>
                        </button>
                        <div class="min-w-0">
                            <h1 class="truncate text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">
                                {{ project()?.name || project()?._id }}
                            </h1>
                            @if (project()?._id) {
                                <p class="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">{{ project()!._id }}</p>
                            }
                        </div>
                    </div>
                    @if (project() && !loading()) {
                        <div class="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                (click)="openUsers()"
                                class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">group</mat-icon>
                                <span>{{ t('smartAccessProjects.users.title') }}</span>
                            </button>
                            <button
                                type="button"
                                (click)="openRecords()"
                                class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">fact_check</mat-icon>
                                <span>{{ t('smartAccessProjects.viewRecords') }}</span>
                            </button>
                            <button
                                type="button"
                                (click)="incompleteWizard() ? continueSetup() : openSetup(0)"
                                class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">tune</mat-icon>
                                <span>{{ t(incompleteWizard() ? 'smartAccessProjects.setup.continue_setup' : 'smartAccessProjects.detail.openSetup') }}</span>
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
                    <div class="rounded-2xl border border-rose-200/90 bg-rose-50/90 p-4 text-sm text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                        {{ t(errorKey()!) }}
                    </div>
                } @else if (project()) {
                    @let brand = brandingPreview();
                    @let login = loginPreview();
                    @let security = securityPreview();
                    @let integrations = integrationsPreview();
                    @let ready = readiness();

                    <!-- \u2500\u2500 Sticky Launch Readiness Strip + 5-Tab Bar \u2500\u2500 -->
                    <div class="md:sticky md:top-0 md:z-20 -mx-2 rounded-2xl border border-zinc-200/85 bg-white/95 px-4 pt-3.5 shadow-xs backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 sm:mx-0 sm:px-5">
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
                                            <span class="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px] !leading-none">verified_user</mat-icon>
                                                {{ t('smartAccessProjects.detail.readiness.readyBadge') }}
                                            </span>
                                        } @else {
                                            <span class="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
                                                {{ ready.essentialDone }} / {{ ready.essentialTotal }}
                                            </span>
                                        }
                                        <span class="text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
                                            {{ t(ready.isLaunchReady ? 'smartAccessProjects.detail.readiness.titleReady' : 'smartAccessProjects.detail.readiness.titleIncomplete') }}
                                        </span>
                                    </div>
                                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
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
                                        type="button"
                                        class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                        (click)="handleChecklistAction(nextItem)"
                                    >
                                        <span>{{ t('smartAccessProjects.detail.readiness.nextActionPrefix') }} {{ t(nextItem.titleKey) }}</span>
                                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">arrow_forward</mat-icon>
                                    </button>
                                }
                                @if (flow()?._id) {
                                    <div class="inline-flex items-center gap-2 rounded-xl border border-zinc-200/85 bg-zinc-50 px-3 py-1.5 dark:border-zinc-700 dark:bg-zinc-950/60">
                                        <span
                                            class="h-2 w-2 rounded-full"
                                            [class.bg-emerald-500]="loginActive()"
                                            [class.bg-zinc-400]="!loginActive()"
                                        ></span>
                                        <span class="text-xs font-medium text-zinc-700 dark:text-zinc-200">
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
                                        <span class="rounded-full bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                                            {{ ready.essentialDone }}/{{ ready.essentialTotal }}
                                        </span>
                                    }
                                    @if (tab === 'auth' && activeMethodsCount() > 0) {
                                        <span class="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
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
                                <section class="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 lg:col-span-5">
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
                                            <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.detail.workspace.brandSummaryTitle') }}
                                            </span>
                                            <h2 class="mt-0.5 truncate text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                                {{ project()?.name || t('smartAccessProjects.detail.untitled') }}
                                            </h2>
                                            <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.detail.workspace.brandSummarySubtitle') }}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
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

                                <section class="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 lg:col-span-7">
                                    <div>
                                        <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                            {{ t('smartAccessProjects.detail.liveUrl') }}
                                        </h2>
                                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.liveUrlSubtitle') }}
                                        </p>
                                        <div class="mt-3 flex min-w-0 items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/70">
                                            <code class="min-w-0 flex-1 break-all text-xs text-zinc-800 dark:text-zinc-200">{{ liveUrl() }}</code>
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
                                        <button
                                            type="button"
                                            class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                            (click)="openLive()"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">open_in_new</mat-icon>
                                            <span>{{ t('smartAccessProjects.list.menuLiveSignIn') }}</span>
                                        </button>
                                        <button
                                            type="button"
                                            class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                                            (click)="selectTab('auth')"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px]">visibility</mat-icon>
                                            <span>{{ t('smartAccessProjects.detail.previewTitle') }}</span>
                                        </button>
                                    </div>
                                </section>
                            </div>

                            <!-- Launch Checklist Card -->
                            <section class="rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                                <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div class="flex flex-wrap items-center gap-2">
                                            <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.readiness.checklistTitle') }}
                                            </h2>
                                            <span class="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                                                {{ ready.essentialDone }} / {{ ready.essentialTotal }} {{ t('smartAccessProjects.detail.readiness.essentialBadge') }}
                                            </span>
                                        </div>
                                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.readiness.checklistSubtitle') }}
                                        </p>
                                    </div>
                                    @if (!loginActive() && flow()?._id) {
                                        <button
                                            type="button"
                                            class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                            [disabled]="statusSaving()"
                                            (click)="activateProjectFromChecklist()"
                                        >
                                            <mat-icon class="!h-4 !w-4 !text-[16px] !leading-none !text-white dark:!text-zinc-900">flash_on</mat-icon>
                                            <span>{{ t('smartAccessProjects.detail.readiness.items.activate.cta') }}</span>
                                        </button>
                                    }
                                </header>

                                <!-- Tier 1: Required Launch Essentials -->
                                <div class="mb-5">
                                    <div class="mb-2.5 flex items-center justify-between">
                                        <h3 class="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                                            {{ t('smartAccessProjects.detail.readiness.essentialsHeading') }}
                                        </h3>
                                        <span class="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                                            {{ ready.essentialPct }}%
                                        </span>
                                    </div>
                                    <div class="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200/85 dark:divide-zinc-800 dark:border-zinc-800">
                                        @for (item of ready.essentialItems; track item.id) {
                                            <div class="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-4 dark:bg-zinc-900/60">
                                                <div class="flex min-w-0 flex-1 items-start gap-3">
                                                    <mat-icon
                                                        class="mt-0.5 !h-5 !w-5 shrink-0 !text-[20px]"
                                                        [class.text-emerald-600]="item.completed"
                                                        [class.dark:text-emerald-400]="item.completed"
                                                        [class.text-indigo-500]="!item.completed"
                                                        [class.dark:text-indigo-400]="!item.completed"
                                                    >
                                                        {{ item.completed ? 'check_circle' : 'radio_button_unchecked' }}
                                                    </mat-icon>
                                                    <div class="min-w-0">
                                                        <div class="flex flex-wrap items-center gap-2">
                                                            <span class="text-sm font-semibold text-zinc-900 dark:text-white">
                                                                {{ t(item.titleKey) }}
                                                            </span>
                                                            @if (item.completed) {
                                                                <span class="rounded-full bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                                                                    {{ t('smartAccessProjects.detail.readiness.doneChip') }}
                                                                </span>
                                                            }
                                                        </div>
                                                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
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
                                        <h3 class="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                                            {{ t('smartAccessProjects.detail.readiness.recommendedHeading') }}
                                        </h3>
                                        <span class="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                            {{ ready.recommendedDone }} / {{ ready.recommendedTotal }}
                                        </span>
                                    </div>
                                    <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
                                        @for (item of ready.recommendedItems; track item.id) {
                                            <div class="flex items-start justify-between gap-3 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/50">
                                                <div class="flex min-w-0 items-start gap-2.5">
                                                    <mat-icon
                                                        class="mt-0.5 !h-4 !w-4 shrink-0 !text-[18px]"
                                                        [class.text-emerald-600]="item.completed"
                                                        [class.text-zinc-400]="!item.completed"
                                                    >
                                                        {{ item.completed ? 'check_circle' : 'add_circle_outline' }}
                                                    </mat-icon>
                                                    <div class="min-w-0">
                                                        <div class="flex flex-wrap items-center gap-1.5">
                                                            <span class="text-xs font-semibold text-zinc-900 dark:text-white">
                                                                {{ t(item.titleKey) }}
                                                            </span>
                                                            <span class="rounded-full bg-zinc-200/80 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                                                                {{ t(item.completed ? 'smartAccessProjects.detail.readiness.doneChip' : 'smartAccessProjects.detail.readiness.optionalChip') }}
                                                            </span>
                                                        </div>
                                                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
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
                                    class="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-4 text-left shadow-xs transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.methodsTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] text-zinc-700 dark:text-zinc-300">fingerprint</mat-icon>
                                        </div>
                                        <p class="mt-2 text-lg font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ activeMethodsCount() }}
                                        </p>
                                        <p class="mt-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                            {{ login.livenessMinScorePct }}% / {{ login.searchMinScorePct }}%
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                                        {{ t('smartAccessProjects.detail.workspace.summary.methodsCta') }} \u2192
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    (click)="selectTab('security')"
                                    class="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-4 text-left shadow-xs transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.securityTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] text-zinc-700 dark:text-zinc-300">verified_user</mat-icon>
                                        </div>
                                        <p class="mt-2 text-sm font-bold text-zinc-900 dark:text-white">
                                            {{ t('smartAccessProjects.detail.source_' + security.source) }}
                                        </p>
                                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ t(authProtectionConfig()?.attackMode?.enabled ? 'smartAccessProjects.detail.protection.attackActive' : 'smartAccessProjects.detail.protection.attackStandby') }}
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                                        {{ t('smartAccessProjects.detail.workspace.summary.securityCta') }} \u2192
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    (click)="selectTab('integrations')"
                                    class="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-4 text-left shadow-xs transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.integrationsTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] !leading-none text-zinc-700 dark:text-zinc-300">link</mat-icon>
                                        </div>
                                        <p class="mt-2 truncate text-sm font-bold text-zinc-900 dark:text-white">
                                            {{ webhookSigningConfig()?.webhookName || (integrations.redirectUrl ? 'HTTPS + Webhooks' : t('smartAccessProjects.detail.noValue')) }}
                                        </p>
                                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ oidcConfig()?.enabled ? 'OIDC \xB7 MCP' : 'MCP Ready' }}
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                                        {{ t('smartAccessProjects.detail.workspace.summary.integrationsCta') }} \u2192
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    (click)="selectTab('usage')"
                                    class="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-4 text-left shadow-xs transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
                                >
                                    <div>
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.detail.workspace.summary.usageTitle') }}
                                            </span>
                                            <mat-icon class="!h-4 !w-4 !text-[18px] !leading-none text-zinc-700 dark:text-zinc-300">bar_chart</mat-icon>
                                        </div>
                                        <p class="mt-2 text-lg font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ (usageSummary()?.live?.uniqueMau ?? 0) | number }} MAU
                                        </p>
                                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ usageSummary()?.sandboxMode ? 'SANDBOX' : (usageSummary()?.plan?.name || 'Production') }}
                                        </p>
                                    </div>
                                    <span class="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-200">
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
                            class="overflow-hidden rounded-2xl border border-zinc-200/85 shadow-xs dark:border-zinc-800"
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
                                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                    : 'bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'"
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
                        <section class="rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                            <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                        {{ t('smartAccessProjects.detail.channelsTitle') }}
                                    </h2>
                                    <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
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
                                    <span class="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300">
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">fingerprint</mat-icon>
                                        {{ t('smartAccessProjects.detail.biometrics') }}
                                    </span>
                                }
                                @if (login.allowPasskeys) {
                                    <span class="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300">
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
                                <div class="mt-5 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/50" [formGroup]="mlForm">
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
                                <div class="mt-4 rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/50" [formGroup]="mfForm">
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
                                    <div class="rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-950/50">
                                        <div class="flex items-center justify-between">
                                            <span class="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                                {{ t('smartAccessProjects.detail.livenessScore') }}
                                            </span>
                                            <span class="text-sm font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
                                                {{ login.livenessMinScorePct }}%
                                            </span>
                                        </div>
                                        <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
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
                            <section id="auth-preview" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90 overflow-hidden">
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
                        <section id="whitelist" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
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
                                    <span class="inline-flex items-center gap-1 rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300">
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
                            <section id="sessions" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90" [formGroup]="spForm">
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
                                <section id="protection" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90" [formGroup]="protForm">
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
                                    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950/60">
                                        <div class="flex flex-wrap items-center gap-4 text-zinc-600 dark:text-zinc-300">
                                            <span>
                                                {{ t('smartAccessProjects.detail.protection.blockedDevicesStat') }}:
                                                <strong class="tabular-nums text-zinc-900 dark:text-white">{{ prot.stats?.blockedDevicesCount ?? 0 }}</strong>
                                            </span>
                                            <span>
                                                {{ t('smartAccessProjects.detail.protection.riskEventsStat') }}:
                                                <strong class="tabular-nums text-zinc-900 dark:text-white">{{ prot.stats?.recentRiskEvents24h ?? 0 }}</strong>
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
                                                                    <span class="rounded-full border border-indigo-200/80 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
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
                        <section id="step-up-playground" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                            <header class="mb-5 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-300">
                                            AAL2 Step-Up Sandbox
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
                                                    class="rounded-full border border-indigo-200/90 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-800 transition-colors hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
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
                                                <span class="font-semibold text-emerald-900 dark:text-emerald-200">
                                                    Challenge Created ({{ ch.status | uppercase }})
                                                </span>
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
                                                    class="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                                                >
                                                    <mat-icon class="!h-4 !w-4 !text-sm !text-white dark:!text-zinc-900">open_in_new</mat-icon>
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
                                                <span class="rounded-full bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
                                                    {{ vr.acr || 'aal2' }}
                                                </span>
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
                        <section id="post-login-redirect" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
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
                                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                        : 'bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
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
                                    <div class="mt-3 flex items-center justify-between gap-2 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100">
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
                                <section id="oidc" class="scroll-mt-24 rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90" [formGroup]="oForm">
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
                                        <div class="mb-4 flex items-center justify-between gap-2 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100">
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
                            <section class="rounded-2xl border border-zinc-200/85 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                                <header class="mb-4 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div class="flex items-center gap-2">
                                            <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                                                {{ t('smartAccessProjects.detail.usage.title') }}
                                            </h2>
                                            <span class="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                                                {{ usage.period }}
                                            </span>
                                            @if (usage.sandboxMode) {
                                                <span class="rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
                                                    SANDBOX
                                                </span>
                                            }
                                        </div>
                                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ usage.plan.name }} \xB7 {{ t('smartAccessProjects.detail.usage.subtitle') }}
                                        </p>
                                    </div>
                                    <div class="flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/60">
                                        <span class="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                                            {{ t('smartAccessProjects.detail.usage.sandboxToggle') }}
                                        </span>
                                        <mat-slide-toggle
                                            [checked]="usage.sandboxMode"
                                            [disabled]="sandboxModeBusy()"
                                            (change)="onSandboxModeToggle($event)"
                                        ></mat-slide-toggle>
                                    </div>
                                </header>

                                @if (usage.sandboxMode) {
                                    <div class="mb-4 flex items-center gap-2.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100">
                                        <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 text-indigo-600 dark:text-indigo-400">science</mat-icon>
                                        <span class="font-medium">{{ t('smartAccessProjects.detail.usage.sandboxToggle') }} \xB7 SANDBOX</span>
                                    </div>
                                }

                                <!-- MAU Utilization Bar -->
                                <div class="mb-4 rounded-xl border border-zinc-200/80 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                                    <div class="flex items-center justify-between text-xs">
                                        <span class="font-medium text-zinc-700 dark:text-zinc-200">
                                            {{ t('smartAccessProjects.detail.usage.mauProgress') }}
                                        </span>
                                        <span class="font-mono font-semibold tabular-nums text-zinc-900 dark:text-white">
                                            {{ usage.live.uniqueMau | number }} / {{ usage.plan.mauIncluded | number }} MAU
                                        </span>
                                    </div>
                                    <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                                        <div
                                            class="h-full rounded-full bg-zinc-900 transition-all dark:bg-zinc-100"
                                            [style.width.%]="usage.live.mauUtilizationPct"
                                        ></div>
                                    </div>
                                </div>

                                <!-- Metric Grid -->
                                <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    <div class="rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.usage.returningMau') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ usage.live.returningMau | number }}
                                        </span>
                                    </div>
                                    <div class="rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.usage.totalLogins') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ usage.live.totalLogins | number }}
                                        </span>
                                    </div>
                                    <div class="rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.usage.stepUps') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold tabular-nums text-zinc-900 dark:text-white">
                                            {{ usage.live.stepUpCompleted | number }}
                                        </span>
                                    </div>
                                    <div class="rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/50">
                                        <span class="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.usage.sandboxLogins') }}
                                        </span>
                                        <span class="mt-0.5 block text-base font-bold tabular-nums text-indigo-600 dark:text-indigo-300">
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
                                    class="flex items-center justify-between rounded-2xl border border-zinc-200/85 bg-white p-5 text-left shadow-xs transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
                                >
                                    <div>
                                        <span class="text-sm font-semibold text-zinc-900 dark:text-white">
                                            {{ t('smartAccessProjects.viewRecords') }}
                                        </span>
                                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.workspace.summary.recordsShortcut') }}
                                        </p>
                                    </div>
                                    <mat-icon class="text-zinc-400">arrow_forward</mat-icon>
                                </button>
                                <button
                                    type="button"
                                    (click)="openUsers()"
                                    class="flex items-center justify-between rounded-2xl border border-zinc-200/85 bg-white p-5 text-left shadow-xs transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
                                >
                                    <div>
                                        <span class="text-sm font-semibold text-zinc-900 dark:text-white">
                                            {{ t('smartAccessProjects.users.title') }}
                                        </span>
                                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                            {{ t('smartAccessProjects.detail.workspace.summary.usersShortcut') }}
                                        </p>
                                    </div>
                                    <mat-icon class="text-zinc-400">arrow_forward</mat-icon>
                                </button>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </main>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-access/projects/project-detail/access-project-detail.component.scss */\n@property --sa-ring-value { syntax: "<number>"; inherits: true; initial-value: 0; }\n:host {\n  display: block;\n}\n.sa-ring-wrap {\n  position: relative;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\nprogress.sa-readiness-ring {\n  --sa-ring-size: 62px;\n  --sa-ring-thickness: 6px;\n  --sa-ring-track: rgb(228 228 231);\n  --sa-ring-fill: #18181b;\n  --sa-ring-value: 0;\n  width: var(--sa-ring-size);\n  height: var(--sa-ring-size);\n  appearance: none;\n  border-radius: 50%;\n  background: conic-gradient(var(--sa-ring-fill) calc(var(--sa-ring-value) * 1%), var(--sa-ring-track) 0);\n  background-clip: border-area;\n  border: var(--sa-ring-thickness) solid transparent;\n  background-origin: border-box;\n  transition: --sa-ring-value 0s ease-in-out;\n}\n:host-context(.dark) progress.sa-readiness-ring {\n  --sa-ring-track: rgb(39 39 42);\n  --sa-ring-fill: #f4f4f5;\n}\nprogress.sa-readiness-ring[value="100"] {\n  --sa-ring-fill: #10b981;\n}\n:host-context(.dark) progress.sa-readiness-ring[value="100"] {\n  --sa-ring-fill: #34d399;\n}\n@media (prefers-reduced-motion: no-preference) {\n  progress.sa-readiness-ring {\n    transition-duration: 0.4s;\n  }\n}\n@media (forced-colors: active) {\n  progress.sa-readiness-ring {\n    forced-color-adjust: none;\n    --sa-ring-fill: CanvasText;\n    --sa-ring-track: Canvas;\n  }\n}\n@supports not (background-clip: border-area) {\n  progress.sa-readiness-ring {\n    mask-image: radial-gradient(transparent calc(50% - var(--sa-ring-thickness)), black calc(50% - var(--sa-ring-thickness) + 0.5px));\n    border: 0;\n  }\n}\nprogress.sa-readiness-ring::-webkit-progress-bar {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring::-webkit-progress-value {\n  display: none;\n  background: none;\n}\nprogress.sa-readiness-ring::-moz-progress-bar {\n  display: none;\n  background: none;\n}\n.sa-ring-content {\n  position: absolute;\n  font-size: 0.78rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: rgb(24, 24, 27);\n}\n:host-context(.dark) .sa-ring-content {\n  color: rgb(250, 250, 250);\n}\n.sa-workspace-tablist {\n  display: flex;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  gap: 0.25rem;\n  scrollbar-width: none;\n  scroll-snap-type: inline proximity;\n  border-bottom: 1px solid rgba(228, 228, 231, 0.85);\n}\n:host-context(.dark) .sa-workspace-tablist {\n  border-bottom-color: rgb(39, 39, 42);\n}\n.sa-workspace-tablist::-webkit-scrollbar {\n  display: none;\n}\n.sa-workspace-tab {\n  position: relative;\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  appearance: none;\n  border: 0;\n  background: transparent;\n  padding: 0.75rem 0.9rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  white-space: nowrap;\n  scroll-snap-align: start;\n  color: rgb(113, 113, 122);\n  cursor: pointer;\n  transition: color 140ms ease;\n}\n.sa-workspace-tab:hover {\n  color: rgb(24, 24, 27);\n}\n:host-context(.dark) .sa-workspace-tab {\n  color: rgb(161, 161, 170);\n}\n:host-context(.dark) .sa-workspace-tab:hover {\n  color: rgb(250, 250, 250);\n}\n.sa-workspace-tab:focus-visible {\n  outline: 2px solid rgb(24, 24, 27);\n  outline-offset: -2px;\n  border-radius: 0.5rem;\n}\n.sa-workspace-tab[aria-selected=true] {\n  color: rgb(24, 24, 27);\n}\n:host-context(.dark) .sa-workspace-tab[aria-selected=true] {\n  color: rgb(255, 255, 255);\n}\n.sa-workspace-tab[aria-selected=true]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0.5rem 0;\n  border-block-end: 2px solid #18181b;\n}\n:host-context(.dark) .sa-workspace-tab[aria-selected=true]::after {\n  border-block-end-color: #f4f4f5;\n}\n.sa-tabpanel-shell {\n  display: block;\n}\n.sa-tabpanel-shell[hidden=until-found] {\n  content-visibility: hidden;\n}\n.sa-tabpanel-inner {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n  padding-top: 1.5rem;\n}\n.preview-container {\n  height: 760px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.preview-container access-sign-in-preview {\n  flex: 1;\n  min-height: 0;\n  display: block;\n}\n/*# sourceMappingURL=access-project-detail.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessProjectDetailComponent, { className: "AccessProjectDetailComponent", filePath: "src/app/modules/smart-access/projects/project-detail/access-project-detail.component.ts", lineNumber: 121 });
})();
export {
  AccessProjectDetailComponent
};
//# sourceMappingURL=chunk-CMENQDG7.js.map
