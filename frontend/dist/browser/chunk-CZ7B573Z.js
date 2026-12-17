import {
  NewWebhookDialogComponent,
  WebhookStatsBarsComponent
} from "./chunk-NF5VYBHE.js";
import {
  VerifikDocsLinkComponent
} from "./chunk-4UDVPEZS.js";
import {
  WebhookEventsComponent
} from "./chunk-TLMN5JMP.js";
import {
  WEBHOOK_SAMPLE_EVENT_TYPES,
  WebhooksService
} from "./chunk-K2ZLL57E.js";
import "./chunk-WXSXM7LL.js";
import {
  Clipboard,
  ClipboardModule
} from "./chunk-B7ZHSHY5.js";
import {
  FuseSplashScreenService
} from "./chunk-E4XWFVN5.js";
import {
  FuseConfirmationService
} from "./chunk-VR5FNOLN.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-PVNAGTAY.js";
import "./chunk-DCUT7NRX.js";
import "./chunk-7PU5MXA7.js";
import "./chunk-KEYNDOVH.js";
import "./chunk-MTXLDCTH.js";
import "./chunk-PMNUIYE2.js";
import "./chunk-PZPRJNYO.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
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
  MatSnackBar
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef
} from "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DecimalPipe,
  Inject,
  NgForOf,
  NgIf,
  Subject,
  debounceTime,
  distinctUntilChanged,
  inject,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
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
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-monitor/webhooks/dialogs/link-project-dialog.component.ts
function LinkProjectDialogComponent_ng_container_0_button_13_img_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 27);
    \u0275\u0275listener("error", function LinkProjectDialogComponent_ng_container_0_button_13_img_3_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.target.style.display = "none");
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const project_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", project_r4.project == null ? null : project_r4.project.branding == null ? null : project_r4.project.branding.logo, \u0275\u0275sanitizeUrl);
  }
}
function LinkProjectDialogComponent_ng_container_0_button_13_mat_icon_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 28);
  }
}
function LinkProjectDialogComponent_ng_container_0_button_13_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const project_r4 = \u0275\u0275nextContext().$implicit;
    const t_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", t_r6("webhooks.details.replaces"), ": ", (project_r4.webhook == null ? null : project_r4.webhook.name) || project_r4.webhook, " ");
  }
}
function LinkProjectDialogComponent_ng_container_0_button_13_mat_icon_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 30);
  }
}
function LinkProjectDialogComponent_ng_container_0_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function LinkProjectDialogComponent_ng_container_0_button_13_Template_button_click_0_listener() {
      const project_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectProject(project_r4));
    });
    \u0275\u0275elementStart(1, "div", 17)(2, "div", 18);
    \u0275\u0275template(3, LinkProjectDialogComponent_ng_container_0_button_13_img_3_Template, 1, 1, "img", 19)(4, LinkProjectDialogComponent_ng_container_0_button_13_mat_icon_4_Template, 1, 0, "mat-icon", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 21)(6, "span", 22);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 23);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(10, LinkProjectDialogComponent_ng_container_0_button_13_span_10_Template, 2, 2, "span", 24);
    \u0275\u0275elementStart(11, "span", 25);
    \u0275\u0275template(12, LinkProjectDialogComponent_ng_container_0_button_13_mat_icon_12_Template, 1, 0, "mat-icon", 26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const project_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("project-row-selected", (ctx_r1.selectedProject == null ? null : ctx_r1.selectedProject._id) === project_r4._id);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", project_r4.project == null ? null : project_r4.project.branding == null ? null : project_r4.project.branding.logo);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(project_r4.project == null ? null : project_r4.project.branding == null ? null : project_r4.project.branding.logo));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(project_r4.project == null ? null : project_r4.project.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(project_r4.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", project_r4.webhook);
    \u0275\u0275advance();
    \u0275\u0275classProp("radio-on", (ctx_r1.selectedProject == null ? null : ctx_r1.selectedProject._id) === project_r4._id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r1.selectedProject == null ? null : ctx_r1.selectedProject._id) === project_r4._id);
  }
}
function LinkProjectDialogComponent_ng_container_0_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "mat-icon", 32);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.no_projects_found"));
  }
}
function LinkProjectDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "h2", 3);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 4);
    \u0275\u0275listener("click", function LinkProjectDialogComponent_ng_container_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275element(6, "mat-icon", 5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 6);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 7);
    \u0275\u0275element(10, "mat-icon", 8)(11, "input", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 10);
    \u0275\u0275template(13, LinkProjectDialogComponent_ng_container_0_button_13_Template, 13, 10, "button", 11)(14, LinkProjectDialogComponent_ng_container_0_div_14_Template, 4, 1, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 13)(16, "button", 14);
    \u0275\u0275listener("click", function LinkProjectDialogComponent_ng_container_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 15);
    \u0275\u0275listener("click", function LinkProjectDialogComponent_ng_container_0_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.add());
    });
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.link_project_title"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r6("webhooks.new.cancel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r6("webhooks.details.link_project_description"));
    \u0275\u0275advance(3);
    \u0275\u0275property("formControl", ctx_r1.searchControl)("placeholder", t_r6("webhooks.details.search_project_placeholder"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.filteredProjects);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredProjects.length === 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r6("webhooks.new.cancel"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.selectedProject);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r6("webhooks.new.add"));
  }
}
var LinkProjectDialogComponent = class _LinkProjectDialogComponent {
  constructor(data) {
    this.data = data;
    this._dialogRef = inject(MatDialogRef);
    this.searchControl = new FormControl("");
    this.filteredProjects = [];
    this.allProjects = [];
    this.selectedProject = null;
    const wid = this.data.currentWebhookId;
    this.allProjects = this.data.projects.filter((p) => {
      const wh = p.webhook;
      const whId = typeof wh === "string" ? wh : wh?._id;
      return !wh || whId !== wid;
    });
    this.filteredProjects = this.allProjects;
  }
  ngOnInit() {
    this.searchControl.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe((value) => {
      this.filterProjects((value || "").toLowerCase());
    });
  }
  filterProjects(value) {
    this.filteredProjects = this.allProjects.filter((option) => option.project?.name?.toLowerCase().includes(value) || option.type?.toLowerCase().includes(value));
  }
  selectProject(project) {
    this.selectedProject = project;
  }
  close() {
    this._dialogRef.close();
  }
  add() {
    if (this.selectedProject) {
      this._dialogRef.close(this.selectedProject);
    }
  }
  static {
    this.\u0275fac = function LinkProjectDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LinkProjectDialogComponent)(\u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LinkProjectDialogComponent, selectors: [["link-project-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "link-shell"], [1, "link-header"], [1, "link-title"], ["type", "button", 1, "icon-close", 3, "click"], ["svgIcon", "heroicons_outline:x-mark", 1, "icon-20"], [1, "link-desc"], [1, "search-wrap"], ["svgIcon", "heroicons_outline:magnifying-glass", 1, "search-icon"], [1, "search-input", 3, "formControl", "placeholder"], [1, "list-wrap"], ["type", "button", "class", "project-row", 3, "project-row-selected", "click", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], [1, "link-footer"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["type", "button", 1, "project-row", 3, "click"], [1, "project-main"], [1, "logo-ring"], ["alt", "", "class", "logo-img", 3, "src", "error", 4, "ngIf"], ["class", "logo-fallback", "svgIcon", "heroicons_outline:photo", 4, "ngIf"], [1, "project-text"], [1, "project-name"], [1, "project-type"], ["class", "replace-pill", 4, "ngIf"], [1, "radio"], ["class", "check-icon", "svgIcon", "heroicons_outline:check", 4, "ngIf"], ["alt", "", 1, "logo-img", 3, "error", "src"], ["svgIcon", "heroicons_outline:photo", 1, "logo-fallback"], [1, "replace-pill"], ["svgIcon", "heroicons_outline:check", 1, "check-icon"], [1, "empty-state"], ["svgIcon", "heroicons_outline:folder-open", 1, "empty-icon"]], template: function LinkProjectDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, LinkProjectDialogComponent_ng_container_0_Template, 20, 10, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, DefaultValueAccessor, NgControlStatus, FormControlDirective, TranslocoModule, TranslocoDirective, MatDialogModule, MatButtonModule, MatIconModule, MatIcon], styles: ["\n\n.link-shell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  max-height: min(90vh, 640px);\n  width: min(100vw - 2rem, 520px);\n}\n.link-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 1.25rem 1.25rem 0.5rem;\n}\n.link-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n}\n.icon-close[_ngcontent-%COMP%] {\n  border: none;\n  background: rgb(249, 250, 251);\n  border-radius: 8px;\n  padding: 0.35rem;\n  cursor: pointer;\n  line-height: 0;\n}\n.icon-close[_ngcontent-%COMP%]:hover {\n  background: rgb(243, 244, 246);\n}\n.icon-20[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(107, 114, 128);\n}\n.link-desc[_ngcontent-%COMP%] {\n  margin: 0 1.25rem 0.75rem;\n  font-size: 0.875rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  margin: 0 1.25rem 0.75rem;\n}\n.search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(156, 163, 175);\n  pointer-events: none;\n}\n.search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 44px;\n  padding-left: 2.75rem;\n  padding-right: 0.85rem;\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: rgb(249, 250, 251);\n  font-size: 0.875rem;\n  outline: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.search-input[_ngcontent-%COMP%]:focus {\n  border-color: rgb(59, 130, 246);\n  background: #fff;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);\n}\n.list-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 0 1.25rem 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  min-height: 200px;\n}\n.project-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  width: 100%;\n  text-align: left;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 12px;\n  padding: 0.65rem 0.75rem;\n  background: #fff;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.project-row[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n}\n.project-row-selected[_ngcontent-%COMP%] {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.project-main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  flex: 1;\n  min-width: 0;\n}\n.logo-ring[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 999px;\n  border: 1px solid rgb(243, 244, 246);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: #fff;\n}\n.logo-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.logo-fallback[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n  color: rgb(156, 163, 175);\n}\n.project-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.project-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.875rem;\n  color: rgb(17, 24, 39);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.project-type[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.replace-pill[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  color: rgb(180, 83, 9);\n  background: rgb(254, 252, 232);\n  border: 1px solid rgb(253, 230, 138);\n  padding: 0.2rem 0.45rem;\n  border-radius: 6px;\n  white-space: nowrap;\n  max-width: 140px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.radio[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border-radius: 999px;\n  border: 2px solid rgb(209, 213, 219);\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.radio-on[_ngcontent-%COMP%] {\n  border-color: rgb(37, 99, 235);\n  background: rgb(37, 99, 235);\n}\n.check-icon[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  font-size: 12px;\n  color: #fff;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 2.5rem 1rem;\n  color: rgb(107, 114, 128);\n  font-weight: 500;\n  gap: 0.5rem;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  font-size: 48px;\n  color: rgb(209, 213, 219);\n}\n.link-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.65rem;\n  padding: 1rem 1.25rem;\n  border-top: 1px solid rgb(243, 244, 246);\n  background: rgb(249, 250, 251);\n}\n.btn-secondary[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  padding: 0.5rem 1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  cursor: pointer;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  border: none;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.5rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=link-project-dialog.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinkProjectDialogComponent, [{
    type: Component,
    args: [{ selector: "link-project-dialog", standalone: true, imports: [CommonModule, ReactiveFormsModule, TranslocoModule, MatDialogModule, MatButtonModule, MatIconModule], template: `<ng-container *transloco="let t">
    <div class="link-shell">
        <div class="link-header">
            <h2 class="link-title">{{ t('webhooks.details.link_project_title') }}</h2>
            <button type="button" class="icon-close" (click)="close()" [attr.aria-label]="t('webhooks.new.cancel')">
                <mat-icon class="icon-20" svgIcon="heroicons_outline:x-mark"></mat-icon>
            </button>
        </div>

        <p class="link-desc">{{ t('webhooks.details.link_project_description') }}</p>

        <div class="search-wrap">
            <mat-icon class="search-icon" svgIcon="heroicons_outline:magnifying-glass"></mat-icon>
            <input
                [formControl]="searchControl"
                class="search-input"
                [placeholder]="t('webhooks.details.search_project_placeholder')"
            />
        </div>

        <div class="list-wrap">
            <button
                type="button"
                class="project-row"
                *ngFor="let project of filteredProjects"
                [class.project-row-selected]="selectedProject?._id === project._id"
                (click)="selectProject(project)"
            >
                <div class="project-main">
                    <div class="logo-ring">
                        <img
                            *ngIf="project.project?.branding?.logo"
                            [src]="project.project?.branding?.logo"
                            alt=""
                            class="logo-img"
                            (error)="$any($event.target).style.display = 'none'"
                        />
                        <mat-icon *ngIf="!project.project?.branding?.logo" class="logo-fallback" svgIcon="heroicons_outline:photo"></mat-icon>
                    </div>
                    <div class="project-text">
                        <span class="project-name">{{ project.project?.name }}</span>
                        <span class="project-type">{{ project.type }}</span>
                    </div>
                </div>
                <span *ngIf="project.webhook" class="replace-pill">
                    {{ t('webhooks.details.replaces') }}: {{ project.webhook?.name || project.webhook }}
                </span>
                <span class="radio" [class.radio-on]="selectedProject?._id === project._id">
                    <mat-icon *ngIf="selectedProject?._id === project._id" class="check-icon" svgIcon="heroicons_outline:check"></mat-icon>
                </span>
            </button>

            <div *ngIf="filteredProjects.length === 0" class="empty-state">
                <mat-icon class="empty-icon" svgIcon="heroicons_outline:folder-open"></mat-icon>
                <span>{{ t('webhooks.details.no_projects_found') }}</span>
            </div>
        </div>

        <div class="link-footer">
            <button type="button" class="btn-secondary" (click)="close()">{{ t('webhooks.new.cancel') }}</button>
            <button type="button" class="btn-primary" [disabled]="!selectedProject" (click)="add()">{{ t('webhooks.new.add') }}</button>
        </div>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-monitor/webhooks/dialogs/link-project-dialog.component.scss */\n.link-shell {\n  display: flex;\n  flex-direction: column;\n  max-height: min(90vh, 640px);\n  width: min(100vw - 2rem, 520px);\n}\n.link-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 1.25rem 1.25rem 0.5rem;\n}\n.link-title {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n}\n.icon-close {\n  border: none;\n  background: rgb(249, 250, 251);\n  border-radius: 8px;\n  padding: 0.35rem;\n  cursor: pointer;\n  line-height: 0;\n}\n.icon-close:hover {\n  background: rgb(243, 244, 246);\n}\n.icon-20 {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(107, 114, 128);\n}\n.link-desc {\n  margin: 0 1.25rem 0.75rem;\n  font-size: 0.875rem;\n  color: rgb(107, 114, 128);\n  line-height: 1.45;\n}\n.search-wrap {\n  position: relative;\n  margin: 0 1.25rem 0.75rem;\n}\n.search-icon {\n  position: absolute;\n  left: 12px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(156, 163, 175);\n  pointer-events: none;\n}\n.search-input {\n  width: 100%;\n  height: 44px;\n  padding-left: 2.75rem;\n  padding-right: 0.85rem;\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: rgb(249, 250, 251);\n  font-size: 0.875rem;\n  outline: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.search-input:focus {\n  border-color: rgb(59, 130, 246);\n  background: #fff;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);\n}\n.list-wrap {\n  flex: 1;\n  overflow-y: auto;\n  padding: 0 1.25rem 0.75rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  min-height: 200px;\n}\n.project-row {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  width: 100%;\n  text-align: left;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 12px;\n  padding: 0.65rem 0.75rem;\n  background: #fff;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.project-row:hover {\n  background: rgb(249, 250, 251);\n}\n.project-row-selected {\n  border-color: rgb(59, 130, 246);\n  background: rgb(239, 246, 255);\n}\n.project-main {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  flex: 1;\n  min-width: 0;\n}\n.logo-ring {\n  width: 40px;\n  height: 40px;\n  border-radius: 999px;\n  border: 1px solid rgb(243, 244, 246);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: #fff;\n}\n.logo-img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.logo-fallback {\n  width: 22px;\n  height: 22px;\n  font-size: 22px;\n  color: rgb(156, 163, 175);\n}\n.project-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.project-name {\n  font-weight: 600;\n  font-size: 0.875rem;\n  color: rgb(17, 24, 39);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.project-type {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.replace-pill {\n  font-size: 0.65rem;\n  color: rgb(180, 83, 9);\n  background: rgb(254, 252, 232);\n  border: 1px solid rgb(253, 230, 138);\n  padding: 0.2rem 0.45rem;\n  border-radius: 6px;\n  white-space: nowrap;\n  max-width: 140px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.radio {\n  width: 20px;\n  height: 20px;\n  border-radius: 999px;\n  border: 2px solid rgb(209, 213, 219);\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.radio-on {\n  border-color: rgb(37, 99, 235);\n  background: rgb(37, 99, 235);\n}\n.check-icon {\n  width: 12px;\n  height: 12px;\n  font-size: 12px;\n  color: #fff;\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 2.5rem 1rem;\n  color: rgb(107, 114, 128);\n  font-weight: 500;\n  gap: 0.5rem;\n}\n.empty-icon {\n  width: 48px;\n  height: 48px;\n  font-size: 48px;\n  color: rgb(209, 213, 219);\n}\n.link-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.65rem;\n  padding: 1rem 1.25rem;\n  border-top: 1px solid rgb(243, 244, 246);\n  background: rgb(249, 250, 251);\n}\n.btn-secondary {\n  border-radius: 10px;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  padding: 0.5rem 1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  cursor: pointer;\n}\n.btn-primary {\n  border-radius: 10px;\n  border: none;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.5rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.btn-primary:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=link-project-dialog.component.css.map */\n"] }]
  }], () => [{ type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LinkProjectDialogComponent, { className: "LinkProjectDialogComponent", filePath: "src/app/modules/smart-monitor/webhooks/dialogs/link-project-dialog.component.ts", lineNumber: 22 });
})();

// src/app/modules/smart-monitor/webhooks/webhook-detail.component.ts
var _c0 = (a0) => ["/smart-batch", a0];
var _c1 = (a0) => ({ remaining: a0 });
function WebhookDetailComponent_ng_container_0_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "mat-progress-spinner", 7);
    \u0275\u0275elementEnd();
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_p_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.webhookData.description);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_span_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.events_filter.all_events"), " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_code_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ev_r4, " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_option_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 79);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pf_r5 = ctx.$implicit;
    \u0275\u0275property("value", pf_r5._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", pf_r5.project == null ? null : pf_r5.project.name, " (", pf_r5.type, ") ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_1_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 91);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pf_r7 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.webhookData.statistics[pf_r7._id].total || 0, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("webhooks.details.events"));
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 82)(1, "div", 83)(2, "span", 84);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 85);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 86);
    \u0275\u0275template(7, WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_1_span_7_Template, 4, 2, "span", 87);
    \u0275\u0275elementStart(8, "button", 88);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_1_Template_button_click_8_listener() {
      const pf_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.unlinkProject(pf_r7));
    });
    \u0275\u0275element(9, "mat-icon", 89);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pf_r7 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((pf_r7.project == null ? null : pf_r7.project.name) || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pf_r7.type);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.webhookData.statistics == null ? null : ctx_r1.webhookData.statistics[pf_r7._id]);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("webhooks.details.unlink_title"));
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_2_a_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 93)(1, "span", 83)(2, "span", 84);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 85);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 94);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const configId_r8 = ctx.ngIf;
    const config_r9 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, configId_r8));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.batchConfigName(config_r9));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("webhooks.details.batch_configuration"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("webhooks.list.view"));
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 82);
    \u0275\u0275template(1, WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_2_a_1_Template, 8, 6, "a", 92);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const config_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.batchConfigId(config_r9));
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 80);
    \u0275\u0275template(1, WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_1_Template, 10, 4, "li", 81)(2, WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_li_2_Template, 2, 1, "li", 81);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.webhookData.projectFlow);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.webhookData.batchConfigurations);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95);
    \u0275\u0275element(1, "mat-icon", 96);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("webhooks.list.card.not_related_projects"));
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_64_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 102);
    \u0275\u0275element(1, "mat-icon", 103);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const remaining_r10 = ctx.ngIf;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.signing.grace_window", \u0275\u0275pureFunction1(1, _c1, remaining_r10)), " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "div", 98)(2, "span", 99);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "code", 100);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, WebhookDetailComponent_ng_container_0_ng_container_4_div_64_span_6_Template, 3, 3, "span", 101);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("webhooks.signing.secret_preview_label"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.webhookData.signingSecretPreview);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.graceWindowRemaining);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_ng_template_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104);
    \u0275\u0275element(1, "mat-icon", 105);
    \u0275\u0275elementStart(2, "div")(3, "div", 106);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 107);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("webhooks.signing.legacy_title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("webhooks.signing.legacy_description"));
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_67_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 108)(1, "div", 109)(2, "span", 110);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 111);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_div_67_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.dismissRevealedSecret());
    });
    \u0275\u0275element(5, "mat-icon", 112);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 113);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 114)(9, "code", 115);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 116);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_div_67_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copyRevealedSecret());
    });
    \u0275\u0275element(12, "mat-icon", 117);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("webhooks.signing.one_time_title"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("webhooks.signing.dismiss"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("webhooks.signing.one_time_description"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.revealedSecret);
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", ctx_r1.secretCopied ? "heroicons_outline:check" : "heroicons_outline:clipboard-document");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.secretCopied ? t_r3("webhooks.signing.copied_short") : t_r3("webhooks.signing.copy_secret"), " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_mat_progress_spinner_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 118);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_mat_icon_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 119);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("svgIcon", ctx_r1.hasSigningSecret ? "heroicons_outline:arrow-path" : "heroicons_outline:key");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_span_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 120);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.signing.hmac_signed"), " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_option_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 79);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sampleType_r12 = ctx.$implicit;
    \u0275\u0275property("value", sampleType_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sampleType_r12, " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_mat_progress_spinner_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 118);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_mat_icon_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 121);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 132);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" HTTP ", ctx_r1.testResult.statusCode, " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 132);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.testResult.latencyMs, " ms ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 133);
    \u0275\u0275element(1, "mat-icon", 134);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.signing.hmac_signed"), " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 135);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.testResult.errorCode, " ");
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 136);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.testResult.message);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_div_11_code_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r13);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 137)(1, "span", 138);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 139);
    \u0275\u0275template(4, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_div_11_code_4_Template, 2, 1, "code", 140);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("webhooks.test.headers_sent"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.testResult.headersSent);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_div_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 122)(1, "div", 123);
    \u0275\u0275element(2, "mat-icon", 124);
    \u0275\u0275elementStart(3, "span", 125);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 126);
    \u0275\u0275template(6, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_6_Template, 2, 1, "span", 127)(7, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_7_Template, 2, 1, "span", 127)(8, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_8_Template, 3, 1, "span", 128)(9, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_span_9_Template, 2, 1, "span", 129);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_p_10_Template, 2, 1, "p", 130)(11, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_div_11_Template, 5, 2, "div", 131);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ok", ctx_r1.testResult.status === "success" || ctx_r1.testResult.reachable === true)("fail", ctx_r1.testResult.status === "fail" || ctx_r1.testResult.reachable === false);
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", ctx_r1.testResult.status === "success" || ctx_r1.testResult.reachable === true ? "heroicons_outline:check-circle" : "heroicons_outline:x-circle");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.testResult.status === "success" || ctx_r1.testResult.reachable === true ? t_r3("webhooks.new.test_success_message") : t_r3("webhooks.new.test_failed_message"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.testResult.statusCode != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.testResult.latencyMs != null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.testResult.signed === true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.testResult.errorCode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.testResult.message);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.testResult.headersSent == null ? null : ctx_r1.testResult.headersSent.length);
  }
}
function WebhookDetailComponent_ng_container_0_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "section", 8)(2, "div", 9)(3, "button", 10);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.back());
    });
    \u0275\u0275element(4, "mat-icon", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 12)(6, "h1", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 15);
    \u0275\u0275element(11, "verifik-docs-link", 16);
    \u0275\u0275elementStart(12, "div", 17)(13, "span", 18);
    \u0275\u0275element(14, "span", 19);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-slide-toggle", 20);
    \u0275\u0275twoWayListener("ngModelChange", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_mat_slide_toggle_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.webhookData.isActive, $event) || (ctx_r1.webhookData.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_mat_slide_toggle_change_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.activeWebhook());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 21);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.edit());
    });
    \u0275\u0275element(18, "mat-icon", 22);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 23);
    \u0275\u0275element(21, "mat-icon", 24);
    \u0275\u0275elementStart(22, "code", 25);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, WebhookDetailComponent_ng_container_0_ng_container_4_p_24_Template, 2, 1, "p", 26);
    \u0275\u0275elementStart(25, "div", 27)(26, "div", 28)(27, "span", 29);
    \u0275\u0275element(28, "mat-icon", 30);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 31);
    \u0275\u0275template(31, WebhookDetailComponent_ng_container_0_ng_container_4_span_31_Template, 2, 1, "span", 32)(32, WebhookDetailComponent_ng_container_0_ng_container_4_code_32_Template, 2, 1, "code", 33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 34)(34, "span", 29);
    \u0275\u0275element(35, "mat-icon", 35);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 36);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(40, "div", 37);
    \u0275\u0275elementStart(41, "div", 38)(42, "h2", 39);
    \u0275\u0275element(43, "mat-icon", 40);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "select", 41);
    \u0275\u0275listener("ngModelChange", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_select_ngModelChange_45_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onProjectFlowFilterChange($event));
    });
    \u0275\u0275elementStart(46, "option", 42);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275template(48, WebhookDetailComponent_ng_container_0_ng_container_4_option_48_Template, 2, 3, "option", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(49, WebhookDetailComponent_ng_container_0_ng_container_4_ul_49_Template, 3, 2, "ul", 44)(50, WebhookDetailComponent_ng_container_0_ng_container_4_div_50_Template, 4, 1, "div", 45);
    \u0275\u0275elementStart(51, "button", 46);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openLinkProject());
    });
    \u0275\u0275element(52, "mat-icon", 47);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 48)(55, "section", 49)(56, "div", 50)(57, "h2", 51);
    \u0275\u0275element(58, "mat-icon", 52);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span", 53);
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "p", 54);
    \u0275\u0275text(63);
    \u0275\u0275elementEnd();
    \u0275\u0275template(64, WebhookDetailComponent_ng_container_0_ng_container_4_div_64_Template, 7, 3, "div", 55)(65, WebhookDetailComponent_ng_container_0_ng_container_4_ng_template_65_Template, 7, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(67, WebhookDetailComponent_ng_container_0_ng_container_4_div_67_Template, 14, 6, "div", 56);
    \u0275\u0275elementStart(68, "div", 57)(69, "button", 58);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_button_click_69_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmRotateSecret());
    });
    \u0275\u0275template(70, WebhookDetailComponent_ng_container_0_ng_container_4_mat_progress_spinner_70_Template, 1, 0, "mat-progress-spinner", 59)(71, WebhookDetailComponent_ng_container_0_ng_container_4_mat_icon_71_Template, 1, 1, "mat-icon", 60);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "span", 61);
    \u0275\u0275text(74, "X-Verifik-Signature");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(75, "section", 49)(76, "div", 50)(77, "h2", 51);
    \u0275\u0275element(78, "mat-icon", 62);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275template(80, WebhookDetailComponent_ng_container_0_ng_container_4_span_80_Template, 2, 1, "span", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "p", 54);
    \u0275\u0275text(82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "div", 64)(84, "label", 65)(85, "span", 66);
    \u0275\u0275text(86);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "select", 67);
    \u0275\u0275twoWayListener("ngModelChange", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_select_ngModelChange_87_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedTestType, $event) || (ctx_r1.selectedTestType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(88, WebhookDetailComponent_ng_container_0_ng_container_4_option_88_Template, 2, 2, "option", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "button", 68);
    \u0275\u0275listener("click", function WebhookDetailComponent_ng_container_0_ng_container_4_Template_button_click_89_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.runSignedTest());
    });
    \u0275\u0275template(90, WebhookDetailComponent_ng_container_0_ng_container_4_mat_progress_spinner_90_Template, 1, 0, "mat-progress-spinner", 59)(91, WebhookDetailComponent_ng_container_0_ng_container_4_mat_icon_91_Template, 1, 0, "mat-icon", 69);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(93, WebhookDetailComponent_ng_container_0_ng_container_4_div_93_Template, 12, 12, "div", 70);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(94, "section", 71)(95, "h2", 51);
    \u0275\u0275element(96, "mat-icon", 72);
    \u0275\u0275text(97);
    \u0275\u0275elementEnd();
    \u0275\u0275element(98, "webhook-stats-bars", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "section", 74)(100, "h2", 75);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd();
    \u0275\u0275element(102, "webhook-events", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const legacyUnsigned_r14 = \u0275\u0275reference(66);
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", t_r3("webhooks.detail.back"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.webhookData.name || t_r3("webhooks.detail.unnamed"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("webhooks.detail.subtitle"));
    \u0275\u0275advance(4);
    \u0275\u0275classProp("on", ctx_r1.webhookData.isActive)("off", !ctx_r1.webhookData.isActive);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.webhookData.isActive ? t_r3("webhooks.list.card.active") : t_r3("webhooks.list.card.disabled"), " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.webhookData.isActive);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.list.edit"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.webhookData.url);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.webhookData.description);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.events_filter.label"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.subscribedEvents.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.subscribedEvents);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.timeout.short_label"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(39, 57, ctx_r1.effectiveTimeoutMs), " ms");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.details.related_project"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r1.projectFlowSelected);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("webhooks.details.all"));
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.webhookData.projectFlow);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasLinkedSources(ctx_r1.webhookData));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.hasLinkedSources(ctx_r1.webhookData));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.details.add-project"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.signing.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("sec-badge-active", ctx_r1.hasSigningSecret)("sec-badge-legacy", !ctx_r1.hasSigningSecret);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasSigningSecret ? t_r3("webhooks.signing.status_active") : t_r3("webhooks.signing.status_legacy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.signing.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasSigningSecret)("ngIfElse", legacyUnsigned_r14);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.revealedSecret);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.rotatingSecret);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.rotatingSecret);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.rotatingSecret);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasSigningSecret ? t_r3("webhooks.signing.rotate_btn") : t_r3("webhooks.signing.generate_btn"), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.test.title"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasSigningSecret);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.test.subtitle"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("webhooks.test.event_type_label"));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.selectedTestType);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.sampleEventTypes);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.testingWebhook);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.testingWebhook);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.testingWebhook);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.testingWebhook ? t_r3("webhooks.new.testing") : t_r3("webhooks.test.send_btn"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.testResult);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("webhooks.graph.activity"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("statistics", ctx_r1.webhookData.statisticsByDay)("days", 30);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("webhooks.events.section_title"));
    \u0275\u0275advance();
    \u0275\u0275property("webhookId", ctx_r1.webhookId)("initialEvents", ctx_r1.eventsData)("initialPaginator", ctx_r1.eventsMeta)("projectFlowFilter", ctx_r1.projectFlowSelected);
  }
}
function WebhookDetailComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 2)(2, "div", 3);
    \u0275\u0275template(3, WebhookDetailComponent_ng_container_0_div_3_Template, 2, 0, "div", 4)(4, WebhookDetailComponent_ng_container_0_ng_container_4_Template, 103, 59, "ng-container", 5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.loading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loading && ctx_r1.webhookData);
  }
}
var WebhookDetailComponent = class _WebhookDetailComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._service = inject(WebhooksService);
    this._splash = inject(FuseSplashScreenService);
    this._cdr = inject(ChangeDetectorRef);
    this._dialog = inject(MatDialog);
    this._confirm = inject(FuseConfirmationService);
    this._snack = inject(MatSnackBar);
    this._transloco = inject(TranslocoService);
    this._clipboard = inject(Clipboard);
    this._unsub = new Subject();
    this.sampleEventTypes = WEBHOOK_SAMPLE_EVENT_TYPES;
    this.loading = true;
    this.webhookId = "";
    this.eventsData = [];
    this.eventsMeta = {};
    this.projectFlows = [];
    this.projectFlowSelected = "";
    this.rotatingSecret = false;
    this.revealedSecret = null;
    this.secretCopied = false;
    this.selectedTestType = "health_check";
    this.testingWebhook = false;
    this.testResult = null;
  }
  ngOnInit() {
    this._route.paramMap.pipe(takeUntil(this._unsub)).subscribe((pm) => {
      const id = pm.get("id");
      if (id) {
        this.webhookId = id;
        this.revealedSecret = null;
        this.testResult = null;
        this._load();
      }
    });
  }
  ngOnDestroy() {
    this._unsub.next();
    this._unsub.complete();
  }
  back() {
    this._router.navigate(["/smart-monitor/webhooks"]);
  }
  get subscribedEvents() {
    const raw = this.webhookData?.events;
    return Array.isArray(raw) ? raw.filter((e) => typeof e === "string" && e.length > 0) : [];
  }
  get effectiveTimeoutMs() {
    const val = Number(this.webhookData?.timeoutMs);
    return Number.isFinite(val) && val > 0 ? val : 1e4;
  }
  get hasSigningSecret() {
    return Boolean(this.webhookData?.signingSecretPreview);
  }
  /** Human-readable remaining grace window (e.g. "23h 40m") if previous secret is still valid. */
  get graceWindowRemaining() {
    const raw = this.webhookData?.previousSigningSecretExpiresAt;
    if (!raw)
      return null;
    const expiresAt = new Date(raw).getTime();
    if (!Number.isFinite(expiresAt))
      return null;
    const diffMs = expiresAt - Date.now();
    if (diffMs <= 0)
      return null;
    const totalMinutes = Math.ceil(diffMs / 6e4);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours > 0 && minutes > 0)
      return `${hours}h ${minutes}m`;
    if (hours > 0)
      return `${hours}h`;
    return `${minutes}m`;
  }
  _load() {
    this.loading = true;
    this._cdr.markForCheck();
    this._service.getProjectFlows().subscribe({
      next: (r) => {
        this.projectFlows = r.data || [];
        this._cdr.markForCheck();
      },
      error: () => {
      }
    });
    this._service.getDetails(this.webhookId).subscribe({
      next: (details) => {
        this.webhookData = details.data;
        this._fetchEvents();
      },
      error: () => {
        this.loading = false;
        this._cdr.markForCheck();
        this._router.navigate(["/smart-monitor/webhooks"]);
      }
    });
  }
  _fetchEvents() {
    this._service.getEvents({
      where_webhook: this.webhookId,
      page: 1,
      perPage: 10
    }).subscribe({
      next: (response) => {
        this.eventsData = response.data || [];
        this.eventsMeta = {
          total: response.total,
          pages: response.pages,
          limit: response.limit
        };
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this._cdr.markForCheck();
      }
    });
  }
  activeWebhook() {
    if (!this.webhookData)
      return;
    this._splash.show();
    const t0 = Date.now();
    this._service.activeWebhook(this.webhookData._id, this.webhookData.isActive).subscribe({
      next: (response) => {
        this.webhookData.isActive = response.data.isActive;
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
  /** Handles `MatDialogRef` payloads from legacy plain documents and new `{ savedWebhook }` wraps. */
  _mergeWebhookEditDialogResult(result) {
    if (!result || typeof result !== "object")
      return;
    const partial = result;
    if (partial.deleted === true) {
      void this._router.navigate(["/smart-monitor/webhooks"]);
      return;
    }
    if ("savedWebhook" in partial) {
      const doc = partial.savedWebhook;
      if (doc && typeof doc === "object") {
        this.webhookData = __spreadValues(__spreadValues({}, this.webhookData), doc);
        this._cdr.markForCheck();
      }
      return;
    }
    if ("_id" in partial) {
      this.webhookData = __spreadValues(__spreadValues({}, this.webhookData), partial);
      this._cdr.markForCheck();
    }
  }
  edit() {
    this._dialog.open(NewWebhookDialogComponent, {
      data: this.webhookData,
      width: "640px",
      maxWidth: "94vw",
      panelClass: "webhook-dialog-panel"
    }).afterClosed().subscribe((result) => {
      this._mergeWebhookEditDialogResult(result);
    });
  }
  confirmRotateSecret() {
    if (!this.webhookData?._id || this.rotatingSecret)
      return;
    const isGenerate = !this.hasSigningSecret;
    this._confirm.open({
      title: this._transloco.translate(isGenerate ? "webhooks.signing.generate_confirm_title" : "webhooks.signing.rotate_confirm_title"),
      message: this._transloco.translate(isGenerate ? "webhooks.signing.generate_confirm_message" : "webhooks.signing.rotate_confirm_message"),
      icon: {
        show: true,
        name: "heroicons_outline:shield-check",
        color: "primary"
      },
      actions: {
        confirm: {
          label: this._transloco.translate(isGenerate ? "webhooks.signing.generate_btn" : "webhooks.signing.rotate_btn"),
          color: "primary"
        },
        cancel: { label: this._transloco.translate("webhooks.new.cancel") }
      }
    }).afterClosed().subscribe((choice) => {
      if (choice !== "confirmed")
        return;
      this._executeRotateSecret();
    });
  }
  _executeRotateSecret() {
    if (!this.webhookData?._id)
      return;
    this.rotatingSecret = true;
    this._cdr.markForCheck();
    this._service.rotateSecret(this.webhookData._id).subscribe({
      next: (response) => {
        const data = response?.data;
        this.rotatingSecret = false;
        if (data) {
          this.webhookData = __spreadProps(__spreadValues({}, this.webhookData), {
            signingSecretPreview: data.signingSecretPreview,
            previousSigningSecretExpiresAt: data.previousSecretExpiresAt
          });
          this.revealedSecret = data.signingSecret || null;
          this.secretCopied = false;
        }
        this._snack.open(this._transloco.translate("webhooks.signing.rotated_toast"), void 0, { duration: 3e3 });
        this._cdr.markForCheck();
      },
      error: () => {
        this.rotatingSecret = false;
        this._snack.open(this._transloco.translate("webhooks.messages.request_failed"), void 0, { duration: 3e3 });
        this._cdr.markForCheck();
      }
    });
  }
  copyRevealedSecret() {
    if (!this.revealedSecret)
      return;
    this._clipboard.copy(this.revealedSecret);
    this.secretCopied = true;
    this._snack.open(this._transloco.translate("webhooks.details.copied"), void 0, { duration: 2500 });
    this._cdr.markForCheck();
  }
  dismissRevealedSecret() {
    this.revealedSecret = null;
    this.secretCopied = false;
    this._cdr.markForCheck();
  }
  runSignedTest() {
    if (!this.webhookData?._id || this.testingWebhook)
      return;
    this.testingWebhook = true;
    this.testResult = null;
    this._cdr.markForCheck();
    this._service.test({
      webhookId: this.webhookData._id,
      type: this.selectedTestType
    }).subscribe({
      next: (response) => {
        this.testingWebhook = false;
        this.testResult = response?.data || null;
        const ok = this.testResult?.status === "success" || this.testResult?.reachable === true;
        this._snack.open(this._transloco.translate(ok ? "webhooks.new.test_success" : "webhooks.new.test_failed"), void 0, { duration: 3e3 });
        this._cdr.markForCheck();
      },
      error: (error) => {
        this.testingWebhook = false;
        this.testResult = {
          status: "fail",
          reachable: false,
          errorCode: error?.error?.errorCode || null,
          message: error?.error?.message || this._transloco.translate("webhooks.new.test_error")
        };
        this._snack.open(this._transloco.translate("webhooks.new.test_error"), void 0, { duration: 3e3 });
        this._cdr.markForCheck();
      }
    });
  }
  openLinkProject() {
    this._dialog.open(LinkProjectDialogComponent, {
      data: { projects: this.projectFlows, currentWebhookId: this.webhookData._id },
      width: "560px",
      maxWidth: "92vw",
      panelClass: "webhook-dialog-panel"
    }).afterClosed().subscribe((selected) => {
      if (!selected)
        return;
      this._service.update(this.webhookData._id, { link: [selected._id] }).subscribe({
        next: (response) => {
          if (response.data)
            this._applyWebhookUpdate(response.data);
        },
        error: () => this._snack.open(this._transloco.translate("webhooks.messages.request_failed"), void 0, { duration: 3e3 })
      });
    });
  }
  unlinkProject(projectFlow) {
    this._confirm.open({
      title: this._transloco.translate("webhooks.details.unlink_title"),
      message: this._transloco.translate("webhooks.details.unlink_message"),
      actions: {
        confirm: { label: this._transloco.translate("webhooks.details.unlink_confirm") },
        cancel: { label: this._transloco.translate("webhooks.new.cancel") }
      }
    }).afterClosed().subscribe((r) => {
      if (r !== "confirmed")
        return;
      this._service.update(this.webhookData._id, { unlink: [projectFlow._id] }).subscribe({
        next: (response) => {
          if (response.data)
            this._applyWebhookUpdate(response.data);
        },
        error: () => this._snack.open(this._transloco.translate("webhooks.messages.request_failed"), void 0, { duration: 3e3 })
      });
    });
  }
  _applyWebhookUpdate(newData) {
    const raw = newData.projectFlow || [];
    const ids = raw.map((x) => typeof x === "string" ? x : x._id);
    this.webhookData.projectFlow = this.projectFlows.filter((pf) => ids.includes(pf._id));
    this._cdr.markForCheck();
  }
  onProjectFlowFilterChange(value) {
    this.projectFlowSelected = value;
    this._cdr.markForCheck();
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
    this.\u0275fac = function WebhookDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WebhookDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WebhookDetailComponent, selectors: [["webhook-detail"]], decls: 1, vars: 0, consts: [["legacyUnsigned", ""], [4, "transloco"], [1, "page"], [1, "inner"], ["class", "state-loading", 4, "ngIf"], [4, "ngIf"], [1, "state-loading"], ["diameter", "40", "mode", "indeterminate"], [1, "hero-card"], [1, "hero-top"], ["type", "button", 1, "icon-btn", 3, "click"], ["svgIcon", "heroicons_outline:arrow-left"], [1, "hero-title-block"], [1, "hero-name"], [1, "hero-sub"], [1, "hero-actions"], ["topic", "webhooks"], [1, "toggle-wrap"], [1, "status-pill"], [1, "dot"], ["color", "primary", 3, "ngModelChange", "change", "ngModel"], ["type", "button", 1, "btn-outline", 3, "click"], ["svgIcon", "heroicons_outline:pencil-square", 1, "btn-ic"], [1, "hero-url"], ["svgIcon", "heroicons_outline:link", 1, "url-ic"], [1, "url-text"], ["class", "hero-desc", 4, "ngIf"], [1, "config-strip"], [1, "config-group"], [1, "config-label"], ["svgIcon", "heroicons_outline:funnel", 1, "config-ic"], [1, "config-chips"], ["class", "meta-chip meta-chip-all", 4, "ngIf"], ["class", "meta-chip meta-chip-mono", 4, "ngFor", "ngForOf"], [1, "config-group", "config-group-right"], ["svgIcon", "heroicons_outline:clock", 1, "config-ic"], [1, "meta-chip", "meta-chip-mono"], [1, "hero-divider"], [1, "flows-header"], [1, "flows-title"], ["svgIcon", "heroicons_outline:folder", 1, "flows-ic"], [1, "native-select", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "pf-list", 4, "ngIf"], ["class", "panel-empty", 4, "ngIf"], ["type", "button", 1, "btn-link-flow", 3, "click"], ["svgIcon", "heroicons_outline:plus", 1, "btn-ic"], [1, "ops-grid"], [1, "panel", "ops-panel"], [1, "panel-head-row"], [1, "panel-title"], ["svgIcon", "heroicons_outline:shield-check", 1, "panel-ic"], [1, "sec-badge"], [1, "panel-subcopy"], ["class", "secret-preview-box", 4, "ngIf", "ngIfElse"], ["class", "revealed-box", "role", "status", "aria-live", "polite", 4, "ngIf"], [1, "ops-actions"], ["type", "button", 1, "btn-outline", 3, "click", "disabled"], ["diameter", "15", "mode", "indeterminate", 4, "ngIf"], ["class", "btn-ic", 3, "svgIcon", 4, "ngIf"], [1, "header-chip"], ["svgIcon", "heroicons_outline:paper-airplane", 1, "panel-ic"], ["class", "sec-badge sec-badge-info", 4, "ngIf"], [1, "test-controls"], [1, "test-select-wrap"], [1, "test-select-label"], [1, "test-select", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-primary-solid", 3, "click", "disabled"], ["class", "btn-ic", "svgIcon", "heroicons_outline:bolt", 4, "ngIf"], ["class", "test-feedback", 3, "ok", "fail", 4, "ngIf"], [1, "panel"], ["svgIcon", "heroicons_outline:chart-bar", 1, "panel-ic"], [3, "statistics", "days"], [1, "events-section"], [1, "section-heading"], [3, "webhookId", "initialEvents", "initialPaginator", "projectFlowFilter"], [1, "hero-desc"], [1, "meta-chip", "meta-chip-all"], [3, "value"], [1, "pf-list"], ["class", "pf-item", 4, "ngFor", "ngForOf"], [1, "pf-item"], [1, "pf-info"], [1, "pf-name"], [1, "pf-type"], [1, "pf-meta"], ["class", "pf-count", 4, "ngIf"], ["type", "button", 1, "unlink", 3, "click"], ["svgIcon", "heroicons_outline:trash"], [1, "pf-count"], [1, "pf-count-label"], ["class", "pf-batch-link", 3, "routerLink", 4, "ngIf"], [1, "pf-batch-link", 3, "routerLink"], [1, "pf-open"], [1, "panel-empty"], ["svgIcon", "heroicons_outline:information-circle", 1, "panel-empty-ic"], [1, "secret-preview-box"], [1, "secret-preview-meta"], [1, "secret-preview-label"], [1, "secret-preview-code"], ["class", "grace-pill", 4, "ngIf"], [1, "grace-pill"], ["svgIcon", "heroicons_outline:clock", 1, "grace-ic"], [1, "legacy-callout"], ["svgIcon", "heroicons_outline:key", 1, "legacy-ic"], [1, "legacy-title"], [1, "legacy-desc"], ["role", "status", "aria-live", "polite", 1, "revealed-box"], [1, "revealed-head"], [1, "revealed-title"], ["type", "button", 1, "revealed-close", 3, "click"], ["svgIcon", "heroicons_outline:x-mark"], [1, "revealed-desc"], [1, "revealed-code-row"], [1, "revealed-code"], ["type", "button", 1, "btn-copy-inline", 3, "click"], [1, "btn-ic-sm", 3, "svgIcon"], ["diameter", "15", "mode", "indeterminate"], [1, "btn-ic", 3, "svgIcon"], [1, "sec-badge", "sec-badge-info"], ["svgIcon", "heroicons_outline:bolt", 1, "btn-ic"], [1, "test-feedback"], [1, "test-feedback-top"], [1, "test-fb-ic", 3, "svgIcon"], [1, "test-fb-title"], [1, "test-fb-pills"], ["class", "fb-pill", 4, "ngIf"], ["class", "fb-pill fb-pill-signed", 4, "ngIf"], ["class", "fb-pill fb-pill-err", 4, "ngIf"], ["class", "test-fb-msg", 4, "ngIf"], ["class", "test-headers-row", 4, "ngIf"], [1, "fb-pill"], [1, "fb-pill", "fb-pill-signed"], ["svgIcon", "heroicons_outline:shield-check", 1, "fb-pill-ic"], [1, "fb-pill", "fb-pill-err"], [1, "test-fb-msg"], [1, "test-headers-row"], [1, "test-headers-label"], [1, "test-headers-chips"], ["class", "header-chip", 4, "ngFor", "ngForOf"]], template: function WebhookDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, WebhookDetailComponent_ng_container_0_Template, 5, 2, "ng-container", 1);
      }
    }, dependencies: [
      ClipboardModule,
      CommonModule,
      NgForOf,
      NgIf,
      DecimalPipe,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      SelectControlValueAccessor,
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
      WebhookEventsComponent,
      VerifikDocsLinkComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n}\n.page[_ngcontent-%COMP%] {\n  min-height: 100%;\n  width: 100%;\n  box-sizing: border-box;\n  background: rgb(249, 250, 251);\n}\n.inner[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: none;\n  margin: 0;\n  padding: 2rem 1.25rem 3rem;\n  box-sizing: border-box;\n}\n.state-loading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.hero-card[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.25rem 1.35rem;\n  margin-bottom: 1rem;\n  min-width: 0;\n  overflow: hidden;\n}\n.hero-top[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.icon-btn[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  border-radius: 10px;\n  width: 40px;\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background: rgb(249, 250, 251);\n  color: rgb(17, 24, 39);\n}\n.hero-title-block[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 180px;\n}\n.hero-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.hero-sub[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.875rem;\n  color: rgb(107, 114, 128);\n}\n.hero-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.65rem;\n}\n.toggle-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding: 0.35rem 0.65rem;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 12px;\n  background: rgb(249, 250, 251);\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.status-pill[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 999px;\n  background: rgb(209, 213, 219);\n}\n.status-pill.on[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  background: rgb(34, 197, 94);\n}\n.status-pill.off[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  background: rgb(156, 163, 175);\n}\n.btn-outline[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  border-radius: 10px;\n  padding: 0.5rem 0.85rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  cursor: pointer;\n}\n.btn-outline[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(249, 250, 251);\n}\n.btn-outline[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.btn-primary-solid[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  border: none;\n  border-radius: 10px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.btn-primary-solid[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(29, 78, 216);\n}\n.btn-primary-solid[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.btn-ic[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.btn-ic-sm[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.hero-url[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding: 0.55rem 0.85rem;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  background: rgb(249, 250, 251);\n  min-width: 0;\n  overflow: hidden;\n}\n.url-ic[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  color: rgb(156, 163, 175);\n  flex-shrink: 0;\n}\n.url-text[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  color: rgb(55, 65, 81);\n  word-break: break-all;\n  min-width: 0;\n}\n.hero-desc[_ngcontent-%COMP%] {\n  margin: 0.65rem 0 0;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(107, 114, 128);\n}\n.config-strip[_ngcontent-%COMP%] {\n  margin-top: 0.85rem;\n  padding: 0.7rem 0.85rem;\n  border-radius: 12px;\n  border: 1px solid rgb(231, 229, 228);\n  background: rgb(250, 250, 249);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem 1.25rem;\n}\n.config-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  min-width: 0;\n}\n.config-group-right[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.config-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: rgb(120, 113, 108);\n}\n.config-ic[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  font-size: 14px;\n}\n.config-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n}\n.meta-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.22rem 0.55rem;\n  border-radius: 8px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  border: 1px solid rgb(214, 211, 209);\n  background: #fff;\n  color: rgb(41, 37, 36);\n}\n.meta-chip-all[_ngcontent-%COMP%] {\n  border-color: rgb(191, 219, 254);\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n}\n.meta-chip-mono[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-variant-numeric: tabular-nums;\n}\n.hero-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: rgb(229, 231, 235);\n  margin: 1rem 0;\n}\n.flows-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.65rem;\n  margin-bottom: 0.75rem;\n}\n.flows-title[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  font-size: 0.9375rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.flows-ic[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(37, 99, 235);\n}\n.native-select[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  padding: 0.4rem 0.65rem;\n  font-size: 0.8125rem;\n  background: rgb(249, 250, 251);\n  color: rgb(55, 65, 81);\n  max-width: 220px;\n}\n.pf-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 0.75rem;\n  padding: 0;\n  max-height: 240px;\n  overflow-y: auto;\n}\n.pf-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.55rem 0;\n  border-bottom: 1px solid rgb(243, 244, 246);\n}\n.pf-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.pf-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.pf-name[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(17, 24, 39);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pf-type[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.pf-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.pf-count[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: rgb(37, 99, 235);\n}\n.pf-count-label[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 0.7rem;\n  color: rgb(107, 114, 128);\n  margin-left: 0.15rem;\n}\n.pf-batch-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  text-decoration: none;\n  color: inherit;\n  border-radius: 10px;\n  padding: 0.15rem 0.25rem;\n  margin: -0.15rem -0.25rem;\n}\n.pf-batch-link[_ngcontent-%COMP%]:hover {\n  background: rgb(239, 246, 255);\n}\n.pf-open[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid rgb(219, 234, 254);\n  background: rgb(239, 246, 255);\n  color: rgb(37, 99, 235);\n  border-radius: 8px;\n  padding: 0.3rem 0.65rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-decoration: none;\n  flex-shrink: 0;\n}\n.pf-batch-link[_ngcontent-%COMP%]:hover   .pf-open[_ngcontent-%COMP%] {\n  background: rgb(219, 234, 254);\n}\n.unlink[_ngcontent-%COMP%] {\n  border: none;\n  background: rgb(254, 242, 242);\n  color: rgb(220, 38, 38);\n  border-radius: 8px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.unlink[_ngcontent-%COMP%]:hover {\n  background: rgb(254, 226, 226);\n}\n.unlink[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.panel-empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.8125rem;\n  color: rgb(71, 85, 105);\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(226, 232, 240);\n  padding: 0.7rem 0.85rem;\n  border-radius: 10px;\n  margin-bottom: 0.75rem;\n}\n.panel-empty-ic[_ngcontent-%COMP%] {\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n  color: rgb(100, 116, 139);\n  flex-shrink: 0;\n}\n.btn-link-flow[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  width: 100%;\n  border: 1px dashed rgb(191, 219, 254);\n  border-radius: 10px;\n  background: rgb(239, 246, 255);\n  color: rgb(37, 99, 235);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  padding: 0.55rem 1rem;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.btn-link-flow[_ngcontent-%COMP%]:hover {\n  background: rgb(219, 234, 254);\n}\n.ops-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n@media (min-width: 960px) {\n  .ops-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.ops-panel[_ngcontent-%COMP%] {\n  margin-bottom: 0 !important;\n  gap: 0.85rem !important;\n}\n.panel-head-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.panel-subcopy[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8125rem;\n  line-height: 1.45;\n  color: rgb(107, 114, 128);\n}\n.sec-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.22rem 0.55rem;\n  border-radius: 999px;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.03em;\n  text-transform: uppercase;\n}\n.sec-badge-active[_ngcontent-%COMP%] {\n  background: rgb(240, 253, 244);\n  color: rgb(22, 101, 52);\n  border: 1px solid rgb(187, 247, 208);\n}\n.sec-badge-legacy[_ngcontent-%COMP%] {\n  background: rgb(241, 245, 249);\n  color: rgb(71, 85, 105);\n  border: 1px solid rgb(203, 213, 225);\n}\n.sec-badge-info[_ngcontent-%COMP%] {\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(191, 219, 254);\n}\n.secret-preview-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.65rem;\n  padding: 0.7rem 0.85rem;\n  border-radius: 12px;\n  border: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n}\n.secret-preview-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.secret-preview-label[_ngcontent-%COMP%] {\n  font-size: 0.6875rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: rgb(100, 116, 139);\n}\n.secret-preview-code[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(15, 23, 42);\n}\n.grace-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.28rem 0.6rem;\n  border-radius: 999px;\n  background: rgb(238, 242, 255);\n  border: 1px solid rgb(199, 210, 254);\n  color: rgb(67, 56, 202);\n  font-size: 0.72rem;\n  font-weight: 600;\n}\n.grace-ic[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  font-size: 14px;\n}\n.legacy-callout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.65rem;\n  padding: 0.75rem 0.85rem;\n  border-radius: 12px;\n  border: 1px solid rgb(203, 213, 225);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(248, 250, 252) 0%,\n      rgb(239, 246, 255) 100%);\n}\n.legacy-ic[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n}\n.legacy-title[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 650;\n  color: rgb(15, 23, 42);\n}\n.legacy-desc[_ngcontent-%COMP%] {\n  margin-top: 0.15rem;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n  line-height: 1.45;\n}\n.revealed-box[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  border: 1px solid rgb(147, 197, 253);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(248, 250, 252) 0%,\n      rgb(239, 246, 255) 100%);\n  padding: 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n}\n.revealed-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.revealed-title[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 650;\n  color: rgb(15, 23, 42);\n}\n.revealed-close[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  color: rgb(100, 116, 139);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n}\n.revealed-close[_ngcontent-%COMP%]:hover {\n  background: rgba(15, 23, 42, 0.06);\n  color: rgb(15, 23, 42);\n}\n.revealed-close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.revealed-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n}\n.revealed-code-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.55rem 0.7rem;\n  border-radius: 10px;\n  background: rgb(15, 23, 42);\n}\n.revealed-code[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 160px;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n  color: rgb(226, 232, 240);\n  word-break: break-all;\n}\n.btn-copy-inline[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  border: none;\n  border-radius: 8px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.38rem 0.65rem;\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.btn-copy-inline[_ngcontent-%COMP%]:hover {\n  background: rgb(29, 78, 216);\n}\n.ops-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.65rem;\n  margin-top: auto;\n}\n.header-chip[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.7rem;\n  padding: 0.2rem 0.5rem;\n  border-radius: 6px;\n  background: rgb(241, 245, 249);\n  border: 1px solid rgb(226, 232, 240);\n  color: rgb(71, 85, 105);\n}\n.test-controls[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 0.65rem;\n}\n.test-select-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 210px;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.test-select-label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: rgb(71, 85, 105);\n}\n.test-select[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  padding: 0.52rem 0.7rem;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.78rem;\n  background: rgb(249, 250, 251);\n  color: rgb(17, 24, 39);\n}\n.test-feedback[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  border: 1px solid rgb(226, 232, 240);\n  padding: 0.75rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.45rem;\n}\n.test-feedback.ok[_ngcontent-%COMP%] {\n  background: rgb(240, 253, 244);\n  border-color: rgb(187, 247, 208);\n}\n.test-feedback.fail[_ngcontent-%COMP%] {\n  background: rgb(254, 242, 242);\n  border-color: rgb(254, 202, 202);\n}\n.test-feedback-top[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.45rem;\n}\n.test-fb-ic[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.test-feedback.ok[_ngcontent-%COMP%]   .test-fb-ic[_ngcontent-%COMP%], \n.test-feedback.ok[_ngcontent-%COMP%]   .test-fb-title[_ngcontent-%COMP%] {\n  color: rgb(22, 101, 52);\n}\n.test-feedback.fail[_ngcontent-%COMP%]   .test-fb-ic[_ngcontent-%COMP%], \n.test-feedback.fail[_ngcontent-%COMP%]   .test-fb-title[_ngcontent-%COMP%] {\n  color: rgb(185, 28, 28);\n}\n.test-fb-title[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 650;\n}\n.test-fb-pills[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-left: auto;\n}\n.fb-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  padding: 0.16rem 0.48rem;\n  border-radius: 999px;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: rgba(15, 23, 42, 0.07);\n  color: rgb(30, 41, 59);\n}\n.fb-pill-signed[_ngcontent-%COMP%] {\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(191, 219, 254);\n}\n.fb-pill-err[_ngcontent-%COMP%] {\n  background: rgb(254, 226, 226);\n  color: rgb(185, 28, 28);\n}\n.fb-pill-ic[_ngcontent-%COMP%] {\n  width: 13px;\n  height: 13px;\n  font-size: 13px;\n}\n.test-fb-msg[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n}\n.test-headers-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n  padding-top: 0.35rem;\n  border-top: 1px solid rgba(15, 23, 42, 0.08);\n}\n.test-headers-label[_ngcontent-%COMP%] {\n  font-size: 0.6875rem;\n  font-weight: 600;\n  color: rgb(100, 116, 139);\n}\n.test-headers-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.panel[_ngcontent-%COMP%] {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 14px;\n  background: #fff;\n  padding: 1.1rem 1.15rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  min-width: 0;\n  overflow: hidden;\n  margin-bottom: 1rem;\n}\n.panel-title[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  font-size: 0.9375rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.panel-ic[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(37, 99, 235);\n}\n.events-section[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n  min-width: 0;\n  overflow: hidden;\n}\n.section-heading[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem;\n  font-size: 1.0625rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n}\n.dark[_nghost-%COMP%]   .page[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .page[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .icon-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .icon-btn[_ngcontent-%COMP%]:hover {\n  background: rgb(51, 65, 85);\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .hero-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-card[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .hero-name[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-name[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .hero-sub[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-sub[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .panel-subcopy[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .panel-subcopy[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .toggle-wrap[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .toggle-wrap[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .status-pill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .status-pill.on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill.on[_ngcontent-%COMP%] {\n  color: rgb(187, 247, 208);\n}\n.dark[_nghost-%COMP%]   .status-pill.off[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill.off[_ngcontent-%COMP%] {\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .status-pill[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .status-pill[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  background: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .btn-outline[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-outline[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .btn-primary-solid[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-primary-solid[_ngcontent-%COMP%] {\n  background: rgb(59, 130, 246);\n  color: #fff;\n}\n.dark[_nghost-%COMP%]   .btn-primary-solid[_ngcontent-%COMP%]:hover:not(:disabled), .dark   [_nghost-%COMP%]   .btn-primary-solid[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(37, 99, 235);\n}\n.dark[_nghost-%COMP%]   .hero-url[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-url[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .url-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .url-ic[_ngcontent-%COMP%] {\n  color: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .url-text[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .url-text[_ngcontent-%COMP%] {\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .hero-desc[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-desc[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .config-strip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .config-strip[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .config-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .config-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .meta-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .meta-chip[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .meta-chip-all[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .meta-chip-all[_ngcontent-%COMP%] {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n}\n.dark[_nghost-%COMP%]   .hero-divider[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .hero-divider[_ngcontent-%COMP%] {\n  background: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .flows-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .flows-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .flows-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .flows-ic[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .native-select[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .native-select[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .test-select[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-select[_ngcontent-%COMP%] {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .test-select-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-select-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .pf-item[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pf-item[_ngcontent-%COMP%] {\n  border-bottom-color: rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .pf-name[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pf-name[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .pf-type[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pf-type[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .pf-count[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pf-count[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .pf-count-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pf-count-label[_ngcontent-%COMP%] {\n  color: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .pf-batch-link[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .pf-batch-link[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 99, 235, 0.18);\n}\n.dark[_nghost-%COMP%]   .pf-open[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pf-open[_ngcontent-%COMP%] {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .pf-batch-link[_ngcontent-%COMP%]:hover   .pf-open[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .pf-batch-link[_ngcontent-%COMP%]:hover   .pf-open[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.28);\n}\n.dark[_nghost-%COMP%]   .unlink[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .unlink[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.14);\n  color: rgb(252, 165, 165);\n}\n.dark[_nghost-%COMP%]   .unlink[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .unlink[_ngcontent-%COMP%]:hover {\n  background: rgba(248, 113, 113, 0.24);\n}\n.dark[_nghost-%COMP%]   .panel-empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .panel-empty[_ngcontent-%COMP%] {\n  background: rgba(15, 23, 42, 0.65);\n  border-color: rgb(51, 65, 85);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .panel-empty-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .panel-empty-ic[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .btn-link-flow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .btn-link-flow[_ngcontent-%COMP%] {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .btn-link-flow[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .btn-link-flow[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 99, 235, 0.28);\n}\n.dark[_nghost-%COMP%]   .sec-badge-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sec-badge-active[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.16);\n  color: rgb(187, 247, 208);\n  border-color: rgba(74, 222, 128, 0.4);\n}\n.dark[_nghost-%COMP%]   .sec-badge-legacy[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sec-badge-legacy[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.14);\n  color: rgb(203, 213, 225);\n  border-color: rgb(71, 85, 105);\n}\n.dark[_nghost-%COMP%]   .sec-badge-info[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .sec-badge-info[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n.dark[_nghost-%COMP%]   .secret-preview-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .secret-preview-box[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .secret-preview-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .secret-preview-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .secret-preview-code[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .secret-preview-code[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .grace-pill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .grace-pill[_ngcontent-%COMP%] {\n  background: rgba(99, 102, 241, 0.2);\n  border-color: rgba(165, 180, 252, 0.45);\n  color: rgb(199, 210, 254);\n}\n.dark[_nghost-%COMP%]   .legacy-callout[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .legacy-callout[_ngcontent-%COMP%] {\n  border-color: rgba(96, 165, 250, 0.35);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(15, 23, 42) 0%,\n      rgba(30, 58, 138, 0.28) 100%);\n}\n.dark[_nghost-%COMP%]   .legacy-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .legacy-ic[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .legacy-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .legacy-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .legacy-desc[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .legacy-desc[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .revealed-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .revealed-box[_ngcontent-%COMP%] {\n  border-color: rgba(96, 165, 250, 0.45);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(15, 23, 42) 0%,\n      rgba(30, 58, 138, 0.35) 100%);\n}\n.dark[_nghost-%COMP%]   .revealed-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .revealed-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .revealed-desc[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .revealed-desc[_ngcontent-%COMP%] {\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .revealed-close[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .revealed-close[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .revealed-close[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .revealed-close[_ngcontent-%COMP%]:hover {\n  background: rgba(148, 163, 184, 0.14);\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .revealed-code-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .revealed-code-row[_ngcontent-%COMP%] {\n  background: rgb(2, 6, 23);\n  border: 1px solid rgb(51, 65, 85);\n}\n.dark[_nghost-%COMP%]   .header-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .header-chip[_ngcontent-%COMP%] {\n  background: rgb(15, 23, 42);\n  border-color: rgb(51, 65, 85);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .test-feedback[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-feedback[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .test-feedback.ok[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-feedback.ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.12);\n  border-color: rgba(74, 222, 128, 0.35);\n}\n.dark[_nghost-%COMP%]   .test-feedback.ok[_ngcontent-%COMP%]   .test-fb-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-feedback.ok[_ngcontent-%COMP%]   .test-fb-ic[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .test-feedback.ok[_ngcontent-%COMP%]   .test-fb-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-feedback.ok[_ngcontent-%COMP%]   .test-fb-title[_ngcontent-%COMP%] {\n  color: rgb(187, 247, 208);\n}\n.dark[_nghost-%COMP%]   .test-feedback.fail[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-feedback.fail[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.1);\n  border-color: rgba(248, 113, 113, 0.35);\n}\n.dark[_nghost-%COMP%]   .test-feedback.fail[_ngcontent-%COMP%]   .test-fb-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-feedback.fail[_ngcontent-%COMP%]   .test-fb-ic[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .test-feedback.fail[_ngcontent-%COMP%]   .test-fb-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-feedback.fail[_ngcontent-%COMP%]   .test-fb-title[_ngcontent-%COMP%] {\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .fb-pill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .fb-pill[_ngcontent-%COMP%] {\n  background: rgba(148, 163, 184, 0.16);\n  color: rgb(226, 232, 240);\n}\n.dark[_nghost-%COMP%]   .fb-pill-signed[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .fb-pill-signed[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, 0.24);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n.dark[_nghost-%COMP%]   .fb-pill-err[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .fb-pill-err[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.18);\n  color: rgb(254, 202, 202);\n}\n.dark[_nghost-%COMP%]   .test-fb-msg[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-fb-msg[_ngcontent-%COMP%] {\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .test-headers-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-headers-row[_ngcontent-%COMP%] {\n  border-top-color: rgba(148, 163, 184, 0.18);\n}\n.dark[_nghost-%COMP%]   .test-headers-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .test-headers-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n.dark[_nghost-%COMP%]   .panel-title[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .panel-title[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n.dark[_nghost-%COMP%]   .panel-ic[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .panel-ic[_ngcontent-%COMP%] {\n  color: rgb(147, 197, 253);\n}\n.dark[_nghost-%COMP%]   .section-heading[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .section-heading[_ngcontent-%COMP%] {\n  color: rgb(248, 250, 252);\n}\n/*# sourceMappingURL=webhook-detail.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WebhookDetailComponent, [{
    type: Component,
    args: [{ selector: "webhook-detail", standalone: true, imports: [
      ClipboardModule,
      CommonModule,
      FormsModule,
      RouterModule,
      TranslocoModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      WebhookStatsBarsComponent,
      WebhookEventsComponent,
      VerifikDocsLinkComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="page">
        <div class="inner">
            <div *ngIf="loading" class="state-loading">
                <mat-progress-spinner diameter="40" mode="indeterminate"></mat-progress-spinner>
            </div>

            <ng-container *ngIf="!loading && webhookData">
                <section class="hero-card">
                    <div class="hero-top">
                        <button type="button" class="icon-btn" (click)="back()" [attr.aria-label]="t('webhooks.detail.back')">
                            <mat-icon svgIcon="heroicons_outline:arrow-left"></mat-icon>
                        </button>
                        <div class="hero-title-block">
                            <h1 class="hero-name">{{ webhookData.name || t('webhooks.detail.unnamed') }}</h1>
                            <p class="hero-sub">{{ t('webhooks.detail.subtitle') }}</p>
                        </div>
                        <div class="hero-actions">
                            <verifik-docs-link topic="webhooks"></verifik-docs-link>
                            <div class="toggle-wrap">
                                <span class="status-pill" [class.on]="webhookData.isActive" [class.off]="!webhookData.isActive">
                                    <span class="dot"></span>
                                    {{ webhookData.isActive ? t('webhooks.list.card.active') : t('webhooks.list.card.disabled') }}
                                </span>
                                <mat-slide-toggle
                                    [(ngModel)]="webhookData.isActive"
                                    (change)="activeWebhook()"
                                    color="primary"
                                ></mat-slide-toggle>
                            </div>
                            <button type="button" class="btn-outline" (click)="edit()">
                                <mat-icon class="btn-ic" svgIcon="heroicons_outline:pencil-square"></mat-icon>
                                {{ t('webhooks.list.edit') }}
                            </button>
                        </div>
                    </div>

                    <div class="hero-url">
                        <mat-icon class="url-ic" svgIcon="heroicons_outline:link"></mat-icon>
                        <code class="url-text">{{ webhookData.url }}</code>
                    </div>

                    <p class="hero-desc" *ngIf="webhookData.description">{{ webhookData.description }}</p>

                    <div class="config-strip">
                        <div class="config-group">
                            <span class="config-label">
                                <mat-icon class="config-ic" svgIcon="heroicons_outline:funnel"></mat-icon>
                                {{ t('webhooks.events_filter.label') }}
                            </span>
                            <div class="config-chips">
                                <span *ngIf="!subscribedEvents.length" class="meta-chip meta-chip-all">
                                    {{ t('webhooks.events_filter.all_events') }}
                                </span>
                                <code *ngFor="let ev of subscribedEvents" class="meta-chip meta-chip-mono">
                                    {{ ev }}
                                </code>
                            </div>
                        </div>

                        <div class="config-group config-group-right">
                            <span class="config-label">
                                <mat-icon class="config-ic" svgIcon="heroicons_outline:clock"></mat-icon>
                                {{ t('webhooks.timeout.short_label') }}
                            </span>
                            <span class="meta-chip meta-chip-mono">{{ effectiveTimeoutMs | number }} ms</span>
                        </div>
                    </div>

                    <div class="hero-divider"></div>

                    <div class="flows-header">
                        <h2 class="flows-title">
                            <mat-icon class="flows-ic" svgIcon="heroicons_outline:folder"></mat-icon>
                            {{ t('webhooks.details.related_project') }}
                        </h2>
                        <select
                            class="native-select"
                            [ngModel]="projectFlowSelected"
                            (ngModelChange)="onProjectFlowFilterChange($event)"
                        >
                            <option value="">{{ t('webhooks.details.all') }}</option>
                            <option *ngFor="let pf of webhookData.projectFlow" [value]="pf._id">
                                {{ pf.project?.name }} ({{ pf.type }})
                            </option>
                        </select>
                    </div>

                    <ul class="pf-list" *ngIf="hasLinkedSources(webhookData)">
                        <li class="pf-item" *ngFor="let pf of webhookData.projectFlow">
                            <div class="pf-info">
                                <span class="pf-name">{{ pf.project?.name || '\u2014' }}</span>
                                <span class="pf-type">{{ pf.type }}</span>
                            </div>
                            <div class="pf-meta">
                                <span class="pf-count" *ngIf="webhookData.statistics?.[pf._id]">
                                    {{ webhookData.statistics[pf._id].total || 0 }}
                                    <span class="pf-count-label">{{ t('webhooks.details.events') }}</span>
                                </span>
                                <button type="button" class="unlink" (click)="unlinkProject(pf)" [attr.aria-label]="t('webhooks.details.unlink_title')">
                                    <mat-icon svgIcon="heroicons_outline:trash"></mat-icon>
                                </button>
                            </div>
                        </li>
                        <li class="pf-item" *ngFor="let config of webhookData.batchConfigurations">
                            <a
                                *ngIf="batchConfigId(config) as configId"
                                class="pf-batch-link"
                                [routerLink]="['/smart-batch', configId]"
                            >
                                <span class="pf-info">
                                    <span class="pf-name">{{ batchConfigName(config) }}</span>
                                    <span class="pf-type">{{ t('webhooks.details.batch_configuration') }}</span>
                                </span>
                                <span class="pf-open">{{ t('webhooks.list.view') }}</span>
                            </a>
                        </li>
                    </ul>

                    <div class="panel-empty" *ngIf="!hasLinkedSources(webhookData)">
                        <mat-icon class="panel-empty-ic" svgIcon="heroicons_outline:information-circle"></mat-icon>
                        <span>{{ t('webhooks.list.card.not_related_projects') }}</span>
                    </div>

                    <button type="button" class="btn-link-flow" (click)="openLinkProject()">
                        <mat-icon class="btn-ic" svgIcon="heroicons_outline:plus"></mat-icon>
                        {{ t('webhooks.details.add-project') }}
                    </button>
                </section>

                <!-- Signing & Security + Signed Test Webhook Grid -->
                <div class="ops-grid">
                    <section class="panel ops-panel">
                        <div class="panel-head-row">
                            <h2 class="panel-title">
                                <mat-icon class="panel-ic" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                {{ t('webhooks.signing.title') }}
                            </h2>
                            <span
                                class="sec-badge"
                                [class.sec-badge-active]="hasSigningSecret"
                                [class.sec-badge-legacy]="!hasSigningSecret"
                            >
                                {{
                                    hasSigningSecret
                                        ? t('webhooks.signing.status_active')
                                        : t('webhooks.signing.status_legacy')
                                }}
                            </span>
                        </div>

                        <p class="panel-subcopy">
                            {{ t('webhooks.signing.subtitle') }}
                        </p>

                        <div class="secret-preview-box" *ngIf="hasSigningSecret; else legacyUnsigned">
                            <div class="secret-preview-meta">
                                <span class="secret-preview-label">{{ t('webhooks.signing.secret_preview_label') }}</span>
                                <code class="secret-preview-code">{{ webhookData.signingSecretPreview }}</code>
                            </div>
                            <span class="grace-pill" *ngIf="graceWindowRemaining as remaining">
                                <mat-icon class="grace-ic" svgIcon="heroicons_outline:clock"></mat-icon>
                                {{ t('webhooks.signing.grace_window', { remaining }) }}
                            </span>
                        </div>

                        <ng-template #legacyUnsigned>
                            <div class="legacy-callout">
                                <mat-icon class="legacy-ic" svgIcon="heroicons_outline:key"></mat-icon>
                                <div>
                                    <div class="legacy-title">{{ t('webhooks.signing.legacy_title') }}</div>
                                    <div class="legacy-desc">{{ t('webhooks.signing.legacy_description') }}</div>
                                </div>
                            </div>
                        </ng-template>

                        <!-- One-time secret reveal card after rotate / generate -->
                        <div class="revealed-box" *ngIf="revealedSecret" role="status" aria-live="polite">
                            <div class="revealed-head">
                                <span class="revealed-title">{{ t('webhooks.signing.one_time_title') }}</span>
                                <button
                                    type="button"
                                    class="revealed-close"
                                    (click)="dismissRevealedSecret()"
                                    [attr.aria-label]="t('webhooks.signing.dismiss')"
                                >
                                    <mat-icon svgIcon="heroicons_outline:x-mark"></mat-icon>
                                </button>
                            </div>
                            <p class="revealed-desc">{{ t('webhooks.signing.one_time_description') }}</p>
                            <div class="revealed-code-row">
                                <code class="revealed-code">{{ revealedSecret }}</code>
                                <button type="button" class="btn-copy-inline" (click)="copyRevealedSecret()">
                                    <mat-icon
                                        class="btn-ic-sm"
                                        [svgIcon]="secretCopied ? 'heroicons_outline:check' : 'heroicons_outline:clipboard-document'"
                                    ></mat-icon>
                                    {{ secretCopied ? t('webhooks.signing.copied_short') : t('webhooks.signing.copy_secret') }}
                                </button>
                            </div>
                        </div>

                        <div class="ops-actions">
                            <button
                                type="button"
                                class="btn-outline"
                                [disabled]="rotatingSecret"
                                (click)="confirmRotateSecret()"
                            >
                                <mat-progress-spinner
                                    *ngIf="rotatingSecret"
                                    diameter="15"
                                    mode="indeterminate"
                                ></mat-progress-spinner>
                                <mat-icon
                                    *ngIf="!rotatingSecret"
                                    class="btn-ic"
                                    [svgIcon]="hasSigningSecret ? 'heroicons_outline:arrow-path' : 'heroicons_outline:key'"
                                ></mat-icon>
                                {{
                                    hasSigningSecret
                                        ? t('webhooks.signing.rotate_btn')
                                        : t('webhooks.signing.generate_btn')
                                }}
                            </button>
                            <span class="header-chip">X-Verifik-Signature</span>
                        </div>
                    </section>

                    <section class="panel ops-panel">
                        <div class="panel-head-row">
                            <h2 class="panel-title">
                                <mat-icon class="panel-ic" svgIcon="heroicons_outline:paper-airplane"></mat-icon>
                                {{ t('webhooks.test.title') }}
                            </h2>
                            <span class="sec-badge sec-badge-info" *ngIf="hasSigningSecret">
                                {{ t('webhooks.signing.hmac_signed') }}
                            </span>
                        </div>

                        <p class="panel-subcopy">
                            {{ t('webhooks.test.subtitle') }}
                        </p>

                        <div class="test-controls">
                            <label class="test-select-wrap">
                                <span class="test-select-label">{{ t('webhooks.test.event_type_label') }}</span>
                                <select class="test-select" [(ngModel)]="selectedTestType">
                                    <option *ngFor="let sampleType of sampleEventTypes" [value]="sampleType">
                                        {{ sampleType }}
                                    </option>
                                </select>
                            </label>
                            <button
                                type="button"
                                class="btn-primary-solid"
                                [disabled]="testingWebhook"
                                (click)="runSignedTest()"
                            >
                                <mat-progress-spinner
                                    *ngIf="testingWebhook"
                                    diameter="15"
                                    mode="indeterminate"
                                ></mat-progress-spinner>
                                <mat-icon
                                    *ngIf="!testingWebhook"
                                    class="btn-ic"
                                    svgIcon="heroicons_outline:bolt"
                                ></mat-icon>
                                {{ testingWebhook ? t('webhooks.new.testing') : t('webhooks.test.send_btn') }}
                            </button>
                        </div>

                        <div
                            *ngIf="testResult"
                            class="test-feedback"
                            [class.ok]="testResult.status === 'success' || testResult.reachable === true"
                            [class.fail]="testResult.status === 'fail' || testResult.reachable === false"
                        >
                            <div class="test-feedback-top">
                                <mat-icon
                                    class="test-fb-ic"
                                    [svgIcon]="
                                        testResult.status === 'success' || testResult.reachable === true
                                            ? 'heroicons_outline:check-circle'
                                            : 'heroicons_outline:x-circle'
                                    "
                                ></mat-icon>
                                <span class="test-fb-title">
                                    {{
                                        testResult.status === 'success' || testResult.reachable === true
                                            ? t('webhooks.new.test_success_message')
                                            : t('webhooks.new.test_failed_message')
                                    }}
                                </span>
                                <div class="test-fb-pills">
                                    <span *ngIf="testResult.statusCode != null" class="fb-pill">
                                        HTTP {{ testResult.statusCode }}
                                    </span>
                                    <span *ngIf="testResult.latencyMs != null" class="fb-pill">
                                        {{ testResult.latencyMs }} ms
                                    </span>
                                    <span *ngIf="testResult.signed === true" class="fb-pill fb-pill-signed">
                                        <mat-icon class="fb-pill-ic" svgIcon="heroicons_outline:shield-check"></mat-icon>
                                        {{ t('webhooks.signing.hmac_signed') }}
                                    </span>
                                    <span *ngIf="testResult.errorCode" class="fb-pill fb-pill-err">
                                        {{ testResult.errorCode }}
                                    </span>
                                </div>
                            </div>
                            <p class="test-fb-msg" *ngIf="testResult.message">{{ testResult.message }}</p>
                            <div class="test-headers-row" *ngIf="testResult.headersSent?.length">
                                <span class="test-headers-label">{{ t('webhooks.test.headers_sent') }}</span>
                                <div class="test-headers-chips">
                                    <code *ngFor="let h of testResult.headersSent" class="header-chip">{{ h }}</code>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <section class="panel">
                    <h2 class="panel-title">
                        <mat-icon class="panel-ic" svgIcon="heroicons_outline:chart-bar"></mat-icon>
                        {{ t('webhooks.graph.activity') }}
                    </h2>
                    <webhook-stats-bars [statistics]="webhookData.statisticsByDay" [days]="30"></webhook-stats-bars>
                </section>

                <section class="events-section">
                    <h2 class="section-heading">{{ t('webhooks.events.section_title') }}</h2>
                    <webhook-events
                        [webhookId]="webhookId"
                        [initialEvents]="eventsData"
                        [initialPaginator]="eventsMeta"
                        [projectFlowFilter]="projectFlowSelected"
                    ></webhook-events>
                </section>
            </ng-container>
        </div>
    </div>
</ng-container>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-monitor/webhooks/webhook-detail.component.scss */\n:host {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n}\n.page {\n  min-height: 100%;\n  width: 100%;\n  box-sizing: border-box;\n  background: rgb(249, 250, 251);\n}\n.inner {\n  width: 100%;\n  max-width: none;\n  margin: 0;\n  padding: 2rem 1.25rem 3rem;\n  box-sizing: border-box;\n}\n.state-loading {\n  display: flex;\n  justify-content: center;\n  padding: 4rem;\n}\n.hero-card {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 16px;\n  background: #fff;\n  padding: 1.25rem 1.35rem;\n  margin-bottom: 1rem;\n  min-width: 0;\n  overflow: hidden;\n}\n.hero-top {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.icon-btn {\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  border-radius: 10px;\n  width: 40px;\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: rgb(107, 114, 128);\n  flex-shrink: 0;\n}\n.icon-btn:hover {\n  background: rgb(249, 250, 251);\n  color: rgb(17, 24, 39);\n}\n.hero-title-block {\n  flex: 1;\n  min-width: 180px;\n}\n.hero-name {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 650;\n  letter-spacing: -0.03em;\n  color: rgb(17, 24, 39);\n}\n.hero-sub {\n  margin: 0.25rem 0 0;\n  font-size: 0.875rem;\n  color: rgb(107, 114, 128);\n}\n.hero-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.65rem;\n}\n.toggle-wrap {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding: 0.35rem 0.65rem;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 12px;\n  background: rgb(249, 250, 251);\n}\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.status-pill .dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 999px;\n  background: rgb(209, 213, 219);\n}\n.status-pill.on .dot {\n  background: rgb(34, 197, 94);\n}\n.status-pill.off .dot {\n  background: rgb(156, 163, 175);\n}\n.btn-outline {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  border: 1px solid rgb(229, 231, 235);\n  background: #fff;\n  border-radius: 10px;\n  padding: 0.5rem 0.85rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(55, 65, 81);\n  cursor: pointer;\n}\n.btn-outline:hover:not(:disabled) {\n  background: rgb(249, 250, 251);\n}\n.btn-outline:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.btn-primary-solid {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  border: none;\n  border-radius: 10px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.55rem 0.95rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.btn-primary-solid:hover:not(:disabled) {\n  background: rgb(29, 78, 216);\n}\n.btn-primary-solid:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.btn-ic {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.btn-ic-sm {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.hero-url {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  padding: 0.55rem 0.85rem;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  background: rgb(249, 250, 251);\n  min-width: 0;\n  overflow: hidden;\n}\n.url-ic {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  color: rgb(156, 163, 175);\n  flex-shrink: 0;\n}\n.url-text {\n  font-size: 0.8125rem;\n  color: rgb(55, 65, 81);\n  word-break: break-all;\n  min-width: 0;\n}\n.hero-desc {\n  margin: 0.65rem 0 0;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(107, 114, 128);\n}\n.config-strip {\n  margin-top: 0.85rem;\n  padding: 0.7rem 0.85rem;\n  border-radius: 12px;\n  border: 1px solid rgb(231, 229, 228);\n  background: rgb(250, 250, 249);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem 1.25rem;\n}\n.config-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n  min-width: 0;\n}\n.config-group-right {\n  flex-shrink: 0;\n}\n.config-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: rgb(120, 113, 108);\n}\n.config-ic {\n  width: 14px;\n  height: 14px;\n  font-size: 14px;\n}\n.config-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n}\n.meta-chip {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.22rem 0.55rem;\n  border-radius: 8px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  border: 1px solid rgb(214, 211, 209);\n  background: #fff;\n  color: rgb(41, 37, 36);\n}\n.meta-chip-all {\n  border-color: rgb(191, 219, 254);\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n}\n.meta-chip-mono {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-variant-numeric: tabular-nums;\n}\n.hero-divider {\n  height: 1px;\n  background: rgb(229, 231, 235);\n  margin: 1rem 0;\n}\n.flows-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.65rem;\n  margin-bottom: 0.75rem;\n}\n.flows-title {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  font-size: 0.9375rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.flows-ic {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(37, 99, 235);\n}\n.native-select {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  padding: 0.4rem 0.65rem;\n  font-size: 0.8125rem;\n  background: rgb(249, 250, 251);\n  color: rgb(55, 65, 81);\n  max-width: 220px;\n}\n.pf-list {\n  list-style: none;\n  margin: 0 0 0.75rem;\n  padding: 0;\n  max-height: 240px;\n  overflow-y: auto;\n}\n.pf-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.55rem 0;\n  border-bottom: 1px solid rgb(243, 244, 246);\n}\n.pf-item:last-child {\n  border-bottom: none;\n}\n.pf-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n  min-width: 0;\n}\n.pf-name {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: rgb(17, 24, 39);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pf-type {\n  font-size: 0.75rem;\n  color: rgb(107, 114, 128);\n}\n.pf-meta {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-shrink: 0;\n}\n.pf-count {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: rgb(37, 99, 235);\n}\n.pf-count-label {\n  font-weight: 500;\n  font-size: 0.7rem;\n  color: rgb(107, 114, 128);\n  margin-left: 0.15rem;\n}\n.pf-batch-link {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  text-decoration: none;\n  color: inherit;\n  border-radius: 10px;\n  padding: 0.15rem 0.25rem;\n  margin: -0.15rem -0.25rem;\n}\n.pf-batch-link:hover {\n  background: rgb(239, 246, 255);\n}\n.pf-open {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid rgb(219, 234, 254);\n  background: rgb(239, 246, 255);\n  color: rgb(37, 99, 235);\n  border-radius: 8px;\n  padding: 0.3rem 0.65rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-decoration: none;\n  flex-shrink: 0;\n}\n.pf-batch-link:hover .pf-open {\n  background: rgb(219, 234, 254);\n}\n.unlink {\n  border: none;\n  background: rgb(254, 242, 242);\n  color: rgb(220, 38, 38);\n  border-radius: 8px;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.unlink:hover {\n  background: rgb(254, 226, 226);\n}\n.unlink mat-icon {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n.panel-empty {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.8125rem;\n  color: rgb(71, 85, 105);\n  background: rgb(248, 250, 252);\n  border: 1px solid rgb(226, 232, 240);\n  padding: 0.7rem 0.85rem;\n  border-radius: 10px;\n  margin-bottom: 0.75rem;\n}\n.panel-empty-ic {\n  width: 17px;\n  height: 17px;\n  font-size: 17px;\n  color: rgb(100, 116, 139);\n  flex-shrink: 0;\n}\n.btn-link-flow {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45rem;\n  width: 100%;\n  border: 1px dashed rgb(191, 219, 254);\n  border-radius: 10px;\n  background: rgb(239, 246, 255);\n  color: rgb(37, 99, 235);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  padding: 0.55rem 1rem;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.btn-link-flow:hover {\n  background: rgb(219, 234, 254);\n}\n.ops-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n@media (min-width: 960px) {\n  .ops-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.ops-panel {\n  margin-bottom: 0 !important;\n  gap: 0.85rem !important;\n}\n.panel-head-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.panel-subcopy {\n  margin: 0;\n  font-size: 0.8125rem;\n  line-height: 1.45;\n  color: rgb(107, 114, 128);\n}\n.sec-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.22rem 0.55rem;\n  border-radius: 999px;\n  font-size: 0.6875rem;\n  font-weight: 700;\n  letter-spacing: 0.03em;\n  text-transform: uppercase;\n}\n.sec-badge-active {\n  background: rgb(240, 253, 244);\n  color: rgb(22, 101, 52);\n  border: 1px solid rgb(187, 247, 208);\n}\n.sec-badge-legacy {\n  background: rgb(241, 245, 249);\n  color: rgb(71, 85, 105);\n  border: 1px solid rgb(203, 213, 225);\n}\n.sec-badge-info {\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(191, 219, 254);\n}\n.secret-preview-box {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.65rem;\n  padding: 0.7rem 0.85rem;\n  border-radius: 12px;\n  border: 1px solid rgb(226, 232, 240);\n  background: rgb(248, 250, 252);\n}\n.secret-preview-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.secret-preview-label {\n  font-size: 0.6875rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: rgb(100, 116, 139);\n}\n.secret-preview-code {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: rgb(15, 23, 42);\n}\n.grace-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.28rem 0.6rem;\n  border-radius: 999px;\n  background: rgb(238, 242, 255);\n  border: 1px solid rgb(199, 210, 254);\n  color: rgb(67, 56, 202);\n  font-size: 0.72rem;\n  font-weight: 600;\n}\n.grace-ic {\n  width: 14px;\n  height: 14px;\n  font-size: 14px;\n}\n.legacy-callout {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.65rem;\n  padding: 0.75rem 0.85rem;\n  border-radius: 12px;\n  border: 1px solid rgb(203, 213, 225);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(248, 250, 252) 0%,\n      rgb(239, 246, 255) 100%);\n}\n.legacy-ic {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(37, 99, 235);\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n}\n.legacy-title {\n  font-size: 0.8125rem;\n  font-weight: 650;\n  color: rgb(15, 23, 42);\n}\n.legacy-desc {\n  margin-top: 0.15rem;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n  line-height: 1.45;\n}\n.revealed-box {\n  border-radius: 12px;\n  border: 1px solid rgb(147, 197, 253);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(248, 250, 252) 0%,\n      rgb(239, 246, 255) 100%);\n  padding: 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.55rem;\n}\n.revealed-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n}\n.revealed-title {\n  font-size: 0.8125rem;\n  font-weight: 650;\n  color: rgb(15, 23, 42);\n}\n.revealed-close {\n  border: none;\n  background: transparent;\n  color: rgb(100, 116, 139);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n}\n.revealed-close:hover {\n  background: rgba(15, 23, 42, 0.06);\n  color: rgb(15, 23, 42);\n}\n.revealed-close mat-icon {\n  width: 15px;\n  height: 15px;\n  font-size: 15px;\n}\n.revealed-desc {\n  margin: 0;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n}\n.revealed-code-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.55rem 0.7rem;\n  border-radius: 10px;\n  background: rgb(15, 23, 42);\n}\n.revealed-code {\n  flex: 1;\n  min-width: 160px;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.75rem;\n  color: rgb(226, 232, 240);\n  word-break: break-all;\n}\n.btn-copy-inline {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  border: none;\n  border-radius: 8px;\n  background: rgb(37, 99, 235);\n  color: #fff;\n  padding: 0.38rem 0.65rem;\n  font-size: 0.72rem;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.btn-copy-inline:hover {\n  background: rgb(29, 78, 216);\n}\n.ops-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.65rem;\n  margin-top: auto;\n}\n.header-chip {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.7rem;\n  padding: 0.2rem 0.5rem;\n  border-radius: 6px;\n  background: rgb(241, 245, 249);\n  border: 1px solid rgb(226, 232, 240);\n  color: rgb(71, 85, 105);\n}\n.test-controls {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 0.65rem;\n}\n.test-select-wrap {\n  flex: 1;\n  min-width: 210px;\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.test-select-label {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: rgb(71, 85, 105);\n}\n.test-select {\n  width: 100%;\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 10px;\n  padding: 0.52rem 0.7rem;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    "Liberation Mono",\n    "Courier New",\n    monospace;\n  font-size: 0.78rem;\n  background: rgb(249, 250, 251);\n  color: rgb(17, 24, 39);\n}\n.test-feedback {\n  border-radius: 12px;\n  border: 1px solid rgb(226, 232, 240);\n  padding: 0.75rem 0.85rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.45rem;\n}\n.test-feedback.ok {\n  background: rgb(240, 253, 244);\n  border-color: rgb(187, 247, 208);\n}\n.test-feedback.fail {\n  background: rgb(254, 242, 242);\n  border-color: rgb(254, 202, 202);\n}\n.test-feedback-top {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.45rem;\n}\n.test-fb-ic {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n  flex-shrink: 0;\n}\n.test-feedback.ok .test-fb-ic,\n.test-feedback.ok .test-fb-title {\n  color: rgb(22, 101, 52);\n}\n.test-feedback.fail .test-fb-ic,\n.test-feedback.fail .test-fb-title {\n  color: rgb(185, 28, 28);\n}\n.test-fb-title {\n  font-size: 0.8125rem;\n  font-weight: 650;\n}\n.test-fb-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.35rem;\n  margin-left: auto;\n}\n.fb-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.25rem;\n  padding: 0.16rem 0.48rem;\n  border-radius: 999px;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  background: rgba(15, 23, 42, 0.07);\n  color: rgb(30, 41, 59);\n}\n.fb-pill-signed {\n  background: rgb(239, 246, 255);\n  color: rgb(29, 78, 216);\n  border: 1px solid rgb(191, 219, 254);\n}\n.fb-pill-err {\n  background: rgb(254, 226, 226);\n  color: rgb(185, 28, 28);\n}\n.fb-pill-ic {\n  width: 13px;\n  height: 13px;\n  font-size: 13px;\n}\n.test-fb-msg {\n  margin: 0;\n  font-size: 0.75rem;\n  color: rgb(71, 85, 105);\n}\n.test-headers-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n  padding-top: 0.35rem;\n  border-top: 1px solid rgba(15, 23, 42, 0.08);\n}\n.test-headers-label {\n  font-size: 0.6875rem;\n  font-weight: 600;\n  color: rgb(100, 116, 139);\n}\n.test-headers-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n}\n.panel {\n  border: 1px solid rgb(229, 231, 235);\n  border-radius: 14px;\n  background: #fff;\n  padding: 1.1rem 1.15rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  min-width: 0;\n  overflow: hidden;\n  margin-bottom: 1rem;\n}\n.panel-title {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.45rem;\n  font-size: 0.9375rem;\n  font-weight: 650;\n  color: rgb(17, 24, 39);\n}\n.panel-ic {\n  width: 20px;\n  height: 20px;\n  font-size: 20px;\n  color: rgb(37, 99, 235);\n}\n.events-section {\n  margin-top: 0.5rem;\n  min-width: 0;\n  overflow: hidden;\n}\n.section-heading {\n  margin: 0 0 0.75rem;\n  font-size: 1.0625rem;\n  font-weight: 650;\n  letter-spacing: -0.02em;\n  color: rgb(17, 24, 39);\n}\n:host-context(.dark) .page {\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .icon-btn {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .icon-btn:hover {\n  background: rgb(51, 65, 85);\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .hero-card {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .hero-name {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .hero-sub,\n:host-context(.dark) .panel-subcopy {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .toggle-wrap {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .status-pill {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .status-pill.on {\n  color: rgb(187, 247, 208);\n}\n:host-context(.dark) .status-pill.off {\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .status-pill .dot {\n  background: rgb(100, 116, 139);\n}\n:host-context(.dark) .btn-outline {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .btn-outline:hover:not(:disabled) {\n  background: rgb(51, 65, 85);\n}\n:host-context(.dark) .btn-primary-solid {\n  background: rgb(59, 130, 246);\n  color: #fff;\n}\n:host-context(.dark) .btn-primary-solid:hover:not(:disabled) {\n  background: rgb(37, 99, 235);\n}\n:host-context(.dark) .hero-url {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .url-ic {\n  color: rgb(100, 116, 139);\n}\n:host-context(.dark) .url-text {\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .hero-desc {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .config-strip {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .config-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .meta-chip {\n  border-color: rgb(71, 85, 105);\n  background: rgb(30, 41, 59);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .meta-chip-all {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n}\n:host-context(.dark) .hero-divider {\n  background: rgb(51, 65, 85);\n}\n:host-context(.dark) .flows-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .flows-ic {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .native-select,\n:host-context(.dark) .test-select {\n  border-color: rgb(71, 85, 105);\n  background: rgb(15, 23, 42);\n  color: rgb(226, 232, 240);\n  color-scheme: dark;\n}\n:host-context(.dark) .test-select-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .pf-item {\n  border-bottom-color: rgb(51, 65, 85);\n}\n:host-context(.dark) .pf-name {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .pf-type {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .pf-count {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .pf-count-label {\n  color: rgb(100, 116, 139);\n}\n:host-context(.dark) .pf-batch-link:hover {\n  background: rgba(37, 99, 235, 0.18);\n}\n:host-context(.dark) .pf-open {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .pf-batch-link:hover .pf-open {\n  background: rgba(37, 99, 235, 0.28);\n}\n:host-context(.dark) .unlink {\n  background: rgba(248, 113, 113, 0.14);\n  color: rgb(252, 165, 165);\n}\n:host-context(.dark) .unlink:hover {\n  background: rgba(248, 113, 113, 0.24);\n}\n:host-context(.dark) .panel-empty {\n  background: rgba(15, 23, 42, 0.65);\n  border-color: rgb(51, 65, 85);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .panel-empty-ic {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .btn-link-flow {\n  border-color: rgba(96, 165, 250, 0.45);\n  background: rgba(37, 99, 235, 0.18);\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .btn-link-flow:hover {\n  background: rgba(37, 99, 235, 0.28);\n}\n:host-context(.dark) .sec-badge-active {\n  background: rgba(34, 197, 94, 0.16);\n  color: rgb(187, 247, 208);\n  border-color: rgba(74, 222, 128, 0.4);\n}\n:host-context(.dark) .sec-badge-legacy {\n  background: rgba(148, 163, 184, 0.14);\n  color: rgb(203, 213, 225);\n  border-color: rgb(71, 85, 105);\n}\n:host-context(.dark) .sec-badge-info {\n  background: rgba(37, 99, 235, 0.22);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n:host-context(.dark) .secret-preview-box {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .secret-preview-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .secret-preview-code {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .grace-pill {\n  background: rgba(99, 102, 241, 0.2);\n  border-color: rgba(165, 180, 252, 0.45);\n  color: rgb(199, 210, 254);\n}\n:host-context(.dark) .legacy-callout {\n  border-color: rgba(96, 165, 250, 0.35);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(15, 23, 42) 0%,\n      rgba(30, 58, 138, 0.28) 100%);\n}\n:host-context(.dark) .legacy-ic {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .legacy-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .legacy-desc {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .revealed-box {\n  border-color: rgba(96, 165, 250, 0.45);\n  background:\n    linear-gradient(\n      135deg,\n      rgb(15, 23, 42) 0%,\n      rgba(30, 58, 138, 0.35) 100%);\n}\n:host-context(.dark) .revealed-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .revealed-desc {\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .revealed-close {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .revealed-close:hover {\n  background: rgba(148, 163, 184, 0.14);\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .revealed-code-row {\n  background: rgb(2, 6, 23);\n  border: 1px solid rgb(51, 65, 85);\n}\n:host-context(.dark) .header-chip {\n  background: rgb(15, 23, 42);\n  border-color: rgb(51, 65, 85);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .test-feedback {\n  border-color: rgb(51, 65, 85);\n  background: rgb(15, 23, 42);\n}\n:host-context(.dark) .test-feedback.ok {\n  background: rgba(34, 197, 94, 0.12);\n  border-color: rgba(74, 222, 128, 0.35);\n}\n:host-context(.dark) .test-feedback.ok .test-fb-ic,\n:host-context(.dark) .test-feedback.ok .test-fb-title {\n  color: rgb(187, 247, 208);\n}\n:host-context(.dark) .test-feedback.fail {\n  background: rgba(248, 113, 113, 0.1);\n  border-color: rgba(248, 113, 113, 0.35);\n}\n:host-context(.dark) .test-feedback.fail .test-fb-ic,\n:host-context(.dark) .test-feedback.fail .test-fb-title {\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .fb-pill {\n  background: rgba(148, 163, 184, 0.16);\n  color: rgb(226, 232, 240);\n}\n:host-context(.dark) .fb-pill-signed {\n  background: rgba(37, 99, 235, 0.24);\n  color: rgb(191, 219, 254);\n  border-color: rgba(96, 165, 250, 0.45);\n}\n:host-context(.dark) .fb-pill-err {\n  background: rgba(248, 113, 113, 0.18);\n  color: rgb(254, 202, 202);\n}\n:host-context(.dark) .test-fb-msg {\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .test-headers-row {\n  border-top-color: rgba(148, 163, 184, 0.18);\n}\n:host-context(.dark) .test-headers-label {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .panel {\n  border-color: rgb(51, 65, 85);\n  background: rgb(30, 41, 59);\n}\n:host-context(.dark) .panel-title {\n  color: rgb(248, 250, 252);\n}\n:host-context(.dark) .panel-ic {\n  color: rgb(147, 197, 253);\n}\n:host-context(.dark) .section-heading {\n  color: rgb(248, 250, 252);\n}\n/*# sourceMappingURL=webhook-detail.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WebhookDetailComponent, { className: "WebhookDetailComponent", filePath: "src/app/modules/smart-monitor/webhooks/webhook-detail.component.ts", lineNumber: 56 });
})();
export {
  WebhookDetailComponent
};
//# sourceMappingURL=chunk-CZ7B573Z.js.map
