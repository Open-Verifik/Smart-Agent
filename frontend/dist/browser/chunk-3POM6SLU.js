import {
  SmartAccessProjectsService
} from "./chunk-R6ED63XQ.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-4B7MR3VK.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  PatternValidator,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  NgClass,
  catchError,
  computed,
  effect,
  inject,
  input,
  map,
  of,
  output,
  setClassMetadata,
  signal,
  switchMap,
  untracked,
  viewChild,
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
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵviewQuerySignal
} from "./chunk-H6CGBOPK.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/webhook-connect/smart-access-webhook-connect.util.ts
var normalizeWebhookUrl = (raw) => String(raw || "").trim();
var isValidWebhookUrl = (raw) => {
  const clean = normalizeWebhookUrl(raw);
  if (!clean)
    return false;
  try {
    const parsed = new URL(clean);
    return (parsed.protocol === "https:" || parsed.protocol === "http:") && Boolean(parsed.hostname);
  } catch {
    return false;
  }
};
var defaultWebhookLabel = (projectName) => {
  const name = String(projectName || "").trim();
  if (!name)
    return "SmartAccess Auth Webhook";
  const suffix = " \xB7 Auth Webhook";
  const maxBase = Math.max(8, 40 - suffix.length);
  return `${name.slice(0, maxBase)}${suffix}`;
};
var countLinkedFlows = (webhook) => {
  const raw = webhook?.projectFlow;
  if (!Array.isArray(raw) || raw.length === 0)
    return 0;
  const ids = /* @__PURE__ */ new Set();
  for (const item of raw) {
    if (typeof item === "string" && item.trim()) {
      ids.add(item.trim());
    } else if (item && typeof item === "object") {
      const id = String(item._id || "").trim();
      if (id)
        ids.add(id);
    }
  }
  return ids.size;
};
var linkedProjectNames = (webhook) => {
  const raw = webhook?.projectFlow;
  if (!Array.isArray(raw) || raw.length === 0)
    return [];
  const names = /* @__PURE__ */ new Set();
  for (const item of raw) {
    if (!item || typeof item !== "object")
      continue;
    const proj = item.project;
    if (proj && typeof proj === "object" && proj.name) {
      names.add(String(proj.name).trim());
    }
  }
  return [...names];
};
var buildSigningConfigAfterConnect = ({ current, projectFlowId, projectId, webhook, signingSecretPreview }) => ({
  projectFlowId,
  projectId: current?.projectId ?? projectId ?? null,
  webhookId: webhook._id,
  webhookName: webhook.name || current?.webhookName || "",
  webhookUrl: webhook.url || current?.webhookUrl || "",
  webhookActive: webhook.isActive !== false,
  hasSigningSecret: Boolean(signingSecretPreview || current?.hasSigningSecret),
  signingSecretPreview: signingSecretPreview || current?.signingSecretPreview || "",
  subscribedEvents: current?.subscribedEvents ?? [],
  availableEvents: current?.availableEvents ?? []
});

