import {
  NewWebhookDialogComponent,
  WebhookStatsBarsComponent
} from "./chunk-HLIZEZHQ.js";
import {
  WebhooksService
} from "./chunk-NSGRC56O.js";
import {
  FuseSplashScreenService
} from "./chunk-RVACQQFN.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-FPQIH32V.js";
import "./chunk-KEGR3TMU.js";
import "./chunk-ISZHKXZG.js";
import {
  HasStaffPermissionDirective
} from "./chunk-SQ3TT54P.js";
import "./chunk-J2FMUI47.js";
import "./chunk-K65S2TGO.js";
import "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import "./chunk-IA6ACO6P.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-UEDUUJ4L.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  MatSnackBar
} from "./chunk-HO2MG2BD.js";
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import {
  MatDialog
} from "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import {
  MatButtonModule
} from "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XSG62WKF.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  NgForOf,
  NgIf,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-QFOMXKRG.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-monitor/webhooks/webhooks-list.component.ts
var _c0 = (a0) => ["/smart-batch", a0];
function WebhooksListComponent_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "mat-progress-spinner", 11);
    \u0275\u0275elementEnd();
  }
}
function WebhooksListComponent_ng_container_0_div_12_article_1_mat_slide_toggle_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-slide-toggle", 36);
    \u0275\u0275twoWayListener("ngModelChange", function WebhooksListComponent_ng_container_0_div_12_article_1_mat_slide_toggle_8_Template_mat_slide_toggle_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const webhook_r3 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(webhook_r3.isActive, $event) || (webhook_r3.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function WebhooksListComponent_ng_container_0_div_12_article_1_mat_slide_toggle_8_Template_mat_slide_toggle_change_0_listener() {
      \u0275\u0275restoreView(_r2);
      const webhook_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.activeWebhook(webhook_r3));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const webhook_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275twoWayProperty("ngModel", webhook_r3.isActive);
  }
}
function WebhooksListComponent_ng_container_0_div_12_article_1_span_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const projectFlow_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", projectFlow_r5.project == null ? null : projectFlow_r5.project.name, " (", projectFlow_r5.type, ") ");
  }
}
function WebhooksListComponent_ng_container_0_div_12_article_1_ng_container_23_a_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 40);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const configId_r6 = ctx.ngIf;
    const config_r7 = \u0275\u0275nextContext().$implicit;
    const t_r8 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, configId_r6));
    \u0275\u0275attribute("aria-label", ctx_r3.batchConfigName(config_r7));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.batchConfigName(config_r7), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r8("webhooks.details.batch_configuration"));
  }
}
function WebhooksListComponent_ng_container_0_div_12_article_1_ng_container_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, WebhooksListComponent_ng_container_0_div_12_article_1_ng_container_23_a_1_Template, 4, 6, "a", 38);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const config_r7 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.batchConfigId(config_r7));
  }
}
function WebhooksListComponent_ng_container_0_div_12_article_1_span_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275element(1, "mat-icon", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r8 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r8("webhooks.list.card.not_related_projects"), " ");
  }
}
function WebhooksListComponent_ng_container_0_div_12_article_1_button_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function WebhooksListComponent_ng_container_0_div_12_article_1_button_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const webhook_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.openNew(webhook_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r8 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r8("webhooks.list.edit"), " ");
  }
}
function WebhooksListComponent_ng_container_0_div_12_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 15)(1, "div", 16)(2, "div", 17)(3, "h2", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 19);
    \u0275\u0275element(6, "span", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, WebhooksListComponent_ng_container_0_div_12_article_1_mat_slide_toggle_8_Template, 1, 1, "mat-slide-toggle", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 22);
    \u0275\u0275element(10, "webhook-stats-bars", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 24)(12, "span", 25);
    \u0275\u0275element(13, "mat-icon", 26);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "code", 27);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 24)(18, "span", 25);
    \u0275\u0275element(19, "mat-icon", 28);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 29);
    \u0275\u0275template(22, WebhooksListComponent_ng_container_0_div_12_article_1_span_22_Template, 2, 2, "span", 30)(23, WebhooksListComponent_ng_container_0_div_12_article_1_ng_container_23_Template, 2, 1, "ng-container", 31)(24, WebhooksListComponent_ng_container_0_div_12_article_1_span_24_Template, 3, 1, "span", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 33)(26, "button", 34);
    \u0275\u0275listener("click", function WebhooksListComponent_ng_container_0_div_12_article_1_Template_button_click_26_listener() {
      const webhook_r3 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.goDetail(webhook_r3));
    });
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, WebhooksListComponent_ng_container_0_div_12_article_1_button_28_Template, 2, 1, "button", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const webhook_r3 = ctx.$implicit;
    const t_r8 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(webhook_r3.name);
    \u0275\u0275advance();
    \u0275\u0275classProp("pill-on", webhook_r3.isActive)("pill-off", !webhook_r3.isActive);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", webhook_r3.isActive ? t_r8("webhooks.list.card.active") : t_r8("webhooks.list.card.disabled"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("hasStaffPermission", "smartMonitorWebhooks.update");
    \u0275\u0275advance(2);
    \u0275\u0275property("statistics", webhook_r3.statisticsByDay)("days", 7);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r8("webhooks.list.card.url"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(webhook_r3.url);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r8("webhooks.list.card.related_projects"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", webhook_r3.projectFlow);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", webhook_r3.batchConfigurations);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.hasLinkedSources(webhook_r3));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r8("webhooks.list.view"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("hasStaffPermission", "smartMonitorWebhooks.update");
  }
}
function WebhooksListComponent_ng_container_0_div_12_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function WebhooksListComponent_ng_container_0_div_12_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.openNew());
    });
    \u0275\u0275elementStart(1, "div", 45)(2, "div", 46);
    \u0275\u0275element(3, "mat-icon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 49);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 50);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 51);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r8 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r8("webhooks.new.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r8("webhooks.new.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r8("webhooks.new.description"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r8("webhooks.new.create"), " ");
  }
}
function WebhooksListComponent_ng_container_0_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275template(1, WebhooksListComponent_ng_container_0_div_12_article_1_Template, 29, 17, "article", 13)(2, WebhooksListComponent_ng_container_0_div_12_button_2_Template, 12, 4, "button", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.webhooks);
    \u0275\u0275advance();
    \u0275\u0275property("hasStaffPermission", "smartMonitorWebhooks.create");
  }
}
function WebhooksListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "header", 3)(4, "div", 4);
    \u0275\u0275element(5, "mat-icon", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h1", 6);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 7);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, WebhooksListComponent_ng_container_0_div_11_Template, 2, 0, "div", 8)(12, WebhooksListComponent_ng_container_0_div_12_Template, 3, 2, "div", 9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r8("webhooks.list.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r8("webhooks.list.subtitle"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.loading);
  }
}
var WebhooksListComponent = class _WebhooksListComponent {
  constructor() {
    this._service = inject(WebhooksService);
    this._splash = inject(FuseSplashScreenService);
    this._cdr = inject(ChangeDetectorRef);
    this._dialog = inject(MatDialog);
    this._router = inject(Router);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this.loading = true;
    this.webhooks = [];
  }
  ngOnInit() {
    this._load();
  }
  _load() {
    this.loading = true;
    this._cdr.markForCheck();
    this._service.get({ eventStatistics: 7 }).subscribe({
      next: (response) => {
        this.webhooks = response.data || [];
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this._cdr.markForCheck();
        this._snack.open(this._transloco.translate("webhooks.messages.request_failed"), void 0, { duration: 3e3 });
      }
    });
  }
  openNew(webhook) {
    this._dialog.open(NewWebhookDialogComponent, {
      data: webhook || null,
      width: "600px",
      maxWidth: "92vw",
      panelClass: "webhook-dialog-panel"
    }).afterClosed().subscribe((result) => {
      if (result?.refreshList === true || result?.deleted === true) {
        this._load();
      }
    });
  }
  activeWebhook(webhook) {
    this._splash.show();
    const t0 = Date.now();
    this._service.activeWebhook(webhook._id, webhook.isActive).subscribe({
      next: (response) => {
        webhook.isActive = response.data.isActive;
        this._closeSplash(t0);
      },
      error: () => this._closeSplash(t0)
    });
  }
  _closeSplash(start) {
    const wait = Math.max(0, 1e3 - (Date.now() - start));
    setTimeout(() => {
      this._splash.hide();
      this._cdr.markForCheck();
    }, wait);
  }
  goDetail(webhook) {
    this._router.navigate(["/smart-monitor/webhooks", webhook._id]);
  }
  hasLinkedSources(webhook) {
    return Boolean(webhook?.projectFlow?.length || webhook?.batchConfigurations?.length);
  }
  batchConfigName(config) {
    if (!config)
      return "";
    if (typeof config === "string")
      return config;
    return config.name || String(config._id || "");
  }
  batchConfigId(config) {
    if (!config)
      return null;
    if (typeof config === "string")
      return config;
    return config._id || null;
  }
  static {
    this.\u0275fac = function WebhooksListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WebhooksListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WebhooksListComponent, selectors: [["webhooks-list"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "page"], [1, "inner"], [1, "hero"], [1, "hero-icon"], ["svgIcon", "heroicons_outline:link"], [1, "title"], [1, "subtitle"], ["class", "state-loading", 4, "ngIf"], ["class", "grid", 4, "ngIf"], [1, "state-loading"], ["diameter", "40", "mode", "indeterminate"], [1, "grid"], ["class", "card", 4, "ngFor", "ngForOf"], ["type", "button", "class", "card card-dashed", 3, "click", 4, "hasStaffPermission"], [1, "card"], [1, "card-top"], [1, "card-heading"], [1, "card-title"], [1, "pill"], [1, "pill-dot"], ["color", "primary", 3, "ngModel", "ngModelChange", "change", 4, "hasStaffPermission"], [1, "chart-box"], [3, "statistics", "days"], [1, "field-block"], [1, "field-label"], ["svgIcon", "heroicons_outline:link", 1, "fld-ic"], [1, "url"], ["svgIcon", "heroicons_outline:folder", 1, "fld-ic"], [1, "chips"], ["class", "chip", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], ["class", "chip-warn", 4, "ngIf"], [1, "card-actions"], ["type", "button", 1, "btn-primary", 3, "click"], ["type", "button", "class", "btn-ghost", 3, "click", 4, "hasStaffPermission"], ["color", "primary", 3, "ngModelChange", "change", "ngModel"], [1, "chip"], ["class", "chip chip-batch", 3, "routerLink", 4, "ngIf"], [1, "chip", "chip-batch", 3, "routerLink"], [1, "chip-kind"], [1, "chip-warn"], ["svgIcon", "heroicons_outline:exclamation-triangle", 1, "chip-ic"], ["type", "button", 1, "btn-ghost", 3, "click"], ["type", "button", 1, "card", "card-dashed", 3, "click"], [1, "add-inner"], [1, "add-icon"], ["svgIcon", "heroicons_outline:plus"], [1, "add-title"], [1, "add-line"], [1, "add-hint"], [1, "btn-primary", "inline"]], template: function WebhooksListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, WebhooksListComponent_ng_container_0_Template, 13, 4, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      NgForOf,
      NgIf,
      FormsModule,
      NgControlStatus,
      NgModel,
      RouterModule,
      RouterLink,
      TranslocoModule,
      TranslocoDirective,
      MatButtonModule,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSlideToggleModule,
      MatSlideToggle,
      WebhookStatsBarsComponent,
      HasStaffPermissionDirective
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.page[_ngcontent-%COMP%] {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner[_ngcontent-%COMP%] {\n  max-width: 72rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n.hero-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.state-loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.1rem;\n  text-align: left;\n  transition: border-color 0.15s ease;\n}\n.card[_ngcontent-%COMP%]:hover {\n  border-color: rgb(209, 213, 219);\n}\n.card-dashed[_ngcontent-%COMP%] {\n  border-style: dashed;\n  cursor: pointer;\n  align-items: stretch;\n  justify-content: center;\n  min-height: 280px;\n  background: rgb(252, 252, 252);\n}\n.card-dashed[_ngcontent-%COMP%]:hover {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.card-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.card-heading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.45rem;\n  min-width: 0;\n}\n.card-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.0625rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  padding: 0.25rem 0.5rem;\n  border-radius: 999px;\n  width: fit-content;\n}\n.pill-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  background: rgb(209, 213, 219);\n}\n.pill-on[_ngcontent-%COMP%] {\n  background: rgb(240, 253, 244);\n  color: rgb(22, 101, 52);\n}\n.pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(34, 197, 94);\n}\n.pill-off[_ngcontent-%COMP%] {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.chart-box[_ngcontent-%COMP%] {\n  border: 1px solid rgb(243, 244, 246);\n  border-radius: 12px;\n  padding: 0.75rem 0.85rem;\n  background: rgb(252, 252, 252);\n}\n.field-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(75, 85, 99);\n}\n.fld-ic[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  color: rgb(156, 163, 175);\n}\n.url[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(55, 65, 81);\n  background: rgb(249, 250, 251);\n  border: 1px solid rgb(243, 244, 246);\n  border-radius: 8px;\n  padding: 0.45rem 0.55rem;\n  word-break: break-all;\n}\n.chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n}\n.chip[_ngcontent-%COMP%] {\n  font-size: 0.6875rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 8px;\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(219, 234, 254);\n}\n.chip-batch[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  background: rgb(238, 242, 255);\n  color: rgb(67, 56, 202);\n  border-color: rgb(199, 210, 254);\n  text-decoration: none;\n  cursor: pointer;\n}\na.chip-batch[_ngcontent-%COMP%]:hover {\n  background: rgb(224, 231, 255);\n  border-color: rgb(165, 180, 252);\n}\n.chip-kind[_ngcontent-%COMP%] {\n  font-weight: 500;\n  opacity: 0.75;\n}\n.chip-warn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 8px;\n  background: rgb(254, 252, 232);\n  color: rgb(161, 98, 7);\n  border: 1px solid rgb(253, 230, 138);\n}\n.chip-ic[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  font-size: 14px;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  margin-top: auto;\n  padding-top: 0.25rem;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  border: none;\n  border-radius: 10px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  padding: 0.55rem 0.75rem;\n  cursor: pointer;\n}\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-primary.inline[_ngcontent-%COMP%] {\n  flex: none;\n  margin-top: 0.5rem;\n}\n.btn-ghost[_ngcontent-%COMP%] {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  background: #fff;\n  color: rgb(37, 99, 235);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  padding: 0.55rem 0.75rem;\n  cursor: pointer;\n}\n.btn-ghost[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.btn-ic[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.add-inner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 1rem;\n}\n.add-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 999px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  margin-bottom: 1rem;\n}\n.add-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  font-size: 28px;\n}\n.add-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.0625rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.add-line[_ngcontent-%COMP%] {\n  margin: 0.35rem 0 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: rgb(55, 65, 81);\n}\n.add-hint[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  max-width: 280px;\n  line-height: 1.45;\n}\n.dark[_nghost-%COMP%]   .page[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .page[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-icon[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.22);\n  border-color: rgba(96, 165, 250, 0.45);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card[_ngcontent-%COMP%]:hover {\n  border-color: rgb(71, 85, 105);\n}\n.dark[_nghost-%COMP%]   .card-dashed[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-dashed[_ngcontent-%COMP%] {\n  background: rgb(24, 34, 53);\n  border-color: rgb(71, 85, 105);\n}\n.dark[_nghost-%COMP%]   .card-dashed[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .card-dashed[_ngcontent-%COMP%]:hover {\n  border-color: rgb(96, 165, 250);\n  background: rgba(37, 99, 235, 0.14);\n}\n.dark[_nghost-%COMP%]   .card-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.18);\n  color: rgb(187, 247, 208);\n}\n.dark[_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-on[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(74, 222, 128);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.14);\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pill-off[_ngcontent-%COMP%]   .pill-dot[_ngcontent-%COMP%] {\n  background: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .chart-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chart-box[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .field-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .fld-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .fld-ic[_ngcontent-%COMP%] {\n  color: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .url[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .url[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n  background: rgb(15, 23, 42);\n  border-color: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chip[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n.dark[_nghost-%COMP%]   .chip-batch[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chip-batch[_ngcontent-%COMP%] {\n  background: rgba(99, 102, 241, 0.2);\n  color: rgb(199, 210, 254);\n  border-color: rgba(165, 180, 252, 0.45);\n}\n.dark[_nghost-%COMP%]   a.chip-batch[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   a.chip-batch[_ngcontent-%COMP%]:hover {\n  background: rgba(99, 102, 241, 0.32);\n  border-color: rgba(165, 180, 252, 0.7);\n}\n.dark[_nghost-%COMP%]   .chip-warn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .chip-warn[_ngcontent-%COMP%] {\n  background: rgba(234, 179, 8, 0.15);\n  color: rgb(253, 224, 71);\n  border-color: rgba(250, 204, 21, 0.4);\n}\n.dark[_nghost-%COMP%]   .btn-ghost[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-ghost[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .btn-ghost[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-ghost[_ngcontent-%COMP%]:hover {\n  background: rgba(148, 163, 184, 0.12);\n}\n.dark[_nghost-%COMP%]   .add-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .add-icon[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.22);\n  border-color: rgba(96, 165, 250, 0.45);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .add-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .add-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .add-line[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .add-line[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .add-hint[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .add-hint[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=webhooks-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WebhooksListComponent, [{
    type: Component,
    args: [{ selector: "webhooks-list", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      TranslocoModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      WebhookStatsBarsComponent,
      HasStaffPermissionDirective
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="page">
        <div class="inner">
            <header class="hero">
                <div class="hero-icon">
                    <mat-icon svgIcon="heroicons_outline:link"></mat-icon>
                </div>
                <div>
                    <h1 class="title">{{ t('webhooks.list.title') }}</h1>
                    <p class="subtitle">{{ t('webhooks.list.subtitle') }}</p>
                </div>
            </header>

            <div *ngIf="loading" class="state-loading">
                <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
            </div>

            <div class="grid" *ngIf="!loading">
                <article class="card" *ngFor="let webhook of webhooks">
                    <div class="card-top">
                        <div class="card-heading">
                            <h2 class="card-title">{{ webhook.name }}</h2>
                            <span
                                class="pill"
                                [class.pill-on]="webhook.isActive"
                                [class.pill-off]="!webhook.isActive"
                            >
                                <span class="pill-dot"></span>
                                {{
                                    webhook.isActive
                                        ? t('webhooks.list.card.active')
                                        : t('webhooks.list.card.disabled')
                                }}
                            </span>
                        </div>
                        <mat-slide-toggle
                            *hasStaffPermission="'smartMonitorWebhooks.update'"
                            [(ngModel)]="webhook.isActive"
                            (change)="activeWebhook(webhook)"
                            color="primary"
                        ></mat-slide-toggle>
                    </div>

                    <div class="chart-box">
                        <webhook-stats-bars
                            [statistics]="webhook.statisticsByDay"
                            [days]="7"
                        ></webhook-stats-bars>
                    </div>

                    <div class="field-block">
                        <span class="field-label">
                            <mat-icon class="fld-ic" svgIcon="heroicons_outline:link"></mat-icon>
                            {{ t('webhooks.list.card.url') }}
                        </span>
                        <code class="url">{{ webhook.url }}</code>
                    </div>

                    <div class="field-block">
                        <span class="field-label">
                            <mat-icon class="fld-ic" svgIcon="heroicons_outline:folder"></mat-icon>
                            {{ t('webhooks.list.card.related_projects') }}
                        </span>
                        <div class="chips">
                            <span class="chip" *ngFor="let projectFlow of webhook.projectFlow">
                                {{ projectFlow.project?.name }} ({{ projectFlow.type }})
                            </span>
                            <ng-container *ngFor="let config of webhook.batchConfigurations">
                                <a
                                    *ngIf="batchConfigId(config) as configId"
                                    class="chip chip-batch"
                                    [routerLink]="['/smart-batch', configId]"
                                    [attr.aria-label]="batchConfigName(config)"
                                >
                                    {{ batchConfigName(config) }}
                                    <span class="chip-kind">{{ t('webhooks.details.batch_configuration') }}</span>
                                </a>
                            </ng-container>
                            <span class="chip-warn" *ngIf="!hasLinkedSources(webhook)">
                                <mat-icon
                                    class="chip-ic"
                                    svgIcon="heroicons_outline:exclamation-triangle"
                                ></mat-icon>
                                {{ t('webhooks.list.card.not_related_projects') }}
                            </span>
                        </div>
                    </div>

                    <div class="card-actions">
                        <button type="button" class="btn-primary" (click)="goDetail(webhook)">
                            {{ t('webhooks.list.view') }}
                        </button>
                        <button *hasStaffPermission="'smartMonitorWebhooks.update'" type="button" class="btn-ghost" (click)="openNew(webhook)">
                            {{ t('webhooks.list.edit') }}
                        </button>
                    </div>
                </article>

                <button *hasStaffPermission="'smartMonitorWebhooks.create'" type="button" class="card card-dashed" (click)="openNew()">
                    <div class="add-inner">
                        <div class="add-icon">
                            <mat-icon svgIcon="heroicons_outline:plus"></mat-icon>
                        </div>
                        <h2 class="add-title">{{ t('webhooks.new.title') }}</h2>
                        <p class="add-line">{{ t('webhooks.new.subtitle') }}</p>
                        <p class="add-hint">{{ t('webhooks.new.description') }}</p>
                        <span class="btn-primary inline">
                            {{ t('webhooks.new.create') }}
                        </span>
                    </div>
                </button>
            </div>
        </div>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-monitor/webhooks/webhooks-list.component.scss */\n:host {\n  display: block;\n}\n.page {\n  min-height: 100%;\n  background: rgb(249, 250, 251);\n}\n.inner {\n  max-width: 72rem;\n  margin: 0 auto;\n  padding: 2rem 1.25rem 3rem;\n}\n.hero {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n.hero-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n}\n.hero-icon mat-icon {\n  width: 26px;\n  height: 26px;\n  font-size: 26px;\n}\n.title {\n  margin: 0;\n  font-size: 1.875rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.subtitle {\n  margin: 0.4rem 0 0;\n  font-size: 1rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.state-loading {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.25rem;\n}\n@media (min-width: 900px) {\n  .grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n.card {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.1rem;\n  text-align: left;\n  transition: border-color 0.15s ease;\n}\n.card:hover {\n  border-color: rgb(209, 213, 219);\n}\n.card-dashed {\n  border-style: dashed;\n  cursor: pointer;\n  align-items: stretch;\n  justify-content: center;\n  min-height: 280px;\n  background: rgb(252, 252, 252);\n}\n.card-dashed:hover {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.card-top {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n.card-heading {\n  display: flex;\n  flex-direction: column;\n  gap: 0.45rem;\n  min-width: 0;\n}\n.card-title {\n  margin: 0;\n  font-size: 1.0625rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  padding: 0.25rem 0.5rem;\n  border-radius: 999px;\n  width: fit-content;\n}\n.pill-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  background: rgb(209, 213, 219);\n}\n.pill-on {\n  background: rgb(240, 253, 244);\n  color: rgb(22, 101, 52);\n}\n.pill-on .pill-dot {\n  background: rgb(34, 197, 94);\n}\n.pill-off {\n  background: rgb(243, 244, 246);\n  color: rgb(75, 85, 99);\n}\n.chart-box {\n  border: 1px solid rgb(243, 244, 246);\n  border-radius: 12px;\n  padding: 0.75rem 0.85rem;\n  background: rgb(252, 252, 252);\n}\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: rgb(75, 85, 99);\n}\n.fld-ic {\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  color: rgb(156, 163, 175);\n}\n.url {\n  font-size: 0.75rem;\n  color: rgb(55, 65, 81);\n  background: rgb(249, 250, 251);\n  border: 1px solid rgb(243, 244, 246);\n  border-radius: 8px;\n  padding: 0.45rem 0.55rem;\n  word-break: break-all;\n}\n.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem;\n}\n.chip {\n  font-size: 0.6875rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 8px;\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(219, 234, 254);\n}\n.chip-batch {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  background: rgb(238, 242, 255);\n  color: rgb(67, 56, 202);\n  border-color: rgb(199, 210, 254);\n  text-decoration: none;\n  cursor: pointer;\n}\na.chip-batch:hover {\n  background: rgb(224, 231, 255);\n  border-color: rgb(165, 180, 252);\n}\n.chip-kind {\n  font-weight: 500;\n  opacity: 0.75;\n}\n.chip-warn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  padding: 0.3rem 0.55rem;\n  border-radius: 8px;\n  background: rgb(254, 252, 232);\n  color: rgb(161, 98, 7);\n  border: 1px solid rgb(253, 230, 138);\n}\n.chip-ic {\n  width: 14px;\n  height: 14px;\n  font-size: 14px;\n}\n.card-actions {\n  display: flex;\n  gap: 0.5rem;\n  margin-top: auto;\n  padding-top: 0.25rem;\n}\n.btn-primary {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  border: none;\n  border-radius: 10px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  padding: 0.55rem 0.75rem;\n  cursor: pointer;\n}\n.btn-primary:hover {\n  background: rgb(29, 78, 216);\n}\n.btn-primary.inline {\n  flex: none;\n  margin-top: 0.5rem;\n}\n.btn-ghost {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  background: #fff;\n  color: rgb(37, 99, 235);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  padding: 0.55rem 0.75rem;\n  cursor: pointer;\n}\n.btn-ghost:hover {\n  background: rgb(249, 250, 251);\n}\n.btn-ic {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.add-inner {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 1rem;\n}\n.add-icon {\n  width: 56px;\n  height: 56px;\n  border-radius: 999px;\n  background: rgb(239, 246, 255);\n  border: 1px solid rgb(219, 234, 254);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgb(37, 99, 235);\n  margin-bottom: 1rem;\n}\n.add-icon mat-icon {\n  width: 28px;\n  height: 28px;\n  font-size: 28px;\n}\n.add-title {\n  margin: 0;\n  font-size: 1.0625rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.add-line {\n  margin: 0.35rem 0 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: rgb(55, 65, 81);\n}\n.add-hint {\n  margin: 0.25rem 0 0;\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n  max-width: 280px;\n  line-height: 1.45;\n}\n:host-context(.dark) .page {\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .hero-icon {\n  background: rgba(37, 99, 235, 0.22);\n  border-color: rgba(96, 165, 250, 0.45);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .subtitle {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .card {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .card:hover {\n  border-color: rgb(71, 85, 105);\n}\n:host-context(.dark) .card-dashed {\n  background: rgb(24, 34, 53);\n  border-color: rgb(71, 85, 105);\n}\n:host-context(.dark) .card-dashed:hover {\n  border-color: rgb(96, 165, 250);\n  background: rgba(37, 99, 235, 0.14);\n}\n:host-context(.dark) .card-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .pill-dot {\n  background: rgb(100, 116, 139);\n}\n:host-context(.dark) .pill-on {\n  background: rgba(34, 197, 94, 0.18);\n  color: rgb(187, 247, 208);\n}\n:host-context(.dark) .pill-on .pill-dot {\n  background: rgb(74, 222, 128);\n}\n:host-context(.dark) .pill-off {\n  background: rgba(148, 163, 184, 0.14);\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .pill-off .pill-dot {\n  background: rgb(148, 163, 184);\n}\n:host-context(.dark) .chart-box {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .field-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .fld-ic {\n  color: rgb(100, 116, 139);\n}\n:host-context(.dark) .url {\n  color: rgb(226, 232, 240);\n  background: rgb(15, 23, 42);\n  border-color: rgb(51, 65, 85);\n}\n:host-context(.dark) .chip {\n  background: rgba(37, 99, 235, 0.2);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n:host-context(.dark) .chip-batch {\n  background: rgba(99, 102, 241, 0.2);\n  color: rgb(199, 210, 254);\n  border-color: rgba(165, 180, 252, 0.45);\n}\n:host-context(.dark) a.chip-batch:hover {\n  background: rgba(99, 102, 241, 0.32);\n  border-color: rgba(165, 180, 252, 0.7);\n}\n:host-context(.dark) .chip-warn {\n  background: rgba(234, 179, 8, 0.15);\n  color: rgb(253, 224, 71);\n  border-color: rgba(250, 204, 21, 0.4);\n}\n:host-context(.dark) .btn-ghost {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .btn-ghost:hover {\n  background: rgba(148, 163, 184, 0.12);\n}\n:host-context(.dark) .add-icon {\n  background: rgba(37, 99, 235, 0.22);\n  border-color: rgba(96, 165, 250, 0.45);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .add-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .add-line {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .add-hint {\n  color: rgb(148, 163, 184);\n}\n/*# sourceMappingURL=webhooks-list.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WebhooksListComponent, { className: "WebhooksListComponent", filePath: "src/app/modules/smart-monitor/webhooks/webhooks-list.component.ts", lineNumber: 37 });
})();
export {
  WebhooksListComponent
};
//# sourceMappingURL=chunk-4G3MUMSM.js.map