// src/app/modules/smart-access/projects/webhook-connect/smart-access-webhook-connect.component.ts
var _c0 = ["urlInputEl"];
var _c1 = (a0) => ({ count: a0 });
var _forTrack0 = ($index, $item) => $item._id;
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_2_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleCreateSeparate());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.createNewCopy() ? t_r5("smartAccessProjects.developerKit.webhookConnect.editCurrentInstead") : t_r5("smartAccessProjects.developerKit.webhookConnect.createSeparate"), " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 15)(2, "button", 16);
    \u0275\u0275listener("click", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.switchSourceMode("url"));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 16);
    \u0275\u0275listener("click", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.switchSourceMode("existing"));
    });
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_2_Conditional_6_Template, 2, 1, "button", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.sourceMode() === "url" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isUpdateUrlMode() ? t_r5("smartAccessProjects.developerKit.webhookConnect.editCurrentTab") : t_r5("smartAccessProjects.developerKit.webhookConnect.newUrlTab"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.sourceMode() === "existing" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.useExistingTab", \u0275\u0275pureFunction1(5, _c1, ctx_r1.availableWebhooks().length)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sourceMode() === "url" && ((tmp_7_0 = ctx_r1.webhookSigning()) == null ? null : tmp_7_0.webhookId) ? 6 : -1);
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("title", ctx_r1.sharedProjectNamesLabel());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sharedProjectNamesLabel(), " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 30)(2, "mat-icon", 31);
    \u0275\u0275text(3, " info ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 32)(5, "p", 33);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_1_Conditional_7_Template, 2, 2, "p", 34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 35);
    \u0275\u0275listener("click", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_1_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleCreateSeparate());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.sharedWarningTitle", \u0275\u0275pureFunction1(3, _c1, ctx_r1.linkedFlowCount())), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sharedProjectNamesLabel() ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.createSeparate"), " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 36);
    \u0275\u0275listener("click", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.pingUrl());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.pinging());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.pinging() ? t_r5("smartAccessProjects.developerKit.webhookConnect.pinging") : t_r5("smartAccessProjects.developerKit.webhookConnect.pingUrl"), " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ping_r9 = ctx;
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("ngClass", ping_r9.ok ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200" : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ping_r9.ok ? t_r5("smartAccessProjects.developerKit.webhookConnect.pingSuccess") + (ping_r9.statusCode ? " (HTTP " + ping_r9.statusCode + ")" : "") : ping_r9.message || t_r5("smartAccessProjects.developerKit.webhookConnect.pingFailed"), " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275template(1, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_1_Template, 10, 5, "div", 19);
    \u0275\u0275elementStart(2, "div", 5)(3, "div", 20)(4, "label", 21);
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "span", 22);
    \u0275\u0275text(7, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_8_Template, 2, 2, "button", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 24);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 25, 0);
    \u0275\u0275listener("ngModelChange", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onUrlInput($event));
    })("blur", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Template_input_blur_11_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onUrlBlur());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 26)(14, "span", 27);
    \u0275\u0275text(15, "\u274C");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Conditional_18_Template, 2, 2, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 5)(20, "label", 21);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 29);
    \u0275\u0275listener("ngModelChange", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.nameValue.set($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isUpdateUrlMode() && ctx_r1.isSharedLinkedWebhook() ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", ctx_r1.urlInputId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.urlLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.mode() === "full" ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("id", ctx_r1.urlHintId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.urlHint"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("sa-field-invalid", ctx_r1.urlErrorVisible());
    \u0275\u0275property("id", ctx_r1.urlInputId)("ngModel", ctx_r1.urlValue());
    \u0275\u0275attribute("aria-invalid", ctx_r1.urlErrorVisible() ? "true" : "false")("aria-describedby", ctx_r1.urlDescribedBy());
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r1.urlErrorId)("hidden", !ctx_r1.urlErrorVisible());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5("smartAccessProjects.developerKit.webhookConnect.errorAlt"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5("smartAccessProjects.developerKit.webhookConnect.invalidUrl"));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = ctx_r1.pingResult()) ? 18 : -1, tmp_19_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("for", ctx_r1.nameInputId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.nameLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("id", ctx_r1.nameInputId)("ngModel", ctx_r1.nameValue())("placeholder", t_r5("smartAccessProjects.developerKit.webhookConnect.namePlaceholder"));
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_4_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const hook_r11 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", hook_r11._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", hook_r11.name || hook_r11._id, "", hook_r11.url ? " \u2014 " + hook_r11.url : "", "", ctx_r1.hookLinkedCount(hook_r11) > 0 ? " (" + t_r5("smartAccessProjects.developerKit.webhookConnect.linkedCount", \u0275\u0275pureFunction1(4, _c1, ctx_r1.hookLinkedCount(hook_r11))) + ")" : "", " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "label", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "select", 37);
    \u0275\u0275listener("ngModelChange", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_4_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectedWebhookId.set($event));
    });
    \u0275\u0275repeaterCreate(4, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_4_For_5_Template, 2, 6, "option", 38, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("for", ctx_r1.selectInputId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.existingLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("id", ctx_r1.selectInputId)("ngModel", ctx_r1.selectedWebhookId());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.availableWebhooks());
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "mat-checkbox", 39);
    \u0275\u0275listener("ngModelChange", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_5_Template_mat_checkbox_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.generateSecret.set($event));
    });
    \u0275\u0275elementStart(2, "span", 40);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.generateSecret());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.autoGenerateSecret"), " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.openMonitorLink"), " \u2197 ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_6_Conditional_3_Template, 2, 1, "a", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isPermissionError() ? 3 : -1);
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 11);
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function SmartAccessWebhookConnectComponent_ng_container_0_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelled.emit());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.cancel"), " ");
  }
}
function SmartAccessWebhookConnectComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 2);
    \u0275\u0275listener("ngSubmit", function SmartAccessWebhookConnectComponent_ng_container_0_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275template(2, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_2_Template, 7, 7, "div", 3)(3, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_3_Template, 23, 22, "div", 4)(4, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_4_Template, 6, 4, "div", 5)(5, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_5_Template, 4, 2, "div", 6)(6, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_6_Template, 4, 2, "div", 7);
    \u0275\u0275elementStart(7, "div", 8)(8, "div", 9)(9, "button", 10);
    \u0275\u0275template(10, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_10_Template, 1, 0, "mat-spinner", 11);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, SmartAccessWebhookConnectComponent_ng_container_0_Conditional_12_Template, 2, 2, "button", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 13);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "span", 14);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_10_0;
    const t_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.availableWebhooks().length > 0 && ctx_r1.mode() === "full" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.sourceMode() === "url" ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.mode() === "full" && !ctx_r1.hasSigningSecret() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.errorMessage() ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saving() ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.saving() ? t_r5("smartAccessProjects.developerKit.webhookConnect.saving") : ctx_r1.mode() === "wizard" ? t_r5("smartAccessProjects.developerKit.webhookConnect.wizardSubmit") : ctx_r1.isUpdateUrlMode() ? ctx_r1.isSharedLinkedWebhook() ? t_r5("smartAccessProjects.developerKit.webhookConnect.updateSharedSubmit", \u0275\u0275pureFunction1(11, _c1, ctx_r1.linkedFlowCount())) : t_r5("smartAccessProjects.developerKit.webhookConnect.updateSubmit") : ctx_r1.generateSecret() && !ctx_r1.hasSigningSecret() ? t_r5("smartAccessProjects.developerKit.webhookConnect.connectAndSecretSubmit") : t_r5("smartAccessProjects.developerKit.webhookConnect.connectSubmit"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showCancel() ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("href", ((tmp_10_0 = ctx_r1.webhookSigning()) == null ? null : tmp_10_0.webhookId) ? "/smart-monitor/webhooks/" + ((tmp_10_0 = ctx_r1.webhookSigning()) == null ? null : tmp_10_0.webhookId) : "/smart-monitor/webhooks", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5("smartAccessProjects.developerKit.webhookConnect.deliveryLogsLink"), " \u2197 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.statusAnnouncement());
  }
}
var nextInstanceId = 0;
var SmartAccessWebhookConnectComponent = class _SmartAccessWebhookConnectComponent {
  hookLinkedCount(hook) {
    return countLinkedFlows(hook);
  }
  constructor() {
    this._projects = inject(SmartAccessProjectsService);
    this._transloco = inject(TranslocoService);
    this._uid = ++nextInstanceId;
    this.urlInputId = `sa-wh-url-${this._uid}`;
    this.urlHintId = `sa-wh-url-hint-${this._uid}`;
    this.urlErrorId = `sa-wh-url-err-${this._uid}`;
    this.nameInputId = `sa-wh-name-${this._uid}`;
    this.selectInputId = `sa-wh-select-${this._uid}`;
    this.urlInputEl = viewChild("urlInputEl");
    this.projectId = input("");
    this.projectName = input(null);
    this.flowId = input(null);
    this.webhookSigning = input(null);
    this.existingWebhooks = input(null);
    this.mode = input("full");
    this.autoFocusUrl = input(false);
    this.showCancel = input(false);
    this.connected = output();
    this.wizardSelected = output();
    this.cancelled = output();
    this.sourceMode = signal("url");
    this.urlValue = signal("");
    this.nameValue = signal("");
    this.selectedWebhookId = signal("");
    this.generateSecret = signal(true);
    this.createNewCopy = signal(false);
    this.urlTouched = signal(false);
    this.submitted = signal(false);
    this.saving = signal(false);
    this.pinging = signal(false);
    this.pingResult = signal(null);
    this.errorMessage = signal(null);
    this.isPermissionError = signal(false);
    this.statusAnnouncement = signal("");
    this.loadedWebhooks = signal([]);
    this.webhooksLoading = signal(false);
    this.availableWebhooks = computed(() => {
      const provided = this.existingWebhooks();
      return Array.isArray(provided) ? provided : this.loadedWebhooks();
    });
    this.isUpdateUrlMode = computed(() => this.mode() === "full" && Boolean(this.webhookSigning()?.webhookId) && !this.createNewCopy() && this.sourceMode() === "url");
    this.urlValid = computed(() => isValidWebhookUrl(this.urlValue()));
    this.urlErrorVisible = computed(() => this.sourceMode() === "url" && (this.urlTouched() || this.submitted()) && !this.urlValid());
    this.urlDescribedBy = computed(() => this.urlErrorVisible() ? `${this.urlHintId} ${this.urlErrorId}` : this.urlHintId);
    this.selectedExistingOption = computed(() => this.availableWebhooks().find((w) => w._id === this.selectedWebhookId()) ?? null);
    this.linkedWebhookOption = computed(() => {
      const id = this.webhookSigning()?.webhookId;
      if (!id)
        return null;
      return this.availableWebhooks().find((w) => w._id === id) ?? null;
    });
    this.linkedFlowCount = computed(() => countLinkedFlows(this.linkedWebhookOption()));
    this.isSharedLinkedWebhook = computed(() => this.linkedFlowCount() > 1);
    this.sharedProjectNamesLabel = computed(() => linkedProjectNames(this.linkedWebhookOption()).join(", "));
    this.hasSigningSecret = computed(() => Boolean(this.webhookSigning()?.hasSigningSecret));
    effect(() => {
      const signing = this.webhookSigning();
      const projName = this.projectName();
      const creatingSeparate = untracked(() => this.createNewCopy());
      if (!creatingSeparate && signing?.webhookUrl && !untracked(() => this.urlValue())) {
        this.urlValue.set(signing.webhookUrl);
      }
      if (!creatingSeparate && signing?.webhookName && !untracked(() => this.nameValue())) {
        this.nameValue.set(signing.webhookName);
      } else if (!untracked(() => this.nameValue()) && projName) {
        this.nameValue.set(defaultWebhookLabel(projName));
      }
      if (signing?.webhookId && !untracked(() => this.selectedWebhookId())) {
        this.selectedWebhookId.set(signing.webhookId);
      }
    });
    effect(() => {
      if (this.autoFocusUrl() && this.sourceMode() === "url") {
        setTimeout(() => {
          this.urlInputEl()?.nativeElement.focus();
        }, 40);
      }
    });
  }
  ngOnInit() {
    if (!this.nameValue()) {
      this.nameValue.set(defaultWebhookLabel(this.projectName()));
    }
    if (this.existingWebhooks() === null) {
      this.loadWebhooks();
    }
  }
  loadWebhooks() {
    if (this.webhooksLoading())
      return;
    this.webhooksLoading.set(true);
    this._projects.listAccountWebhooks().pipe(catchError(() => of([]))).subscribe((list) => {
      this.loadedWebhooks.set(list);
      this.webhooksLoading.set(false);
      if (!this.selectedWebhookId() && list.length > 0) {
        const currentId = this.webhookSigning()?.webhookId;
        const preferred = currentId && list.find((w) => w._id === currentId) || list[0];
        if (preferred?._id)
          this.selectedWebhookId.set(preferred._id);
      }
    });
  }
  onUrlInput(value) {
    this.urlValue.set(value);
    this.pingResult.set(null);
    this.errorMessage.set(null);
    if (this.urlValid()) {
      this.submitted.set(false);
    }
  }
  onUrlBlur() {
    if (normalizeWebhookUrl(this.urlValue()) || this.submitted()) {
      this.urlTouched.set(true);
    }
  }
  switchSourceMode(next) {
    this.sourceMode.set(next);
    this.errorMessage.set(null);
    this.isPermissionError.set(false);
    this.pingResult.set(null);
    if (next === "existing" && !this.selectedWebhookId() && this.availableWebhooks().length > 0) {
      this.selectedWebhookId.set(this.availableWebhooks()[0]._id);
    }
  }
  toggleCreateSeparate() {
    this.createNewCopy.update((v) => !v);
    this.errorMessage.set(null);
    if (this.createNewCopy()) {
      this.urlValue.set("");
      this.nameValue.set(defaultWebhookLabel(this.projectName()));
      this.urlTouched.set(false);
      this.submitted.set(false);
    } else {
      this.urlValue.set(this.webhookSigning()?.webhookUrl || "");
      this.nameValue.set(this.webhookSigning()?.webhookName || defaultWebhookLabel(this.projectName()));
    }
  }
  pingUrl() {
    this.submitted.set(true);
    this.urlTouched.set(true);
    if (!this.urlValid()) {
      this.urlInputEl()?.nativeElement.focus();
      this._announceError(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.invalidUrl"));
      return;
    }
    const url = normalizeWebhookUrl(this.urlValue());
    this.pinging.set(true);
    this.pingResult.set(null);
    this._projects.testWebhookUrlPreflight(url).subscribe({
      next: (res) => {
        const ok = res?.data?.status === "success";
        this.pingResult.set({
          ok,
          statusCode: res?.data?.statusCode,
          message: res?.data?.message
        });
        this.pinging.set(false);
        this.statusAnnouncement.set(ok ? this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.pingSuccess") : res?.data?.message || this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.pingFailed"));
      },
      error: (err) => {
        this.pingResult.set({
          ok: false,
          message: err?.error?.message || this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.pingFailed")
        });
        this.pinging.set(false);
      }
    });
  }
  submit() {
    if (this.saving())
      return;
    this.errorMessage.set(null);
    this.isPermissionError.set(false);
    if (this.sourceMode() === "existing") {
      this._submitExistingWebhook();
      return;
    }
    this.submitted.set(true);
    this.urlTouched.set(true);
    if (!this.urlValid()) {
      this.urlInputEl()?.nativeElement.focus();
      this._announceError(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.invalidUrl"));
      return;
    }
    const url = normalizeWebhookUrl(this.urlValue());
    const name = (this.nameValue() || defaultWebhookLabel(this.projectName())).trim().slice(0, 40);
    const currentFlowId = this.flowId();
    if (this.mode() === "wizard") {
      this._runWizardCreate(name, url, currentFlowId || void 0);
      return;
    }
    if (!currentFlowId) {
      this.errorMessage.set(this._transloco.translate("smartAccessProjects.setup.api_error"));
      return;
    }
    const linkedId = this.webhookSigning()?.webhookId;
    if (linkedId && !this.createNewCopy()) {
      this._updateLinkedWebhook(currentFlowId, linkedId, name, url);
    } else {
      this._createAndLinkWebhook(currentFlowId, name, url);
    }
  }
  _runWizardCreate(name, url, flowId) {
    this.saving.set(true);
    this._projects.createWebhook({ name, url, flowId }).subscribe({
      next: (res) => {
        const created = res?.data;
        this.saving.set(false);
        if (!created?._id) {
          this.errorMessage.set(this._transloco.translate("smartAccessProjects.setup.api_error"));
          return;
        }
        this.loadedWebhooks.update((list) => [created, ...list.filter((w) => w._id !== created._id)]);
        this.selectedWebhookId.set(created._id);
        this.statusAnnouncement.set(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.connectedToast"));
        this.wizardSelected.emit(created);
      },
      error: (err) => this._handleSaveError(err)
    });
  }
  _createAndLinkWebhook(flowId, name, url) {
    this.saving.set(true);
    const shouldGenerateSecret = this.generateSecret() && !this.hasSigningSecret();
    this._projects.createWebhook({ name, url, flowId }).pipe(switchMap((createRes) => {
      const webhook = createRes?.data;
      if (!webhook?._id) {
        throw new Error("webhook_create_failed");
      }
      return this._projects.linkFlowIntegrations(flowId, { webhook: webhook._id }).pipe(switchMap(() => {
        if (!shouldGenerateSecret) {
          return of({ webhook, rotated: null });
        }
        return this._projects.rotateWebhookSigningSecret(flowId).pipe(map((rotRes) => ({ webhook, rotated: rotRes?.data ?? null })), catchError(() => of({ webhook, rotated: null })));
      }));
    })).subscribe({
      next: ({ webhook, rotated }) => {
        this.loadedWebhooks.update((list) => [webhook, ...list.filter((w) => w._id !== webhook._id)]);
        this.selectedWebhookId.set(webhook._id);
        this.createNewCopy.set(false);
        this._emitConnected(flowId, webhook, rotated?.signingSecret, rotated?.signingSecretPreview);
      },
      error: (err) => this._handleSaveError(err)
    });
  }
  _updateLinkedWebhook(flowId, webhookId, name, url) {
    this.saving.set(true);
    const shouldGenerateSecret = this.generateSecret() && !this.hasSigningSecret();
    this._projects.updateWebhookEndpoint(webhookId, { url, name }).pipe(switchMap((updRes) => {
      const webhook = updRes?.data ?? { _id: webhookId, name, url, isActive: true };
      if (!shouldGenerateSecret) {
        return of({ webhook, rotated: null });
      }
      return this._projects.rotateWebhookSigningSecret(flowId).pipe(map((rotRes) => ({ webhook, rotated: rotRes?.data ?? null })), catchError(() => of({ webhook, rotated: null })));
    })).subscribe({
      next: ({ webhook, rotated }) => {
        this.loadedWebhooks.update((list) => list.map((w) => w._id === webhook._id ? __spreadValues(__spreadValues({}, w), webhook) : w));
        this._emitConnected(flowId, webhook, rotated?.signingSecret, rotated?.signingSecretPreview);
      },
      error: (err) => this._handleSaveError(err)
    });
  }
  _submitExistingWebhook() {
    const option = this.selectedExistingOption();
    if (!option?._id) {
      this.errorMessage.set(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.pickOne"));
      return;
    }
    if (this.mode() === "wizard") {
      this.wizardSelected.emit(option);
      return;
    }
    const flowId = this.flowId();
    if (!flowId) {
      this.errorMessage.set(this._transloco.translate("smartAccessProjects.setup.api_error"));
      return;
    }
    this.saving.set(true);
    const shouldGenerateSecret = this.generateSecret() && !this.hasSigningSecret();
    this._projects.linkFlowIntegrations(flowId, { webhook: option._id }).pipe(switchMap(() => {
      if (!shouldGenerateSecret) {
        return of({ rotated: null });
      }
      return this._projects.rotateWebhookSigningSecret(flowId).pipe(map((rotRes) => ({ rotated: rotRes?.data ?? null })), catchError(() => of({ rotated: null })));
    })).subscribe({
      next: ({ rotated }) => {
        this._emitConnected(flowId, option, rotated?.signingSecret, rotated?.signingSecretPreview);
      },
      error: (err) => this._handleSaveError(err)
    });
  }
  _emitConnected(flowId, webhook, rotatedSecret, signingSecretPreview) {
    this.saving.set(false);
    this.errorMessage.set(null);
    const merged = buildSigningConfigAfterConnect({
      current: this.webhookSigning(),
      projectFlowId: flowId,
      projectId: this.projectId(),
      webhook,
      signingSecretPreview
    });
    this.statusAnnouncement.set(this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.connectedToast"));
    this.connected.emit({
      webhookSigning: merged,
      rotatedSecret: rotatedSecret ?? null,
      webhookId: webhook._id,
      webhookUrl: webhook.url || "",
      webhookName: webhook.name || ""
    });
  }
  _handleSaveError(err) {
    this.saving.set(false);
    const status = err?.status;
    if (status === 403) {
      this.isPermissionError.set(true);
      const msg2 = this._transloco.translate("smartAccessProjects.developerKit.webhookConnect.permissionDenied");
      this.errorMessage.set(msg2);
      this._announceError(msg2);
      return;
    }
    const msg = err?.error?.message || this._transloco.translate("smartAccessProjects.setup.api_error");
    this.errorMessage.set(msg);
    this._announceError(msg);
  }
  _announceError(msg) {
    this.statusAnnouncement.set("");
    setTimeout(() => this.statusAnnouncement.set(msg), 20);
  }
  static {
    this.\u0275fac = function SmartAccessWebhookConnectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartAccessWebhookConnectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartAccessWebhookConnectComponent, selectors: [["app-smart-access-webhook-connect"]], viewQuery: function SmartAccessWebhookConnectComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.urlInputEl, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { projectId: [1, "projectId"], projectName: [1, "projectName"], flowId: [1, "flowId"], webhookSigning: [1, "webhookSigning"], existingWebhooks: [1, "existingWebhooks"], mode: [1, "mode"], autoFocusUrl: [1, "autoFocusUrl"], showCancel: [1, "showCancel"] }, outputs: { connected: "connected", wizardSelected: "wizardSelected", cancelled: "cancelled" }, decls: 1, vars: 0, consts: [["urlInputEl", ""], [4, "transloco"], ["novalidate", "", 1, "sa-wh-form", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-900/70", 3, "ngSubmit"], [1, "mb-3", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "flex", "flex-col", "gap-3"], [1, "sa-wh-field"], [1, "mt-3"], ["role", "alert", 1, "mt-3", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "border-rose-200", "bg-rose-50", "px-3", "py-2", "text-xs", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "mt-3.5", "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["mat-flat-button", "", "color", "primary", "type", "submit", 1, "!rounded-xl", 3, "disabled"], ["diameter", "16", 1, "mr-1.5"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", 3, "disabled"], ["target", "_blank", "rel", "noopener noreferrer", 1, "text-xs", "font-medium", "text-stone-500", "underline-offset-2", "hover:text-stone-800", "hover:underline", "dark:text-stone-400", "dark:hover:text-stone-200", 3, "href"], ["role", "status", 1, "sa-visually-hidden"], [1, "inline-flex", "rounded-xl", "border", "border-zinc-200", "bg-white", "p-0.5", "dark:border-zinc-700", "dark:bg-zinc-950"], ["type", "button", 1, "rounded-lg", "px-2.5", "py-1", "text-xs", "font-semibold", "transition", 3, "click", "ngClass"], ["type", "button", 1, "text-xs", "font-semibold", "text-primary-600", "underline-offset-2", "hover:underline", "dark:text-primary-400"], ["type", "button", 1, "text-xs", "font-semibold", "text-primary-600", "underline-offset-2", "hover:underline", "dark:text-primary-400", 3, "click"], ["role", "status", 1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-3", "py-2.5", "text-xs", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2"], [1, "sa-wh-label", 3, "for"], ["aria-hidden", "true", 1, "text-rose-500"], ["type", "button", 1, "text-xs", "font-semibold", "text-stone-700", "underline-offset-2", "hover:underline", "disabled:opacity-50", "dark:text-stone-300", 3, "disabled"], [1, "sa-wh-hint", 3, "id"], ["name", "webhookUrl", "type", "url", "autocomplete", "url", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "enterkeyhint", "done", "required", "", "pattern", "https?://.+", "placeholder", "https://api.yourapp.com/webhooks/verifik", 1, "sa-wh-input", 3, "ngModelChange", "blur", "id", "ngModel"], [1, "sa-wh-error", 3, "id", "hidden"], ["role", "img"], [1, "mt-1.5", "rounded-lg", "border", "px-2.5", "py-1.5", "text-xs", 3, "ngClass"], ["name", "webhookName", "type", "text", "maxlength", "40", "enterkeyhint", "done", 1, "sa-wh-input", 3, "ngModelChange", "id", "ngModel", "placeholder"], [1, "flex", "min-w-0", "items-start", "gap-2"], ["aria-hidden", "true", 1, "mt-0.5", "!h-4", "!w-4", "shrink-0", "!text-base", "text-indigo-600", "dark:text-indigo-400"], [1, "min-w-0"], [1, "font-semibold"], [1, "mt-0.5", "truncate", "opacity-90", 3, "title"], ["type", "button", 1, "shrink-0", "font-semibold", "underline", "underline-offset-2", "hover:opacity-80", 3, "click"], ["type", "button", 1, "text-xs", "font-semibold", "text-stone-700", "underline-offset-2", "hover:underline", "disabled:opacity-50", "dark:text-stone-300", 3, "click", "disabled"], ["name", "existingWebhookId", 1, "sa-wh-input", 3, "ngModelChange", "id", "ngModel"], [3, "value"], ["name", "generateSecret", "color", "primary", 3, "ngModelChange", "ngModel"], [1, "text-xs", "font-medium", "text-stone-700", "dark:text-stone-200"], ["href", "/smart-monitor/webhooks", "target", "_blank", "rel", "noopener noreferrer", 1, "font-semibold", "underline", "underline-offset-2"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", 3, "click", "disabled"]], template: function SmartAccessWebhookConnectComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartAccessWebhookConnectComponent_ng_container_0_Template, 17, 13, "ng-container", 1);
      }
    }, dependencies: [CommonModule, NgClass, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, PatternValidator, NgModel, NgForm, MatButtonModule, MatButton, MatCheckboxModule, MatCheckbox, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, TranslocoModule, TranslocoDirective], styles: ["\n\n.sa-wh-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.sa-wh-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(24, 24, 27);\n}\n.dark[_nghost-%COMP%]   .sa-wh-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-wh-label[_ngcontent-%COMP%] {\n  color: rgb(244, 244, 245);\n}\n.sa-wh-hint[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: rgb(113, 113, 122);\n}\n.dark[_nghost-%COMP%]   .sa-wh-hint[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-wh-hint[_ngcontent-%COMP%] {\n  color: rgb(161, 161, 170);\n}\n.sa-wh-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 40px;\n  border-radius: 0.65rem;\n  border: 1px solid rgb(228, 228, 231);\n  background: #ffffff;\n  padding: 0.5rem 0.75rem;\n  font-size: 1rem;\n  color: rgb(24, 24, 27);\n  outline: none;\n  transition: border-color 140ms ease, background-color 140ms ease;\n}\n.sa-wh-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid rgb(24, 24, 27);\n  outline-offset: 1px;\n}\n.sa-wh-input[_ngcontent-%COMP%]:is(.sa-field-invalid) {\n  border-color: rgb(225, 29, 72);\n  background: rgb(255, 241, 242);\n}\n.dark[_nghost-%COMP%]   .sa-wh-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-wh-input[_ngcontent-%COMP%] {\n  border-color: rgb(63, 63, 70);\n  background: rgb(9, 9, 11);\n  color: rgb(250, 250, 250);\n}\n.dark[_nghost-%COMP%]   .sa-wh-input[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .sa-wh-input[_ngcontent-%COMP%]:focus-visible {\n  outline-color: rgb(244, 244, 245);\n}\n.dark[_nghost-%COMP%]   .sa-wh-input[_ngcontent-%COMP%]:is(.sa-field-invalid), .dark   [_nghost-%COMP%]   .sa-wh-input[_ngcontent-%COMP%]:is(.sa-field-invalid) {\n  border-color: rgb(251, 113, 133);\n  background: rgba(136, 19, 55, 0.35);\n}\n.sa-wh-error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: rgb(185, 28, 28);\n}\n.sa-wh-error[hidden][_ngcontent-%COMP%] {\n  display: none;\n}\n.dark[_nghost-%COMP%]   .sa-wh-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sa-wh-error[_ngcontent-%COMP%] {\n  color: rgb(252, 165, 165);\n}\n.sa-visually-hidden[_ngcontent-%COMP%]:where(:not(:focus-within, :active)) {\n  position: absolute !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: -1px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  white-space: nowrap !important;\n}\n/*# sourceMappingURL=smart-access-webhook-connect.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartAccessWebhookConnectComponent, [{
    type: Component,
    args: [{ selector: "app-smart-access-webhook-connect", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatCheckboxModule,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <form
        class="sa-wh-form rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
        (ngSubmit)="submit()"
        novalidate
    >
        @if (availableWebhooks().length > 0 && mode() === 'full') {
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div class="inline-flex rounded-xl border border-zinc-200 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-950">
                    <button
                        type="button"
                        class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                        [ngClass]="
                            sourceMode() === 'url'
                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                        "
                        (click)="switchSourceMode('url')"
                    >
                        {{
                            isUpdateUrlMode()
                                ? t('smartAccessProjects.developerKit.webhookConnect.editCurrentTab')
                                : t('smartAccessProjects.developerKit.webhookConnect.newUrlTab')
                        }}
                    </button>
                    <button
                        type="button"
                        class="rounded-lg px-2.5 py-1 text-xs font-semibold transition"
                        [ngClass]="
                            sourceMode() === 'existing'
                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                        "
                        (click)="switchSourceMode('existing')"
                    >
                        {{
                            t('smartAccessProjects.developerKit.webhookConnect.useExistingTab', {
                                count: availableWebhooks().length
                            })
                        }}
                    </button>
                </div>

                @if (sourceMode() === 'url' && webhookSigning()?.webhookId) {
                    <button
                        type="button"
                        class="text-xs font-semibold text-primary-600 underline-offset-2 hover:underline dark:text-primary-400"
                        (click)="toggleCreateSeparate()"
                    >
                        {{
                            createNewCopy()
                                ? t('smartAccessProjects.developerKit.webhookConnect.editCurrentInstead')
                                : t('smartAccessProjects.developerKit.webhookConnect.createSeparate')
                        }}
                    </button>
                }
            </div>
        }

        @if (sourceMode() === 'url') {
            <div class="flex flex-col gap-3">
                @if (isUpdateUrlMode() && isSharedLinkedWebhook()) {
                    <div
                        role="status"
                        class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-3 py-2.5 text-xs text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"
                    >
                        <div class="flex min-w-0 items-start gap-2">
                            <mat-icon aria-hidden="true" class="mt-0.5 !h-4 !w-4 shrink-0 !text-base text-indigo-600 dark:text-indigo-400">
                                info
                            </mat-icon>
                            <div class="min-w-0">
                                <p class="font-semibold">
                                    {{
                                        t('smartAccessProjects.developerKit.webhookConnect.sharedWarningTitle', {
                                            count: linkedFlowCount()
                                        })
                                    }}
                                </p>
                                @if (sharedProjectNamesLabel()) {
                                    <p class="mt-0.5 truncate opacity-90" [title]="sharedProjectNamesLabel()">
                                        {{ sharedProjectNamesLabel() }}
                                    </p>
                                }
                            </div>
                        </div>
                        <button
                            type="button"
                            class="shrink-0 font-semibold underline underline-offset-2 hover:opacity-80"
                            (click)="toggleCreateSeparate()"
                        >
                            {{ t('smartAccessProjects.developerKit.webhookConnect.createSeparate') }}
                        </button>
                    </div>
                }
                <div class="sa-wh-field">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <label [for]="urlInputId" class="sa-wh-label">
                            {{ t('smartAccessProjects.developerKit.webhookConnect.urlLabel') }}
                            <span aria-hidden="true" class="text-rose-500">*</span>
                        </label>
                        @if (mode() === 'full') {
                            <button
                                type="button"
                                class="text-xs font-semibold text-stone-700 underline-offset-2 hover:underline disabled:opacity-50 dark:text-stone-300"
                                [disabled]="pinging()"
                                (click)="pingUrl()"
                            >
                                {{
                                    pinging()
                                        ? t('smartAccessProjects.developerKit.webhookConnect.pinging')
                                        : t('smartAccessProjects.developerKit.webhookConnect.pingUrl')
                                }}
                            </button>
                        }
                    </div>
                    <span [id]="urlHintId" class="sa-wh-hint">
                        {{ t('smartAccessProjects.developerKit.webhookConnect.urlHint') }}
                    </span>
                    <input
                        #urlInputEl
                        [id]="urlInputId"
                        name="webhookUrl"
                        type="url"
                        autocomplete="url"
                        autocorrect="off"
                        autocapitalize="none"
                        spellcheck="false"
                        enterkeyhint="done"
                        required
                        pattern="https?://.+"
                        placeholder="https://api.yourapp.com/webhooks/verifik"
                        [ngModel]="urlValue()"
                        (ngModelChange)="onUrlInput($event)"
                        (blur)="onUrlBlur()"
                        [attr.aria-invalid]="urlErrorVisible() ? 'true' : 'false'"
                        [attr.aria-describedby]="urlDescribedBy()"
                        [class.sa-field-invalid]="urlErrorVisible()"
                        class="sa-wh-input"
                    />
                    <div [id]="urlErrorId" class="sa-wh-error" [hidden]="!urlErrorVisible()">
                        <span role="img" [attr.aria-label]="t('smartAccessProjects.developerKit.webhookConnect.errorAlt')">\u274C</span>
                        <span>{{ t('smartAccessProjects.developerKit.webhookConnect.invalidUrl') }}</span>
                    </div>

                    @if (pingResult(); as ping) {
                        <div
                            class="mt-1.5 rounded-lg border px-2.5 py-1.5 text-xs"
                            [ngClass]="
                                ping.ok
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                                    : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
                            "
                        >
                            {{
                                ping.ok
                                    ? t('smartAccessProjects.developerKit.webhookConnect.pingSuccess') +
                                      (ping.statusCode ? ' (HTTP ' + ping.statusCode + ')' : '')
                                    : ping.message || t('smartAccessProjects.developerKit.webhookConnect.pingFailed')
                            }}
                        </div>
                    }
                </div>

                <div class="sa-wh-field">
                    <label [for]="nameInputId" class="sa-wh-label">
                        {{ t('smartAccessProjects.developerKit.webhookConnect.nameLabel') }}
                    </label>
                    <input
                        [id]="nameInputId"
                        name="webhookName"
                        type="text"
                        maxlength="40"
                        enterkeyhint="done"
                        [ngModel]="nameValue()"
                        (ngModelChange)="nameValue.set($event)"
                        [placeholder]="t('smartAccessProjects.developerKit.webhookConnect.namePlaceholder')"
                        class="sa-wh-input"
                    />
                </div>
            </div>
        } @else {
            <div class="sa-wh-field">
                <label [for]="selectInputId" class="sa-wh-label">
                    {{ t('smartAccessProjects.developerKit.webhookConnect.existingLabel') }}
                </label>
                <select
                    [id]="selectInputId"
                    name="existingWebhookId"
                    [ngModel]="selectedWebhookId()"
                    (ngModelChange)="selectedWebhookId.set($event)"
                    class="sa-wh-input"
                >
                    @for (hook of availableWebhooks(); track hook._id) {
                        <option [value]="hook._id">
                            {{ hook.name || hook._id }}{{ hook.url ? ' \u2014 ' + hook.url : '' }}{{
                                hookLinkedCount(hook) > 0
                                    ? ' (' +
                                      t('smartAccessProjects.developerKit.webhookConnect.linkedCount', {
                                          count: hookLinkedCount(hook)
                                      }) +
                                      ')'
                                    : ''
                            }}
                        </option>
                    }
                </select>
            </div>
        }

        @if (mode() === 'full' && !hasSigningSecret()) {
            <div class="mt-3">
                <mat-checkbox
                    name="generateSecret"
                    [ngModel]="generateSecret()"
                    (ngModelChange)="generateSecret.set($event)"
                    color="primary"
                >
                    <span class="text-xs font-medium text-stone-700 dark:text-stone-200">
                        {{ t('smartAccessProjects.developerKit.webhookConnect.autoGenerateSecret') }}
                    </span>
                </mat-checkbox>
            </div>
        }

        @if (errorMessage()) {
            <div
                role="alert"
                class="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
            >
                <span>{{ errorMessage() }}</span>
                @if (isPermissionError()) {
                    <a
                        href="/smart-monitor/webhooks"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="font-semibold underline underline-offset-2"
                    >
                        {{ t('smartAccessProjects.developerKit.webhookConnect.openMonitorLink') }} \u2197
                    </a>
                }
            </div>
        }

        <div class="mt-3.5 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
                <button mat-flat-button color="primary" type="submit" class="!rounded-xl" [disabled]="saving()">
                    @if (saving()) {
                        <mat-spinner class="mr-1.5" diameter="16"></mat-spinner>
                    }
                    {{
                        saving()
                            ? t('smartAccessProjects.developerKit.webhookConnect.saving')
                            : mode() === 'wizard'
                              ? t('smartAccessProjects.developerKit.webhookConnect.wizardSubmit')
                              : isUpdateUrlMode()
                                ? isSharedLinkedWebhook()
                                  ? t('smartAccessProjects.developerKit.webhookConnect.updateSharedSubmit', {
                                        count: linkedFlowCount()
                                    })
                                  : t('smartAccessProjects.developerKit.webhookConnect.updateSubmit')
                                : generateSecret() && !hasSigningSecret()
                                  ? t('smartAccessProjects.developerKit.webhookConnect.connectAndSecretSubmit')
                                  : t('smartAccessProjects.developerKit.webhookConnect.connectSubmit')
                    }}
                </button>

                @if (showCancel()) {
                    <button mat-stroked-button type="button" class="!rounded-xl" [disabled]="saving()" (click)="cancelled.emit()">
                        {{ t('smartAccessProjects.developerKit.webhookConnect.cancel') }}
                    </button>
                }
            </div>

            <a
                [href]="webhookSigning()?.webhookId ? '/smart-monitor/webhooks/' + webhookSigning()?.webhookId : '/smart-monitor/webhooks'"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-medium text-stone-500 underline-offset-2 hover:text-stone-800 hover:underline dark:text-stone-400 dark:hover:text-stone-200"
            >
                {{ t('smartAccessProjects.developerKit.webhookConnect.deliveryLogsLink') }} \u2197
            </a>
        </div>

        <span role="status" class="sa-visually-hidden">{{ statusAnnouncement() }}</span>
    </form>
</ng-container>
`, styles: ["/* src/app/modules/smart-access/projects/webhook-connect/smart-access-webhook-connect.component.scss */\n.sa-wh-field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.sa-wh-label {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(24, 24, 27);\n}\n:host-context(.dark) .sa-wh-label {\n  color: rgb(244, 244, 245);\n}\n.sa-wh-hint {\n  font-size: 0.72rem;\n  color: rgb(113, 113, 122);\n}\n:host-context(.dark) .sa-wh-hint {\n  color: rgb(161, 161, 170);\n}\n.sa-wh-input {\n  width: 100%;\n  min-height: 40px;\n  border-radius: 0.65rem;\n  border: 1px solid rgb(228, 228, 231);\n  background: #ffffff;\n  padding: 0.5rem 0.75rem;\n  font-size: 1rem;\n  color: rgb(24, 24, 27);\n  outline: none;\n  transition: border-color 140ms ease, background-color 140ms ease;\n}\n.sa-wh-input:focus-visible {\n  outline: 2px solid rgb(24, 24, 27);\n  outline-offset: 1px;\n}\n.sa-wh-input:is(.sa-field-invalid) {\n  border-color: rgb(225, 29, 72);\n  background: rgb(255, 241, 242);\n}\n:host-context(.dark) .sa-wh-input {\n  border-color: rgb(63, 63, 70);\n  background: rgb(9, 9, 11);\n  color: rgb(250, 250, 250);\n}\n:host-context(.dark) .sa-wh-input:focus-visible {\n  outline-color: rgb(244, 244, 245);\n}\n:host-context(.dark) .sa-wh-input:is(.sa-field-invalid) {\n  border-color: rgb(251, 113, 133);\n  background: rgba(136, 19, 55, 0.35);\n}\n.sa-wh-error {\n  display: flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: rgb(185, 28, 28);\n}\n.sa-wh-error[hidden] {\n  display: none;\n}\n:host-context(.dark) .sa-wh-error {\n  color: rgb(252, 165, 165);\n}\n.sa-visually-hidden:where(:not(:focus-within, :active)) {\n  position: absolute !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: -1px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  white-space: nowrap !important;\n}\n/*# sourceMappingURL=smart-access-webhook-connect.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartAccessWebhookConnectComponent, { className: "SmartAccessWebhookConnectComponent", filePath: "src/app/modules/smart-access/projects/webhook-connect/smart-access-webhook-connect.component.ts", lineNumber: 56 });
})();

export {
  isValidWebhookUrl,
  SmartAccessWebhookConnectComponent
};
//# sourceMappingURL=chunk-3POM6SLU.js.map
