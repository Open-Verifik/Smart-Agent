import {
  KYB_COUNTRY_CHECKS,
  KYB_DEFAULT_CHECK_ENDPOINTS,
  KYB_INTERNATIONAL_CHECKS,
  endpointsToLegacyRegistryChecks,
  legacyRegistryChecksToEndpoints
} from "./chunk-IUEAWMG2.js";
import {
  BUSINESS_VERIFY_STYLES,
  BUSINESS_WIZARD_STEPS
} from "./chunk-3Y7D2DZW.js";
import {
  SmartBusinessService
} from "./chunk-IOVNMJMT.js";
import {
  CriminalCheckDetailDialogComponent,
  DocumentVerificationTypeListComponent,
  SetupFormFactory
} from "./chunk-6YRUOXG5.js";
import {
  buildCountryCheckSections
} from "./chunk-C4CSWF75.js";
import "./chunk-F77XP5HV.js";
import "./chunk-2VZFS2JK.js";
import {
  MatSlider,
  MatSliderModule,
  MatSliderThumb
} from "./chunk-NPJGOL3D.js";
import {
  FileDropZoneComponent,
  PROJECT_DEFAULT_LANGUAGES,
  SwatchPickerComponent,
  VerifyStylePickerComponent
} from "./chunk-DXZE2K26.js";
import {
  MatChipsModule
} from "./chunk-RGGRRP5M.js";
import {
  DEFAULT_ARCFACE_COMPARE_MIN_SCORE,
  FACE_COMPARE_THRESHOLD_PRESETS,
  calibrateArcFaceCompareThreshold,
  calibrateSliderCompareThreshold
} from "./chunk-X2HAE4SE.js";
import "./chunk-3ACM4HNT.js";
import "./chunk-VEEXJ547.js";
import {
  MatButtonToggle,
  MatButtonToggleGroup,
  MatButtonToggleModule
} from "./chunk-L3CMRUWN.js";
import {
  MatRadioModule
} from "./chunk-SCKUMGYQ.js";
import "./chunk-SOX4WR4C.js";
import {
  MatAutocomplete,
  MatAutocompleteModule,
  MatAutocompleteTrigger
} from "./chunk-JZUTOTKB.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-NFH7LBMG.js";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-434WJCSD.js";
import "./chunk-2CBYOEVB.js";
import "./chunk-QNPQGPNL.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-RSNAJTRJ.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-V5O5XDRI.js";
import {
  CountryService
} from "./chunk-RA3CX753.js";
import "./chunk-4XNUWOE4.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel
} from "./chunk-KIDCOZ6S.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-LW5VPDEG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-KPJIDDLL.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-IEDGIT2X.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-Q6MQA5OI.js";
import "./chunk-RIXASSWT.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControl,
  FormControlDirective,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  RangeValueAccessor,
  ReactiveFormsModule,
  RequiredValidator,
  Validators,
  ɵNgNoValidate
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-MTVFKSFA.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
import {
  BehaviorSubject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DestroyRef,
  EventEmitter,
  Injectable,
  Input,
  NgClass,
  Output,
  Subject,
  UpperCasePipe,
  catchError,
  inject,
  of,
  setClassMetadata,
  signal,
  switchMap,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-ZLFIHVQ6.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/setup/business-breadcrumbs.component.ts
var _c0 = (a0) => ({ step: a0 });
var _forTrack0 = ($index, $item) => $item.index;
function BusinessBreadcrumbsComponent_ng_container_0_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 6);
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function BusinessBreadcrumbsComponent_ng_container_0_For_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const step_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", step_r2.index, " ");
  }
}
function BusinessBreadcrumbsComponent_ng_container_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 4);
    \u0275\u0275listener("click", function BusinessBreadcrumbsComponent_ng_container_0_For_4_Template_li_click_0_listener() {
      const step_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onStepClick(step_r2.index));
    })("keydown.enter", function BusinessBreadcrumbsComponent_ng_container_0_For_4_Template_li_keydown_enter_0_listener() {
      const step_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onStepClick(step_r2.index));
    });
    \u0275\u0275elementStart(1, "div", 5);
    \u0275\u0275template(2, BusinessBreadcrumbsComponent_ng_container_0_For_4_Conditional_2_Template, 2, 0, "mat-icon", 6)(3, BusinessBreadcrumbsComponent_ng_container_0_For_4_Conditional_3_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 7)(5, "span", 8);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 9);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const step_r2 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", step_r2.index === ctx_r2.currentStep ? "bg-emerald-600 text-white ring-4 ring-emerald-500/20 dark:ring-emerald-400/20" : step_r2.index < ctx_r2.currentStep ? "bg-emerald-100 text-emerald-800 dark:border dark:border-emerald-700/60 dark:bg-emerald-950/80 dark:text-emerald-300" : "bg-stone-200 text-stone-600 dark:border dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275conditional(step_r2.index < ctx_r2.currentStep ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", step_r2.index === ctx_r2.currentStep ? "text-emerald-700 dark:text-emerald-400" : step_r2.index < ctx_r2.currentStep ? "text-stone-800 dark:text-stone-200" : "text-stone-500 dark:text-stone-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4(step_r2.titleKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.stepXof6", \u0275\u0275pureFunction1(5, _c0, step_r2.index + 1)));
  }
}
function BusinessBreadcrumbsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "nav", 1)(2, "ol", 2);
    \u0275\u0275repeaterCreate(3, BusinessBreadcrumbsComponent_ng_container_0_For_4_Template, 9, 7, "li", 3, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.steps);
  }
}
var BusinessBreadcrumbsComponent = class _BusinessBreadcrumbsComponent {
  constructor() {
    this.currentStep = 0;
    this.maxVisitedStep = 0;
    this.stepSelected = new EventEmitter();
    this.steps = BUSINESS_WIZARD_STEPS;
    this.stepLabels = [
      "Configuraci\xF3n",
      "Empresa",
      "Documentos & Registros",
      "Socios & KYC",
      "Integraciones",
      "Estilo Visual"
    ];
  }
  onStepClick(index) {
    this.stepSelected.emit(index);
  }
  static {
    this.\u0275fac = function BusinessBreadcrumbsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessBreadcrumbsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessBreadcrumbsComponent, selectors: [["business-breadcrumbs"]], inputs: { currentStep: "currentStep", maxVisitedStep: "maxVisitedStep" }, outputs: { stepSelected: "stepSelected" }, decls: 1, vars: 0, consts: [[4, "transloco"], ["aria-label", "Wizard Steps", 1, "w-full"], [1, "flex", "items-center", "justify-between", "gap-2", "overflow-x-auto", "py-2"], ["tabindex", "0", 1, "flex", "flex-1", "min-w-[130px]", "items-center", "gap-2", "cursor-pointer", "rounded-lg", "px-1.5", "py-1", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-emerald-500"], ["tabindex", "0", 1, "flex", "flex-1", "min-w-[130px]", "items-center", "gap-2", "cursor-pointer", "rounded-lg", "px-1.5", "py-1", "transition-all", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-emerald-500", 3, "click", "keydown.enter"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-full", "text-xs", "font-bold", "transition-all", 3, "ngClass"], [1, "icon-size-4"], [1, "flex", "flex-col", "min-w-0"], [1, "text-xs", "font-semibold", "truncate", "leading-tight", 3, "ngClass"], [1, "text-[10px]", "text-stone-500", "dark:text-stone-400", "truncate"]], template: function BusinessBreadcrumbsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessBreadcrumbsComponent_ng_container_0_Template, 5, 0, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon, TranslocoModule, TranslocoDirective], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessBreadcrumbsComponent, [{
    type: Component,
    args: [{
      selector: "business-breadcrumbs",
      standalone: true,
      imports: [CommonModule, MatIconModule, TranslocoModule],
      template: `
        <ng-container *transloco="let t">
            <nav aria-label="Wizard Steps" class="w-full">
                <ol class="flex items-center justify-between gap-2 overflow-x-auto py-2">
                    @for (step of steps; track step.index) {
                        <li
                            tabindex="0"
                            class="flex flex-1 min-w-[130px] items-center gap-2 cursor-pointer rounded-lg px-1.5 py-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                            (click)="onStepClick(step.index)"
                            (keydown.enter)="onStepClick(step.index)"
                        >
                            <div
                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all"
                                [ngClass]="
                                    step.index === currentStep
                                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-500/20 dark:ring-emerald-400/20'
                                        : step.index < currentStep
                                          ? 'bg-emerald-100 text-emerald-800 dark:border dark:border-emerald-700/60 dark:bg-emerald-950/80 dark:text-emerald-300'
                                          : 'bg-stone-200 text-stone-600 dark:border dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300'
                                "
                            >
                                @if (step.index < currentStep) {
                                    <mat-icon class="icon-size-4">check</mat-icon>
                                } @else {
                                    {{ step.index }}
                                }
                            </div>
                            <div class="flex flex-col min-w-0">
                                <span
                                    class="text-xs font-semibold truncate leading-tight"
                                    [ngClass]="
                                        step.index === currentStep
                                            ? 'text-emerald-700 dark:text-emerald-400'
                                            : step.index < currentStep
                                              ? 'text-stone-800 dark:text-stone-200'
                                              : 'text-stone-500 dark:text-stone-400'
                                    "
                                >
                                    {{ t(step.titleKey) }}
                                </span>
                                <span class="text-[10px] text-stone-500 dark:text-stone-400 truncate">{{ t('smartBusiness.setup.stepXof6', { step: step.index + 1 }) }}</span>
                            </div>
                        </li>
                    }
                </ol>
            </nav>
        </ng-container>
    `,
      changeDetection: ChangeDetectionStrategy.OnPush
    }]
  }], null, { currentStep: [{
    type: Input
  }], maxVisitedStep: [{
    type: Input
  }], stepSelected: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessBreadcrumbsComponent, { className: "BusinessBreadcrumbsComponent", filePath: "src/app/modules/smart-business/projects/setup/business-breadcrumbs.component.ts", lineNumber: 61 });
})();

// src/app/modules/smart-business/projects/setup/business-setup.service.ts
var BusinessSetupService = class _BusinessSetupService {
  constructor(businessService) {
    this._projectId$ = new BehaviorSubject("new");
    this._project$ = new BehaviorSubject(null);
    this._stepIndex$ = new BehaviorSubject(0);
    this.steps = BUSINESS_WIZARD_STEPS;
    this.styles = BUSINESS_VERIFY_STYLES;
    if (businessService) {
      this._businessService = businessService;
    } else {
      try {
        this._businessService = inject(SmartBusinessService, { optional: true });
      } catch {
        this._businessService = {};
      }
    }
  }
  get projectId$() {
    return this._projectId$.asObservable();
  }
  get projectId() {
    return this._projectId$.getValue();
  }
  set projectId(id) {
    this._projectId$.next(id);
  }
  get project$() {
    return this._project$.asObservable();
  }
  get project() {
    return this._project$.getValue();
  }
  set project(project) {
    this._project$.next(project);
  }
  get stepIndex$() {
    return this._stepIndex$.asObservable();
  }
  get stepIndex() {
    return this._stepIndex$.getValue();
  }
  set stepIndex(step) {
    this._stepIndex$.next(step);
  }
  get defaultBranding() {
    return {
      backgroundColor: "#e8ebe6",
      buttonColor: "#9fe870",
      buttonTextColor: "#163300",
      image: "",
      imageBackgroundColor: "#ffffff",
      logo: "",
      textColor: "#0e0f0c",
      titleColor: "#0e0f0c"
    };
  }
  get defaultProject() {
    return {
      _id: "",
      name: "",
      target: "business",
      status: "draft",
      allowedCountries: ["Colombia", "Mexico", "United States", "Chile", "Peru"],
      defaultLanguage: "es",
      contactEmail: "",
      privacyUrl: "",
      termsAndConditionsUrl: "",
      dataProtection: {
        name: "",
        email: "",
        address: "",
        address2: "",
        city: "",
        country: "Colombia",
        postalCode: ""
      },
      branding: this.defaultBranding,
      currentStep: 0,
      lastStep: 0,
      projectFlows: [this.defaultProjectFlow]
    };
  }
  get defaultProjectFlow() {
    return {
      target: "business",
      type: "onboarding",
      status: "draft",
      version: 3,
      onboardingSettings: {
        enrollmentClient: "v2",
        verifyStyle: "a",
        flowOrder: "consent_first",
        requiresSignature: false
      },
      companyIntake: {
        countryCode: "CO",
        collectCommercialName: true,
        collectAddress: true,
        collectPhone: true,
        phoneGateway: "both",
        collectEmail: true,
        emailGateway: "mailgun",
        allowedEntityTypes: ["SAS", "SA", "LTDA", "LLC", "CORP"]
      },
      corporateDocs: {
        attemptLimit: 3,
        screening: true,
        officialRegistryChecks: {
          dian: true,
          rues: true,
          sat: false,
          sanctionsList: true
        },
        requiredDocuments: [
          {
            category: "business_document",
            label: "Certificado de Existencia y Representaci\xF3n Legal (C\xE1mara de Comercio)",
            required: true,
            maxDaysOld: 90,
            ocrValidation: true
          },
          {
            category: "tax_document",
            label: "Registro \xDAnico Tributario (RUT / NIT)",
            required: true,
            ocrValidation: true
          },
          {
            category: "bank_document",
            label: "Certificaci\xF3n Bancaria",
            required: false,
            maxDaysOld: 30,
            ocrValidation: false
          }
        ]
      },
      representativesPolicy: {
        minRepresentatives: 1,
        maxRepresentatives: 5,
        uboOwnershipThreshold: 25,
        requireLiveness: true,
        requireDocumentScan: true,
        notificationChannel: "both",
        livenessMinScore: 0.65,
        compareMinScore: 0.75
      },
      integrations: {
        redirectUrl: "",
        webhook: null,
        apiUrl: "",
        source: "NONE",
        strategy: "none"
      }
    };
  }
  getStyleById(id) {
    return this.styles.find((s) => s.id === id) || this.styles[0];
  }
  applyStylePreset(styleId, brandingGroup) {
    const style = this.getStyleById(styleId);
    if (!brandingGroup)
      return;
    brandingGroup.patchValue({
      backgroundColor: style.pageBg,
      buttonColor: style.buttonBg,
      buttonTextColor: style.buttonText,
      textColor: style.ink,
      titleColor: style.ink
    });
    brandingGroup.markAsDirty();
  }
  requestProject(id) {
    return this._businessService.getProject(id);
  }
  saveProject(payload, explicitProjectId, explicitFlowId) {
    const targetId = explicitProjectId || this.projectId;
    if (targetId && targetId !== "new") {
      const flowId = explicitFlowId || this.project?.projectFlows?.[0]?._id;
      if (flowId && payload.projectFlow) {
        return this._businessService.updateProjectFlow(flowId, payload.projectFlow).pipe(catchError(() => of(null)), switchMap(() => this._businessService.updateProject(targetId, payload)));
      }
      return this._businessService.updateProject(targetId, payload);
    }
    return this._businessService.createProject(payload);
  }
  static {
    this.\u0275fac = function BusinessSetupService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessSetupService)(\u0275\u0275inject(SmartBusinessService));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BusinessSetupService, factory: _BusinessSetupService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessSetupService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: SmartBusinessService }], null);
})();

// src/app/modules/smart-business/projects/setup/preview/business-preview.component.ts
var _c02 = (a0) => ({ style: a0 });
var _c1 = (a0) => ({ count: a0 });
var _forTrack02 = ($index, $item) => $item.category;
function BusinessPreviewComponent_ng_container_0_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 14);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.branding == null ? null : ctx_r1.branding.logo, \u0275\u0275sanitizeUrl)("alt", ctx_r1.companyName);
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("background-color", ctx_r1.effectiveButtonBg)("color", ctx_r1.effectiveButtonText);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.companyName.slice(0, 1), " ");
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 24)(8, "div", 25)(9, "span", 26);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 27);
    \u0275\u0275text(12, " Andina Logistics S.A.S. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 28)(14, "div", 29)(15, "span", 26);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 27);
    \u0275\u0275text(18, " 901.458.921 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 30)(20, "span", 26);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 27);
    \u0275\u0275text(23, " 3 ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 25)(25, "span", 26);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "p", 27);
    \u0275\u0275text(28, " operaciones@andinaexpress.co ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af")("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.step1Of4"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r1.activeStyle.fontFamily)("font-weight", ctx_r1.activeStyle.fontWeight)("text-transform", ctx_r1.activeStyle.headlineTransform || "none")("text-align", ctx_r1.activeStyle.headlineAlign || "left")("color", ctx_r1.effectiveTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.companyTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.effectiveTextColor)("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.companySubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "10px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.legalNameLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.inputText || ctx_r1.effectiveTitleColor);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "10px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.taxIdLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.inputText || ctx_r1.effectiveTitleColor);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "10px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.dvLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.inputText || ctx_r1.effectiveTitleColor);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "10px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.corporateEmailLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.inputText || ctx_r1.effectiveTitleColor);
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_30_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r4 = ctx.$implicit;
    const \u0275$index_120_r5 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("background-color", \u0275$index_120_r5 === 0 ? ctx_r1.effectiveButtonBg : ctx_r1.activeStyle.badgeBg || "#f3f4f6")("color", \u0275$index_120_r5 === 0 ? ctx_r1.effectiveButtonText : ctx_r1.activeStyle.badgeText || "#4b5563");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", country_r4, " ");
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_30_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275repeaterCreate(1, BusinessPreviewComponent_ng_container_0_Conditional_30_Conditional_7_For_2_Template, 2, 5, "span", 34, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.configuredCountries);
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_30_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37)(2, "mat-icon", 38);
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 39)(5, "p", 40);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 41);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "span", 42);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const slot_r6 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "12px");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.id === "d" ? "#60a5fa" : "#059669");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.inputText || ctx_r1.effectiveTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3(slot_r6.labelKey), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", t_r3("smartEnrollProjects.setup.documents.types.summaryDocs", \u0275\u0275pureFunction1(24, _c1, slot_r6.templateCount)), " \u2022 ", t_r3("smartBusiness.setup.preview.ocrMatch"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-radius", ctx_r1.activeStyle.buttonRadius === "999px" ? "999px" : "6px")("background-color", ctx_r1.activeStyle.badgeBg || "#e8ebe6")("color", ctx_r1.activeStyle.badgeText || "#163300")("border", ctx_r1.activeStyle.id === "f" ? "1px solid #000000" : "none");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", slot_r6.required ? t_r3("smartBusiness.setup.docs.mandatory") : t_r3("smartBusiness.setup.docs.optional"), " ");
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, BusinessPreviewComponent_ng_container_0_Conditional_30_Conditional_7_Template, 3, 0, "div", 31);
    \u0275\u0275elementStart(8, "div", 32);
    \u0275\u0275repeaterCreate(9, BusinessPreviewComponent_ng_container_0_Conditional_30_For_10_Template, 11, 26, "div", 33, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af")("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.step2Of4"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r1.activeStyle.fontFamily)("font-weight", ctx_r1.activeStyle.fontWeight)("text-transform", ctx_r1.activeStyle.headlineTransform || "none")("text-align", ctx_r1.activeStyle.headlineAlign || "left")("color", ctx_r1.effectiveTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.docsTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.effectiveTextColor)("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.docsSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.configuredCountries.length > 0 ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.previewDocumentSlots);
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 43)(8, "div", 36)(9, "div")(10, "p", 27);
    \u0275\u0275text(11, "Carlos Eduardo Mendoza");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 41);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "span", 44);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 36)(17, "div")(18, "p", 27);
    \u0275\u0275text(19, "Laura Viviana G\xF3mez");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 41);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "span", 44);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af")("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.step3Of4"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r1.activeStyle.fontFamily)("font-weight", ctx_r1.activeStyle.fontWeight)("text-transform", ctx_r1.activeStyle.headlineTransform || "none")("text-align", ctx_r1.activeStyle.headlineAlign || "left")("color", ctx_r1.effectiveTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.repsTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.effectiveTextColor)("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.repsSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "12px");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.inputText || ctx_r1.effectiveTitleColor);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.repRoleSample"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-radius", ctx_r1.activeStyle.buttonRadius === "999px" ? "999px" : "9999px")("background-color", ctx_r1.activeStyle.badgeBg || "#e8ebe6")("color", ctx_r1.activeStyle.badgeText || "#163300")("border", ctx_r1.activeStyle.id === "f" ? "1px solid #000000" : "none");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.verifiedBadge"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "12px");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.inputText || ctx_r1.effectiveTitleColor);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.uboRoleSample"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-radius", ctx_r1.activeStyle.buttonRadius === "999px" ? "999px" : "9999px")("background-color", ctx_r1.activeStyle.id === "d" ? "#001533" : "#eff6ff")("color", ctx_r1.activeStyle.id === "d" ? "#60a5fa" : "#1d4ed8")("border", ctx_r1.activeStyle.id === "f" ? "1px solid #000000" : "none");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.linkSentBadge"), " ");
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "span", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 45)(8, "div", 46)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 47);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 48)(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 47);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 48)(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 47);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.mutedText || "#9ca3af")("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.step4Of4"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r1.activeStyle.fontFamily)("font-weight", ctx_r1.activeStyle.fontWeight)("text-transform", ctx_r1.activeStyle.headlineTransform || "none")("text-align", ctx_r1.activeStyle.headlineAlign || "left")("color", ctx_r1.effectiveTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.reviewTitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.effectiveTextColor)("text-align", ctx_r1.activeStyle.headlineAlign || "left");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.reviewSubtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.inputBg || "#ffffff")("border", ctx_r1.activeStyle.inputBorder || "1px solid #e5e7eb")("border-radius", ctx_r1.activeStyle.inputRadius || "12px");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.subtleText || "#6b7280");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.officialRegistryLabel"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.id === "d" ? "#34d399" : "#059669");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.activeInGoodStanding"));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.subtleText || "#6b7280");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.amlScreeningLabel"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.id === "d" ? "#34d399" : "#059669");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.zeroMatches"));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.subtleText || "#6b7280");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.riskAssessmentLabel"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.activeStyle.id === "d" ? "#34d399" : "#059669");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.lowRisk"));
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.finishAndSubmitBtn"), " ");
  }
}
function BusinessPreviewComponent_ng_container_0_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.continueBtn"), " ");
  }
}
function BusinessPreviewComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3);
    \u0275\u0275element(4, "span", 4)(5, "span", 5)(6, "span", 6);
    \u0275\u0275elementStart(7, "span", 7);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 8)(10, "button", 9);
    \u0275\u0275listener("click", function BusinessPreviewComponent_ng_container_0_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setScreen("company"));
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 9);
    \u0275\u0275listener("click", function BusinessPreviewComponent_ng_container_0_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setScreen("documents"));
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 9);
    \u0275\u0275listener("click", function BusinessPreviewComponent_ng_container_0_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setScreen("reps"));
    });
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 9);
    \u0275\u0275listener("click", function BusinessPreviewComponent_ng_container_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setScreen("review"));
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 10)(19, "div", 11)(20, "div")(21, "div", 12)(22, "div", 13);
    \u0275\u0275template(23, BusinessPreviewComponent_ng_container_0_Conditional_23_Template, 1, 2, "img", 14)(24, BusinessPreviewComponent_ng_container_0_Conditional_24_Template, 2, 5, "div", 15);
    \u0275\u0275elementStart(25, "span", 16);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "span", 17);
    \u0275\u0275text(28, " KYB Verifik ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(29, BusinessPreviewComponent_ng_container_0_Conditional_29_Template, 29, 65, "div")(30, BusinessPreviewComponent_ng_container_0_Conditional_30_Template, 11, 22, "div")(31, BusinessPreviewComponent_ng_container_0_Conditional_31_Template, 24, 61, "div")(32, BusinessPreviewComponent_ng_container_0_Conditional_32_Template, 23, 45, "div");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 18)(34, "button", 19);
    \u0275\u0275template(35, BusinessPreviewComponent_ng_container_0_Conditional_35_Template, 1, 1)(36, BusinessPreviewComponent_ng_container_0_Conditional_36_Template, 1, 1);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.preview.headerTitle", \u0275\u0275pureFunction1(52, _c02, ctx_r1.styleId.toUpperCase())));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.activeScreen === "company" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15" : "text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.tab1Company"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.activeScreen === "documents" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15" : "text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.tab2Docs"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.activeScreen === "reps" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15" : "text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.tab3Reps"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.activeScreen === "review" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15" : "text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartBusiness.setup.preview.tab4Status"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.effectivePageBg)("color-scheme", ctx_r1.activeStyle.isDark ? "dark" : "light");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.effectiveCardBg)("color", ctx_r1.effectiveTextColor)("border-radius", ctx_r1.activeStyle.cardRadius || "24px")("border", ctx_r1.activeStyle.cardBorder || "none")("box-shadow", ctx_r1.activeStyle.cardShadow || "none");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("border-bottom", ctx_r1.activeStyle.dividerBorder || "1px solid #f0f0f0");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((ctx_r1.branding == null ? null : ctx_r1.branding.logo) ? 23 : 24);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.effectiveTitleColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.companyName, " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.activeStyle.badgeBg || "#f3f4f6")("color", ctx_r1.activeStyle.badgeText || "#4b5563")("border", ctx_r1.activeStyle.id === "f" ? "1px solid #000000" : "none");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeScreen === "company" ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeScreen === "documents" ? 30 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeScreen === "reps" ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeScreen === "review" ? 32 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", ctx_r1.effectiveButtonBg)("color", ctx_r1.effectiveButtonText)("border-radius", ctx_r1.activeStyle.buttonRadius)("border", ctx_r1.activeStyle.buttonBorder)("box-shadow", ctx_r1.activeStyle.buttonShadow || "none")("font-family", ctx_r1.activeStyle.fontFamily);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeScreen === "review" ? 35 : 36);
  }
}
var VERIFY_FONT_HREF = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@400&family=Inter:wght@100;400;500;700;900&family=Outfit:wght@500;600&family=Roboto+Condensed:wght@900&family=Space+Grotesk:wght@500;600&display=swap";
var BusinessPreviewComponent = class _BusinessPreviewComponent {
  set styleId(id) {
    this._explicitStyleId = id || null;
    if (id) {
      this._syncPresetIfDefault(id);
    }
    this._cdr.markForCheck();
  }
  get styleId() {
    if (this._explicitStyleId)
      return this._explicitStyleId;
    const formStyle = this.form?.get("projectFlow.onboardingSettings.verifyStyle")?.value;
    return formStyle || "a";
  }
  constructor(cdr) {
    this.activeStepIndex = 0;
    this._explicitStyleId = null;
    this._destroy$ = new Subject();
    this.activeScreen = "company";
    if (cdr) {
      this._cdr = cdr;
    } else {
      try {
        this._cdr = inject(ChangeDetectorRef, { optional: true }) || { markForCheck: () => {
        } };
      } catch {
        this._cdr = { markForCheck: () => {
        } };
      }
    }
  }
  ngOnInit() {
    this._loadFonts();
    this._syncPresetIfDefault();
    this._syncStepScreen(this.activeStepIndex);
    this._bindFormChanges();
  }
  ngOnChanges(changes) {
    if (changes["form"]) {
      this._syncPresetIfDefault();
      this._bindFormChanges();
    }
    if (changes["activeStepIndex"]) {
      this._syncStepScreen(changes["activeStepIndex"].currentValue);
    }
    this._cdr.markForCheck();
  }
  _syncStepScreen(step) {
    if (step === 1)
      this.activeScreen = "company";
    else if (step === 2)
      this.activeScreen = "documents";
    else if (step === 3)
      this.activeScreen = "reps";
    else if (step === 4)
      this.activeScreen = "review";
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  _syncPresetIfDefault(styleIdOverride) {
    if (!this.form)
      return;
    const brandingGroup = this.form.get("branding");
    if (!brandingGroup)
      return;
    const currentStyle = styleIdOverride || this.styleId;
    const style = BUSINESS_VERIFY_STYLES.find((s) => s.id === currentStyle) || this.activeStyle;
    const currentBtn = brandingGroup.get("buttonColor")?.value;
    const isDefaultA = !currentBtn || currentBtn === "#9fe870" || currentBtn === "#059669";
    const isPresetBtn = BUSINESS_VERIFY_STYLES.some((s) => s.buttonBg === currentBtn);
    if (currentStyle && (isDefaultA || isPresetBtn)) {
      brandingGroup.patchValue({
        backgroundColor: style.pageBg,
        buttonColor: style.buttonBg,
        buttonTextColor: style.buttonText,
        textColor: style.ink,
        titleColor: style.ink
      }, { emitEvent: false });
    }
  }
  _bindFormChanges() {
    this._destroy$.next();
    if (!this.form)
      return;
    this.form.valueChanges.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this._cdr.markForCheck();
    });
    this.form.get("projectFlow.onboardingSettings.verifyStyle")?.valueChanges.pipe(takeUntil(this._destroy$)).subscribe((newStyleId) => {
      if (newStyleId) {
        this._syncPresetIfDefault(newStyleId);
      }
      this._cdr.markForCheck();
    });
    this.form.get("branding")?.valueChanges.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this._cdr.markForCheck();
    });
  }
  get branding() {
    return this.form?.get("branding")?.value || null;
  }
  get activeStyle() {
    return BUSINESS_VERIFY_STYLES.find((s) => s.id === this.styleId) || BUSINESS_VERIFY_STYLES[0];
  }
  get companyName() {
    return this.form?.get("name")?.value || "Acme Logistics SAS";
  }
  get effectivePageBg() {
    return this.branding?.backgroundColor || this.activeStyle.pageBg;
  }
  get effectiveCardBg() {
    return this.activeStyle.cardBg;
  }
  get effectiveTitleColor() {
    return this.branding?.titleColor || this.activeStyle.ink;
  }
  get effectiveTextColor() {
    return this.branding?.textColor || this.activeStyle.subtleText || this.activeStyle.ink;
  }
  get effectiveButtonBg() {
    return this.branding?.buttonColor || this.activeStyle.buttonBg;
  }
  get effectiveButtonText() {
    return this.branding?.buttonTextColor || this.activeStyle.buttonText;
  }
  get configuredCountries() {
    const raw = this.form?.get("projectFlow.business.documentTypes")?.value;
    if (!Array.isArray(raw))
      return [];
    return raw.map((dt) => (dt?.country || "").trim()).filter((c) => Boolean(c));
  }
  get previewDocumentSlots() {
    const raw = this.form?.get("projectFlow.business.documentTypes")?.value;
    const labelMap = {
      business_document: "smartEnrollProjects.setup.documents.category.business_document",
      tax_document: "smartEnrollProjects.setup.documents.category.tax_document",
      bank_document: "smartEnrollProjects.setup.documents.category.bank_document",
      proof_of_address: "smartEnrollProjects.setup.documents.category.proof_of_address"
    };
    if (Array.isArray(raw) && raw.length > 0) {
      const firstCountry = raw.find((dt) => Array.isArray(dt?.configurations)) || raw[0];
      const activeConfigs = (firstCountry?.configurations || []).filter((c) => c?.active);
      if (activeConfigs.length > 0) {
        return activeConfigs.map((cfg) => {
          const templates = Array.isArray(cfg.documentTemplates) ? cfg.documentTemplates : [];
          const hasMandatory = templates.some((t) => t?.required === "mandatory");
          return {
            category: cfg.documentCategory,
            labelKey: labelMap[cfg.documentCategory] || cfg.documentCategory,
            templateCount: templates.length,
            required: hasMandatory || templates.length > 0
          };
        });
      }
    }
    return [
      {
        category: "business_document",
        labelKey: "smartEnrollProjects.setup.documents.category.business_document",
        templateCount: 1,
        required: true
      },
      {
        category: "tax_document",
        labelKey: "smartEnrollProjects.setup.documents.category.tax_document",
        templateCount: 1,
        required: true
      }
    ];
  }
  setScreen(screen) {
    this.activeScreen = screen;
    this._cdr.markForCheck();
  }
  _loadFonts() {
    if (typeof document === "undefined")
      return;
    if (document.getElementById("business-verify-fonts-link"))
      return;
    const link = document.createElement("link");
    link.id = "business-verify-fonts-link";
    link.rel = "stylesheet";
    link.href = VERIFY_FONT_HREF;
    document.head.appendChild(link);
  }
  static {
    this.\u0275fac = function BusinessPreviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessPreviewComponent)(\u0275\u0275directiveInject(ChangeDetectorRef));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessPreviewComponent, selectors: [["business-preview"]], inputs: { form: "form", activeStepIndex: "activeStepIndex", styleId: "styleId" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "flex-col", "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-b", "border-stone-200", "bg-stone-100/70", "px-4", "py-2.5", "dark:border-gray-800", "dark:bg-gray-800/80"], [1, "flex", "items-center", "gap-1.5"], [1, "h-2.5", "w-2.5", "rounded-full", "bg-red-400"], [1, "h-2.5", "w-2.5", "rounded-full", "bg-amber-400"], [1, "h-2.5", "w-2.5", "rounded-full", "bg-emerald-400"], [1, "ml-2", "text-xs", "font-medium", "text-stone-600", "dark:text-stone-300"], [1, "flex", "flex-wrap", "items-center", "gap-1"], ["type", "button", 1, "rounded-lg", "px-2", "py-0.5", "text-[11px]", "font-medium", "transition-colors", 3, "click", "ngClass"], [1, "flex", "min-h-[560px]", "flex-col", "p-6", "transition-colors", "duration-200"], [1, "mx-auto", "flex", "w-full", "max-w-md", "flex-col", "justify-between", "p-6", "transition-all", "duration-200"], [1, "mb-4", "flex", "items-center", "justify-between", "gap-2", "pb-3"], [1, "flex", "min-w-0", "flex-1", "items-center", "gap-2.5"], [1, "h-7", "w-auto", "max-w-[80px]", "shrink-0", "rounded-md", "object-contain", "object-left", 3, "src", "alt"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "text-xs", "font-bold", 3, "background-color", "color"], [1, "min-w-0", "truncate", "text-xs", "font-bold", "tracking-tight"], [1, "shrink-0", "whitespace-nowrap", "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-medium"], [1, "mt-6"], ["type", "button", 1, "w-full", "py-2.5", "text-center", "text-xs", "font-bold", "transition-transform", "active:scale-95"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "text-xs", "font-bold"], [1, "block", "text-[11px]", "font-semibold", "uppercase", "tracking-wider"], [1, "mt-1", "text-lg", "font-bold"], [1, "mt-1", "text-xs"], [1, "mt-4", "flex", "flex-col", "gap-2.5", "text-xs"], [1, "p-2.5", "transition-colors"], [1, "block", "text-[10px]"], [1, "font-medium"], [1, "flex", "gap-2"], [1, "flex-1", "p-2.5", "transition-colors"], [1, "w-16", "p-2.5", "transition-colors"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "mt-3", "flex", "flex-col", "gap-2"], [1, "flex", "items-center", "justify-between", "p-2.5", "transition-colors", 3, "background-color", "border", "border-radius"], [1, "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-semibold", 3, "background-color", "color"], [1, "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-semibold"], [1, "flex", "items-center", "justify-between", "p-2.5", "transition-colors"], [1, "flex", "items-center", "gap-2", "min-w-0"], [1, "icon-size-4", "shrink-0"], [1, "text-xs", "min-w-0"], [1, "font-medium", "truncate"], [1, "text-[10px]"], [1, "shrink-0", "px-1.5", "py-0.5", "text-[10px]", "font-bold"], [1, "mt-4", "flex", "flex-col", "gap-2", "text-xs"], [1, "px-2", "py-0.5", "text-[10px]", "font-semibold"], [1, "mt-4", "p-3", "text-xs", "transition-colors"], [1, "flex", "items-center", "justify-between"], [1, "font-semibold"], [1, "mt-1.5", "flex", "items-center", "justify-between"]], template: function BusinessPreviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessPreviewComponent_ng_container_0_Template, 37, 54, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgClass, MatButtonModule, MatIconModule, MatIcon, TranslocoModule, TranslocoDirective], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessPreviewComponent, [{
    type: Component,
    args: [{ selector: "business-preview", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
<div class="flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
    <!-- Header with Device & Screen Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-stone-100/70 px-4 py-2.5 dark:border-gray-800 dark:bg-gray-800/80">
        <div class="flex items-center gap-1.5">
            <span class="h-2.5 w-2.5 rounded-full bg-red-400"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            <span class="ml-2 text-xs font-medium text-stone-600 dark:text-stone-300">{{ t('smartBusiness.setup.preview.headerTitle', { style: styleId.toUpperCase() }) }}</span>
        </div>

        <!-- Screen Toggle Chips -->
        <div class="flex flex-wrap items-center gap-1">
            <button
                type="button"
                (click)="setScreen('company')"
                class="rounded-lg px-2 py-0.5 text-[11px] font-medium transition-colors"
                [ngClass]="
                    activeScreen === 'company'
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white'
                "
            >
                {{ t('smartBusiness.setup.preview.tab1Company') }}
            </button>
            <button
                type="button"
                (click)="setScreen('documents')"
                class="rounded-lg px-2 py-0.5 text-[11px] font-medium transition-colors"
                [ngClass]="
                    activeScreen === 'documents'
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white'
                "
            >
                {{ t('smartBusiness.setup.preview.tab2Docs') }}
            </button>
            <button
                type="button"
                (click)="setScreen('reps')"
                class="rounded-lg px-2 py-0.5 text-[11px] font-medium transition-colors"
                [ngClass]="
                    activeScreen === 'reps'
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white'
                "
            >
                {{ t('smartBusiness.setup.preview.tab3Reps') }}
            </button>
            <button
                type="button"
                (click)="setScreen('review')"
                class="rounded-lg px-2 py-0.5 text-[11px] font-medium transition-colors"
                [ngClass]="
                    activeScreen === 'review'
                        ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white dark:ring-1 dark:ring-white/15'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-gray-700/60 dark:hover:text-white'
                "
            >
                {{ t('smartBusiness.setup.preview.tab4Status') }}
            </button>
        </div>
    </div>

    <!-- Live Verified Shell Frame -->
    <div
        class="flex min-h-[560px] flex-col p-6 transition-colors duration-200"
        [style.background-color]="effectivePageBg"
        [style.color-scheme]="activeStyle.isDark ? 'dark' : 'light'"
    >
        <!-- Mock Verification Card inside viewport -->
        <div
            class="mx-auto flex w-full max-w-md flex-col justify-between p-6 transition-all duration-200"
            [style.background-color]="effectiveCardBg"
            [style.color]="effectiveTextColor"
            [style.border-radius]="activeStyle.cardRadius || '24px'"
            [style.border]="activeStyle.cardBorder || 'none'"
            [style.box-shadow]="activeStyle.cardShadow || 'none'"
        >
            <div>
                <!-- Company Header & Logo -->
                <div class="mb-4 flex items-center justify-between gap-2 pb-3" [style.border-bottom]="activeStyle.dividerBorder || '1px solid #f0f0f0'">
                    <div class="flex min-w-0 flex-1 items-center gap-2.5">
                        @if (branding?.logo) {
                            <img
                                [src]="branding?.logo"
                                [alt]="companyName"
                                class="h-7 w-auto max-w-[80px] shrink-0 rounded-md object-contain object-left"
                            />
                        } @else {
                            <div
                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                                [style.background-color]="effectiveButtonBg"
                                [style.color]="effectiveButtonText"
                            >
                                {{ companyName.slice(0, 1) }}
                            </div>
                        }
                        <span class="min-w-0 truncate text-xs font-bold tracking-tight" [style.color]="effectiveTitleColor">
                            {{ companyName }}
                        </span>
                    </div>
                    <span
                        class="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium"
                        [style.background-color]="activeStyle.badgeBg || '#f3f4f6'"
                        [style.color]="activeStyle.badgeText || '#4b5563'"
                        [style.border]="activeStyle.id === 'f' ? '1px solid #000000' : 'none'"
                    >
                        KYB Verifik
                    </span>
                </div>

                <!-- Screen 1: Company Intake -->
                @if (activeScreen === 'company') {
                    <div>
                        <span
                            class="block text-[11px] font-semibold uppercase tracking-wider"
                            [style.color]="activeStyle.mutedText || '#9ca3af'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.step1Of4') }}
                        </span>
                        <h3
                            class="mt-1 text-lg font-bold"
                            [style.font-family]="activeStyle.fontFamily"
                            [style.font-weight]="activeStyle.fontWeight"
                            [style.text-transform]="activeStyle.headlineTransform || 'none'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                            [style.color]="effectiveTitleColor"
                        >
                            {{ t('smartBusiness.setup.preview.companyTitle') }}
                        </h3>
                        <p
                            class="mt-1 text-xs"
                            [style.color]="effectiveTextColor"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.companySubtitle') }}
                        </p>

                        <div class="mt-4 flex flex-col gap-2.5 text-xs">
                            <div
                                class="p-2.5 transition-colors"
                                [style.background-color]="activeStyle.inputBg || '#ffffff'"
                                [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                                [style.border-radius]="activeStyle.inputRadius || '10px'"
                            >
                                <span class="block text-[10px]" [style.color]="activeStyle.mutedText || '#9ca3af'">
                                    {{ t('smartBusiness.setup.preview.legalNameLabel') }}
                                </span>
                                <p class="font-medium" [style.color]="activeStyle.inputText || effectiveTitleColor">
                                    Andina Logistics S.A.S.
                                </p>
                            </div>
                            <div class="flex gap-2">
                                <div
                                    class="flex-1 p-2.5 transition-colors"
                                    [style.background-color]="activeStyle.inputBg || '#ffffff'"
                                    [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                                    [style.border-radius]="activeStyle.inputRadius || '10px'"
                                >
                                    <span class="block text-[10px]" [style.color]="activeStyle.mutedText || '#9ca3af'">
                                        {{ t('smartBusiness.setup.preview.taxIdLabel') }}
                                    </span>
                                    <p class="font-medium" [style.color]="activeStyle.inputText || effectiveTitleColor">
                                        901.458.921
                                    </p>
                                </div>
                                <div
                                    class="w-16 p-2.5 transition-colors"
                                    [style.background-color]="activeStyle.inputBg || '#ffffff'"
                                    [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                                    [style.border-radius]="activeStyle.inputRadius || '10px'"
                                >
                                    <span class="block text-[10px]" [style.color]="activeStyle.mutedText || '#9ca3af'">
                                        {{ t('smartBusiness.setup.preview.dvLabel') }}
                                    </span>
                                    <p class="font-medium" [style.color]="activeStyle.inputText || effectiveTitleColor">
                                        3
                                    </p>
                                </div>
                            </div>
                            <div
                                class="p-2.5 transition-colors"
                                [style.background-color]="activeStyle.inputBg || '#ffffff'"
                                [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                                [style.border-radius]="activeStyle.inputRadius || '10px'"
                            >
                                <span class="block text-[10px]" [style.color]="activeStyle.mutedText || '#9ca3af'">
                                    {{ t('smartBusiness.setup.preview.corporateEmailLabel') }}
                                </span>
                                <p class="font-medium" [style.color]="activeStyle.inputText || effectiveTitleColor">
                                    operaciones&#64;andinaexpress.co
                                </p>
                            </div>
                        </div>
                    </div>
                }

                <!-- Screen 2: Corporate Documents -->
                @if (activeScreen === 'documents') {
                    <div>
                        <span
                            class="block text-[11px] font-semibold uppercase tracking-wider"
                            [style.color]="activeStyle.mutedText || '#9ca3af'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.step2Of4') }}
                        </span>
                        <h3
                            class="mt-1 text-lg font-bold"
                            [style.font-family]="activeStyle.fontFamily"
                            [style.font-weight]="activeStyle.fontWeight"
                            [style.text-transform]="activeStyle.headlineTransform || 'none'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                            [style.color]="effectiveTitleColor"
                        >
                            {{ t('smartBusiness.setup.preview.docsTitle') }}
                        </h3>
                        <p
                            class="mt-1 text-xs"
                            [style.color]="effectiveTextColor"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.docsSubtitle') }}
                        </p>

                        @if (configuredCountries.length > 0) {
                            <div class="mt-3 flex flex-wrap items-center gap-1.5">
                                @for (country of configuredCountries; track country; let i = $index) {
                                    <span
                                        class="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                                        [style.background-color]="i === 0 ? effectiveButtonBg : (activeStyle.badgeBg || '#f3f4f6')"
                                        [style.color]="i === 0 ? effectiveButtonText : (activeStyle.badgeText || '#4b5563')"
                                    >
                                        {{ country }}
                                    </span>
                                }
                            </div>
                        }

                        <div class="mt-3 flex flex-col gap-2">
                            @for (slot of previewDocumentSlots; track slot.category) {
                                <div
                                    class="flex items-center justify-between p-2.5 transition-colors"
                                    [style.background-color]="activeStyle.inputBg || '#ffffff'"
                                    [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                                    [style.border-radius]="activeStyle.inputRadius || '12px'"
                                >
                                    <div class="flex items-center gap-2 min-w-0">
                                        <mat-icon class="icon-size-4 shrink-0" [style.color]="activeStyle.id === 'd' ? '#60a5fa' : '#059669'">check_circle</mat-icon>
                                        <div class="text-xs min-w-0">
                                            <p class="font-medium truncate" [style.color]="activeStyle.inputText || effectiveTitleColor">
                                                {{ t(slot.labelKey) }}
                                            </p>
                                            <p class="text-[10px]" [style.color]="activeStyle.mutedText || '#9ca3af'">
                                                {{ t('smartEnrollProjects.setup.documents.types.summaryDocs', { count: slot.templateCount }) }} \u2022 {{ t('smartBusiness.setup.preview.ocrMatch') }}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        class="shrink-0 px-1.5 py-0.5 text-[10px] font-bold"
                                        [style.border-radius]="activeStyle.buttonRadius === '999px' ? '999px' : '6px'"
                                        [style.background-color]="activeStyle.badgeBg || '#e8ebe6'"
                                        [style.color]="activeStyle.badgeText || '#163300'"
                                        [style.border]="activeStyle.id === 'f' ? '1px solid #000000' : 'none'"
                                    >
                                        {{ slot.required ? t('smartBusiness.setup.docs.mandatory') : t('smartBusiness.setup.docs.optional') }}
                                    </span>
                                </div>
                            }
                        </div>
                    </div>
                }

                <!-- Screen 3: Legal Representatives / UBOs -->
                @if (activeScreen === 'reps') {
                    <div>
                        <span
                            class="block text-[11px] font-semibold uppercase tracking-wider"
                            [style.color]="activeStyle.mutedText || '#9ca3af'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.step3Of4') }}
                        </span>
                        <h3
                            class="mt-1 text-lg font-bold"
                            [style.font-family]="activeStyle.fontFamily"
                            [style.font-weight]="activeStyle.fontWeight"
                            [style.text-transform]="activeStyle.headlineTransform || 'none'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                            [style.color]="effectiveTitleColor"
                        >
                            {{ t('smartBusiness.setup.preview.repsTitle') }}
                        </h3>
                        <p
                            class="mt-1 text-xs"
                            [style.color]="effectiveTextColor"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.repsSubtitle') }}
                        </p>

                        <div class="mt-4 flex flex-col gap-2 text-xs">
                            <div
                                class="flex items-center justify-between p-2.5 transition-colors"
                                [style.background-color]="activeStyle.inputBg || '#ffffff'"
                                [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                                [style.border-radius]="activeStyle.inputRadius || '12px'"
                            >
                                <div>
                                    <p class="font-medium" [style.color]="activeStyle.inputText || effectiveTitleColor">Carlos Eduardo Mendoza</p>
                                    <p class="text-[10px]" [style.color]="activeStyle.mutedText || '#9ca3af'">{{ t('smartBusiness.setup.preview.repRoleSample') }}</p>
                                </div>
                                <span
                                    class="px-2 py-0.5 text-[10px] font-semibold"
                                    [style.border-radius]="activeStyle.buttonRadius === '999px' ? '999px' : '9999px'"
                                    [style.background-color]="activeStyle.badgeBg || '#e8ebe6'"
                                    [style.color]="activeStyle.badgeText || '#163300'"
                                    [style.border]="activeStyle.id === 'f' ? '1px solid #000000' : 'none'"
                                >
                                    {{ t('smartBusiness.setup.preview.verifiedBadge') }}
                                </span>
                            </div>

                            <div
                                class="flex items-center justify-between p-2.5 transition-colors"
                                [style.background-color]="activeStyle.inputBg || '#ffffff'"
                                [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                                [style.border-radius]="activeStyle.inputRadius || '12px'"
                            >
                                <div>
                                    <p class="font-medium" [style.color]="activeStyle.inputText || effectiveTitleColor">Laura Viviana G\xF3mez</p>
                                    <p class="text-[10px]" [style.color]="activeStyle.mutedText || '#9ca3af'">{{ t('smartBusiness.setup.preview.uboRoleSample') }}</p>
                                </div>
                                <span
                                    class="px-2 py-0.5 text-[10px] font-semibold"
                                    [style.border-radius]="activeStyle.buttonRadius === '999px' ? '999px' : '9999px'"
                                    [style.background-color]="activeStyle.id === 'd' ? '#001533' : '#eff6ff'"
                                    [style.color]="activeStyle.id === 'd' ? '#60a5fa' : '#1d4ed8'"
                                    [style.border]="activeStyle.id === 'f' ? '1px solid #000000' : 'none'"
                                >
                                    {{ t('smartBusiness.setup.preview.linkSentBadge') }}
                                </span>
                            </div>
                        </div>
                    </div>
                }

                <!-- Screen 4: Review / Attestation -->
                @if (activeScreen === 'review') {
                    <div>
                        <span
                            class="block text-[11px] font-semibold uppercase tracking-wider"
                            [style.color]="activeStyle.mutedText || '#9ca3af'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.step4Of4') }}
                        </span>
                        <h3
                            class="mt-1 text-lg font-bold"
                            [style.font-family]="activeStyle.fontFamily"
                            [style.font-weight]="activeStyle.fontWeight"
                            [style.text-transform]="activeStyle.headlineTransform || 'none'"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                            [style.color]="effectiveTitleColor"
                        >
                            {{ t('smartBusiness.setup.preview.reviewTitle') }}
                        </h3>
                        <p
                            class="mt-1 text-xs"
                            [style.color]="effectiveTextColor"
                            [style.text-align]="activeStyle.headlineAlign || 'left'"
                        >
                            {{ t('smartBusiness.setup.preview.reviewSubtitle') }}
                        </p>

                        <div
                            class="mt-4 p-3 text-xs transition-colors"
                            [style.background-color]="activeStyle.inputBg || '#ffffff'"
                            [style.border]="activeStyle.inputBorder || '1px solid #e5e7eb'"
                            [style.border-radius]="activeStyle.inputRadius || '12px'"
                        >
                            <div class="flex items-center justify-between">
                                <span [style.color]="activeStyle.subtleText || '#6b7280'">{{ t('smartBusiness.setup.preview.officialRegistryLabel') }}</span>
                                <span class="font-semibold" [style.color]="activeStyle.id === 'd' ? '#34d399' : '#059669'">{{ t('smartBusiness.setup.preview.activeInGoodStanding') }}</span>
                            </div>
                            <div class="mt-1.5 flex items-center justify-between">
                                <span [style.color]="activeStyle.subtleText || '#6b7280'">{{ t('smartBusiness.setup.preview.amlScreeningLabel') }}</span>
                                <span class="font-semibold" [style.color]="activeStyle.id === 'd' ? '#34d399' : '#059669'">{{ t('smartBusiness.setup.preview.zeroMatches') }}</span>
                            </div>
                            <div class="mt-1.5 flex items-center justify-between">
                                <span [style.color]="activeStyle.subtleText || '#6b7280'">{{ t('smartBusiness.setup.preview.riskAssessmentLabel') }}</span>
                                <span class="font-semibold" [style.color]="activeStyle.id === 'd' ? '#34d399' : '#059669'">{{ t('smartBusiness.setup.preview.lowRisk') }}</span>
                            </div>
                        </div>
                    </div>
                }
            </div>

            <!-- Action Button mimicking the active style preset -->
            <div class="mt-6">
                <button
                    type="button"
                    class="w-full py-2.5 text-center text-xs font-bold transition-transform active:scale-95"
                    [style.background-color]="effectiveButtonBg"
                    [style.color]="effectiveButtonText"
                    [style.border-radius]="activeStyle.buttonRadius"
                    [style.border]="activeStyle.buttonBorder"
                    [style.box-shadow]="activeStyle.buttonShadow || 'none'"
                    [style.font-family]="activeStyle.fontFamily"
                >
                    @if (activeScreen === 'review') {
                        {{ t('smartBusiness.setup.preview.finishAndSubmitBtn') }}
                    } @else {
                        {{ t('smartBusiness.setup.preview.continueBtn') }}
                    }
                </button>
            </div>
        </div>
    </div>
</div>
</ng-container>
` }]
  }], () => [{ type: ChangeDetectorRef }], { form: [{
    type: Input
  }], activeStepIndex: [{
    type: Input
  }], styleId: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessPreviewComponent, { className: "BusinessPreviewComponent", filePath: "src/app/modules/smart-business/projects/setup/preview/business-preview.component.ts", lineNumber: 31 });
})();

// src/app/modules/smart-business/projects/setup/steps/basic-setup/business-basic-setup.component.ts
var _c03 = () => ({ number: 1 });
var _c12 = () => ({ number: 2 });
var _c2 = () => ({ number: 3 });
var _c3 = (a0) => ({ count: a0 });
var _c4 = () => ({ number: 4 });
var _forTrack03 = ($index, $item) => $item.code;
var _forTrack1 = ($index, $item) => $item.country;
function BusinessBasicSetupComponent_ng_container_0_For_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lang_r2 = ctx.$implicit;
    \u0275\u0275property("value", lang_r2.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(lang_r2.label);
  }
}
function BusinessBasicSetupComponent_ng_container_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("country_name.world"), " ");
  }
}
function BusinessBasicSetupComponent_ng_container_0_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.journey.countriesCount", \u0275\u0275pureFunction1(1, _c3, ctx_r3.allowedCountries.length)), " ");
  }
}
function BusinessBasicSetupComponent_ng_container_0_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function BusinessBasicSetupComponent_ng_container_0_Conditional_69_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.allowWorld());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "public");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.journey.allowWorldCta"));
  }
}
function BusinessBasicSetupComponent_ng_container_0_Conditional_70_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 40)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 41);
    \u0275\u0275listener("click", function BusinessBasicSetupComponent_ng_container_0_Conditional_70_For_2_Template_button_click_3_listener() {
      const c_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.removeCountry(c_r7));
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r7 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.countryLabel(c_r7));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r3("smartEnrollProjects.setup.basicSetup.allowed.remove"));
  }
}
function BusinessBasicSetupComponent_ng_container_0_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275repeaterCreate(1, BusinessBasicSetupComponent_ng_container_0_Conditional_70_For_2_Template, 6, 2, "span", 40, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.allowedCountries);
  }
}
function BusinessBasicSetupComponent_ng_container_0_For_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r8 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", c_r8.country);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3(c_r8.name));
  }
}
function BusinessBasicSetupComponent_ng_container_0_For_144_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r9 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", c_r9.country);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3(c_r9.name));
  }
}
function BusinessBasicSetupComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 2)(2, "div", 3)(3, "div", 4)(4, "mat-icon");
    \u0275\u0275text(5, "tune");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ol", 5)(12, "li", 6)(13, "div", 7);
    \u0275\u0275text(14, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "section", 8)(16, "header", 9)(17, "div")(18, "span", 10);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "h3");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span", 11);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 12)(27, "div", 13)(28, "mat-form-field", 14)(29, "mat-label");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span", 16);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 17)(35, "mat-form-field", 14)(36, "mat-label");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275element(38, "input", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "mat-form-field", 14)(40, "mat-label");
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "mat-select", 19);
    \u0275\u0275repeaterCreate(43, BusinessBasicSetupComponent_ng_container_0_For_44_Template, 2, 2, "mat-option", 20, _forTrack03);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "div", 21)(46, "mat-icon");
    \u0275\u0275text(47, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(50, "li", 6)(51, "div", 7);
    \u0275\u0275text(52, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "section", 8)(54, "header", 9)(55, "div")(56, "span", 10);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "h3");
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "p");
    \u0275\u0275text(61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "span", 11);
    \u0275\u0275template(63, BusinessBasicSetupComponent_ng_container_0_Conditional_63_Template, 1, 1)(64, BusinessBasicSetupComponent_ng_container_0_Conditional_64_Template, 1, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 22)(66, "div", 23)(67, "span", 24);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd();
    \u0275\u0275template(69, BusinessBasicSetupComponent_ng_container_0_Conditional_69_Template, 5, 1, "button", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275template(70, BusinessBasicSetupComponent_ng_container_0_Conditional_70_Template, 3, 0, "div", 26);
    \u0275\u0275elementStart(71, "mat-form-field", 14)(72, "mat-label");
    \u0275\u0275text(73);
    \u0275\u0275elementEnd();
    \u0275\u0275element(74, "input", 27);
    \u0275\u0275elementStart(75, "mat-autocomplete", 28, 0);
    \u0275\u0275listener("optionSelected", function BusinessBasicSetupComponent_ng_container_0_Template_mat_autocomplete_optionSelected_75_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onAllowedCountryPicked($event));
    });
    \u0275\u0275repeaterCreate(77, BusinessBasicSetupComponent_ng_container_0_For_78_Template, 2, 2, "mat-option", 20, _forTrack1);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(79, "li", 6)(80, "div", 7);
    \u0275\u0275text(81, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "section", 8)(83, "header", 9)(84, "div")(85, "span", 10);
    \u0275\u0275text(86);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "h3");
    \u0275\u0275text(88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "p");
    \u0275\u0275text(90);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(91, "span", 11);
    \u0275\u0275text(92);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "div", 12)(94, "div", 17)(95, "mat-form-field", 14)(96, "mat-label");
    \u0275\u0275text(97);
    \u0275\u0275elementEnd();
    \u0275\u0275element(98, "input", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "mat-form-field", 14)(100, "mat-label");
    \u0275\u0275text(101);
    \u0275\u0275elementEnd();
    \u0275\u0275element(102, "input", 30);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(103, "li", 31)(104, "div", 7);
    \u0275\u0275text(105, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "section", 8)(107, "header", 9)(108, "div")(109, "span", 10);
    \u0275\u0275text(110);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "h3");
    \u0275\u0275text(112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "p");
    \u0275\u0275text(114);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(115, "span", 11);
    \u0275\u0275text(116);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(117, "div", 12)(118, "div", 17)(119, "mat-form-field", 14)(120, "mat-label");
    \u0275\u0275text(121);
    \u0275\u0275elementEnd();
    \u0275\u0275element(122, "input", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(123, "mat-form-field", 14)(124, "mat-label");
    \u0275\u0275text(125);
    \u0275\u0275elementEnd();
    \u0275\u0275element(126, "input", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(127, "mat-form-field", 34)(128, "mat-label");
    \u0275\u0275text(129);
    \u0275\u0275elementEnd();
    \u0275\u0275element(130, "input", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(131, "mat-form-field", 14)(132, "mat-label");
    \u0275\u0275text(133);
    \u0275\u0275elementEnd();
    \u0275\u0275element(134, "input", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(135, "mat-form-field", 14)(136, "mat-label");
    \u0275\u0275text(137);
    \u0275\u0275elementEnd();
    \u0275\u0275element(138, "input", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(139, "mat-form-field", 34)(140, "mat-label");
    \u0275\u0275text(141);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(142, "mat-select", 38);
    \u0275\u0275repeaterCreate(143, BusinessBasicSetupComponent_ng_container_0_For_144_Template, 2, 2, "mat-option", 20, _forTrack1);
    \u0275\u0275elementEnd()()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const allowedCountriesAuto_r10 = \u0275\u0275reference(76);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r3.form);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.subtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(47, _c03)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.identity.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.identity.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.defaultLanguageLabel, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.projectName"));
    \u0275\u0275advance();
    \u0275\u0275property("maxlength", ctx_r3.MAX_NAME_LENGTH + 1)("placeholder", t_r3("smartBusiness.setup.basic.projectNamePlaceholder"));
    \u0275\u0275advance();
    \u0275\u0275classProp("char-counter--warning", ctx_r3.nameLengthStatus === "warning")("char-counter--danger", ctx_r3.nameLengthStatus === "danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r3.nameLength, "/", ctx_r3.MAX_NAME_LENGTH, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.contactEmail"));
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", t_r3("smartBusiness.setup.basic.contactEmailPlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.defaultLanguage"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.defaultLanguages);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.identity.defaultLanguageHint"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(48, _c12)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.allowed.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.allowed.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.hasWorldAllowed ? 63 : 64);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.journey.selectedCountriesLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.hasWorldAllowed ? 69 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.allowedCountries.length ? 70 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.allowed.add"));
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r3.allowedCountryFilterCtrl)("placeholder", t_r3("smartEnrollProjects.setup.basicSetup.allowed.search"))("matAutocomplete", allowedCountriesAuto_r10);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.filteredAllowedCountries);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(49, _c2)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.compliance.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.compliance.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.journey.urlsConfigured", \u0275\u0275pureFunction1(50, _c3, ctx_r3.complianceUrlsCount)), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.privacyUrl"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.termsUrl"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(52, _c4)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.isDpoConfigured ? t_r3("smartEnrollProjects.setup.basicSetup.journey.configured") : t_r3("smartEnrollProjects.setup.basicSetup.journey.notConfigured"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoName"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoEmail"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoAddress"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoCity"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoPostalCode"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartBusiness.setup.basic.dpoCountry"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.filteredDataProtectionCountries);
  }
}
var BusinessBasicSetupComponent = class _BusinessBasicSetupComponent {
  constructor() {
    this.loading = false;
    this.saving = false;
    this._countryService = inject(CountryService);
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this._formSubBound = false;
    this.countries = this._countryService.countries;
    this.ipCountries = this._countryService.ipCountries;
    this.defaultLanguages = PROJECT_DEFAULT_LANGUAGES;
    this.allowedCountryFilterCtrl = new FormControl("", { nonNullable: true });
    this.MAX_NAME_LENGTH = 80;
    this.dataProtectionCountrySearch = "";
    this.allowedCountryFilterCtrl.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
  }
  ngOnInit() {
    this._bindFormChanges();
  }
  ngOnChanges(changes) {
    if (changes["form"]) {
      this._formSubBound = false;
      this._bindFormChanges();
    }
  }
  _bindFormChanges() {
    if (this._formSubBound || !this.form)
      return;
    this._formSubBound = true;
    this.form.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
  }
  get dataProtectionGroup() {
    return this.form.get("dataProtection");
  }
  get nameLength() {
    return this.form?.get("name")?.value?.length || 0;
  }
  get nameLengthStatus() {
    const length = this.nameLength;
    if (length > this.MAX_NAME_LENGTH)
      return "danger";
    if (length > this.MAX_NAME_LENGTH * 0.8)
      return "warning";
    return "safe";
  }
  get defaultLanguageLabel() {
    const code = this.form?.get("defaultLanguage")?.value || "es";
    return this.defaultLanguages.find((l) => l.code === code)?.label || "Espa\xF1ol";
  }
  get allowedCountries() {
    return this.form?.get("allowedCountries")?.value || [];
  }
  get hasWorldAllowed() {
    return this.allowedCountries.includes("All");
  }
  get complianceUrlsCount() {
    const privacy = String(this.form?.get("privacyUrl")?.value || "").trim();
    const terms = String(this.form?.get("termsAndConditionsUrl")?.value || "").trim();
    return (privacy ? 1 : 0) + (terms ? 1 : 0);
  }
  get isDpoConfigured() {
    const dpo = this.form?.get("dataProtection")?.value || {};
    return Boolean(String(dpo.name || "").trim() || String(dpo.email || "").trim());
  }
  get filteredAllowedCountries() {
    const term = this.allowedCountryFilterCtrl.value.trim().toLowerCase();
    const selected = new Set(this.allowedCountries);
    return this.ipCountries.filter((c) => {
      if (selected.has(c.country))
        return false;
      const label = this._transloco.translate(c.name).toLowerCase();
      const code = (c.code || "").toLowerCase();
      const countryKey = (c.country || "").toLowerCase();
      if (!term)
        return true;
      return label.includes(term) || code.includes(term) || countryKey.includes(term);
    });
  }
  get filteredDataProtectionCountries() {
    const term = this.dataProtectionCountrySearch.toLowerCase();
    return this.countries.filter((c) => c.country.toLowerCase() !== "all" && this._transloco.translate(c.name).toLowerCase().includes(term));
  }
  allowWorld() {
    this._setAllowedCountries(["All"]);
    this._cdr.markForCheck();
  }
  addCountry(country) {
    const values = new Set(this.allowedCountries);
    if (country.country === "All") {
      this._setAllowedCountries(["All"]);
      return;
    }
    if (values.has("All"))
      values.delete("All");
    values.add(country.country);
    this._setAllowedCountries(Array.from(values));
  }
  onAllowedCountryPicked(event) {
    const code = event.option.value;
    const option = this.ipCountries.find((c) => c.country === code);
    this.allowedCountryFilterCtrl.setValue("", { emitEvent: false });
    this._cdr.markForCheck();
    if (option)
      this.addCountry(option);
  }
  removeCountry(country) {
    const values = new Set(this.allowedCountries);
    values.delete(country);
    this._setAllowedCountries(Array.from(values));
  }
  _setAllowedCountries(countries) {
    const control = this.form?.get("allowedCountries");
    control?.setValue(countries);
    control?.markAsDirty();
  }
  countryLabel(country) {
    if (country === "All") {
      return this._transloco.translate("country_name.world");
    }
    const found = this.countries.find((c) => c.country === country || c.code === country);
    return found ? this._transloco.translate(found.name) : country;
  }
  static {
    this.\u0275fac = function BusinessBasicSetupComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessBasicSetupComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessBasicSetupComponent, selectors: [["business-basic-setup"]], inputs: { form: "form", loading: "loading", saving: "saving" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [["allowedCountriesAuto", "matAutocomplete"], [4, "transloco"], [1, "kyb-journey", 3, "formGroup"], [1, "kyb-intro"], [1, "kyb-intro__icon"], [1, "kyb-timeline"], [1, "kyb-stage"], [1, "kyb-stage__marker"], [1, "kyb-panel"], [1, "kyb-panel__header"], [1, "kyb-panel__eyebrow"], [1, "kyb-panel__status"], [1, "panel-body"], [1, "name-field-wrapper"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "formControlName", "name", "autocomplete", "off", 3, "maxlength", "placeholder"], [1, "char-counter"], [1, "field-grid"], ["matInput", "", "formControlName", "contactEmail", "type", "email", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "placeholder"], ["formControlName", "defaultLanguage"], [3, "value"], [1, "info-note"], [1, "countries-box"], [1, "countries-box__top"], [1, "countries-box__label"], ["type", "button", 1, "world-pill-btn"], [1, "country-chips"], ["matInput", "", "type", "text", "autocomplete", "off", 3, "formControl", "placeholder", "matAutocomplete"], [3, "optionSelected"], ["matInput", "", "formControlName", "privacyUrl", "type", "url", "placeholder", "https://", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["matInput", "", "formControlName", "termsAndConditionsUrl", "type", "url", "placeholder", "https://", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["formGroupName", "dataProtection", 1, "kyb-stage"], ["matInput", "", "formControlName", "name", "autocomplete", "name"], ["matInput", "", "formControlName", "email", "type", "email", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "field-grid__full"], ["matInput", "", "formControlName", "address", "autocomplete", "address-line1"], ["matInput", "", "formControlName", "city", "autocomplete", "address-level2"], ["matInput", "", "formControlName", "postalCode", "autocomplete", "postal-code"], ["formControlName", "country"], ["type", "button", 1, "world-pill-btn", 3, "click"], [1, "country-chip"], ["type", "button", 1, "country-chip__remove", 3, "click"]], template: function BusinessBasicSetupComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessBasicSetupComponent_ng_container_0_Template, 145, 53, "ng-container", 1);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      MaxLengthValidator,
      FormControlDirective,
      FormGroupDirective,
      FormControlName,
      FormGroupName,
      MatButtonModule,
      MatAutocompleteModule,
      MatAutocomplete,
      MatOption,
      MatAutocompleteTrigger,
      MatChipsModule,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatSelectModule,
      MatSelect,
      TranslocoModule,
      TranslocoDirective
    ], styles: ['\n\n.threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.kyb-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.name-field-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.char-counter--danger[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.info-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label[_ngcontent-%COMP%] {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.country-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, \n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active[_ngcontent-%COMP%] {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge[_ngcontent-%COMP%], \n.check-card__source[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected[_ngcontent-%COMP%] {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source[_ngcontent-%COMP%] {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source[_ngcontent-%COMP%]:hover, \nbutton.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong, .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%] {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, \n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%] {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%] {\n  background: #334155;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #0f172a;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%] {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .field-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .kyb-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .kyb-panel__header[_ngcontent-%COMP%], \n   .setting-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid[_ngcontent-%COMP%], \n   .field-grid--three[_ngcontent-%COMP%], \n   .requirement-options[_ngcontent-%COMP%], \n   .choice-grid[_ngcontent-%COMP%], \n   .screening-options[_ngcontent-%COMP%], \n   .check-card-grid[_ngcontent-%COMP%], \n   .check-scope__header[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessBasicSetupComponent, [{
    type: Component,
    args: [{ selector: "business-basic-setup", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatAutocompleteModule,
      MatChipsModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatSelectModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <form [formGroup]="form" class="kyb-journey">
        <div class="kyb-intro">
            <div class="kyb-intro__icon">
                <mat-icon>tune</mat-icon>
            </div>
            <div>
                <h2>{{ t('smartBusiness.setup.basic.title') }}</h2>
                <p>{{ t('smartBusiness.setup.basic.subtitle') }}</p>
            </div>
        </div>

        <ol class="kyb-timeline">
            <!-- Stage 1: Project identity -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">1</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.basicSetup.identity.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.basicSetup.identity.subtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ defaultLanguageLabel }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="name-field-wrapper">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.projectName') }}</mat-label>
                                <input
                                    matInput
                                    formControlName="name"
                                    [maxlength]="MAX_NAME_LENGTH + 1"
                                    [placeholder]="t('smartBusiness.setup.basic.projectNamePlaceholder')"
                                    autocomplete="off"
                                />
                            </mat-form-field>
                            <span
                                class="char-counter"
                                [class.char-counter--warning]="nameLengthStatus === 'warning'"
                                [class.char-counter--danger]="nameLengthStatus === 'danger'"
                            >
                                {{ nameLength }}/{{ MAX_NAME_LENGTH }}
                            </span>
                        </div>

                        <div class="field-grid">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.contactEmail') }}</mat-label>
                                <input
                                    matInput
                                    formControlName="contactEmail"
                                    type="email"
                                    autocomplete="email"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                    [placeholder]="t('smartBusiness.setup.basic.contactEmailPlaceholder')"
                                />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.defaultLanguage') }}</mat-label>
                                <mat-select formControlName="defaultLanguage">
                                    @for (lang of defaultLanguages; track lang.code) {
                                        <mat-option [value]="lang.code">{{ lang.label }}</mat-option>
                                    }
                                </mat-select>
                            </mat-form-field>
                        </div>

                        <div class="info-note">
                            <mat-icon>translate</mat-icon>
                            <span>{{ t('smartEnrollProjects.setup.basicSetup.identity.defaultLanguageHint') }}</span>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 2: Allowed countries -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">2</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.basicSetup.allowed.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.basicSetup.allowed.subtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            @if (hasWorldAllowed) {
                                {{ t('country_name.world') }}
                            } @else {
                                {{
                                    t('smartEnrollProjects.setup.basicSetup.journey.countriesCount', {
                                        count: allowedCountries.length
                                    })
                                }}
                            }
                        </span>
                    </header>

                    <div class="countries-box">
                        <div class="countries-box__top">
                            <span class="countries-box__label">
                                {{ t('smartEnrollProjects.setup.basicSetup.journey.selectedCountriesLabel') }}
                            </span>
                            @if (!hasWorldAllowed) {
                                <button type="button" class="world-pill-btn" (click)="allowWorld()">
                                    <mat-icon>public</mat-icon>
                                    <span>{{ t('smartEnrollProjects.setup.basicSetup.journey.allowWorldCta') }}</span>
                                </button>
                            }
                        </div>

                        @if (allowedCountries.length) {
                            <div class="country-chips">
                                @for (c of allowedCountries; track c) {
                                    <span class="country-chip">
                                        <span>{{ countryLabel(c) }}</span>
                                        <button
                                            type="button"
                                            class="country-chip__remove"
                                            (click)="removeCountry(c)"
                                            [attr.aria-label]="t('smartEnrollProjects.setup.basicSetup.allowed.remove')"
                                        >
                                            <mat-icon>close</mat-icon>
                                        </button>
                                    </span>
                                }
                            </div>
                        }

                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.allowed.add') }}</mat-label>
                            <input
                                matInput
                                type="text"
                                autocomplete="off"
                                [formControl]="allowedCountryFilterCtrl"
                                [placeholder]="t('smartEnrollProjects.setup.basicSetup.allowed.search')"
                                [matAutocomplete]="allowedCountriesAuto"
                            />
                            <mat-autocomplete
                                #allowedCountriesAuto="matAutocomplete"
                                (optionSelected)="onAllowedCountryPicked($event)"
                            >
                                @for (c of filteredAllowedCountries; track c.country) {
                                    <mat-option [value]="c.country">{{ t(c.name) }}</mat-option>
                                }
                            </mat-autocomplete>
                        </mat-form-field>
                    </div>
                </section>
            </li>

            <!-- Stage 3: Compliance URLs -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">3</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.basicSetup.compliance.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.basicSetup.compliance.subtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                t('smartEnrollProjects.setup.basicSetup.journey.urlsConfigured', {
                                    count: complianceUrlsCount
                                })
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="field-grid">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.privacyUrl') }}</mat-label>
                                <input
                                    matInput
                                    formControlName="privacyUrl"
                                    type="url"
                                    placeholder="https://"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.termsUrl') }}</mat-label>
                                <input
                                    matInput
                                    formControlName="termsAndConditionsUrl"
                                    type="url"
                                    placeholder="https://"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                />
                            </mat-form-field>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 4: Data protection officer -->
            <li class="kyb-stage" formGroupName="dataProtection">
                <div class="kyb-stage__marker">4</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 4 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.basic.dpoTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.basic.dpoSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                isDpoConfigured
                                    ? t('smartEnrollProjects.setup.basicSetup.journey.configured')
                                    : t('smartEnrollProjects.setup.basicSetup.journey.notConfigured')
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="field-grid">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.dpoName') }}</mat-label>
                                <input matInput formControlName="name" autocomplete="name" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.dpoEmail') }}</mat-label>
                                <input
                                    matInput
                                    formControlName="email"
                                    type="email"
                                    autocomplete="email"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="field-grid__full">
                                <mat-label>{{ t('smartBusiness.setup.basic.dpoAddress') }}</mat-label>
                                <input matInput formControlName="address" autocomplete="address-line1" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.dpoCity') }}</mat-label>
                                <input matInput formControlName="city" autocomplete="address-level2" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.basic.dpoPostalCode') }}</mat-label>
                                <input matInput formControlName="postalCode" autocomplete="postal-code" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="field-grid__full">
                                <mat-label>{{ t('smartBusiness.setup.basic.dpoCountry') }}</mat-label>
                                <mat-select formControlName="country">
                                    @for (c of filteredDataProtectionCountries; track c.country) {
                                        <mat-option [value]="c.country">{{ t(c.name) }}</mat-option>
                                    }
                                </mat-select>
                            </mat-form-field>
                        </div>
                    </div>
                </section>
            </li>
        </ol>
    </form>
</ng-container>
`, styles: ['/* src/app/modules/smart-business/projects/setup/steps/_kyb-journey.scss */\n.threshold-range-input {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n:host-context(.dark) .threshold-range-input {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n:host-context(.dark) .threshold-range-input::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-range-input::-moz-range-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-preset {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n:host-context(.dark) .threshold-preset:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n:host-context(.dark) .threshold-preset.is-active {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n:host {\n  display: block;\n}\n.kyb-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro h2 {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full {\n  grid-column: 1/-1;\n}\n.name-field-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning {\n  color: #b45309;\n}\n.char-counter--danger {\n  color: #dc2626;\n}\n.info-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn {\n  text-decoration: none;\n}\n.country-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush {\n  margin: 0;\n}\n.requirement-options ::ng-deep .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong,\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options ::ng-deep .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option strong {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option small {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card small {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row p {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value strong {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value span {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb img {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta small {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option > mat-icon {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option > span {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option strong {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option small {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro > div {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro span {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro h4 {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro p {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header > div {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header h5 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header p {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge,\n.check-card__source {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international > .check-scope__badge {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy strong {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy small {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source:hover,\nbutton.check-card__source:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .kyb-intro {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n:host-context(.dark) .kyb-intro h2 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-intro__icon {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n:host-context(.dark) .kyb-stage:not(:last-child)::before {\n  background: #334155;\n}\n:host-context(.dark) .kyb-stage__marker {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .kyb-panel__header h3 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__eyebrow {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__status {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n:host-context(.dark) .char-counter {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter--warning {\n  color: #fbbf24;\n}\n:host-context(.dark) .char-counter--danger {\n  color: #fca5a5;\n}\n:host-context(.dark) .info-note {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n:host-context(.dark) .info-note mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .info-note ::ng-deep strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .countries-box {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .countries-box__label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .world-pill-btn {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n:host-context(.dark) .world-pill-btn:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n:host-context(.dark) .world-pill-btn:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .country-chip {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .country-chip__remove {\n  color: #94a3b8;\n}\n:host-context(.dark) .country-chip__remove:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .country-chip__remove:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .requirement-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .requirement-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .choice-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .choice-card:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n:host-context(.dark) .choice-card--active {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .choice-card--active strong {\n  color: #ffffff;\n}\n:host-context(.dark) .choice-card--active small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .choice-card strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .choice-card small {\n  color: #94a3b8;\n}\n:host-context(.dark) .setting-row {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .setting-row strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .setting-row p {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .threshold-card__value strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .threshold-card__value span {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__bounds {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__help {\n  color: #cbd5e1;\n}\n:host-context(.dark) .media-preview-box {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mdc-button__label,\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box__thumb {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .media-preview-box__meta strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .media-preview-box__meta small {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .screening-option > mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .screening-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .criminal-check-catalog {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n:host-context(.dark) .criminal-check-catalog__intro span {\n  color: #60a5fa;\n}\n:host-context(.dark) .criminal-check-catalog__intro h4 {\n  color: #f8fafc;\n}\n:host-context(.dark) .criminal-check-catalog__intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .check-scope--international {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n:host-context(.dark) .check-scope__header h5 {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-scope__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope__badge {\n  background: #334155;\n  color: #e2e8f0;\n}\n:host-context(.dark) .check-scope--international > .check-scope__badge {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n:host-context(.dark) .check-card {\n  border-color: #334155;\n  background: #0f172a;\n}\n:host-context(.dark) .check-card:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .check-card--selected {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n:host-context(.dark) .check-card__copy strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-card__copy small {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-card__source {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n:host-context(.dark) button.check-card__source:hover,\n:host-context(.dark) button.check-card__source:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n:host-context(.dark) .check-scope__empty {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n:host-context(.dark) .field-error {\n  color: #fca5a5;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .countries-box ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage::before {\n    display: none;\n  }\n  .kyb-stage__marker {\n    display: none;\n  }\n  .kyb-panel__header,\n  .setting-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid,\n  .field-grid--three,\n  .requirement-options,\n  .choice-grid,\n  .screening-options,\n  .check-card-grid,\n  .check-scope__header {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro p {\n    text-align: left;\n  }\n  .check-scope__header p {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */\n'] }]
  }], () => [], { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessBasicSetupComponent, { className: "BusinessBasicSetupComponent", filePath: "src/app/modules/smart-business/projects/setup/steps/basic-setup/business-basic-setup.component.ts", lineNumber: 46 });
})();

// src/app/modules/smart-business/projects/setup/steps/company-intake/company-intake.component.ts
var _c04 = () => ({ number: 1 });
var _c13 = () => ({ number: 2 });
var _c22 = () => ({ number: 3 });
var _c32 = () => ({ number: 4 });
var _forTrack04 = ($index, $item) => $item.code;
function CompanyIntakeComponent_ng_container_0_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 21);
    \u0275\u0275listener("click", function CompanyIntakeComponent_ng_container_0_For_28_Template_div_click_1_listener() {
      const type_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleEntityType(type_r2.code));
    });
    \u0275\u0275elementStart(2, "div")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-checkbox", 22);
    \u0275\u0275listener("click", function CompanyIntakeComponent_ng_container_0_For_28_Template_mat_checkbox_click_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      return \u0275\u0275resetView($event.stopPropagation());
    })("change", function CompanyIntakeComponent_ng_container_0_For_28_Template_mat_checkbox_change_7_listener($event) {
      const type_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleEntityType(type_r2.code, $event.checked));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const selected_r5 = \u0275\u0275nextContext().isEntityTypeSelected(type_r2.code);
    \u0275\u0275advance();
    \u0275\u0275classProp("choice-card--active", selected_r5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(type_r2.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.entityTypes." + type_r2.code));
    \u0275\u0275advance();
    \u0275\u0275property("checked", selected_r5);
  }
}
function CompanyIntakeComponent_ng_container_0_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-button-toggle-group", 18)(1, "mat-button-toggle", 23)(2, "span", 24)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "mat-button-toggle", 25)(8, "span", 24)(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "small");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "mat-button-toggle", 26)(14, "span", 24)(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "small");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "mat-button-toggle", 27)(20, "span", 24)(21, "strong");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "small");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("hideSingleSelectionIndicator", true);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.whatsappAndSms"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.phone.both"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.whatsappOnly"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.phone.whatsapp"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.smsOnly"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.phone.sms"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.noOtpCaptureOnly"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.phone.none"));
  }
}
function CompanyIntakeComponent_ng_container_0_Conditional_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-button-toggle-group", 20)(1, "mat-button-toggle", 28)(2, "span", 24)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "mat-button-toggle", 27)(8, "span", 24)(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "small");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("hideSingleSelectionIndicator", true);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.validateWithOtp"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.email.mailgun"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.noOtpCaptureOnly"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.email.none"));
  }
}
function CompanyIntakeComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
    \u0275\u0275text(5, "domain");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ol", 4)(12, "li", 5)(13, "div", 6);
    \u0275\u0275text(14, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "section", 7)(16, "header", 8)(17, "div")(18, "span", 9);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "h3");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span", 10);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 11);
    \u0275\u0275repeaterCreate(27, CompanyIntakeComponent_ng_container_0_For_28_Template, 8, 5, "div", 12, _forTrack04);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "li", 5)(30, "div", 6);
    \u0275\u0275text(31, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "section", 7)(33, "header", 8)(34, "div")(35, "span", 9);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "h3");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "span", 10);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 13)(44, "div", 14)(45, "div")(46, "strong");
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "p");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(50, "mat-slide-toggle", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 14)(52, "div")(53, "strong");
    \u0275\u0275text(54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "p");
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(57, "mat-slide-toggle", 16);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(58, "li", 5)(59, "div", 6);
    \u0275\u0275text(60, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "section", 7)(62, "header", 8)(63, "div")(64, "span", 9);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "h3");
    \u0275\u0275text(67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "p");
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "span", 10);
    \u0275\u0275text(71);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "div", 13)(73, "div", 14)(74, "div")(75, "strong");
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "p");
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(79, "mat-slide-toggle", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(80, CompanyIntakeComponent_ng_container_0_Conditional_80_Template, 25, 9, "mat-button-toggle-group", 18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(81, "li", 5)(82, "div", 6);
    \u0275\u0275text(83, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "section", 7)(85, "header", 8)(86, "div")(87, "span", 9);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "h3");
    \u0275\u0275text(90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "p");
    \u0275\u0275text(92);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(93, "span", 10);
    \u0275\u0275text(94);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 13)(96, "div", 14)(97, "div")(98, "strong");
    \u0275\u0275text(99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "p");
    \u0275\u0275text(101);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(102, "mat-slide-toggle", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(103, CompanyIntakeComponent_ng_container_0_Conditional_103_Template, 13, 5, "mat-button-toggle-group", 20);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_21_0;
    let tmp_24_0;
    let tmp_28_0;
    let tmp_31_0;
    const t_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.intakeGroup);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.bannerTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.bannerSubtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(30, _c04)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.entityTypesTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.entityTypesSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r2.selectedEntityTypesCount, "/", ctx_r2.entityTypes.length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.entityTypes);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(31, _c13)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.fieldsTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.fieldsSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.enabledProfileFieldsCount, "/2 ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.commercialNameTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.commercialNameDesc"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.addressTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.addressDesc"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(32, _c22)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.phoneTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.phoneDesc"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_21_0 = ctx_r2.intakeGroup.get("collectPhone")) == null ? null : tmp_21_0.value) ? t_r4("smartBusiness.common.required") : t_r4("smartEnrollProjects.setup.documents.skip"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.phoneTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.phoneDesc"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_24_0 = ctx_r2.intakeGroup.get("collectPhone")) == null ? null : tmp_24_0.value) ? 80 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(33, _c32)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.emailTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.emailDesc"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_28_0 = ctx_r2.intakeGroup.get("collectEmail")) == null ? null : tmp_28_0.value) ? t_r4("smartBusiness.common.required") : t_r4("smartEnrollProjects.setup.documents.skip"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.emailTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.intake.emailDesc"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_31_0 = ctx_r2.intakeGroup.get("collectEmail")) == null ? null : tmp_31_0.value) ? 103 : -1);
  }
}
var CompanyIntakeComponent = class _CompanyIntakeComponent {
  constructor() {
    this.loading = false;
    this.saving = false;
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this._subBound = false;
    this.entityTypes = [
      { code: "SAS", name: "Sociedad por Acciones Simplificada (S.A.S.)" },
      { code: "SA", name: "Sociedad An\xF3nima (S.A.)" },
      { code: "LTDA", name: "Sociedad de Responsabilidad Limitada (Ltda.)" },
      { code: "LLC", name: "Limited Liability Company (LLC)" },
      { code: "CORP", name: "Corporation (Inc. / Corp.)" },
      { code: "ESAL", name: "Entidad Sin \xC1nimo de Lucro (ESAL / Fundaci\xF3n)" }
    ];
  }
  ngOnInit() {
    this._bindChanges();
  }
  ngOnChanges(changes) {
    if (changes["form"]) {
      this._subBound = false;
      this._bindChanges();
    }
  }
  _bindChanges() {
    if (this._subBound || !this.intakeGroup)
      return;
    this._subBound = true;
    this.intakeGroup.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
  }
  get intakeGroup() {
    return this.form.get("projectFlow.companyIntake");
  }
  get selectedEntityTypesCount() {
    return (this.intakeGroup?.get("allowedEntityTypes")?.value || []).length;
  }
  get enabledProfileFieldsCount() {
    return (this.intakeGroup?.get("collectCommercialName")?.value ? 1 : 0) + (this.intakeGroup?.get("collectAddress")?.value ? 1 : 0);
  }
  isEntityTypeSelected(code) {
    const types = this.intakeGroup?.get("allowedEntityTypes")?.value || [];
    return types.includes(code);
  }
  toggleEntityType(code, checked) {
    const ctrl = this.intakeGroup?.get("allowedEntityTypes");
    if (!ctrl)
      return;
    const current = [...ctrl.value || []];
    const nextChecked = checked !== void 0 ? checked : !current.includes(code);
    if (nextChecked && !current.includes(code)) {
      current.push(code);
    } else if (!nextChecked) {
      const idx = current.indexOf(code);
      if (idx >= 0)
        current.splice(idx, 1);
    }
    ctrl.setValue(current);
    ctrl.markAsDirty();
    this._cdr.markForCheck();
  }
  static {
    this.\u0275fac = function CompanyIntakeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CompanyIntakeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompanyIntakeComponent, selectors: [["company-intake"]], inputs: { form: "form", loading: "loading", saving: "saving" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "kyb-journey", 3, "formGroup"], [1, "kyb-intro"], [1, "kyb-intro__icon"], [1, "kyb-timeline"], [1, "kyb-stage"], [1, "kyb-stage__marker"], [1, "kyb-panel"], [1, "kyb-panel__header"], [1, "kyb-panel__eyebrow"], [1, "kyb-panel__status"], [1, "choice-grid"], [1, "choice-card", 3, "choice-card--active"], [1, "panel-body"], [1, "setting-row"], ["formControlName", "collectCommercialName"], ["formControlName", "collectAddress"], ["formControlName", "collectPhone"], ["formControlName", "phoneGateway", 1, "requirement-options", "requirement-options--four", "requirement-options--flush", 3, "hideSingleSelectionIndicator"], ["formControlName", "collectEmail"], ["formControlName", "emailGateway", 1, "requirement-options", "requirement-options--two", "requirement-options--flush", 3, "hideSingleSelectionIndicator"], [1, "choice-card", 3, "click"], [3, "click", "change", "checked"], ["value", "both"], [1, "requirement-option"], ["value", "whatsapp"], ["value", "sms"], ["value", "none"], ["value", "mailgun"]], template: function CompanyIntakeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, CompanyIntakeComponent_ng_container_0_Template, 104, 34, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      NgControlStatus,
      NgControlStatusGroup,
      FormGroupDirective,
      FormControlName,
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatCheckboxModule,
      MatCheckbox,
      MatFormFieldModule,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatRadioModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSlideToggle,
      TranslocoModule,
      TranslocoDirective
    ], styles: ['\n\n.threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.kyb-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.name-field-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.char-counter--danger[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.info-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label[_ngcontent-%COMP%] {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.country-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, \n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active[_ngcontent-%COMP%] {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge[_ngcontent-%COMP%], \n.check-card__source[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected[_ngcontent-%COMP%] {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source[_ngcontent-%COMP%] {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source[_ngcontent-%COMP%]:hover, \nbutton.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong, .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%] {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, \n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%] {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%] {\n  background: #334155;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #0f172a;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%] {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .field-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .kyb-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .kyb-panel__header[_ngcontent-%COMP%], \n   .setting-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid[_ngcontent-%COMP%], \n   .field-grid--three[_ngcontent-%COMP%], \n   .requirement-options[_ngcontent-%COMP%], \n   .choice-grid[_ngcontent-%COMP%], \n   .screening-options[_ngcontent-%COMP%], \n   .check-card-grid[_ngcontent-%COMP%], \n   .check-scope__header[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CompanyIntakeComponent, [{
    type: Component,
    args: [{ selector: "company-intake", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonToggleModule,
      MatCheckboxModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatRadioModule,
      MatSelectModule,
      MatSlideToggleModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div [formGroup]="intakeGroup" class="kyb-journey">
        <div class="kyb-intro">
            <div class="kyb-intro__icon">
                <mat-icon>domain</mat-icon>
            </div>
            <div>
                <h2>{{ t('smartBusiness.setup.intake.bannerTitle') }}</h2>
                <p>{{ t('smartBusiness.setup.intake.bannerSubtitle') }}</p>
            </div>
        </div>

        <ol class="kyb-timeline">
            <!-- Stage 1: Entity Types -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">1</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.intake.entityTypesTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.intake.entityTypesSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ selectedEntityTypesCount }}/{{ entityTypes.length }}
                        </span>
                    </header>

                    <div class="choice-grid">
                        @for (type of entityTypes; track type.code) {
                            @let selected = isEntityTypeSelected(type.code);
                            <div
                                class="choice-card"
                                [class.choice-card--active]="selected"
                                (click)="toggleEntityType(type.code)"
                            >
                                <div>
                                    <strong>{{ type.code }}</strong>
                                    <small>{{ t('smartBusiness.setup.intake.entityTypes.' + type.code) }}</small>
                                </div>
                                <mat-checkbox
                                    [checked]="selected"
                                    (click)="$event.stopPropagation()"
                                    (change)="toggleEntityType(type.code, $event.checked)"
                                ></mat-checkbox>
                            </div>
                        }
                    </div>
                </section>
            </li>

            <!-- Stage 2: Company Profile Fields -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">2</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.intake.fieldsTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.intake.fieldsSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ enabledProfileFieldsCount }}/2
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.intake.commercialNameTitle') }}</strong>
                                <p>{{ t('smartBusiness.setup.intake.commercialNameDesc') }}</p>
                            </div>
                            <mat-slide-toggle formControlName="collectCommercialName"></mat-slide-toggle>
                        </div>

                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.intake.addressTitle') }}</strong>
                                <p>{{ t('smartBusiness.setup.intake.addressDesc') }}</p>
                            </div>
                            <mat-slide-toggle formControlName="collectAddress"></mat-slide-toggle>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 3: Corporate Phone Verification -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">3</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.intake.phoneTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.intake.phoneDesc') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                intakeGroup.get('collectPhone')?.value
                                    ? t('smartBusiness.common.required')
                                    : t('smartEnrollProjects.setup.documents.skip')
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.intake.phoneTitle') }}</strong>
                                <p>{{ t('smartBusiness.setup.intake.phoneDesc') }}</p>
                            </div>
                            <mat-slide-toggle formControlName="collectPhone"></mat-slide-toggle>
                        </div>

                        @if (intakeGroup.get('collectPhone')?.value) {
                            <mat-button-toggle-group
                                formControlName="phoneGateway"
                                class="requirement-options requirement-options--four requirement-options--flush"
                                [hideSingleSelectionIndicator]="true"
                            >
                                <mat-button-toggle value="both">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartBusiness.setup.intake.whatsappAndSms') }}</strong>
                                        <small>{{ t('smartEnrollProjects.setup.signupForm.phone.both') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="whatsapp">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartBusiness.setup.intake.whatsappOnly') }}</strong>
                                        <small>{{ t('smartEnrollProjects.setup.signupForm.phone.whatsapp') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="sms">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartBusiness.setup.intake.smsOnly') }}</strong>
                                        <small>{{ t('smartEnrollProjects.setup.signupForm.phone.sms') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="none">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartBusiness.setup.intake.noOtpCaptureOnly') }}</strong>
                                        <small>{{ t('smartEnrollProjects.setup.signupForm.phone.none') }}</small>
                                    </span>
                                </mat-button-toggle>
                            </mat-button-toggle-group>
                        }
                    </div>
                </section>
            </li>

            <!-- Stage 4: Corporate Email Verification -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">4</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 4 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.intake.emailTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.intake.emailDesc') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                intakeGroup.get('collectEmail')?.value
                                    ? t('smartBusiness.common.required')
                                    : t('smartEnrollProjects.setup.documents.skip')
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.intake.emailTitle') }}</strong>
                                <p>{{ t('smartBusiness.setup.intake.emailDesc') }}</p>
                            </div>
                            <mat-slide-toggle formControlName="collectEmail"></mat-slide-toggle>
                        </div>

                        @if (intakeGroup.get('collectEmail')?.value) {
                            <mat-button-toggle-group
                                formControlName="emailGateway"
                                class="requirement-options requirement-options--two requirement-options--flush"
                                [hideSingleSelectionIndicator]="true"
                            >
                                <mat-button-toggle value="mailgun">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartBusiness.setup.intake.validateWithOtp') }}</strong>
                                        <small>{{ t('smartEnrollProjects.setup.signupForm.email.mailgun') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="none">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartBusiness.setup.intake.noOtpCaptureOnly') }}</strong>
                                        <small>{{ t('smartEnrollProjects.setup.signupForm.email.none') }}</small>
                                    </span>
                                </mat-button-toggle>
                            </mat-button-toggle-group>
                        }
                    </div>
                </section>
            </li>
        </ol>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-business/projects/setup/steps/_kyb-journey.scss */\n.threshold-range-input {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n:host-context(.dark) .threshold-range-input {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n:host-context(.dark) .threshold-range-input::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-range-input::-moz-range-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-preset {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n:host-context(.dark) .threshold-preset:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n:host-context(.dark) .threshold-preset.is-active {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n:host {\n  display: block;\n}\n.kyb-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro h2 {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full {\n  grid-column: 1/-1;\n}\n.name-field-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning {\n  color: #b45309;\n}\n.char-counter--danger {\n  color: #dc2626;\n}\n.info-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn {\n  text-decoration: none;\n}\n.country-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush {\n  margin: 0;\n}\n.requirement-options ::ng-deep .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong,\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options ::ng-deep .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option strong {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option small {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card small {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row p {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value strong {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value span {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb img {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta small {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option > mat-icon {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option > span {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option strong {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option small {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro > div {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro span {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro h4 {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro p {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header > div {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header h5 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header p {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge,\n.check-card__source {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international > .check-scope__badge {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy strong {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy small {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source:hover,\nbutton.check-card__source:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .kyb-intro {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n:host-context(.dark) .kyb-intro h2 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-intro__icon {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n:host-context(.dark) .kyb-stage:not(:last-child)::before {\n  background: #334155;\n}\n:host-context(.dark) .kyb-stage__marker {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .kyb-panel__header h3 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__eyebrow {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__status {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n:host-context(.dark) .char-counter {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter--warning {\n  color: #fbbf24;\n}\n:host-context(.dark) .char-counter--danger {\n  color: #fca5a5;\n}\n:host-context(.dark) .info-note {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n:host-context(.dark) .info-note mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .info-note ::ng-deep strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .countries-box {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .countries-box__label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .world-pill-btn {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n:host-context(.dark) .world-pill-btn:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n:host-context(.dark) .world-pill-btn:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .country-chip {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .country-chip__remove {\n  color: #94a3b8;\n}\n:host-context(.dark) .country-chip__remove:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .country-chip__remove:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .requirement-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .requirement-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .choice-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .choice-card:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n:host-context(.dark) .choice-card--active {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .choice-card--active strong {\n  color: #ffffff;\n}\n:host-context(.dark) .choice-card--active small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .choice-card strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .choice-card small {\n  color: #94a3b8;\n}\n:host-context(.dark) .setting-row {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .setting-row strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .setting-row p {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .threshold-card__value strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .threshold-card__value span {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__bounds {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__help {\n  color: #cbd5e1;\n}\n:host-context(.dark) .media-preview-box {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mdc-button__label,\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box__thumb {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .media-preview-box__meta strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .media-preview-box__meta small {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .screening-option > mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .screening-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .criminal-check-catalog {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n:host-context(.dark) .criminal-check-catalog__intro span {\n  color: #60a5fa;\n}\n:host-context(.dark) .criminal-check-catalog__intro h4 {\n  color: #f8fafc;\n}\n:host-context(.dark) .criminal-check-catalog__intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .check-scope--international {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n:host-context(.dark) .check-scope__header h5 {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-scope__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope__badge {\n  background: #334155;\n  color: #e2e8f0;\n}\n:host-context(.dark) .check-scope--international > .check-scope__badge {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n:host-context(.dark) .check-card {\n  border-color: #334155;\n  background: #0f172a;\n}\n:host-context(.dark) .check-card:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .check-card--selected {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n:host-context(.dark) .check-card__copy strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-card__copy small {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-card__source {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n:host-context(.dark) button.check-card__source:hover,\n:host-context(.dark) button.check-card__source:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n:host-context(.dark) .check-scope__empty {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n:host-context(.dark) .field-error {\n  color: #fca5a5;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .countries-box ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage::before {\n    display: none;\n  }\n  .kyb-stage__marker {\n    display: none;\n  }\n  .kyb-panel__header,\n  .setting-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid,\n  .field-grid--three,\n  .requirement-options,\n  .choice-grid,\n  .screening-options,\n  .check-card-grid,\n  .check-scope__header {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro p {\n    text-align: left;\n  }\n  .check-scope__header p {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */\n'] }]
  }], null, { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompanyIntakeComponent, { className: "CompanyIntakeComponent", filePath: "src/app/modules/smart-business/projects/setup/steps/company-intake/company-intake.component.ts", lineNumber: 45 });
})();

// src/app/modules/smart-business/projects/setup/steps/corporate-docs/corporate-docs.component.ts
var _c05 = () => ({ number: 1 });
var _c14 = (a0, a1) => ({ countries: a0, documents: a1 });
var _c23 = () => ({ number: 2 });
var _c33 = (a0) => ({ attempts: a0 });
var _c42 = () => ({ number: 3 });
var _c5 = (a0) => ({ count: a0 });
var _c6 = (a0) => ({ country: a0 });
var _forTrack05 = ($index, $item) => $item.country;
var _forTrack12 = ($index, $item) => $item.value;
function CorporateDocsComponent_ng_container_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "document-verification-type-list", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("form", ctx_r0.form)("documentTypes", ctx_r0.businessDocumentTypes)("target", "business");
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.setup.docs.journey.requiresVerification"), " ");
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 35)(1, "mat-checkbox", 36);
    \u0275\u0275listener("change", function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_9_For_2_Template_mat_checkbox_change_1_listener() {
      const check_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r0.toggleEndpoint(check_r4.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 37)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 38);
    \u0275\u0275listener("click", function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_9_For_2_Template_button_click_7_listener($event) {
      const check_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r0.openCheckDetails($event, check_r4));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const check_r4 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(5).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("check-card--selected", ctx_r0.isEndpointSelected(check_r4.value));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.isEndpointSelected(check_r4.value));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2(check_r4.titleKey));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2(check_r4.descriptionKey));
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", t_r2("smartEnrollProjects.setup.documents.screening.aboutTooltip"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2(check_r4.sourceKey), " ");
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275repeaterCreate(1, CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_9_For_2_Template, 9, 7, "label", 32, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(section_r5.checks);
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "mat-icon");
    \u0275\u0275text(2, "info_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.noCountryChecks"));
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 27)(1, "header", 30)(2, "div")(3, "span", 33);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h5");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_9_Template, 3, 0, "div", 31)(10, CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Conditional_10_Template, 5, 1, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r5 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.screening.countryChecks"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(section_r5.country);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.setup.docs.journey.countryDescription", \u0275\u0275pureFunction1(4, _c6, section_r5.country)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r5.checks.length ? 9 : 10);
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 35)(1, "mat-checkbox", 36);
    \u0275\u0275listener("change", function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_22_Template_mat_checkbox_change_1_listener() {
      const check_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.toggleEndpoint(check_r7.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 37)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 38);
    \u0275\u0275listener("click", function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_22_Template_button_click_7_listener($event) {
      const check_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.openCheckDetails($event, check_r7));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const check_r7 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("check-card--selected", ctx_r0.isEndpointSelected(check_r7.value));
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.isEndpointSelected(check_r7.value));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2(check_r7.titleKey));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2(check_r7.descriptionKey));
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", t_r2("smartEnrollProjects.setup.documents.screening.aboutTooltip"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2(check_r7.sourceKey), " ");
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26)(2, "div")(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h4");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(9, CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_10_Template, 11, 6, "section", 27, _forTrack05);
    \u0275\u0275elementStart(11, "section", 28)(12, "span", 29);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "header", 30)(15, "div")(16, "h5");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "p");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 31);
    \u0275\u0275repeaterCreate(21, CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_For_22_Template, 9, 7, "label", 32, _forTrack12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.screening.catalogEyebrow"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.screening.catalogTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.catalogDescription"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.countryCheckSections);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.screening.globalChecks"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.screening.internationalTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.globalDescription"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.internationalChecks);
  }
}
function CorporateDocsComponent_ng_container_0_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_0_Template, 2, 1, "p", 20);
    \u0275\u0275elementStart(1, "div", 21)(2, "label", 22);
    \u0275\u0275element(3, "mat-checkbox", 23);
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "account_balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span")(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "small");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "label", 22);
    \u0275\u0275element(12, "mat-checkbox", 24);
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "security");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span")(16, "strong");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "small");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(20, CorporateDocsComponent_ng_container_0_Conditional_89_Conditional_20_Template, 23, 6, "div", 25);
  }
  if (rf & 2) {
    let tmp_8_0;
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((ctx_r0.businessGroup.errors == null ? null : ctx_r0.businessGroup.errors["screeningRequiresVerification"]) ? 0 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.infoTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.infoDesc"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.complianceTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.complianceDesc"));
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_8_0 = ctx_r0.businessGroup.get("criminalHistoryVerification")) == null ? null : tmp_8_0.value) ? 20 : -1);
  }
}
function CorporateDocsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
    \u0275\u0275text(5, "description");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ol", 4)(12, "li", 5)(13, "div", 6);
    \u0275\u0275text(14, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "section", 7)(16, "header", 8)(17, "div")(18, "span", 9);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "h3");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 10)(25, "span", 11);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "a", 12)(28, "mat-icon");
    \u0275\u0275text(29, "add_circle_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(32, "div", 13);
    \u0275\u0275template(33, CorporateDocsComponent_ng_container_0_Conditional_33_Template, 1, 3, "document-verification-type-list", 14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "li", 5)(35, "div", 6);
    \u0275\u0275text(36, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "section", 7)(38, "header", 8)(39, "div")(40, "span", 9);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "h3");
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "p");
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "span", 11);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 13)(49, "div", 15)(50, "div")(51, "strong");
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "p");
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "mat-form-field", 16)(56, "mat-label");
    \u0275\u0275text(57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "mat-select", 17)(59, "mat-option", 18);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "mat-option", 18);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "mat-option", 18);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "mat-option", 18);
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementStart(67, "li", 5)(68, "div", 6);
    \u0275\u0275text(69, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "section", 7)(71, "header", 8)(72, "div")(73, "span", 9);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "h3");
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "p");
    \u0275\u0275text(78);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "span", 11);
    \u0275\u0275text(80);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "div", 13)(82, "div", 15)(83, "div")(84, "strong");
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "p");
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(88, "mat-slide-toggle", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(89, CorporateDocsComponent_ng_container_0_Conditional_89_Template, 21, 6);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.businessGroup);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.bannerTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.bannerSubtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(31, _c05)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.docsTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.docsHelp"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.journey.documentSummary", \u0275\u0275pureFunction2(32, _c14, ctx_r0.configuredCountriesCount, ctx_r0.selectedDocumentsCount)), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.manageTemplatesBtn"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.businessDocumentTypes ? 33 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(35, _c23)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.journey.collectionTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.journey.collectionHelp"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.journey.attemptSummary", \u0275\u0275pureFunction1(36, _c33, ctx_r0.attemptLimit)), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.attemptLimitLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.attempts.subtitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.attempts.limit"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.attempt1"));
    \u0275\u0275advance();
    \u0275\u0275property("value", 2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.attempt2"));
    \u0275\u0275advance();
    \u0275\u0275property("value", 3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.setup.docs.attempt3Recommended"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("value", 5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.attempt5"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(38, _c42)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.journey.screeningTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.journey.screeningHelp"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.screeningEnabled ? t_r2("smartEnrollProjects.setup.documents.journey.screeningSummary", \u0275\u0275pureFunction1(39, _c5, ctx_r0.screeningChecksCount)) : t_r2("smartEnrollProjects.setup.documents.journey.screeningOff"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.screeningToggleTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2("smartBusiness.setup.docs.journey.screeningToggleDesc"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.screeningEnabled ? 89 : -1);
  }
}
var CorporateDocsComponent = class _CorporateDocsComponent {
  constructor() {
    this.loading = false;
    this.saving = false;
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this._dialog = inject(MatDialog, { optional: true });
    this._subBound = false;
    this.internationalChecks = KYB_INTERNATIONAL_CHECKS;
  }
  ngOnInit() {
    this._bindChanges();
  }
  ngOnChanges(changes) {
    if (changes["form"]) {
      this._subBound = false;
      this._bindChanges();
    }
  }
  _bindChanges() {
    if (this._subBound || !this.form)
      return;
    this._subBound = true;
    this.form.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
  }
  get businessGroup() {
    return this.form.get("projectFlow.business");
  }
  get businessDocumentTypes() {
    return this.form.get("projectFlow.business.documentTypes");
  }
  get countryCheckSections() {
    const countries = this.businessDocumentTypes?.controls.map((c) => String(c.get("country")?.value || "").trim()).filter(Boolean) || [];
    return buildCountryCheckSections(countries, KYB_COUNTRY_CHECKS);
  }
  get configuredCountriesCount() {
    return this.businessDocumentTypes?.controls.filter((c) => !!c.get("country")?.value).length || 0;
  }
  get selectedDocumentsCount() {
    return this.businessDocumentTypes?.controls.reduce((total, doc) => {
      const configs = doc.get("configurations");
      if (!configs)
        return total;
      return total + configs.controls.reduce((sum, cfg) => {
        const tpls = cfg.get("documentTemplates");
        return sum + (tpls?.controls.filter((t) => !!t.get("promptTemplate")?.value).length || 0);
      }, 0);
    }, 0) || 0;
  }
  get attemptLimit() {
    return Number(this.businessGroup?.get("attemptLimit")?.value || 3);
  }
  get screeningEnabled() {
    return !!this.businessGroup?.get("screening")?.value;
  }
  get screeningChecksCount() {
    return ["informationVerification", "criminalHistoryVerification"].filter((key) => !!this.businessGroup?.get(key)?.value).length;
  }
  get selectedEndpoints() {
    return this.businessGroup?.get("criminalHistoryVerificationEndpoints")?.value || [];
  }
  isEndpointSelected(endpoint) {
    return this.selectedEndpoints.includes(endpoint);
  }
  toggleEndpoint(endpoint) {
    const ctrl = this.businessGroup?.get("criminalHistoryVerificationEndpoints");
    if (!ctrl)
      return;
    const current = this.selectedEndpoints;
    ctrl.setValue(current.includes(endpoint) ? current.filter((c) => c !== endpoint) : [...current, endpoint]);
    ctrl.markAsDirty();
    this._cdr.markForCheck();
  }
  openCheckDetails(event, check) {
    event.preventDefault();
    event.stopPropagation();
    this._dialog?.open(CriminalCheckDetailDialogComponent, {
      data: {
        check,
        isSelected: this.isEndpointSelected(check.value),
        onToggle: () => this.toggleEndpoint(check.value)
      },
      width: "840px",
      maxWidth: "95vw",
      maxHeight: "92vh",
      panelClass: "criminal-check-dialog-panel",
      autoFocus: false
    });
  }
  static {
    this.\u0275fac = function CorporateDocsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CorporateDocsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CorporateDocsComponent, selectors: [["corporate-docs"]], inputs: { form: "form", loading: "loading", saving: "saving" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "kyb-journey", 3, "formGroup"], [1, "kyb-intro"], [1, "kyb-intro__icon"], [1, "kyb-timeline"], [1, "kyb-stage"], [1, "kyb-stage__marker"], [1, "kyb-panel"], [1, "kyb-panel__header"], [1, "kyb-panel__eyebrow"], [1, "flex", "flex-wrap", "items-center", "justify-end", "gap-2", "shrink-0"], [1, "kyb-panel__status"], ["routerLink", "/smart-business/document-templates", 1, "world-pill-btn"], [1, "panel-body"], [3, "form", "documentTypes", "target"], [1, "setting-row"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-48", "shrink-0"], ["formControlName", "attemptLimit"], [3, "value"], ["formControlName", "screening"], [1, "field-error"], [1, "screening-options"], [1, "screening-option"], ["formControlName", "informationVerification"], ["formControlName", "criminalHistoryVerification"], [1, "criminal-check-catalog"], [1, "criminal-check-catalog__intro"], [1, "check-scope"], [1, "check-scope", "check-scope--international"], [1, "check-scope__badge", "check-scope__badge--floating"], [1, "check-scope__header"], [1, "check-card-grid"], [1, "check-card", 3, "check-card--selected"], [1, "check-scope__badge"], [1, "check-scope__empty"], [1, "check-card"], [3, "change", "checked"], [1, "check-card__copy"], ["type", "button", "matTooltipPosition", "above", 1, "check-card__source", 3, "click", "matTooltip"]], template: function CorporateDocsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, CorporateDocsComponent_ng_container_0_Template, 90, 41, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      NgControlStatus,
      NgControlStatusGroup,
      FormGroupDirective,
      FormControlName,
      RouterModule,
      RouterLink,
      MatCheckboxModule,
      MatCheckbox,
      MatDialogModule,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatSlideToggleModule,
      MatSlideToggle,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoDirective,
      DocumentVerificationTypeListComponent
    ], styles: ['\n\n.threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.kyb-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.name-field-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.char-counter--danger[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.info-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label[_ngcontent-%COMP%] {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.country-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, \n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active[_ngcontent-%COMP%] {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge[_ngcontent-%COMP%], \n.check-card__source[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected[_ngcontent-%COMP%] {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source[_ngcontent-%COMP%] {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source[_ngcontent-%COMP%]:hover, \nbutton.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong, .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%] {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, \n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%] {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%] {\n  background: #334155;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #0f172a;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%] {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .field-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .kyb-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .kyb-panel__header[_ngcontent-%COMP%], \n   .setting-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid[_ngcontent-%COMP%], \n   .field-grid--three[_ngcontent-%COMP%], \n   .requirement-options[_ngcontent-%COMP%], \n   .choice-grid[_ngcontent-%COMP%], \n   .screening-options[_ngcontent-%COMP%], \n   .check-card-grid[_ngcontent-%COMP%], \n   .check-scope__header[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CorporateDocsComponent, [{
    type: Component,
    args: [{ selector: "corporate-docs", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      RouterModule,
      MatCheckboxModule,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatTooltipModule,
      TranslocoModule,
      DocumentVerificationTypeListComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div [formGroup]="businessGroup" class="kyb-journey">
        <div class="kyb-intro">
            <div class="kyb-intro__icon">
                <mat-icon>description</mat-icon>
            </div>
            <div>
                <h2>{{ t('smartBusiness.setup.docs.bannerTitle') }}</h2>
                <p>{{ t('smartBusiness.setup.docs.bannerSubtitle') }}</p>
            </div>
        </div>

        <ol class="kyb-timeline">
            <!-- Stage 1: Accepted corporate documents -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">1</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.docs.journey.docsTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.docs.journey.docsHelp') }}</p>
                        </div>
                        <div class="flex flex-wrap items-center justify-end gap-2 shrink-0">
                            <span class="kyb-panel__status">
                                {{
                                    t('smartEnrollProjects.setup.documents.journey.documentSummary', {
                                        countries: configuredCountriesCount,
                                        documents: selectedDocumentsCount
                                    })
                                }}
                            </span>
                            <a routerLink="/smart-business/document-templates" class="world-pill-btn">
                                <mat-icon>add_circle_outline</mat-icon>
                                <span>{{ t('smartBusiness.setup.docs.manageTemplatesBtn') }}</span>
                            </a>
                        </div>
                    </header>

                    <div class="panel-body">
                        @if (businessDocumentTypes) {
                            <document-verification-type-list
                                [form]="form"
                                [documentTypes]="businessDocumentTypes"
                                [target]="'business'"
                            ></document-verification-type-list>
                        }
                    </div>
                </section>
            </li>

            <!-- Stage 2: Collection policy -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">2</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.documents.journey.collectionTitle') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.documents.journey.collectionHelp') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                t('smartEnrollProjects.setup.documents.journey.attemptSummary', {
                                    attempts: attemptLimit
                                })
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.docs.attemptLimitLabel') }}</strong>
                                <p>{{ t('smartEnrollProjects.setup.documents.attempts.subtitle') }}</p>
                            </div>
                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="w-48 shrink-0">
                                <mat-label>{{ t('smartEnrollProjects.setup.documents.attempts.limit') }}</mat-label>
                                <mat-select formControlName="attemptLimit">
                                    <mat-option [value]="1">{{ t('smartBusiness.setup.docs.attempt1') }}</mat-option>
                                    <mat-option [value]="2">{{ t('smartBusiness.setup.docs.attempt2') }}</mat-option>
                                    <mat-option [value]="3">
                                        {{ t('smartBusiness.setup.docs.attempt3Recommended') }}
                                    </mat-option>
                                    <mat-option [value]="5">{{ t('smartBusiness.setup.docs.attempt5') }}</mat-option>
                                </mat-select>
                            </mat-form-field>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 3: Verification checks -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">3</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.documents.journey.screeningTitle') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.documents.journey.screeningHelp') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                screeningEnabled
                                    ? t('smartEnrollProjects.setup.documents.journey.screeningSummary', {
                                          count: screeningChecksCount
                                      })
                                    : t('smartEnrollProjects.setup.documents.journey.screeningOff')
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.docs.journey.screeningToggleTitle') }}</strong>
                                <p>{{ t('smartBusiness.setup.docs.journey.screeningToggleDesc') }}</p>
                            </div>
                            <mat-slide-toggle formControlName="screening"></mat-slide-toggle>
                        </div>

                        @if (screeningEnabled) {
                            @if (businessGroup.errors?.['screeningRequiresVerification']) {
                                <p class="field-error">
                                    {{ t('smartBusiness.setup.docs.journey.requiresVerification') }}
                                </p>
                            }

                            <div class="screening-options">
                                <label class="screening-option">
                                    <mat-checkbox formControlName="informationVerification"></mat-checkbox>
                                    <mat-icon>account_balance</mat-icon>
                                    <span>
                                        <strong>{{ t('smartBusiness.setup.docs.journey.infoTitle') }}</strong>
                                        <small>{{ t('smartBusiness.setup.docs.journey.infoDesc') }}</small>
                                    </span>
                                </label>

                                <label class="screening-option">
                                    <mat-checkbox formControlName="criminalHistoryVerification"></mat-checkbox>
                                    <mat-icon>security</mat-icon>
                                    <span>
                                        <strong>{{ t('smartBusiness.setup.docs.journey.complianceTitle') }}</strong>
                                        <small>{{ t('smartBusiness.setup.docs.journey.complianceDesc') }}</small>
                                    </span>
                                </label>
                            </div>

                            @if (businessGroup.get('criminalHistoryVerification')?.value) {
                                <div class="criminal-check-catalog">
                                    <div class="criminal-check-catalog__intro">
                                        <div>
                                            <span>{{ t('smartEnrollProjects.setup.documents.screening.catalogEyebrow') }}</span>
                                            <h4>{{ t('smartEnrollProjects.setup.documents.screening.catalogTitle') }}</h4>
                                        </div>
                                        <p>{{ t('smartBusiness.setup.docs.journey.catalogDescription') }}</p>
                                    </div>

                                    @for (section of countryCheckSections; track section.country) {
                                        <section class="check-scope">
                                            <header class="check-scope__header">
                                                <div>
                                                    <span class="check-scope__badge">
                                                        {{ t('smartEnrollProjects.setup.documents.screening.countryChecks') }}
                                                    </span>
                                                    <h5>{{ section.country }}</h5>
                                                </div>
                                                <p>
                                                    {{
                                                        t('smartBusiness.setup.docs.journey.countryDescription', {
                                                            country: section.country
                                                        })
                                                    }}
                                                </p>
                                            </header>

                                            @if (section.checks.length) {
                                                <div class="check-card-grid">
                                                    @for (check of section.checks; track check.value) {
                                                        <label
                                                            class="check-card"
                                                            [class.check-card--selected]="isEndpointSelected(check.value)"
                                                        >
                                                            <mat-checkbox
                                                                [checked]="isEndpointSelected(check.value)"
                                                                (change)="toggleEndpoint(check.value)"
                                                            ></mat-checkbox>
                                                            <span class="check-card__copy">
                                                                <strong>{{ t(check.titleKey) }}</strong>
                                                                <small>{{ t(check.descriptionKey) }}</small>
                                                                <button
                                                                    type="button"
                                                                    class="check-card__source"
                                                                    [matTooltip]="t('smartEnrollProjects.setup.documents.screening.aboutTooltip')"
                                                                    matTooltipPosition="above"
                                                                    (click)="openCheckDetails($event, check)"
                                                                >
                                                                    {{ t(check.sourceKey) }}
                                                                </button>
                                                            </span>
                                                        </label>
                                                    }
                                                </div>
                                            } @else {
                                                <div class="check-scope__empty">
                                                    <mat-icon>info_outline</mat-icon>
                                                    <span>{{ t('smartBusiness.setup.docs.journey.noCountryChecks') }}</span>
                                                </div>
                                            }
                                        </section>
                                    }

                                    <section class="check-scope check-scope--international">
                                        <span class="check-scope__badge check-scope__badge--floating">
                                            {{ t('smartEnrollProjects.setup.documents.screening.globalChecks') }}
                                        </span>
                                        <header class="check-scope__header">
                                            <div>
                                                <h5>{{ t('smartEnrollProjects.setup.documents.screening.internationalTitle') }}</h5>
                                            </div>
                                            <p>{{ t('smartBusiness.setup.docs.journey.globalDescription') }}</p>
                                        </header>
                                        <div class="check-card-grid">
                                            @for (check of internationalChecks; track check.value) {
                                                <label
                                                    class="check-card"
                                                    [class.check-card--selected]="isEndpointSelected(check.value)"
                                                >
                                                    <mat-checkbox
                                                        [checked]="isEndpointSelected(check.value)"
                                                        (change)="toggleEndpoint(check.value)"
                                                    ></mat-checkbox>
                                                    <span class="check-card__copy">
                                                        <strong>{{ t(check.titleKey) }}</strong>
                                                        <small>{{ t(check.descriptionKey) }}</small>
                                                        <button
                                                            type="button"
                                                            class="check-card__source"
                                                            [matTooltip]="t('smartEnrollProjects.setup.documents.screening.aboutTooltip')"
                                                            matTooltipPosition="above"
                                                            (click)="openCheckDetails($event, check)"
                                                        >
                                                            {{ t(check.sourceKey) }}
                                                        </button>
                                                    </span>
                                                </label>
                                            }
                                        </div>
                                    </section>
                                </div>
                            }
                        }
                    </div>
                </section>
            </li>
        </ol>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-business/projects/setup/steps/_kyb-journey.scss */\n.threshold-range-input {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n:host-context(.dark) .threshold-range-input {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n:host-context(.dark) .threshold-range-input::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-range-input::-moz-range-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-preset {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n:host-context(.dark) .threshold-preset:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n:host-context(.dark) .threshold-preset.is-active {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n:host {\n  display: block;\n}\n.kyb-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro h2 {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full {\n  grid-column: 1/-1;\n}\n.name-field-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning {\n  color: #b45309;\n}\n.char-counter--danger {\n  color: #dc2626;\n}\n.info-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn {\n  text-decoration: none;\n}\n.country-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush {\n  margin: 0;\n}\n.requirement-options ::ng-deep .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong,\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options ::ng-deep .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option strong {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option small {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card small {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row p {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value strong {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value span {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb img {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta small {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option > mat-icon {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option > span {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option strong {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option small {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro > div {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro span {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro h4 {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro p {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header > div {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header h5 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header p {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge,\n.check-card__source {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international > .check-scope__badge {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy strong {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy small {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source:hover,\nbutton.check-card__source:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .kyb-intro {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n:host-context(.dark) .kyb-intro h2 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-intro__icon {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n:host-context(.dark) .kyb-stage:not(:last-child)::before {\n  background: #334155;\n}\n:host-context(.dark) .kyb-stage__marker {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .kyb-panel__header h3 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__eyebrow {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__status {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n:host-context(.dark) .char-counter {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter--warning {\n  color: #fbbf24;\n}\n:host-context(.dark) .char-counter--danger {\n  color: #fca5a5;\n}\n:host-context(.dark) .info-note {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n:host-context(.dark) .info-note mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .info-note ::ng-deep strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .countries-box {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .countries-box__label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .world-pill-btn {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n:host-context(.dark) .world-pill-btn:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n:host-context(.dark) .world-pill-btn:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .country-chip {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .country-chip__remove {\n  color: #94a3b8;\n}\n:host-context(.dark) .country-chip__remove:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .country-chip__remove:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .requirement-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .requirement-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .choice-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .choice-card:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n:host-context(.dark) .choice-card--active {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .choice-card--active strong {\n  color: #ffffff;\n}\n:host-context(.dark) .choice-card--active small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .choice-card strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .choice-card small {\n  color: #94a3b8;\n}\n:host-context(.dark) .setting-row {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .setting-row strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .setting-row p {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .threshold-card__value strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .threshold-card__value span {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__bounds {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__help {\n  color: #cbd5e1;\n}\n:host-context(.dark) .media-preview-box {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mdc-button__label,\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box__thumb {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .media-preview-box__meta strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .media-preview-box__meta small {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .screening-option > mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .screening-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .criminal-check-catalog {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n:host-context(.dark) .criminal-check-catalog__intro span {\n  color: #60a5fa;\n}\n:host-context(.dark) .criminal-check-catalog__intro h4 {\n  color: #f8fafc;\n}\n:host-context(.dark) .criminal-check-catalog__intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .check-scope--international {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n:host-context(.dark) .check-scope__header h5 {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-scope__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope__badge {\n  background: #334155;\n  color: #e2e8f0;\n}\n:host-context(.dark) .check-scope--international > .check-scope__badge {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n:host-context(.dark) .check-card {\n  border-color: #334155;\n  background: #0f172a;\n}\n:host-context(.dark) .check-card:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .check-card--selected {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n:host-context(.dark) .check-card__copy strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-card__copy small {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-card__source {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n:host-context(.dark) button.check-card__source:hover,\n:host-context(.dark) button.check-card__source:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n:host-context(.dark) .check-scope__empty {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n:host-context(.dark) .field-error {\n  color: #fca5a5;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .countries-box ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage::before {\n    display: none;\n  }\n  .kyb-stage__marker {\n    display: none;\n  }\n  .kyb-panel__header,\n  .setting-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid,\n  .field-grid--three,\n  .requirement-options,\n  .choice-grid,\n  .screening-options,\n  .check-card-grid,\n  .check-scope__header {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro p {\n    text-align: left;\n  }\n  .check-scope__header p {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */\n'] }]
  }], null, { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CorporateDocsComponent, { className: "CorporateDocsComponent", filePath: "src/app/modules/smart-business/projects/setup/steps/corporate-docs/corporate-docs.component.ts", lineNumber: 64 });
})();

// src/app/modules/smart-business/projects/setup/steps/integrations/business-integrations.component.ts
var _c06 = () => ({ number: 1 });
var _c15 = () => ({ number: 2 });
var _c24 = () => ({ number: 3 });
var _c34 = (a0) => ({ url: a0 });
function BusinessIntegrationsComponent_ng_container_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "mat-icon");
    \u0275\u0275text(2, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "span", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("innerHTML", t_r1("smartEnrollProjects.setup.integrations.redirect.exampleUrl", \u0275\u0275pureFunction1(1, _c34, ctx_r1.exampleRedirectUrl)), \u0275\u0275sanitizeHtml);
  }
}
function BusinessIntegrationsComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
    \u0275\u0275text(5, "hub");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ol", 4)(12, "li", 5)(13, "div", 6);
    \u0275\u0275text(14, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "section", 7)(16, "header", 8)(17, "div")(18, "span", 9);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "h3");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span", 10);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 11)(27, "mat-form-field", 12)(28, "mat-label");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275element(30, "input", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(31, BusinessIntegrationsComponent_ng_container_0_Conditional_31_Template, 4, 3, "div", 14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "li", 5)(33, "div", 6);
    \u0275\u0275text(34, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "section", 7)(36, "header", 8)(37, "div")(38, "span", 9);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "h3");
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "p");
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "span", 10);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 11)(47, "mat-form-field", 12)(48, "mat-label");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275element(50, "input", 15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "li", 5)(52, "div", 6);
    \u0275\u0275text(53, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "section", 7)(55, "header", 8)(56, "div")(57, "span", 9);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "h3");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "p");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "span", 10);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 11)(66, "div")(67, "span", 16);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "mat-button-toggle-group", 17)(70, "mat-button-toggle", 18)(71, "span", 19)(72, "strong");
    \u0275\u0275text(73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "small");
    \u0275\u0275text(75);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(76, "mat-button-toggle", 20)(77, "span", 19)(78, "strong");
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "small");
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(82, "mat-button-toggle", 21)(83, "span", 19)(84, "strong");
    \u0275\u0275text(85, "Database");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "small");
    \u0275\u0275text(87);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(88, "div")(89, "span", 16);
    \u0275\u0275text(90);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "mat-button-toggle-group", 22)(92, "mat-button-toggle", 23)(93, "span", 19)(94, "strong");
    \u0275\u0275text(95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "small");
    \u0275\u0275text(97);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(98, "mat-button-toggle", 24)(99, "span", 19)(100, "strong");
    \u0275\u0275text(101, "Blocklist");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "small");
    \u0275\u0275text(103);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(104, "mat-button-toggle", 25)(105, "span", 19)(106, "strong");
    \u0275\u0275text(107, "Allowlist");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "small");
    \u0275\u0275text(109);
    \u0275\u0275elementEnd()()()()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_21_0;
    const t_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.integrationsGroup);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.bannerTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.bannerSubtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r1("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(33, _c06)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartEnrollProjects.setup.integrations.redirect.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.redirectUrlHint"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.redirectStatusLabel || t_r1("smartEnrollProjects.setup.integrations.journey.notConfigured"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.redirectUrlLabel"));
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", t_r1("smartBusiness.setup.integrations.redirectUrlPlaceholder"));
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx_r1.integrationsGroup.get("redirectUrl")) == null ? null : tmp_11_0.value) ? 31 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r1("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(34, _c15)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartEnrollProjects.setup.integrations.webhook.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.webhookHint"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.webhookStatusLabel || t_r1("smartEnrollProjects.setup.integrations.webhook.none"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.webhookLabel"));
    \u0275\u0275advance();
    \u0275\u0275property("placeholder", t_r1("smartBusiness.setup.integrations.webhookPlaceholder"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r1("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(35, _c24)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.filteringTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.filteringSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_21_0 = ctx_r1.integrationsGroup.get("source")) == null ? null : tmp_21_0.value) || "NONE", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r1("smartBusiness.setup.integrations.validationSourceLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("hideSingleSelectionIndicator", true);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r1("smartEnrollProjects.setup.integrations.source.none"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.sourceNone"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r1("smartEnrollProjects.setup.integrations.source.api"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.sourceApi"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.sourceDatabase"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r1("smartBusiness.setup.integrations.filterStrategyLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("hideSingleSelectionIndicator", true);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.strategyNone"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r1("smartEnrollProjects.setup.integrations.journey.sourceHelp.none"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.strategyBlacklist"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r1("smartBusiness.setup.integrations.strategyWhitelist"));
  }
}
var BusinessIntegrationsComponent = class _BusinessIntegrationsComponent {
  constructor() {
    this.loading = false;
    this.saving = false;
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this._subBound = false;
  }
  ngOnInit() {
    this._bindChanges();
  }
  ngOnChanges(changes) {
    if (changes["form"]) {
      this._subBound = false;
      this._bindChanges();
    }
  }
  _bindChanges() {
    if (this._subBound || !this.integrationsGroup)
      return;
    this._subBound = true;
    this.integrationsGroup.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
  }
  get integrationsGroup() {
    return this.form.get("projectFlow.integrations");
  }
  get redirectStatusLabel() {
    const raw = String(this.integrationsGroup?.get("redirectUrl")?.value || "").trim();
    if (!raw)
      return null;
    try {
      return new URL(raw).host || raw;
    } catch {
      return raw;
    }
  }
  get webhookStatusLabel() {
    const raw = String(this.integrationsGroup?.get("webhook")?.value || "").trim();
    if (!raw)
      return null;
    try {
      return new URL(raw).host || raw;
    } catch {
      return raw;
    }
  }
  get exampleRedirectUrl() {
    return `${this.integrationsGroup?.get("redirectUrl")?.value || ""}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`;
  }
  static {
    this.\u0275fac = function BusinessIntegrationsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessIntegrationsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessIntegrationsComponent, selectors: [["business-integrations"]], inputs: { form: "form", loading: "loading", saving: "saving" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "kyb-journey", 3, "formGroup"], [1, "kyb-intro"], [1, "kyb-intro__icon"], [1, "kyb-timeline"], [1, "kyb-stage"], [1, "kyb-stage__marker"], [1, "kyb-panel"], [1, "kyb-panel__header"], [1, "kyb-panel__eyebrow"], [1, "kyb-panel__status"], [1, "panel-body"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "url", "formControlName", "redirectUrl", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "placeholder"], [1, "info-note"], ["matInput", "", "type", "url", "formControlName", "webhook", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 3, "placeholder"], [1, "countries-box__label", "block", "mb-2"], ["formControlName", "source", 1, "requirement-options", "requirement-options--flush", 3, "hideSingleSelectionIndicator"], ["value", "NONE"], [1, "requirement-option"], ["value", "API"], ["value", "DATABASE"], ["formControlName", "strategy", 1, "requirement-options", "requirement-options--flush", 3, "hideSingleSelectionIndicator"], ["value", "none"], ["value", "blacklist"], ["value", "whitelist"], [1, "break-all", 3, "innerHTML"]], template: function BusinessIntegrationsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessIntegrationsComponent_ng_container_0_Template, 110, 36, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      FormGroupDirective,
      FormControlName,
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatSelectModule,
      TranslocoModule,
      TranslocoDirective
    ], styles: ['\n\n.threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.kyb-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.name-field-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.char-counter--danger[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.info-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label[_ngcontent-%COMP%] {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.country-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, \n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active[_ngcontent-%COMP%] {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge[_ngcontent-%COMP%], \n.check-card__source[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected[_ngcontent-%COMP%] {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source[_ngcontent-%COMP%] {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source[_ngcontent-%COMP%]:hover, \nbutton.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong, .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%] {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, \n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%] {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%] {\n  background: #334155;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #0f172a;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%] {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .field-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .kyb-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .kyb-panel__header[_ngcontent-%COMP%], \n   .setting-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid[_ngcontent-%COMP%], \n   .field-grid--three[_ngcontent-%COMP%], \n   .requirement-options[_ngcontent-%COMP%], \n   .choice-grid[_ngcontent-%COMP%], \n   .screening-options[_ngcontent-%COMP%], \n   .check-card-grid[_ngcontent-%COMP%], \n   .check-scope__header[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessIntegrationsComponent, [{
    type: Component,
    args: [{ selector: "business-integrations", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonToggleModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatSelectModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div [formGroup]="integrationsGroup" class="kyb-journey">
        <div class="kyb-intro">
            <div class="kyb-intro__icon">
                <mat-icon>hub</mat-icon>
            </div>
            <div>
                <h2>{{ t('smartBusiness.setup.integrations.bannerTitle') }}</h2>
                <p>{{ t('smartBusiness.setup.integrations.bannerSubtitle') }}</p>
            </div>
        </div>

        <ol class="kyb-timeline">
            <!-- Stage 1: Redirect URL -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">1</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.integrations.redirect.title') }}</h3>
                            <p>{{ t('smartBusiness.setup.integrations.redirectUrlHint') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ redirectStatusLabel || t('smartEnrollProjects.setup.integrations.journey.notConfigured') }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartBusiness.setup.integrations.redirectUrlLabel') }}</mat-label>
                            <input
                                matInput
                                type="url"
                                formControlName="redirectUrl"
                                [placeholder]="t('smartBusiness.setup.integrations.redirectUrlPlaceholder')"
                                autocorrect="off"
                                autocapitalize="none"
                                spellcheck="false"
                            />
                        </mat-form-field>

                        @if (integrationsGroup.get('redirectUrl')?.value) {
                            <div class="info-note">
                                <mat-icon>link</mat-icon>
                                <span
                                    class="break-all"
                                    [innerHTML]="
                                        t('smartEnrollProjects.setup.integrations.redirect.exampleUrl', {
                                            url: exampleRedirectUrl
                                        })
                                    "
                                ></span>
                            </div>
                        }
                    </div>
                </section>
            </li>

            <!-- Stage 2: Webhook -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">2</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.integrations.webhook.title') }}</h3>
                            <p>{{ t('smartBusiness.setup.integrations.webhookHint') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ webhookStatusLabel || t('smartEnrollProjects.setup.integrations.webhook.none') }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <mat-form-field appearance="outline" subscriptSizing="dynamic">
                            <mat-label>{{ t('smartBusiness.setup.integrations.webhookLabel') }}</mat-label>
                            <input
                                matInput
                                type="url"
                                formControlName="webhook"
                                [placeholder]="t('smartBusiness.setup.integrations.webhookPlaceholder')"
                                autocorrect="off"
                                autocapitalize="none"
                                spellcheck="false"
                            />
                        </mat-form-field>
                    </div>
                </section>
            </li>

            <!-- Stage 3: Access Filters & Database Strategy -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">3</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.integrations.filteringTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.integrations.filteringSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ integrationsGroup.get('source')?.value || 'NONE' }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div>
                            <span class="countries-box__label block mb-2">
                                {{ t('smartBusiness.setup.integrations.validationSourceLabel') }}
                            </span>
                            <mat-button-toggle-group
                                formControlName="source"
                                class="requirement-options requirement-options--flush"
                                [hideSingleSelectionIndicator]="true"
                            >
                                <mat-button-toggle value="NONE">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartEnrollProjects.setup.integrations.source.none') }}</strong>
                                        <small>{{ t('smartBusiness.setup.integrations.sourceNone') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="API">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartEnrollProjects.setup.integrations.source.api') }}</strong>
                                        <small>{{ t('smartBusiness.setup.integrations.sourceApi') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="DATABASE">
                                    <span class="requirement-option">
                                        <strong>Database</strong>
                                        <small>{{ t('smartBusiness.setup.integrations.sourceDatabase') }}</small>
                                    </span>
                                </mat-button-toggle>
                            </mat-button-toggle-group>
                        </div>

                        <div>
                            <span class="countries-box__label block mb-2">
                                {{ t('smartBusiness.setup.integrations.filterStrategyLabel') }}
                            </span>
                            <mat-button-toggle-group
                                formControlName="strategy"
                                class="requirement-options requirement-options--flush"
                                [hideSingleSelectionIndicator]="true"
                            >
                                <mat-button-toggle value="none">
                                    <span class="requirement-option">
                                        <strong>{{ t('smartBusiness.setup.integrations.strategyNone') }}</strong>
                                        <small>{{ t('smartEnrollProjects.setup.integrations.journey.sourceHelp.none') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="blacklist">
                                    <span class="requirement-option">
                                        <strong>Blocklist</strong>
                                        <small>{{ t('smartBusiness.setup.integrations.strategyBlacklist') }}</small>
                                    </span>
                                </mat-button-toggle>
                                <mat-button-toggle value="whitelist">
                                    <span class="requirement-option">
                                        <strong>Allowlist</strong>
                                        <small>{{ t('smartBusiness.setup.integrations.strategyWhitelist') }}</small>
                                    </span>
                                </mat-button-toggle>
                            </mat-button-toggle-group>
                        </div>
                    </div>
                </section>
            </li>
        </ol>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-business/projects/setup/steps/_kyb-journey.scss */\n.threshold-range-input {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n:host-context(.dark) .threshold-range-input {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n:host-context(.dark) .threshold-range-input::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-range-input::-moz-range-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-preset {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n:host-context(.dark) .threshold-preset:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n:host-context(.dark) .threshold-preset.is-active {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n:host {\n  display: block;\n}\n.kyb-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro h2 {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full {\n  grid-column: 1/-1;\n}\n.name-field-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning {\n  color: #b45309;\n}\n.char-counter--danger {\n  color: #dc2626;\n}\n.info-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn {\n  text-decoration: none;\n}\n.country-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush {\n  margin: 0;\n}\n.requirement-options ::ng-deep .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong,\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options ::ng-deep .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option strong {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option small {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card small {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row p {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value strong {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value span {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb img {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta small {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option > mat-icon {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option > span {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option strong {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option small {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro > div {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro span {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro h4 {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro p {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header > div {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header h5 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header p {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge,\n.check-card__source {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international > .check-scope__badge {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy strong {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy small {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source:hover,\nbutton.check-card__source:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .kyb-intro {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n:host-context(.dark) .kyb-intro h2 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-intro__icon {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n:host-context(.dark) .kyb-stage:not(:last-child)::before {\n  background: #334155;\n}\n:host-context(.dark) .kyb-stage__marker {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .kyb-panel__header h3 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__eyebrow {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__status {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n:host-context(.dark) .char-counter {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter--warning {\n  color: #fbbf24;\n}\n:host-context(.dark) .char-counter--danger {\n  color: #fca5a5;\n}\n:host-context(.dark) .info-note {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n:host-context(.dark) .info-note mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .info-note ::ng-deep strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .countries-box {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .countries-box__label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .world-pill-btn {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n:host-context(.dark) .world-pill-btn:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n:host-context(.dark) .world-pill-btn:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .country-chip {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .country-chip__remove {\n  color: #94a3b8;\n}\n:host-context(.dark) .country-chip__remove:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .country-chip__remove:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .requirement-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .requirement-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .choice-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .choice-card:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n:host-context(.dark) .choice-card--active {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .choice-card--active strong {\n  color: #ffffff;\n}\n:host-context(.dark) .choice-card--active small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .choice-card strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .choice-card small {\n  color: #94a3b8;\n}\n:host-context(.dark) .setting-row {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .setting-row strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .setting-row p {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .threshold-card__value strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .threshold-card__value span {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__bounds {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__help {\n  color: #cbd5e1;\n}\n:host-context(.dark) .media-preview-box {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mdc-button__label,\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box__thumb {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .media-preview-box__meta strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .media-preview-box__meta small {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .screening-option > mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .screening-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .criminal-check-catalog {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n:host-context(.dark) .criminal-check-catalog__intro span {\n  color: #60a5fa;\n}\n:host-context(.dark) .criminal-check-catalog__intro h4 {\n  color: #f8fafc;\n}\n:host-context(.dark) .criminal-check-catalog__intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .check-scope--international {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n:host-context(.dark) .check-scope__header h5 {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-scope__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope__badge {\n  background: #334155;\n  color: #e2e8f0;\n}\n:host-context(.dark) .check-scope--international > .check-scope__badge {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n:host-context(.dark) .check-card {\n  border-color: #334155;\n  background: #0f172a;\n}\n:host-context(.dark) .check-card:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .check-card--selected {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n:host-context(.dark) .check-card__copy strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-card__copy small {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-card__source {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n:host-context(.dark) button.check-card__source:hover,\n:host-context(.dark) button.check-card__source:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n:host-context(.dark) .check-scope__empty {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n:host-context(.dark) .field-error {\n  color: #fca5a5;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .countries-box ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage::before {\n    display: none;\n  }\n  .kyb-stage__marker {\n    display: none;\n  }\n  .kyb-panel__header,\n  .setting-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid,\n  .field-grid--three,\n  .requirement-options,\n  .choice-grid,\n  .screening-options,\n  .check-card-grid,\n  .check-scope__header {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro p {\n    text-align: left;\n  }\n  .check-scope__header p {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */\n'] }]
  }], null, { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessIntegrationsComponent, { className: "BusinessIntegrationsComponent", filePath: "src/app/modules/smart-business/projects/setup/steps/integrations/business-integrations.component.ts", lineNumber: 39 });
})();

// src/app/modules/smart-business/projects/setup/steps/representatives-policy/representatives-policy.component.ts
var _c07 = () => ({ number: 1 });
var _c16 = () => ({ number: 2 });
var _c25 = () => ({ number: 3 });
var _c35 = () => ({ number: 4 });
var _forTrack06 = ($index, $item) => $item.value;
function RepresentativesPolicyComponent_ng_container_0_For_115_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function RepresentativesPolicyComponent_ng_container_0_For_115_Template_button_click_0_listener() {
      const preset_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setCompareMinScorePreset(preset_r2.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const preset_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("is-active", ctx_r2.isComparePresetActive(preset_r2.value));
    \u0275\u0275attribute("aria-pressed", ctx_r2.isComparePresetActive(preset_r2.value));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 5, preset_r2.labelKey), " \xB7 ", preset_r2.value.toFixed(2), " ");
  }
}
function RepresentativesPolicyComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
    \u0275\u0275text(5, "groups");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ol", 4)(12, "li", 5)(13, "div", 6);
    \u0275\u0275text(14, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "section", 7)(16, "header", 8)(17, "div")(18, "span", 9);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "h3");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "span", 10);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 11)(27, "div", 12)(28, "mat-form-field", 13)(29, "mat-label");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275element(31, "input", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "mat-form-field", 13)(33, "mat-label");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275element(35, "input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "mat-form-field", 13)(37, "mat-label");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "input", 16);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(40, "li", 5)(41, "div", 6);
    \u0275\u0275text(42, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "section", 7)(44, "header", 8)(45, "div")(46, "span", 9);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "h3");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "p");
    \u0275\u0275text(51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "span", 10);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 11)(55, "div", 17)(56, "div")(57, "strong");
    \u0275\u0275text(58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "p");
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(61, "mat-slide-toggle", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "div", 17)(63, "div")(64, "strong");
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "p");
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(68, "mat-slide-toggle", 19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(69, "li", 5)(70, "div", 6);
    \u0275\u0275text(71, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "section", 7)(73, "header", 8)(74, "div")(75, "span", 9);
    \u0275\u0275text(76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "h3");
    \u0275\u0275text(78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "p");
    \u0275\u0275text(80);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "span", 10);
    \u0275\u0275text(82);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "div", 11)(84, "div", 20)(85, "div", 21)(86, "div")(87, "strong", 22);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "span", 23);
    \u0275\u0275text(90);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(91, "div", 24)(92, "strong");
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "span");
    \u0275\u0275text(95);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(96, "mat-slider", 25);
    \u0275\u0275element(97, "input", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "p", 27);
    \u0275\u0275text(99);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(100, "div", 20)(101, "div", 21)(102, "div")(103, "label", 28);
    \u0275\u0275text(104);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "span", 23);
    \u0275\u0275text(106);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "div", 24)(108, "strong");
    \u0275\u0275text(109);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "span");
    \u0275\u0275text(111);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(112, "input", 29);
    \u0275\u0275elementStart(113, "div", 30);
    \u0275\u0275repeaterCreate(114, RepresentativesPolicyComponent_ng_container_0_For_115_Template, 3, 7, "button", 31, _forTrack06);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "p", 32);
    \u0275\u0275text(117);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(118, "li", 5)(119, "div", 6);
    \u0275\u0275text(120, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(121, "section", 7)(122, "header", 8)(123, "div")(124, "span", 9);
    \u0275\u0275text(125);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(126, "h3");
    \u0275\u0275text(127);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(128, "p");
    \u0275\u0275text(129);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(130, "span", 10);
    \u0275\u0275text(131);
    \u0275\u0275pipe(132, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(133, "mat-button-toggle-group", 33)(134, "mat-button-toggle", 34)(135, "span", 35)(136, "strong");
    \u0275\u0275text(137);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(138, "small");
    \u0275\u0275text(139);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(140, "mat-button-toggle", 36)(141, "span", 35)(142, "strong");
    \u0275\u0275text(143);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(144, "small");
    \u0275\u0275text(145);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(146, "mat-button-toggle", 37)(147, "span", 35)(148, "strong");
    \u0275\u0275text(149);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(150, "small");
    \u0275\u0275text(151);
    \u0275\u0275elementEnd()()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_45_0;
    const t_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.repsPolicyGroup);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.bannerTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.bannerSubtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(57, _c07)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.limitsTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.limitsSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", ctx_r2.minReps, "\u2013", ctx_r2.maxReps, " \xB7 ", ctx_r2.uboThreshold, "% UBO ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.minRepsLabel"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.maxRepsLabel"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.uboThresholdLabel"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(58, _c16)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.kycStandardTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.kycStandardSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.enabledKycChecksCount, "/2 ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.docScanTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.docScanDesc"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.livenessTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.livenessDesc"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(59, _c25)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.liveness.thresholds.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.liveness.thresholds.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r2.livenessMinScoreDisplay, " \xB7 ", ctx_r2.compareMinScoreDisplay, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.liveness.thresholds.minScore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.liveness.thresholds.minScoreSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.livenessMinScoreDisplay);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.liveness.actualScore"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.liveness.thresholds.minScoreHelp"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("for", ctx_r2.compareSliderId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.liveness.thresholds.compareMinScore"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.liveness.thresholds.compareMinScoreSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.compareMinScoreDisplay);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", t_r4("smartEnrollProjects.setup.liveness.actualScore"), " \xB7 ", ctx_r2.compareMinScoreUnitValue.toFixed(2), "");
    \u0275\u0275advance();
    \u0275\u0275styleProp("--slider-progress", ctx_r2.compareMinScoreProgressPercent + "%");
    \u0275\u0275property("id", ctx_r2.compareSliderId);
    \u0275\u0275attribute("aria-describedby", ctx_r2.compareHelpId)("aria-valuetext", ctx_r2.compareMinScoreDisplay);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.setup.liveness.thresholds.compareMinScore"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.compareThresholdPresets);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r2.compareHelpId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.liveness.thresholds.compareMinScoreHelp"), " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(60, _c35)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.notificationChannelTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.notificationChannelDesc"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(132, 55, ((tmp_45_0 = ctx_r2.repsPolicyGroup.get("notificationChannel")) == null ? null : tmp_45_0.value) || "both"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("hideSingleSelectionIndicator", true);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.whatsappAndEmailRecommended"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.phone.both"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.whatsappDirect"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.phone.whatsapp"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.reps.emailChannel"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.signupForm.email.mailgun"));
  }
}
var nextRepSliderId = 0;
var RepresentativesPolicyComponent = class _RepresentativesPolicyComponent {
  constructor() {
    this.loading = false;
    this.saving = false;
    this.compareThresholdPresets = FACE_COMPARE_THRESHOLD_PRESETS;
    this.compareSliderId = `kyb-rep-compare-min-${nextRepSliderId++}`;
    this.compareHelpId = `${this.compareSliderId}-help`;
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this._subBound = false;
  }
  ngOnInit() {
    this._bindChanges();
  }
  ngOnChanges(changes) {
    if (changes["form"]) {
      this._subBound = false;
      this._bindChanges();
    }
  }
  _bindChanges() {
    if (this._subBound || !this.repsPolicyGroup)
      return;
    this._subBound = true;
    this.repsPolicyGroup.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
  }
  get repsPolicyGroup() {
    return this.form.get("projectFlow.representativesPolicy");
  }
  get minReps() {
    return Number(this.repsPolicyGroup?.get("minRepresentatives")?.value || 1);
  }
  get maxReps() {
    return Number(this.repsPolicyGroup?.get("maxRepresentatives")?.value || 5);
  }
  get uboThreshold() {
    return Number(this.repsPolicyGroup?.get("uboOwnershipThreshold")?.value || 25);
  }
  get enabledKycChecksCount() {
    return (this.repsPolicyGroup?.get("requireDocumentScan")?.value ? 1 : 0) + (this.repsPolicyGroup?.get("requireLiveness")?.value ? 1 : 0);
  }
  get livenessMinScoreDisplay() {
    return `${Math.round((Number(this.repsPolicyGroup?.get("livenessMinScore")?.value) || 0.65) * 100)}%`;
  }
  get compareMinScoreUnitValue() {
    const raw = this.repsPolicyGroup?.get("compareMinScore")?.value;
    return Math.round(calibrateArcFaceCompareThreshold(raw, DEFAULT_ARCFACE_COMPARE_MIN_SCORE) * 100) / 100;
  }
  get compareMinScoreDisplay() {
    return `${Math.round(this.compareMinScoreUnitValue * 100)}%`;
  }
  get compareMinScoreProgressPercent() {
    return Math.max(0, Math.min(100, (this.compareMinScoreUnitValue - 0.6) / 0.35 * 100));
  }
  isComparePresetActive(presetValue) {
    return Math.abs(this.compareMinScoreUnitValue - presetValue) < 5e-3;
  }
  setCompareMinScorePreset(value) {
    const ctrl = this.repsPolicyGroup?.get("compareMinScore");
    if (!ctrl)
      return;
    ctrl.setValue(value);
    ctrl.markAsDirty();
    ctrl.markAsTouched();
    this._cdr.markForCheck();
  }
  static {
    this.\u0275fac = function RepresentativesPolicyComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RepresentativesPolicyComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RepresentativesPolicyComponent, selectors: [["representatives-policy"]], inputs: { form: "form", loading: "loading", saving: "saving" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "kyb-journey", 3, "formGroup"], [1, "kyb-intro"], [1, "kyb-intro__icon"], [1, "kyb-timeline"], [1, "kyb-stage"], [1, "kyb-stage__marker"], [1, "kyb-panel"], [1, "kyb-panel__header"], [1, "kyb-panel__eyebrow"], [1, "kyb-panel__status"], [1, "panel-body"], [1, "field-grid", "field-grid--three"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "number", "formControlName", "minRepresentatives", "min", "1", "max", "10"], ["matInput", "", "type", "number", "formControlName", "maxRepresentatives", "min", "1", "max", "10"], ["matInput", "", "type", "number", "formControlName", "uboOwnershipThreshold", "min", "1", "max", "100"], [1, "setting-row"], ["formControlName", "requireDocumentScan"], ["formControlName", "requireLiveness"], [1, "threshold-card"], [1, "threshold-card__top"], [1, "block", "text-sm", "font-semibold", "text-stone-900", "dark:text-slate-100"], [1, "text-xs", "text-stone-500", "dark:text-slate-400"], [1, "threshold-card__value"], ["min", "0.52", "max", "0.9", "step", "0.01", "discrete", "", 1, "threshold-card__slider"], ["matSliderThumb", "", "formControlName", "livenessMinScore"], [1, "threshold-card__help"], [1, "block", "cursor-pointer", "text-sm", "font-semibold", "text-stone-900", "dark:text-slate-100", 3, "for"], ["type", "range", "min", "0.6", "max", "0.95", "step", "0.01", "formControlName", "compareMinScore", 1, "threshold-range-input", 3, "id"], ["role", "group", 1, "threshold-presets"], ["type", "button", 1, "threshold-preset", 3, "is-active"], [1, "threshold-card__help", 3, "id"], ["formControlName", "notificationChannel", 1, "requirement-options", 3, "hideSingleSelectionIndicator"], ["value", "both"], [1, "requirement-option"], ["value", "whatsapp"], ["value", "email"], ["type", "button", 1, "threshold-preset", 3, "click"]], template: function RepresentativesPolicyComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, RepresentativesPolicyComponent_ng_container_0_Template, 152, 61, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      UpperCasePipe,
      ReactiveFormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      RangeValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      MinValidator,
      MaxValidator,
      FormGroupDirective,
      FormControlName,
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatRadioModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSlideToggle,
      MatSliderModule,
      MatSlider,
      MatSliderThumb,
      TranslocoModule,
      TranslocoDirective,
      TranslocoPipe
    ], styles: ['\n\n.threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.kyb-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.name-field-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.char-counter--danger[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.info-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label[_ngcontent-%COMP%] {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.country-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, \n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active[_ngcontent-%COMP%] {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge[_ngcontent-%COMP%], \n.check-card__source[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected[_ngcontent-%COMP%] {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source[_ngcontent-%COMP%] {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source[_ngcontent-%COMP%]:hover, \nbutton.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong, .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%] {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, \n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%] {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%] {\n  background: #334155;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #0f172a;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%] {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .field-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .kyb-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .kyb-panel__header[_ngcontent-%COMP%], \n   .setting-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid[_ngcontent-%COMP%], \n   .field-grid--three[_ngcontent-%COMP%], \n   .requirement-options[_ngcontent-%COMP%], \n   .choice-grid[_ngcontent-%COMP%], \n   .screening-options[_ngcontent-%COMP%], \n   .check-card-grid[_ngcontent-%COMP%], \n   .check-scope__header[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RepresentativesPolicyComponent, [{
    type: Component,
    args: [{ selector: "representatives-policy", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonToggleModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatRadioModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatSliderModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div [formGroup]="repsPolicyGroup" class="kyb-journey">
        <div class="kyb-intro">
            <div class="kyb-intro__icon">
                <mat-icon>groups</mat-icon>
            </div>
            <div>
                <h2>{{ t('smartBusiness.setup.reps.bannerTitle') }}</h2>
                <p>{{ t('smartBusiness.setup.reps.bannerSubtitle') }}</p>
            </div>
        </div>

        <ol class="kyb-timeline">
            <!-- Stage 1: Representative Limits & UBO Threshold -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">1</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.reps.limitsTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.reps.limitsSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ minReps }}\u2013{{ maxReps }} \xB7 {{ uboThreshold }}% UBO
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="field-grid field-grid--three">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.reps.minRepsLabel') }}</mat-label>
                                <input matInput type="number" formControlName="minRepresentatives" min="1" max="10" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.reps.maxRepsLabel') }}</mat-label>
                                <input matInput type="number" formControlName="maxRepresentatives" min="1" max="10" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartBusiness.setup.reps.uboThresholdLabel') }}</mat-label>
                                <input
                                    matInput
                                    type="number"
                                    formControlName="uboOwnershipThreshold"
                                    min="1"
                                    max="100"
                                />
                            </mat-form-field>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 2: Identity Verification Standard (KYC) -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">2</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.reps.kycStandardTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.reps.kycStandardSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ enabledKycChecksCount }}/2
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.reps.docScanTitle') }}</strong>
                                <p>{{ t('smartBusiness.setup.reps.docScanDesc') }}</p>
                            </div>
                            <mat-slide-toggle formControlName="requireDocumentScan"></mat-slide-toggle>
                        </div>

                        <div class="setting-row">
                            <div>
                                <strong>{{ t('smartBusiness.setup.reps.livenessTitle') }}</strong>
                                <p>{{ t('smartBusiness.setup.reps.livenessDesc') }}</p>
                            </div>
                            <mat-slide-toggle formControlName="requireLiveness"></mat-slide-toggle>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 3: Biometric Scoring Thresholds -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">3</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.liveness.thresholds.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.liveness.thresholds.subtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ livenessMinScoreDisplay }} \xB7 {{ compareMinScoreDisplay }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="threshold-card">
                            <div class="threshold-card__top">
                                <div>
                                    <strong class="block text-sm font-semibold text-stone-900 dark:text-slate-100">
                                        {{ t('smartEnrollProjects.setup.liveness.thresholds.minScore') }}
                                    </strong>
                                    <span class="text-xs text-stone-500 dark:text-slate-400">
                                        {{ t('smartEnrollProjects.setup.liveness.thresholds.minScoreSubtitle') }}
                                    </span>
                                </div>
                                <div class="threshold-card__value">
                                    <strong>{{ livenessMinScoreDisplay }}</strong>
                                    <span>{{ t('smartEnrollProjects.setup.liveness.actualScore') }}</span>
                                </div>
                            </div>

                            <mat-slider min="0.52" max="0.9" step="0.01" discrete class="threshold-card__slider">
                                <input matSliderThumb formControlName="livenessMinScore" />
                            </mat-slider>

                            <p class="threshold-card__help">
                                {{ t('smartEnrollProjects.setup.liveness.thresholds.minScoreHelp') }}
                            </p>
                        </div>

                        <div class="threshold-card">
                            <div class="threshold-card__top">
                                <div>
                                    <label [for]="compareSliderId" class="block cursor-pointer text-sm font-semibold text-stone-900 dark:text-slate-100">
                                        {{ t('smartEnrollProjects.setup.liveness.thresholds.compareMinScore') }}
                                    </label>
                                    <span class="text-xs text-stone-500 dark:text-slate-400">
                                        {{ t('smartEnrollProjects.setup.liveness.thresholds.compareMinScoreSubtitle') }}
                                    </span>
                                </div>
                                <div class="threshold-card__value">
                                    <strong>{{ compareMinScoreDisplay }}</strong>
                                    <span>{{ t('smartEnrollProjects.setup.liveness.actualScore') }} \xB7 {{ compareMinScoreUnitValue.toFixed(2) }}</span>
                                </div>
                            </div>

                            <input
                                [id]="compareSliderId"
                                type="range"
                                min="0.6"
                                max="0.95"
                                step="0.01"
                                formControlName="compareMinScore"
                                [attr.aria-describedby]="compareHelpId"
                                [attr.aria-valuetext]="compareMinScoreDisplay"
                                [style.--slider-progress]="compareMinScoreProgressPercent + '%'"
                                class="threshold-range-input"
                            />

                            <div
                                class="threshold-presets"
                                role="group"
                                [attr.aria-label]="t('smartEnrollProjects.setup.liveness.thresholds.compareMinScore')"
                            >
                                @for (preset of compareThresholdPresets; track preset.value) {
                                    <button
                                        type="button"
                                        (click)="setCompareMinScorePreset(preset.value)"
                                        class="threshold-preset"
                                        [class.is-active]="isComparePresetActive(preset.value)"
                                        [attr.aria-pressed]="isComparePresetActive(preset.value)"
                                    >
                                        {{ preset.labelKey | transloco }} \xB7 {{ preset.value.toFixed(2) }}
                                    </button>
                                }
                            </div>

                            <p [id]="compareHelpId" class="threshold-card__help">
                                {{ t('smartEnrollProjects.setup.liveness.thresholds.compareMinScoreHelp') }}
                            </p>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 4: Notification / Remote Link Channel -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">4</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 4 }) }}
                            </span>
                            <h3>{{ t('smartBusiness.setup.reps.notificationChannelTitle') }}</h3>
                            <p>{{ t('smartBusiness.setup.reps.notificationChannelDesc') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ (repsPolicyGroup.get('notificationChannel')?.value || 'both') | uppercase }}
                        </span>
                    </header>

                    <mat-button-toggle-group
                        formControlName="notificationChannel"
                        class="requirement-options"
                        [hideSingleSelectionIndicator]="true"
                    >
                        <mat-button-toggle value="both">
                            <span class="requirement-option">
                                <strong>{{ t('smartBusiness.setup.reps.whatsappAndEmailRecommended') }}</strong>
                                <small>{{ t('smartEnrollProjects.setup.signupForm.phone.both') }}</small>
                            </span>
                        </mat-button-toggle>
                        <mat-button-toggle value="whatsapp">
                            <span class="requirement-option">
                                <strong>{{ t('smartBusiness.setup.reps.whatsappDirect') }}</strong>
                                <small>{{ t('smartEnrollProjects.setup.signupForm.phone.whatsapp') }}</small>
                            </span>
                        </mat-button-toggle>
                        <mat-button-toggle value="email">
                            <span class="requirement-option">
                                <strong>{{ t('smartBusiness.setup.reps.emailChannel') }}</strong>
                                <small>{{ t('smartEnrollProjects.setup.signupForm.email.mailgun') }}</small>
                            </span>
                        </mat-button-toggle>
                    </mat-button-toggle-group>
                </section>
            </li>
        </ol>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-business/projects/setup/steps/_kyb-journey.scss */\n.threshold-range-input {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n:host-context(.dark) .threshold-range-input {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n:host-context(.dark) .threshold-range-input::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-range-input::-moz-range-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-preset {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n:host-context(.dark) .threshold-preset:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n:host-context(.dark) .threshold-preset.is-active {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n:host {\n  display: block;\n}\n.kyb-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro h2 {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full {\n  grid-column: 1/-1;\n}\n.name-field-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning {\n  color: #b45309;\n}\n.char-counter--danger {\n  color: #dc2626;\n}\n.info-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn {\n  text-decoration: none;\n}\n.country-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush {\n  margin: 0;\n}\n.requirement-options ::ng-deep .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong,\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options ::ng-deep .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option strong {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option small {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card small {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row p {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value strong {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value span {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb img {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta small {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option > mat-icon {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option > span {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option strong {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option small {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro > div {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro span {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro h4 {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro p {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header > div {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header h5 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header p {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge,\n.check-card__source {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international > .check-scope__badge {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy strong {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy small {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source:hover,\nbutton.check-card__source:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .kyb-intro {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n:host-context(.dark) .kyb-intro h2 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-intro__icon {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n:host-context(.dark) .kyb-stage:not(:last-child)::before {\n  background: #334155;\n}\n:host-context(.dark) .kyb-stage__marker {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .kyb-panel__header h3 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__eyebrow {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__status {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n:host-context(.dark) .char-counter {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter--warning {\n  color: #fbbf24;\n}\n:host-context(.dark) .char-counter--danger {\n  color: #fca5a5;\n}\n:host-context(.dark) .info-note {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n:host-context(.dark) .info-note mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .info-note ::ng-deep strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .countries-box {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .countries-box__label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .world-pill-btn {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n:host-context(.dark) .world-pill-btn:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n:host-context(.dark) .world-pill-btn:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .country-chip {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .country-chip__remove {\n  color: #94a3b8;\n}\n:host-context(.dark) .country-chip__remove:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .country-chip__remove:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .requirement-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .requirement-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .choice-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .choice-card:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n:host-context(.dark) .choice-card--active {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .choice-card--active strong {\n  color: #ffffff;\n}\n:host-context(.dark) .choice-card--active small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .choice-card strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .choice-card small {\n  color: #94a3b8;\n}\n:host-context(.dark) .setting-row {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .setting-row strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .setting-row p {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .threshold-card__value strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .threshold-card__value span {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__bounds {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__help {\n  color: #cbd5e1;\n}\n:host-context(.dark) .media-preview-box {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mdc-button__label,\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box__thumb {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .media-preview-box__meta strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .media-preview-box__meta small {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .screening-option > mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .screening-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .criminal-check-catalog {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n:host-context(.dark) .criminal-check-catalog__intro span {\n  color: #60a5fa;\n}\n:host-context(.dark) .criminal-check-catalog__intro h4 {\n  color: #f8fafc;\n}\n:host-context(.dark) .criminal-check-catalog__intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .check-scope--international {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n:host-context(.dark) .check-scope__header h5 {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-scope__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope__badge {\n  background: #334155;\n  color: #e2e8f0;\n}\n:host-context(.dark) .check-scope--international > .check-scope__badge {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n:host-context(.dark) .check-card {\n  border-color: #334155;\n  background: #0f172a;\n}\n:host-context(.dark) .check-card:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .check-card--selected {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n:host-context(.dark) .check-card__copy strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-card__copy small {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-card__source {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n:host-context(.dark) button.check-card__source:hover,\n:host-context(.dark) button.check-card__source:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n:host-context(.dark) .check-scope__empty {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n:host-context(.dark) .field-error {\n  color: #fca5a5;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .countries-box ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage::before {\n    display: none;\n  }\n  .kyb-stage__marker {\n    display: none;\n  }\n  .kyb-panel__header,\n  .setting-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid,\n  .field-grid--three,\n  .requirement-options,\n  .choice-grid,\n  .screening-options,\n  .check-card-grid,\n  .check-scope__header {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro p {\n    text-align: left;\n  }\n  .check-scope__header p {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */\n'] }]
  }], null, { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RepresentativesPolicyComponent, { className: "RepresentativesPolicyComponent", filePath: "src/app/modules/smart-business/projects/setup/steps/representatives-policy/representatives-policy.component.ts", lineNumber: 52 });
})();

// src/app/modules/smart-business/projects/setup/steps/user-interface/business-user-interface.component.ts
var _c08 = () => ({ number: 2 });
var _c17 = () => ({ number: 3 });
var _c26 = () => ({ number: 4 });
var _c36 = () => ({ number: 5 });
function BusinessUserInterfaceComponent_ng_container_0_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 28);
    \u0275\u0275element(2, "img", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 30)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 31);
    \u0275\u0275listener("click", function BusinessUserInterfaceComponent_ng_container_0_Conditional_59_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearImage("logo"));
    });
    \u0275\u0275elementStart(9, "mat-icon", 32);
    \u0275\u0275text(10, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const src_r3 = ctx;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", src_r3, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.images.currentLogo"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(src_r3);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.setup.ui.images.removeLogo"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.ui.images.removeLogo"), " ");
  }
}
function BusinessUserInterfaceComponent_ng_container_0_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "file-drop-zone", 33);
    \u0275\u0275listener("attachmentUploaded", function BusinessUserInterfaceComponent_ng_container_0_Conditional_60_Template_file_drop_zone_attachmentUploaded_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onAttachmentUploaded("logo", $event));
    })("uploadError", function BusinessUserInterfaceComponent_ng_container_0_Conditional_60_Template_file_drop_zone_uploadError_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onUploadError("logo", $event));
    })("fileError", function BusinessUserInterfaceComponent_ng_container_0_Conditional_60_Template_file_drop_zone_fileError_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onFileError("logo", $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("accept", ctx_r1.imageAccept)("maxFileSize", ctx_r1.logoMaxSize)("expirationDays", 0);
  }
}
function BusinessUserInterfaceComponent_ng_container_0_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 28);
    \u0275\u0275element(2, "img", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 30)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 31);
    \u0275\u0275listener("click", function BusinessUserInterfaceComponent_ng_container_0_Conditional_76_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearImage("image"));
    });
    \u0275\u0275elementStart(9, "mat-icon", 32);
    \u0275\u0275text(10, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const src_r7 = ctx;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", src_r7, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.images.currentImage"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(src_r7);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.setup.ui.images.removeImage"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.ui.images.removeImage"), " ");
  }
}
function BusinessUserInterfaceComponent_ng_container_0_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "file-drop-zone", 33);
    \u0275\u0275listener("attachmentUploaded", function BusinessUserInterfaceComponent_ng_container_0_Conditional_77_Template_file_drop_zone_attachmentUploaded_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onAttachmentUploaded("image", $event));
    })("uploadError", function BusinessUserInterfaceComponent_ng_container_0_Conditional_77_Template_file_drop_zone_uploadError_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onUploadError("image", $event));
    })("fileError", function BusinessUserInterfaceComponent_ng_container_0_Conditional_77_Template_file_drop_zone_fileError_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onFileError("image", $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("accept", ctx_r1.imageAccept)("maxFileSize", ctx_r1.imageMaxSize)("expirationDays", 0);
  }
}
function BusinessUserInterfaceComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
    \u0275\u0275text(5, "palette");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "ol", 4)(12, "li", 5)(13, "div", 6);
    \u0275\u0275text(14, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 7);
    \u0275\u0275element(16, "verify-style-picker", 8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "li", 9)(18, "div", 6);
    \u0275\u0275text(19, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "section", 10)(21, "header", 11)(22, "div")(23, "span", 12);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "h3");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "p");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "span", 13);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "mat-button-toggle-group", 14)(32, "mat-button-toggle", 15)(33, "span", 16)(34, "strong");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "small");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "mat-button-toggle", 17)(39, "span", 16)(40, "strong");
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "small");
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(44, "li", 5)(45, "div", 6);
    \u0275\u0275text(46, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "section", 10)(48, "header", 11)(49, "div")(50, "span", 12);
    \u0275\u0275text(51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "h3");
    \u0275\u0275text(53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "p");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "span", 13);
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div", 18);
    \u0275\u0275template(59, BusinessUserInterfaceComponent_ng_container_0_Conditional_59_Template, 12, 5, "div", 19)(60, BusinessUserInterfaceComponent_ng_container_0_Conditional_60_Template, 1, 3, "file-drop-zone", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(61, "li", 5)(62, "div", 6);
    \u0275\u0275text(63, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "section", 10)(65, "header", 11)(66, "div")(67, "span", 12);
    \u0275\u0275text(68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "h3");
    \u0275\u0275text(70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "p");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "span", 13);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div", 18);
    \u0275\u0275template(76, BusinessUserInterfaceComponent_ng_container_0_Conditional_76_Template, 12, 5, "div", 19)(77, BusinessUserInterfaceComponent_ng_container_0_Conditional_77_Template, 1, 3, "file-drop-zone", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(78, "li", 9)(79, "div", 6);
    \u0275\u0275text(80, "5");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "section", 10)(82, "header", 11)(83, "div")(84, "span", 12);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "h3");
    \u0275\u0275text(87);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "p");
    \u0275\u0275text(89);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "span", 13);
    \u0275\u0275text(91);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(92, "div", 18)(93, "div", 21);
    \u0275\u0275element(94, "swatch-picker", 22)(95, "swatch-picker", 23)(96, "swatch-picker", 24)(97, "swatch-picker", 25)(98, "swatch-picker", 26)(99, "swatch-picker", 27);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_19_0;
    let tmp_24_0;
    let tmp_29_0;
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.ui.bannerTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.setup.ui.bannerSubtitle"));
    \u0275\u0275advance(6);
    \u0275\u0275property("control", ctx_r1.verifyStyleControl);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.onboardingSettingsGroup);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(46, _c08)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.flowOrder.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.flowOrder.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_9_0 = ctx_r1.onboardingSettingsGroup.get("flowOrder")) == null ? null : tmp_9_0.value) === "consent_first" ? t_r4("smartEnrollProjects.setup.ui.flowOrder.consent_first") : t_r4("smartEnrollProjects.setup.ui.flowOrder.contact_first"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("hideSingleSelectionIndicator", true);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.flowOrder.contact_first"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.flowOrder.contact_first_desc"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.flowOrder.consent_first"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.flowOrder.consent_first_desc"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(47, _c17)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.images.logo"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.images.logoSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.imageValue("logo") ? t_r4("smartEnrollProjects.setup.basicSetup.journey.configured") : t_r4("smartEnrollProjects.setup.basicSetup.journey.notConfigured"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = ctx_r1.imageValue("logo")) ? 59 : 60, tmp_19_0);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(48, _c26)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.images.banner"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.images.bannerSubtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.imageValue("image") ? t_r4("smartEnrollProjects.setup.basicSetup.journey.configured") : t_r4("smartBusiness.common.optional"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_24_0 = ctx_r1.imageValue("image")) ? 76 : 77, tmp_24_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.brandingGroup);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(49, _c36)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.colors.heading"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.ui.colors.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_29_0 = ctx_r1.brandingGroup.get("buttonColor")) == null ? null : tmp_29_0.value) || "#9fe870", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("colors", ctx_r1.titleColors)("label", t_r4("smartEnrollProjects.setup.ui.colors.title"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r1.textColors)("label", t_r4("smartEnrollProjects.setup.ui.colors.text"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r1.buttonColors)("label", t_r4("smartEnrollProjects.setup.ui.colors.button"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r1.buttonTextColors)("label", t_r4("smartEnrollProjects.setup.ui.colors.buttonText"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r1.backgroundColors)("label", t_r4("smartEnrollProjects.setup.ui.colors.background"))("required", true);
    \u0275\u0275advance();
    \u0275\u0275property("colors", ctx_r1.imageBackgroundColors)("label", t_r4("smartEnrollProjects.setup.ui.colors.imageBackground"))("required", true);
  }
}
var HALF_MEGABYTE = 0.5 * 1024 * 1024;
var TWO_MEGABYTES = 2 * 1024 * 1024;
var BusinessUserInterfaceComponent = class _BusinessUserInterfaceComponent {
  constructor(setup, transloco, cdr) {
    this.loading = false;
    this.saving = false;
    this._snack = null;
    this._destroy$ = new Subject();
    this.logoMaxSize = HALF_MEGABYTE;
    this.imageMaxSize = TWO_MEGABYTES;
    this.imageAccept = ".jpg,.jpeg,.png";
    this.titleColors = [
      "#2563eb",
      "#4f46e5",
      "#7c3aed",
      "#9333ea",
      "#c026d3",
      "#db2777",
      "#e11d48",
      "#dc2626",
      "#ea580c",
      "#d97706",
      "#16a34a",
      "#0891b2"
    ];
    this.textColors = [
      "#0f172a",
      "#111827",
      "#1c1917",
      "#1e3a8a",
      "#3730a3",
      "#4c1d95",
      "#581c87",
      "#86198f",
      "#9d174d",
      "#7f1d1d",
      "#7c2d12",
      "#3f3f46"
    ];
    this.buttonColors = [
      "#2563eb",
      "#1d4ed8",
      "#4f46e5",
      "#6d28d9",
      "#9333ea",
      "#db2777",
      "#e11d48",
      "#dc2626",
      "#ea580c",
      "#16a34a",
      "#0d9488",
      "#0f172a"
    ];
    this.buttonTextColors = [
      "#ffffff",
      "#f8fafc",
      "#f1f5f9",
      "#e0e7ff",
      "#dbeafe",
      "#cffafe",
      "#dcfce7",
      "#fef3c7",
      "#ffedd5",
      "#ffe4e6",
      "#fae8ff",
      "#f5f5f4"
    ];
    this.backgroundColors = [
      "#ffffff",
      "#fafafa",
      "#f8fafc",
      "#f0f9ff",
      "#eff6ff",
      "#eef2ff",
      "#faf5ff",
      "#fdf4ff",
      "#fdf2f8",
      "#fff1f2",
      "#fff7ed",
      "#f0fdf4"
    ];
    this.imageBackgroundColors = [
      "#ffffff",
      "#f9fafb",
      "#f5f5f4",
      "#e7e5e4",
      "#f0f9ff",
      "#dbeafe",
      "#e0e7ff",
      "#ede9fe",
      "#fce7f3",
      "#dcfce7",
      "#fef3c7",
      "#ffedd5"
    ];
    if (setup) {
      this._setup = setup;
    } else {
      try {
        this._setup = inject(BusinessSetupService, { optional: true }) || new BusinessSetupService();
      } catch {
        this._setup = new BusinessSetupService();
      }
    }
    if (transloco) {
      this._transloco = transloco;
    } else {
      try {
        this._transloco = inject(TranslocoService, { optional: true }) || { getActiveLang: () => "es", translate: (k) => k };
      } catch {
        this._transloco = { getActiveLang: () => "es", translate: (k) => k };
      }
    }
    if (cdr) {
      this._cdr = cdr;
    } else {
      try {
        this._cdr = inject(ChangeDetectorRef, { optional: true }) || { markForCheck: () => {
        } };
      } catch {
        this._cdr = { markForCheck: () => {
        } };
      }
    }
    try {
      this._snack = inject(MatSnackBar, { optional: true });
    } catch {
      this._snack = null;
    }
    this.styles = this._setup.styles;
  }
  ngOnInit() {
    this._loadFonts();
    if (this.selectedStyleId && this.selectedStyleId !== "a") {
      const currentBtn = this.brandingGroup?.get("buttonColor")?.value;
      if (!currentBtn || currentBtn === "#9fe870" || currentBtn === "#059669") {
        this._setup.applyStylePreset(this.selectedStyleId, this.brandingGroup);
      }
    }
    this._bindFormChanges();
  }
  ngOnChanges(changes) {
    if (changes["form"]) {
      this._bindFormChanges();
    }
    this._cdr.markForCheck();
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  _bindFormChanges() {
    this._destroy$.next();
    if (!this.form)
      return;
    this.verifyStyleControl?.valueChanges.pipe(takeUntil(this._destroy$)).subscribe((styleId) => {
      if (styleId && ["a", "b", "c", "d", "e", "f"].includes(styleId)) {
        this.onboardingSettingsGroup?.get("enrollmentClient")?.setValue("v2", { emitEvent: false });
        this._setup.applyStylePreset(styleId, this.brandingGroup);
        this._cdr.markForCheck();
      }
    });
    this.form.valueChanges.pipe(takeUntil(this._destroy$)).subscribe(() => {
      this._cdr.markForCheck();
    });
  }
  get brandingGroup() {
    return this.form.get("branding");
  }
  get onboardingSettingsGroup() {
    return this.form.get("projectFlow.onboardingSettings");
  }
  get verifyStyleControl() {
    return this.onboardingSettingsGroup?.get("verifyStyle") || null;
  }
  get selectedStyleId() {
    return this.onboardingSettingsGroup?.get("verifyStyle")?.value || "a";
  }
  selectStyle(styleId) {
    this.onboardingSettingsGroup?.get("verifyStyle")?.setValue(styleId, { emitEvent: false });
    this.onboardingSettingsGroup?.get("enrollmentClient")?.setValue("v2", { emitEvent: false });
    this.onboardingSettingsGroup?.markAsDirty();
    this._setup.applyStylePreset(styleId, this.brandingGroup);
    this._cdr.markForCheck();
  }
  styleName(style) {
    const lang = (this._transloco.getActiveLang() || "es").toLowerCase();
    return lang.startsWith("en") ? style.nameEn : style.nameEs;
  }
  styleDesc(style) {
    const lang = (this._transloco.getActiveLang() || "es").toLowerCase();
    return lang.startsWith("en") ? style.descriptionEn : style.descriptionEs;
  }
  imageValue(forControl) {
    const v = this.brandingGroup?.get(forControl)?.value;
    return v || null;
  }
  onAttachmentUploaded(forControl, payload) {
    if (!this.brandingGroup)
      return;
    const ctrl = this.brandingGroup.get(forControl);
    ctrl?.setValue(payload?.attachment?.url || "");
    ctrl?.markAsTouched();
    ctrl?.markAsDirty();
    ctrl?.setErrors(null);
    ctrl?.updateValueAndValidity();
    this._cdr.markForCheck();
  }
  onUploadError(forControl, payload) {
    if (!this.brandingGroup)
      return;
    const ctrl = this.brandingGroup.get(forControl);
    const message = payload?.error || "Could not upload the file.";
    ctrl?.setErrors({ uploadFailed: message });
    this._snack?.open(message, "OK", { duration: 3e3 });
    this._cdr.markForCheck();
  }
  onFileError(_forControl, payload) {
    this._snack?.open(payload?.error || "", "OK", { duration: 3e3 });
  }
  clearImage(forControl) {
    if (!this.brandingGroup)
      return;
    const ctrl = this.brandingGroup.get(forControl);
    ctrl?.setValue("");
    ctrl?.markAsDirty();
    ctrl?.markAsTouched();
    ctrl?.setErrors(null);
    ctrl?.updateValueAndValidity();
    this._cdr.markForCheck();
  }
  _loadFonts() {
    if (typeof document === "undefined")
      return;
    if (document.getElementById("business-verify-fonts"))
      return;
    const link = document.createElement("link");
    link.id = "business-verify-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Inter+Tight:wght@400&family=Inter:wght@400;900&family=Outfit:wght@600&family=Roboto+Condensed:wght@900&family=Space+Grotesk:wght@600&display=swap";
    document.head.appendChild(link);
  }
  static {
    this.\u0275fac = function BusinessUserInterfaceComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessUserInterfaceComponent)(\u0275\u0275directiveInject(BusinessSetupService), \u0275\u0275directiveInject(TranslocoService), \u0275\u0275directiveInject(ChangeDetectorRef));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessUserInterfaceComponent, selectors: [["business-user-interface"]], inputs: { form: "form", loading: "loading", saving: "saving" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "kyb-journey"], [1, "kyb-intro"], [1, "kyb-intro__icon"], [1, "kyb-timeline"], [1, "kyb-stage"], [1, "kyb-stage__marker"], [1, "min-w-0"], [3, "control"], [1, "kyb-stage", 3, "formGroup"], [1, "kyb-panel"], [1, "kyb-panel__header"], [1, "kyb-panel__eyebrow"], [1, "kyb-panel__status"], ["formControlName", "flowOrder", 1, "requirement-options", "requirement-options--two", 3, "hideSingleSelectionIndicator"], ["value", "contact_first"], [1, "requirement-option"], ["value", "consent_first"], [1, "panel-body"], [1, "media-preview-box"], ["source", "project", 3, "accept", "maxFileSize", "expirationDays"], [1, "grid", "grid-cols-1", "gap-3"], ["formControlName", "titleColor", 3, "colors", "label", "required"], ["formControlName", "textColor", 3, "colors", "label", "required"], ["formControlName", "buttonColor", 3, "colors", "label", "required"], ["formControlName", "buttonTextColor", 3, "colors", "label", "required"], ["formControlName", "backgroundColor", 3, "colors", "label", "required"], ["formControlName", "imageBackgroundColor", 3, "colors", "label", "required"], [1, "media-preview-box__thumb"], ["alt", "", 3, "src"], [1, "media-preview-box__meta"], ["mat-stroked-button", "", "type", "button", "color", "warn", 1, "rounded-full", 3, "click"], [1, "!h-4", "!w-4"], ["source", "project", 3, "attachmentUploaded", "uploadError", "fileError", "accept", "maxFileSize", "expirationDays"]], template: function BusinessUserInterfaceComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessUserInterfaceComponent_ng_container_0_Template, 100, 50, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatButtonModule,
      MatButton,
      MatButtonToggleModule,
      MatButtonToggleGroup,
      MatButtonToggle,
      MatFormFieldModule,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatRadioModule,
      MatSelectModule,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      FileDropZoneComponent,
      SwatchPickerComponent,
      VerifyStylePickerComponent
    ], styles: ['\n\n.threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb, .dark   [_nghost-%COMP%]   .threshold-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  border-color: #0f172a;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .threshold-preset[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-preset.is-active[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n[_nghost-%COMP%] {\n  display: block;\n}\n.kyb-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.name-field-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.char-counter--danger[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.info-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label[_ngcontent-%COMP%] {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.country-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, \n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active[_ngcontent-%COMP%] {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge[_ngcontent-%COMP%], \n.check-card__source[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card[_ngcontent-%COMP%]:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected[_ngcontent-%COMP%] {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source[_ngcontent-%COMP%] {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source[_ngcontent-%COMP%]:hover, \nbutton.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n.dark[_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .kyb-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-stage__marker[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .kyb-panel__status[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong, .dark   [_nghost-%COMP%]   .info-note[_ngcontent-%COMP%]     strong {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small, .dark   [_nghost-%COMP%]   .requirement-options[_ngcontent-%COMP%]     .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .requirement-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%] {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.dark[_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card--active[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .setting-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__bounds[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .threshold-card__help[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mdc-button__label, \n.dark[_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon, .dark   [_nghost-%COMP%]   .media-preview-box[_ngcontent-%COMP%]     button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__thumb[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .media-preview-box__meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .screening-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%] {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__badge[_ngcontent-%COMP%] {\n  background: #334155;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope--international[_ngcontent-%COMP%]    > .check-scope__badge[_ngcontent-%COMP%] {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #0f172a;\n}\n.dark[_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .check-card[_ngcontent-%COMP%]:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card--selected[_ngcontent-%COMP%] {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-card__source[_ngcontent-%COMP%] {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:hover, \n.dark[_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   button.check-card__source[_ngcontent-%COMP%]:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n.dark[_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .check-scope__empty[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .field-error[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .field-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus, \n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n.dark[_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error, .dark   [_nghost-%COMP%]   .kyb-journey[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .kyb-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .kyb-panel__header[_ngcontent-%COMP%], \n   .setting-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid[_ngcontent-%COMP%], \n   .field-grid--three[_ngcontent-%COMP%], \n   .requirement-options[_ngcontent-%COMP%], \n   .choice-grid[_ngcontent-%COMP%], \n   .screening-options[_ngcontent-%COMP%], \n   .check-card-grid[_ngcontent-%COMP%], \n   .check-scope__header[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n  .check-scope__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessUserInterfaceComponent, [{
    type: Component,
    args: [{ selector: "business-user-interface", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatButtonModule,
      MatButtonToggleModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatRadioModule,
      MatSelectModule,
      MatSnackBarModule,
      TranslocoModule,
      FileDropZoneComponent,
      SwatchPickerComponent,
      VerifyStylePickerComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="kyb-journey">
        <div class="kyb-intro">
            <div class="kyb-intro__icon">
                <mat-icon>palette</mat-icon>
            </div>
            <div>
                <h2>{{ t('smartBusiness.setup.ui.bannerTitle') }}</h2>
                <p>{{ t('smartBusiness.setup.ui.bannerSubtitle') }}</p>
            </div>
        </div>

        <ol class="kyb-timeline">
            <!-- Stage 1: Verification look (Styles A - F) -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">1</div>
                <div class="min-w-0">
                    <verify-style-picker [control]="verifyStyleControl"></verify-style-picker>
                </div>
            </li>

            <!-- Stage 2: Enrollment Order -->
            <li class="kyb-stage" [formGroup]="onboardingSettingsGroup">
                <div class="kyb-stage__marker">2</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.ui.flowOrder.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.ui.flowOrder.subtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                onboardingSettingsGroup.get('flowOrder')?.value === 'consent_first'
                                    ? t('smartEnrollProjects.setup.ui.flowOrder.consent_first')
                                    : t('smartEnrollProjects.setup.ui.flowOrder.contact_first')
                            }}
                        </span>
                    </header>

                    <mat-button-toggle-group
                        formControlName="flowOrder"
                        class="requirement-options requirement-options--two"
                        [hideSingleSelectionIndicator]="true"
                    >
                        <mat-button-toggle value="contact_first">
                            <span class="requirement-option">
                                <strong>{{ t('smartEnrollProjects.setup.ui.flowOrder.contact_first') }}</strong>
                                <small>{{ t('smartEnrollProjects.setup.ui.flowOrder.contact_first_desc') }}</small>
                            </span>
                        </mat-button-toggle>
                        <mat-button-toggle value="consent_first">
                            <span class="requirement-option">
                                <strong>{{ t('smartEnrollProjects.setup.ui.flowOrder.consent_first') }}</strong>
                                <small>{{ t('smartEnrollProjects.setup.ui.flowOrder.consent_first_desc') }}</small>
                            </span>
                        </mat-button-toggle>
                    </mat-button-toggle-group>
                </section>
            </li>

            <!-- Stage 3: Corporate Logo -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">3</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.ui.images.logo') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.ui.images.logoSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                imageValue('logo')
                                    ? t('smartEnrollProjects.setup.basicSetup.journey.configured')
                                    : t('smartEnrollProjects.setup.basicSetup.journey.notConfigured')
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        @if (imageValue('logo'); as src) {
                            <div class="media-preview-box">
                                <div class="media-preview-box__thumb">
                                    <img [src]="src" alt="" />
                                </div>
                                <div class="media-preview-box__meta">
                                    <strong>{{ t('smartEnrollProjects.setup.ui.images.currentLogo') }}</strong>
                                    <small>{{ src }}</small>
                                </div>
                                <button
                                    mat-stroked-button
                                    type="button"
                                    color="warn"
                                    class="rounded-full"
                                    (click)="clearImage('logo')"
                                    [attr.aria-label]="t('smartEnrollProjects.setup.ui.images.removeLogo')"
                                >
                                    <mat-icon class="!h-4 !w-4">delete</mat-icon>
                                    {{ t('smartEnrollProjects.setup.ui.images.removeLogo') }}
                                </button>
                            </div>
                        } @else {
                            <file-drop-zone
                                [accept]="imageAccept"
                                [maxFileSize]="logoMaxSize"
                                [expirationDays]="0"
                                source="project"
                                (attachmentUploaded)="onAttachmentUploaded('logo', $event)"
                                (uploadError)="onUploadError('logo', $event)"
                                (fileError)="onFileError('logo', $event)"
                            ></file-drop-zone>
                        }
                    </div>
                </section>
            </li>

            <!-- Stage 4: Banner image -->
            <li class="kyb-stage">
                <div class="kyb-stage__marker">4</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 4 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.ui.images.banner') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.ui.images.bannerSubtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{
                                imageValue('image')
                                    ? t('smartEnrollProjects.setup.basicSetup.journey.configured')
                                    : t('smartBusiness.common.optional')
                            }}
                        </span>
                    </header>

                    <div class="panel-body">
                        @if (imageValue('image'); as src) {
                            <div class="media-preview-box">
                                <div class="media-preview-box__thumb">
                                    <img [src]="src" alt="" />
                                </div>
                                <div class="media-preview-box__meta">
                                    <strong>{{ t('smartEnrollProjects.setup.ui.images.currentImage') }}</strong>
                                    <small>{{ src }}</small>
                                </div>
                                <button
                                    mat-stroked-button
                                    type="button"
                                    color="warn"
                                    class="rounded-full"
                                    (click)="clearImage('image')"
                                    [attr.aria-label]="t('smartEnrollProjects.setup.ui.images.removeImage')"
                                >
                                    <mat-icon class="!h-4 !w-4">delete</mat-icon>
                                    {{ t('smartEnrollProjects.setup.ui.images.removeImage') }}
                                </button>
                            </div>
                        } @else {
                            <file-drop-zone
                                [accept]="imageAccept"
                                [maxFileSize]="imageMaxSize"
                                [expirationDays]="0"
                                source="project"
                                (attachmentUploaded)="onAttachmentUploaded('image', $event)"
                                (uploadError)="onUploadError('image', $event)"
                                (fileError)="onFileError('image', $event)"
                            ></file-drop-zone>
                        }
                    </div>
                </section>
            </li>

            <!-- Stage 5: Brand colors -->
            <li class="kyb-stage" [formGroup]="brandingGroup">
                <div class="kyb-stage__marker">5</div>
                <section class="kyb-panel">
                    <header class="kyb-panel__header">
                        <div>
                            <span class="kyb-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 5 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.ui.colors.heading') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.ui.colors.subtitle') }}</p>
                        </div>
                        <span class="kyb-panel__status">
                            {{ brandingGroup.get('buttonColor')?.value || '#9fe870' }}
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="grid grid-cols-1 gap-3">
                            <swatch-picker
                                formControlName="titleColor"
                                [colors]="titleColors"
                                [label]="t('smartEnrollProjects.setup.ui.colors.title')"
                                [required]="true"
                            ></swatch-picker>
                            <swatch-picker
                                formControlName="textColor"
                                [colors]="textColors"
                                [label]="t('smartEnrollProjects.setup.ui.colors.text')"
                                [required]="true"
                            ></swatch-picker>
                            <swatch-picker
                                formControlName="buttonColor"
                                [colors]="buttonColors"
                                [label]="t('smartEnrollProjects.setup.ui.colors.button')"
                                [required]="true"
                            ></swatch-picker>
                            <swatch-picker
                                formControlName="buttonTextColor"
                                [colors]="buttonTextColors"
                                [label]="t('smartEnrollProjects.setup.ui.colors.buttonText')"
                                [required]="true"
                            ></swatch-picker>
                            <swatch-picker
                                formControlName="backgroundColor"
                                [colors]="backgroundColors"
                                [label]="t('smartEnrollProjects.setup.ui.colors.background')"
                                [required]="true"
                            ></swatch-picker>
                            <swatch-picker
                                formControlName="imageBackgroundColor"
                                [colors]="imageBackgroundColors"
                                [label]="t('smartEnrollProjects.setup.ui.colors.imageBackground')"
                                [required]="true"
                            ></swatch-picker>
                        </div>
                    </div>
                </section>
            </li>
        </ol>
    </div>
</ng-container>
`, styles: ['/* src/app/modules/smart-business/projects/setup/steps/_kyb-journey.scss */\n.threshold-range-input {\n  --slider-track-size: 0.45rem;\n  --slider-thumb-size: 1.15rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: #8b8682;\n  --slider-fill-color: #2563eb;\n  --slider-thumb-color: #2563eb;\n  --slider-direction: to right;\n  appearance: none;\n  inline-size: 100%;\n  block-size: 2.25rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  cursor: pointer;\n}\n.threshold-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.threshold-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.45rem;\n}\n.threshold-range-input:disabled {\n  cursor: not-allowed;\n  opacity: 0.55;\n}\n.threshold-range-input::-webkit-slider-runnable-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress, 66.67%),\n      var(--slider-track-color) var(--slider-progress, 66.67%));\n}\n.threshold-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-range-input::-moz-range-track {\n  block-size: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.threshold-range-input::-moz-range-progress {\n  block-size: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.threshold-range-input::-moz-range-thumb {\n  inline-size: var(--slider-thumb-size);\n  block-size: var(--slider-thumb-size);\n  border: 2px solid #ffffff;\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.threshold-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.threshold-preset {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-block-size: 2.25rem;\n  padding: 0.35rem 0.75rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 0.6rem;\n  background: #ffffff;\n  color: #44403c;\n  font: inherit;\n  font-size: 0.75rem;\n  font-weight: 500;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    color 140ms ease;\n}\n.threshold-preset:hover {\n  border-color: #a8a29e;\n  background: #f5f5f4;\n}\n.threshold-preset:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.threshold-preset.is-active {\n  border-color: #2563eb;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 600;\n}\n:host-context(.dark) .threshold-range-input {\n  --slider-track-color: #475569;\n  --slider-fill-color: #60a5fa;\n  --slider-thumb-color: #60a5fa;\n}\n:host-context(.dark) .threshold-range-input::-webkit-slider-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-range-input::-moz-range-thumb {\n  border-color: #0f172a;\n}\n:host-context(.dark) .threshold-preset {\n  border-color: #475569;\n  background: #0f172a;\n  color: #e2e8f0;\n}\n:host-context(.dark) .threshold-preset:hover {\n  border-color: #64748b;\n  background: #1e293b;\n}\n:host-context(.dark) .threshold-preset.is-active {\n  border-color: #60a5fa;\n  background: rgba(37, 99, 235, 0.25);\n  color: #bfdbfe;\n}\n:host {\n  display: block;\n}\n.kyb-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.kyb-intro h2 {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-intro p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.kyb-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.kyb-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.kyb-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.kyb-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.kyb-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.kyb-panel {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.kyb-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.kyb-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.kyb-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.kyb-panel__eyebrow {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.kyb-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid--three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.field-grid__full {\n  grid-column: 1/-1;\n}\n.name-field-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning {\n  color: #b45309;\n}\n.char-counter--danger {\n  color: #dc2626;\n}\n.info-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.info-note mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.world-pill-btn mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\na.world-pill-btn {\n  text-decoration: none;\n}\n.country-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 1px;\n}\n.country-chip__remove mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.requirement-options {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  border: 0 !important;\n  background: transparent;\n}\n.requirement-options--two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--four {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.requirement-options--flush {\n  margin: 0;\n}\n.requirement-options ::ng-deep .mat-button-toggle {\n  border: 1px solid #e7e5e4 !important;\n  border-radius: 0.9rem !important;\n  background: #fafaf9;\n  overflow: hidden;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #292524 !important;\n  background: #f5f5f4 !important;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong,\n.requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #1c1917;\n}\n.requirement-options ::ng-deep .mat-button-toggle-label-content {\n  width: 100%;\n  padding: 0.95rem 1rem !important;\n  line-height: 1.3 !important;\n  white-space: normal;\n}\n.requirement-option {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n  text-align: left;\n  min-height: 3.2rem;\n}\n.requirement-option strong {\n  color: #1c1917;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n.requirement-option small {\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.choice-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.choice-card {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.85rem;\n  padding: 0.95rem 1.05rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.95rem;\n  background: #fafaf9;\n  cursor: pointer;\n  transition:\n    border-color 140ms ease,\n    background-color 140ms ease,\n    box-shadow 140ms ease;\n}\n.choice-card:hover {\n  border-color: #d6d3d1;\n  background: #f5f5f4;\n}\n.choice-card--active {\n  border-color: #292524;\n  background: #f5f5f4;\n  box-shadow: inset 0 0 0 1px #292524;\n}\n.choice-card strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.choice-card small {\n  display: block;\n  margin-top: 0.2rem;\n  color: #57534e;\n  font-size: 0.76rem;\n  line-height: 1.35;\n}\n.setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.setting-row strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.88rem;\n  font-weight: 600;\n}\n.setting-row p {\n  margin: 0.2rem 0 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.4;\n}\n.threshold-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  padding: 1.15rem 1.25rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.threshold-card__top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.threshold-card__value {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 0.5rem;\n}\n.threshold-card__value strong {\n  color: #1c1917;\n  font-size: 1.85rem;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__value span {\n  color: #78716c;\n  font-size: 0.78rem;\n  font-weight: 500;\n}\n.threshold-card__bounds {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.threshold-card__slider {\n  width: 100%;\n  margin: 0;\n}\n.threshold-card__help {\n  margin: 0;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.media-preview-box {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.15rem;\n  border: 1px dashed #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.media-preview-box__thumb {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 4rem;\n  min-width: 4.5rem;\n  max-width: 12rem;\n  padding: 0.5rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.75rem;\n  background: #ffffff;\n}\n.media-preview-box__thumb img {\n  max-height: 3rem;\n  max-width: 10.5rem;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.media-preview-box__meta {\n  flex: 1;\n  min-width: 10rem;\n}\n.media-preview-box__meta strong {\n  display: block;\n  color: #1c1917;\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n.media-preview-box__meta small {\n  display: block;\n  margin-top: 0.15rem;\n  color: #78716c;\n  font-size: 0.75rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 20rem;\n}\n.screening-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.75rem;\n}\n.screening-option {\n  display: grid;\n  grid-template-columns: auto auto minmax(0, 1fr);\n  align-items: flex-start;\n  gap: 0.65rem;\n  min-height: 5rem;\n  padding: 0.9rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n}\n.screening-option > mat-icon {\n  margin-top: 0.2rem;\n  color: #78716c;\n}\n.screening-option > span {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.screening-option strong {\n  color: #292524;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.screening-option small {\n  color: #78716c;\n  font-size: 0.66rem;\n  line-height: 1.4;\n}\n.criminal-check-catalog {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1rem;\n  padding: 1rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.criminal-check-catalog__intro {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 1.5rem;\n  padding: 0.15rem 0.2rem 0.25rem;\n}\n.criminal-check-catalog__intro > div {\n  flex: 0 0 auto;\n}\n.criminal-check-catalog__intro span {\n  color: #2563eb;\n  font-size: 0.64rem;\n  font-weight: 750;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.criminal-check-catalog__intro h4 {\n  margin: 0.18rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 700;\n  letter-spacing: -0.015em;\n}\n.criminal-check-catalog__intro p {\n  max-width: 31rem;\n  margin: 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.5;\n  text-align: right;\n}\n.check-scope {\n  padding: 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fff;\n}\n.check-scope--international {\n  position: relative;\n  margin-top: 0.35rem;\n  border-color: #dbeafe;\n  background: #f8fbff;\n}\n.check-scope__header {\n  display: grid;\n  grid-template-columns: minmax(10rem, 0.7fr) minmax(14rem, 1.3fr);\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 0.85rem;\n}\n.check-scope__header > div {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n}\n.check-scope__header h5 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.86rem;\n  font-weight: 700;\n}\n.check-scope__header p {\n  margin: 0;\n  color: #78716c;\n  font-size: 0.68rem;\n  line-height: 1.45;\n  text-align: right;\n}\n.check-scope__badge,\n.check-card__source {\n  display: inline-flex;\n  width: fit-content;\n  align-items: center;\n  border-radius: 999px;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.045em;\n  text-transform: uppercase;\n}\n.check-scope__badge {\n  padding: 0.25rem 0.48rem;\n  background: #e7e5e4;\n  color: #57534e;\n}\n.check-scope--international > .check-scope__badge {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  z-index: 1;\n  transform: translateY(-50%);\n  white-space: nowrap;\n  border: 1px solid #bfdbfe;\n  background: #f8fbff;\n  color: #1d4ed8;\n}\n.check-card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.65rem;\n}\n.check-card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  gap: 0.65rem;\n  min-height: 7rem;\n  padding: 0.8rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.78rem;\n  background: #fff;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    transform 160ms ease;\n}\n.check-card:hover {\n  border-color: #a8a29e;\n  box-shadow: 0 5px 16px rgba(28, 25, 23, 0.06);\n  transform: translateY(-1px);\n}\n.check-card--selected {\n  border-color: #93c5fd;\n  box-shadow: inset 0 0 0 1px #bfdbfe;\n}\n.check-card__copy {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.3rem;\n}\n.check-card__copy strong {\n  color: #292524;\n  font-size: 0.76rem;\n  font-weight: 700;\n}\n.check-card__copy small {\n  color: #78716c;\n  font-size: 0.65rem;\n  line-height: 1.45;\n}\n.check-card__source {\n  margin-top: auto;\n  padding: 0.22rem 0.43rem;\n  background: #eff6ff;\n  color: #1d4ed8;\n}\nbutton.check-card__source {\n  border: 0;\n  font-family: inherit;\n  line-height: 1.2;\n  cursor: pointer;\n}\nbutton.check-card__source:hover,\nbutton.check-card__source:focus-visible {\n  background: #dbeafe;\n  outline: 2px solid #93c5fd;\n  outline-offset: 2px;\n}\n.check-scope__empty {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem;\n  border-radius: 0.65rem;\n  background: #f5f5f4;\n  color: #78716c;\n  font-size: 0.7rem;\n}\n.check-scope__empty mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.field-error {\n  margin: 0;\n  color: #dc2626;\n  font-size: 0.72rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .kyb-intro {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n:host-context(.dark) .kyb-intro h2 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-intro__icon {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #34d399;\n}\n:host-context(.dark) .kyb-stage:not(:last-child)::before {\n  background: #334155;\n}\n:host-context(.dark) .kyb-stage__marker {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .kyb-panel__header h3 {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-panel__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__eyebrow {\n  color: #94a3b8;\n}\n:host-context(.dark) .kyb-panel__status {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n:host-context(.dark) .char-counter {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter--warning {\n  color: #fbbf24;\n}\n:host-context(.dark) .char-counter--danger {\n  color: #fca5a5;\n}\n:host-context(.dark) .info-note {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n:host-context(.dark) .info-note mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .info-note ::ng-deep strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .countries-box {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .countries-box__label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .world-pill-btn {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n:host-context(.dark) .world-pill-btn:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n:host-context(.dark) .world-pill-btn:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .country-chip {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .country-chip__remove {\n  color: #94a3b8;\n}\n:host-context(.dark) .country-chip__remove:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .country-chip__remove:focus-visible {\n  outline-color: #60a5fa;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle {\n  border-color: #334155 !important;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle:hover {\n  border-color: #475569 !important;\n  background: #1e293b;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked {\n  border-color: #e2e8f0 !important;\n  background: #1e293b !important;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option strong {\n  color: #ffffff;\n}\n:host-context(.dark) .requirement-options ::ng-deep .mat-button-toggle-checked .requirement-option small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .requirement-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .requirement-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .choice-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .choice-card:hover {\n  border-color: #475569;\n  background: #1e293b;\n}\n:host-context(.dark) .choice-card--active {\n  border-color: #e2e8f0;\n  background: #1e293b;\n  box-shadow: inset 0 0 0 1px #e2e8f0;\n}\n:host-context(.dark) .choice-card--active strong {\n  color: #ffffff;\n}\n:host-context(.dark) .choice-card--active small {\n  color: #cbd5e1;\n}\n:host-context(.dark) .choice-card strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .choice-card small {\n  color: #94a3b8;\n}\n:host-context(.dark) .setting-row {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .setting-row strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .setting-row p {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .threshold-card__value strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .threshold-card__value span {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__bounds {\n  color: #94a3b8;\n}\n:host-context(.dark) .threshold-card__help {\n  color: #cbd5e1;\n}\n:host-context(.dark) .media-preview-box {\n  border-color: #475569;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button {\n  border-color: rgba(248, 113, 113, 0.45) !important;\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mdc-button__label,\n:host-context(.dark) .media-preview-box ::ng-deep button[color=warn].mat-mdc-outlined-button .mat-icon {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .media-preview-box__thumb {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .media-preview-box__meta strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .media-preview-box__meta small {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .screening-option > mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .screening-option strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .screening-option small {\n  color: #94a3b8;\n}\n:host-context(.dark) .criminal-check-catalog {\n  border-color: #334155;\n  background: rgba(15, 23, 42, 0.7);\n}\n:host-context(.dark) .criminal-check-catalog__intro span {\n  color: #60a5fa;\n}\n:host-context(.dark) .criminal-check-catalog__intro h4 {\n  color: #f8fafc;\n}\n:host-context(.dark) .criminal-check-catalog__intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope {\n  border-color: #334155;\n  background: #1e293b;\n}\n:host-context(.dark) .check-scope--international {\n  border-color: #1e40af;\n  background: rgba(15, 23, 42, 0.85);\n}\n:host-context(.dark) .check-scope__header h5 {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-scope__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-scope__badge {\n  background: #334155;\n  color: #e2e8f0;\n}\n:host-context(.dark) .check-scope--international > .check-scope__badge {\n  border-color: #2563eb;\n  background: #0f172a;\n  color: #93c5fd;\n}\n:host-context(.dark) .check-card {\n  border-color: #334155;\n  background: #0f172a;\n}\n:host-context(.dark) .check-card:hover {\n  border-color: #64748b;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .check-card--selected {\n  border-color: #60a5fa;\n  box-shadow: inset 0 0 0 1px #3b82f6;\n}\n:host-context(.dark) .check-card__copy strong {\n  color: #f8fafc;\n}\n:host-context(.dark) .check-card__copy small {\n  color: #94a3b8;\n}\n:host-context(.dark) .check-card__source {\n  background: #1e3a8a;\n  color: #dbeafe;\n}\n:host-context(.dark) button.check-card__source:hover,\n:host-context(.dark) button.check-card__source:focus-visible {\n  background: #1d4ed8;\n  outline-color: #93c5fd;\n}\n:host-context(.dark) .check-scope__empty {\n  border: 1px solid #334155;\n  background: #0f172a;\n  color: #94a3b8;\n}\n:host-context(.dark) .field-error {\n  color: #fca5a5;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline {\n  --fuse-primary: #60a5fa;\n  --fuse-warn: #f87171;\n  --mdc-outlined-text-field-input-text-color: #f8fafc;\n  --mdc-outlined-text-field-input-text-placeholder-color: #94a3b8;\n  --mdc-outlined-text-field-label-text-color: #cbd5e1;\n  --mdc-outlined-text-field-hover-label-text-color: #f8fafc;\n  --mdc-outlined-text-field-focus-label-text-color: #60a5fa;\n  --mdc-outlined-text-field-focus-outline-color: #60a5fa;\n  --mdc-outlined-text-field-caret-color: #60a5fa;\n  --mdc-outlined-text-field-disabled-input-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-disabled-label-text-color: rgba(148, 163, 184, 0.65);\n  --mdc-outlined-text-field-error-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-focus-label-text-color: #fca5a5;\n  --mdc-outlined-text-field-error-hover-label-text-color: #fecaca;\n  --mdc-outlined-text-field-error-outline-color: #f87171;\n  --mdc-outlined-text-field-error-focus-outline-color: #f87171;\n  --mdc-outlined-text-field-error-hover-outline-color: #fca5a5;\n  --mdc-outlined-text-field-error-caret-color: #f87171;\n  --mdc-outlined-text-field-error-supporting-text-color: #fca5a5;\n  --mat-select-enabled-trigger-text-color: #f8fafc;\n  --mat-select-placeholder-text-color: #94a3b8;\n  --mat-select-enabled-arrow-color: #cbd5e1;\n  --mat-select-focused-arrow-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(2, 6, 23, 0.55);\n  border-radius: 6px;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #64748b !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline:not(.mat-focused):not(.mat-form-field-invalid):hover .mdc-notched-outline__trailing {\n  border-color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-notched-outline__trailing {\n  border-color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-focused:not(.mat-form-field-invalid) .mdc-floating-label {\n  color: #60a5fa !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__leading,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__notch,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-notched-outline__trailing {\n  border-color: #f87171 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline.mat-form-field-invalid .mdc-floating-label {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mdc-floating-label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element {\n  color: #f8fafc;\n  caret-color: #60a5fa;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element::placeholder,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element::placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline input.mat-mdc-input-element:-webkit-autofill:active,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:hover,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:focus,\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline textarea.mat-mdc-input-element:-webkit-autofill:active {\n  -webkit-text-fill-color: #f8fafc !important;\n  -webkit-box-shadow: 0 0 0 1000px #081021 inset !important;\n  box-shadow: 0 0 0 1000px #081021 inset !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-value-text {\n  color: #f8fafc;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-placeholder {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-select-arrow {\n  color: #cbd5e1 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-hint {\n  color: #94a3b8 !important;\n}\n:host-context(.dark) .kyb-journey ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-form-field-error {\n  color: #fca5a5 !important;\n}\n:host-context(.dark) .countries-box ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n@media (max-width: 768px) {\n  .kyb-stage {\n    grid-template-columns: 1fr;\n  }\n  .kyb-stage::before {\n    display: none;\n  }\n  .kyb-stage__marker {\n    display: none;\n  }\n  .kyb-panel__header,\n  .setting-row {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid,\n  .field-grid--three,\n  .requirement-options,\n  .choice-grid,\n  .screening-options,\n  .check-card-grid,\n  .check-scope__header {\n    grid-template-columns: 1fr;\n  }\n  .criminal-check-catalog__intro {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n  .criminal-check-catalog__intro p {\n    text-align: left;\n  }\n  .check-scope__header p {\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=_kyb-journey.css.map */\n'] }]
  }], () => [{ type: BusinessSetupService }, { type: TranslocoService }, { type: ChangeDetectorRef }], { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessUserInterfaceComponent, { className: "BusinessUserInterfaceComponent", filePath: "src/app/modules/smart-business/projects/setup/steps/user-interface/business-user-interface.component.ts", lineNumber: 58 });
})();

// src/app/modules/smart-business/projects/setup/business-setup-host.component.ts
function BusinessSetupHostComponent_ng_container_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 18);
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "mat-spinner", 25);
    \u0275\u0275elementEnd();
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "business-basic-setup", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("form", ctx_r1.form);
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "company-intake", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("form", ctx_r1.form);
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "corporate-docs", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("form", ctx_r1.form);
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "representatives-policy", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("form", ctx_r1.form);
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "business-integrations", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("form", ctx_r1.form);
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "business-user-interface", 27);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("form", ctx_r1.form);
  }
}
function BusinessSetupHostComponent_ng_container_0_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 26);
    \u0275\u0275template(2, BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_2_Template, 1, 1, "business-basic-setup", 27)(3, BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_3_Template, 1, 1, "company-intake", 27)(4, BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_4_Template, 1, 1, "corporate-docs", 27)(5, BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_5_Template, 1, 1, "representatives-policy", 27)(6, BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_6_Template, 1, 1, "business-integrations", 27)(7, BusinessSetupHostComponent_ng_container_0_Conditional_37_Case_7_Template, 1, 1, "business-user-interface", 27);
    \u0275\u0275elementStart(8, "div", 28)(9, "button", 29);
    \u0275\u0275listener("click", function BusinessSetupHostComponent_ng_container_0_Conditional_37_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.previousStep());
    });
    \u0275\u0275elementStart(10, "mat-icon", 19);
    \u0275\u0275text(11, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 30);
    \u0275\u0275listener("click", function BusinessSetupHostComponent_ng_container_0_Conditional_37_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-icon", 31);
    \u0275\u0275text(17, "arrow_forward");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(18, "div", 32)(19, "div", 33);
    \u0275\u0275element(20, "business-preview", 34);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_3_0 = ctx_r1.stepIndex) === 0 ? 2 : tmp_3_0 === 1 ? 3 : tmp_3_0 === 2 ? 4 : tmp_3_0 === 3 ? 5 : tmp_3_0 === 4 ? 6 : tmp_3_0 === 5 ? 7 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ctx_r1.stepIndex === 0 ? t_r4("smartBusiness.common.cancel") : t_r4("smartBusiness.common.previousStep"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.stepIndex === 5 ? t_r4("smartBusiness.common.finishAndSave") : t_r4("smartBusiness.common.nextStep"));
    \u0275\u0275advance(5);
    \u0275\u0275property("form", ctx_r1.form)("activeStepIndex", ctx_r1.stepIndex);
  }
}
function BusinessSetupHostComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "div", 4)(5, "a", 5);
    \u0275\u0275text(6, " SmartBusiness ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 6);
    \u0275\u0275text(8, "chevron_right");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 7);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 8)(12, "div", 9)(13, "button", 10);
    \u0275\u0275listener("click", function BusinessSetupHostComponent_ng_container_0_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.returnToProjects());
    });
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div")(17, "h1", 11);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 12);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 13)(22, "button", 14);
    \u0275\u0275listener("click", function BusinessSetupHostComponent_ng_container_0_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fillDevSample());
    });
    \u0275\u0275elementStart(23, "mat-icon", 15);
    \u0275\u0275text(24, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 16);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 17);
    \u0275\u0275listener("click", function BusinessSetupHostComponent_ng_container_0_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveProject());
    });
    \u0275\u0275template(28, BusinessSetupHostComponent_ng_container_0_Conditional_28_Template, 1, 0, "mat-spinner", 18);
    \u0275\u0275elementStart(29, "mat-icon", 19);
    \u0275\u0275text(30, "save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 16);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(33, "business-breadcrumbs", 20);
    \u0275\u0275listener("stepSelected", function BusinessSetupHostComponent_ng_container_0_Template_business_breadcrumbs_stepSelected_33_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goToStep($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "main", 21)(35, "div", 22);
    \u0275\u0275template(36, BusinessSetupHostComponent_ng_container_0_Conditional_36_Template, 2, 0, "div", 23)(37, BusinessSetupHostComponent_ng_container_0_Conditional_37_Template, 21, 5, "div", 24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ctx_r1.projectId === "new" ? t_r4("smartBusiness.setup.newProjectBreadcrumb") : (ctx_r1.project == null ? null : ctx_r1.project.name) || ctx_r1.projectId, " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", ctx_r1.projectId === "new" ? t_r4("smartBusiness.setup.wizardTitle") : ctx_r1.project == null ? null : ctx_r1.project.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartBusiness.setup.wizardSubtitle"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.common.fillDemoData"));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.saving() ? 28 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartBusiness.common.saveProject"));
    \u0275\u0275advance();
    \u0275\u0275property("currentStep", ctx_r1.stepIndex)("maxVisitedStep", ctx_r1.maxVisitedStep);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.loading() ? 36 : 37);
  }
}
var BusinessSetupHostComponent = class _BusinessSetupHostComponent {
  constructor(route, router, fb, setup, cdr, snack, transloco) {
    this._transloco = null;
    this._destroy$ = new Subject();
    this.loading = signal(true);
    this.saving = signal(false);
    this.projectId = "new";
    this.stepIndex = 0;
    this.maxVisitedStep = 0;
    this.project = null;
    this._route = route || inject(ActivatedRoute, { optional: true });
    this._router = router || inject(Router, { optional: true });
    this._fb = fb || inject(FormBuilder, { optional: true }) || new FormBuilder();
    try {
      this._factory = inject(SetupFormFactory, { optional: true }) || new SetupFormFactory(this._fb);
    } catch {
      this._factory = new SetupFormFactory(this._fb);
    }
    this._setup = setup || inject(BusinessSetupService, { optional: true }) || new BusinessSetupService();
    try {
      this._cdr = cdr || inject(ChangeDetectorRef, { optional: true }) || { markForCheck: () => {
      } };
    } catch {
      this._cdr = cdr || { markForCheck: () => {
      } };
    }
    this._snack = snack || inject(MatSnackBar, { optional: true });
    try {
      this._transloco = transloco ?? inject(TranslocoService, { optional: true });
    } catch {
      this._transloco = transloco ?? null;
    }
  }
  ngOnInit() {
    this._initForm();
    this._initRouteSubscriptions();
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  static {
    this.COUNTRY_CODE_TO_NAME = {
      CO: "Colombia",
      MX: "Mexico",
      US: "United States",
      CL: "Chile",
      PE: "Peru",
      PA: "Panama",
      EC: "Ecuador",
      ES: "Spain",
      BR: "Brazil",
      AR: "Argentina",
      CA: "Canada",
      IN: "India",
      CN: "China",
      ID: "Indonesia"
    };
  }
  _normalizeCountry(val) {
    if (!val)
      return "Colombia";
    const upper = val.trim().toUpperCase();
    if (_BusinessSetupHostComponent.COUNTRY_CODE_TO_NAME[upper]) {
      return _BusinessSetupHostComponent.COUNTRY_CODE_TO_NAME[upper];
    }
    if (val.trim() === "M\xE9xico")
      return "Mexico";
    if (val.trim() === "Per\xFA")
      return "Peru";
    if (val.trim() === "Panam\xE1")
      return "Panama";
    if (val.trim() === "Espa\xF1a")
      return "Spain";
    if (val.trim() === "Brasil")
      return "Brazil";
    return val.trim();
  }
  _normalizeCountries(list) {
    if (!Array.isArray(list) || !list.length) {
      return ["Colombia", "Mexico", "United States", "Chile", "Peru"];
    }
    return Array.from(new Set(list.map((c) => this._normalizeCountry(String(c || ""))).filter(Boolean)));
  }
  _initRouteSubscriptions() {
    this._route.params.pipe(takeUntil(this._destroy$)).subscribe((params) => {
      this.projectId = params["projectId"] || "new";
      this._setup.projectId = this.projectId;
      const step = Number(params["step"]) || 0;
      this.stepIndex = Math.max(0, Math.min(5, step));
      this.maxVisitedStep = Math.max(this.maxVisitedStep, this.stepIndex);
      if (this.projectId !== "new" && (!this.project || this.project._id !== this.projectId)) {
        this._loadProject(this.projectId);
      } else {
        this.loading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  _initForm() {
    const defaultProj = this._setup.defaultProject;
    const defaultFlow = this._setup.defaultProjectFlow;
    const defaultBranding = this._setup.defaultBranding;
    this.form = this._fb.group({
      name: [defaultProj.name, [Validators.required, Validators.maxLength(80)]],
      target: ["business", [Validators.required]],
      status: ["draft"],
      allowedCountries: [defaultProj.allowedCountries, [Validators.required]],
      defaultLanguage: [defaultProj.defaultLanguage, [Validators.required]],
      contactEmail: [defaultProj.contactEmail, [Validators.required, Validators.email]],
      privacyUrl: [defaultProj.privacyUrl, [Validators.required]],
      termsAndConditionsUrl: [defaultProj.termsAndConditionsUrl, [Validators.required]],
      dataProtection: this._fb.group({
        name: [defaultProj.dataProtection.name, [Validators.required]],
        email: [defaultProj.dataProtection.email, [Validators.required, Validators.email]],
        address: [defaultProj.dataProtection.address, [Validators.required]],
        address2: [defaultProj.dataProtection.address2 || ""],
        city: [defaultProj.dataProtection.city, [Validators.required]],
        country: [defaultProj.dataProtection.country || "CO", [Validators.required]],
        postalCode: [defaultProj.dataProtection.postalCode || ""]
      }),
      branding: this._fb.group({
        backgroundColor: [defaultBranding.backgroundColor, [Validators.required]],
        buttonColor: [defaultBranding.buttonColor, [Validators.required]],
        buttonTextColor: [defaultBranding.buttonTextColor, [Validators.required]],
        image: [defaultBranding.image || ""],
        imageBackgroundColor: [defaultBranding.imageBackgroundColor || "#ffffff"],
        logo: [defaultBranding.logo || ""],
        textColor: [defaultBranding.textColor, [Validators.required]],
        titleColor: [defaultBranding.titleColor || ""]
      }),
      projectFlow: this._fb.group({
        target: ["business", [Validators.required]],
        type: ["onboarding", [Validators.required]],
        status: ["draft"],
        version: [3],
        onboardingSettings: this._fb.group({
          enrollmentClient: [defaultFlow.onboardingSettings?.enrollmentClient || "v2"],
          verifyStyle: [
            defaultFlow.onboardingSettings?.verifyStyle || "a",
            [Validators.required]
          ],
          flowOrder: [defaultFlow.onboardingSettings?.flowOrder || "consent_first"],
          requiresSignature: [defaultFlow.onboardingSettings?.requiresSignature || false]
        }),
        companyIntake: this._fb.group({
          countryCode: [defaultFlow.companyIntake?.countryCode || "CO"],
          collectCommercialName: [
            defaultFlow.companyIntake?.collectCommercialName ?? true
          ],
          collectAddress: [defaultFlow.companyIntake?.collectAddress ?? true],
          collectPhone: [defaultFlow.companyIntake?.collectPhone ?? true],
          phoneGateway: [defaultFlow.companyIntake?.phoneGateway || "both"],
          collectEmail: [defaultFlow.companyIntake?.collectEmail ?? true],
          emailGateway: [defaultFlow.companyIntake?.emailGateway || "mailgun"],
          allowedEntityTypes: [
            defaultFlow.companyIntake?.allowedEntityTypes || ["SAS", "SA", "LTDA"]
          ]
        }),
        corporateDocs: this._fb.group({
          attemptLimit: [
            defaultFlow.corporateDocs?.attemptLimit || 3,
            [Validators.required, Validators.min(1), Validators.max(5)]
          ],
          screening: [defaultFlow.corporateDocs?.screening ?? true],
          officialRegistryChecks: this._fb.group({
            dian: [defaultFlow.corporateDocs?.officialRegistryChecks.dian ?? true],
            rues: [defaultFlow.corporateDocs?.officialRegistryChecks.rues ?? true],
            sat: [defaultFlow.corporateDocs?.officialRegistryChecks.sat ?? false],
            sanctionsList: [
              defaultFlow.corporateDocs?.officialRegistryChecks.sanctionsList ?? true
            ]
          })
        }),
        business: this._fb.group({
          attemptLimit: [
            defaultFlow.corporateDocs?.attemptLimit || 3,
            [Validators.required, Validators.min(1), Validators.max(5)]
          ],
          criminalHistoryVerification: [true],
          criminalHistoryVerificationEndpoints: [[...KYB_DEFAULT_CHECK_ENDPOINTS]],
          informationVerification: [true],
          screening: [defaultFlow.corporateDocs?.screening ?? true],
          documentTypes: this._factory.createDocumentTypesFormArray(["Colombia", "Mexico", "United States"].map((country) => ({
            country,
            configurations: [
              {
                documentCategory: "business_document",
                active: true,
                documentTemplates: []
              },
              {
                documentCategory: "tax_document",
                active: true,
                documentTemplates: []
              },
              {
                documentCategory: "bank_document",
                active: true,
                documentTemplates: []
              },
              {
                documentCategory: "proof_of_address",
                active: false,
                documentTemplates: []
              }
            ]
          })), "business")
        }, { validators: SetupFormFactory.validators.documentsScreening() }),
        representativesPolicy: this._fb.group({
          minRepresentatives: [
            defaultFlow.representativesPolicy?.minRepresentatives || 1,
            [Validators.required, Validators.min(1)]
          ],
          maxRepresentatives: [
            defaultFlow.representativesPolicy?.maxRepresentatives || 5,
            [Validators.required, Validators.max(10)]
          ],
          uboOwnershipThreshold: [
            defaultFlow.representativesPolicy?.uboOwnershipThreshold || 25,
            [Validators.required, Validators.min(1), Validators.max(100)]
          ],
          requireLiveness: [defaultFlow.representativesPolicy?.requireLiveness ?? true],
          requireDocumentScan: [
            defaultFlow.representativesPolicy?.requireDocumentScan ?? true
          ],
          notificationChannel: [
            defaultFlow.representativesPolicy?.notificationChannel || "both"
          ],
          livenessMinScore: [
            defaultFlow.representativesPolicy?.livenessMinScore ?? 0.65,
            [Validators.required, Validators.min(0.52), Validators.max(0.9)]
          ],
          compareMinScore: [
            calibrateSliderCompareThreshold(defaultFlow.representativesPolicy?.compareMinScore),
            [Validators.required, Validators.min(0.6), Validators.max(0.95)]
          ]
        }),
        integrations: this._fb.group({
          redirectUrl: [defaultFlow.integrations?.redirectUrl || ""],
          webhook: [defaultFlow.integrations?.webhook || null],
          apiUrl: [defaultFlow.integrations?.apiUrl || ""],
          source: [defaultFlow.integrations?.source || "NONE"],
          strategy: [defaultFlow.integrations?.strategy || "none"]
        })
      })
    });
  }
  _loadProject(id) {
    this.loading.set(true);
    this._setup.requestProject(id).subscribe({
      next: (proj) => {
        this.project = proj;
        this._setup.project = proj;
        if (proj) {
          const flow = proj.projectFlows?.[0];
          const rawStyle = flow?.onboardingSettings?.verifyStyle || (typeof flow?.onboardingSettings?.style === "string" ? flow.onboardingSettings.style.replace(/^style_/i, "") : "") || "a";
          const activeStyleId = String(rawStyle).toLowerCase() || "a";
          const preset = typeof this._setup.getStyleById === "function" ? this._setup.getStyleById(activeStyleId) : null;
          const rawBrand = proj.branding || {};
          const normalizedBranding = {
            backgroundColor: rawBrand.backgroundColor || preset?.pageBg || rawBrand.bgColor || "#e8ebe6",
            buttonColor: rawBrand.buttonColor || preset?.buttonBg || "#9fe870",
            buttonTextColor: rawBrand.buttonTextColor || preset?.buttonText || rawBrand.buttonTxtColor || "#163300",
            image: rawBrand.image || rawBrand.rightImage || "",
            imageBackgroundColor: rawBrand.imageBackgroundColor || rawBrand.rightBackgroundColor || "#ffffff",
            logo: rawBrand.logo || "",
            textColor: rawBrand.textColor || preset?.ink || rawBrand.txtColor || "#0e0f0c",
            titleColor: rawBrand.titleColor || preset?.ink || "#0e0f0c"
          };
          this.form.patchValue(__spreadProps(__spreadValues({}, proj), {
            allowedCountries: this._normalizeCountries(proj.allowedCountries),
            dataProtection: __spreadProps(__spreadValues({}, proj.dataProtection || {}), {
              country: this._normalizeCountry(proj.dataProtection?.country || "Colombia")
            }),
            branding: normalizedBranding
          }));
          if (flow) {
            const rawRepsPolicy = flow.representativesPolicy || {};
            this.form.get("projectFlow")?.patchValue(__spreadProps(__spreadValues({}, flow), {
              representativesPolicy: __spreadProps(__spreadValues({}, rawRepsPolicy), {
                livenessMinScore: rawRepsPolicy.livenessMinScore ?? 0.65,
                compareMinScore: calibrateSliderCompareThreshold(rawRepsPolicy.compareMinScore)
              }),
              onboardingSettings: __spreadProps(__spreadValues({}, flow.onboardingSettings || {}), {
                enrollmentClient: "v2",
                verifyStyle: activeStyleId
              })
            }));
            const bizGroup = this.form.get("projectFlow.business");
            const savedEndpoints = bizGroup?.get("criminalHistoryVerificationEndpoints")?.value;
            if (bizGroup && (!Array.isArray(savedEndpoints) || savedEndpoints.length === 0) && !flow.business?.criminalHistoryVerificationEndpoints?.length) {
              bizGroup.patchValue({
                criminalHistoryVerificationEndpoints: legacyRegistryChecksToEndpoints(flow.corporateDocs?.officialRegistryChecks),
                criminalHistoryVerification: true,
                informationVerification: true,
                screening: flow.corporateDocs?.screening ?? true,
                attemptLimit: flow.corporateDocs?.attemptLimit ?? flow.business?.attemptLimit ?? 3
              });
            }
            const bizDocTypesCtrl = this.form.get("projectFlow.business.documentTypes");
            if (bizDocTypesCtrl) {
              const incomingDocTypes = Array.isArray(flow.business?.documentTypes) && flow.business.documentTypes.length > 0 ? flow.business.documentTypes : this._normalizeCountries(proj.allowedCountries).map((country) => ({
                country,
                configurations: [
                  {
                    documentCategory: "business_document",
                    active: true,
                    documentTemplates: []
                  },
                  {
                    documentCategory: "tax_document",
                    active: true,
                    documentTemplates: []
                  },
                  {
                    documentCategory: "bank_document",
                    active: true,
                    documentTemplates: []
                  },
                  {
                    documentCategory: "proof_of_address",
                    active: false,
                    documentTemplates: []
                  }
                ]
              }));
              bizDocTypesCtrl.clear();
              for (const dt of incomingDocTypes) {
                bizDocTypesCtrl.push(this._factory.createDocumentTypeFormGroup({
                  country: this._normalizeCountry(dt.country || "Colombia"),
                  configurations: dt.configurations
                }, "business"));
              }
            }
          }
          if (activeStyleId && activeStyleId !== "a") {
            const isDefaultA = !rawBrand?.buttonColor || rawBrand.buttonColor === "#9fe870" || rawBrand.buttonColor === "#059669" || rawBrand.buttonColor === "#14AE5C";
            if (isDefaultA) {
              const brandingGroup = this.form.get("branding");
              this._setup.applyStylePreset(activeStyleId, brandingGroup);
            }
          }
        }
        this.loading.set(false);
        this._cdr.markForCheck();
      },
      error: () => {
        this._snack.open(this._transloco?.translate("smartBusiness.setup.loadError") || "Failed to load SmartBusiness project", "OK", { duration: 3e3 });
        this.loading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  fillDevSample() {
    this.form.patchValue({
      name: "Verifik B2B Corporate Onboarding 2026",
      allowedCountries: ["Colombia", "Mexico", "United States", "Chile"],
      contactEmail: "compliance@verifik.co",
      defaultLanguage: "es",
      privacyUrl: "https://verifik.co/privacy",
      termsAndConditionsUrl: "https://verifik.co/terms",
      dataProtection: {
        name: "Verifik Data Protection Officer",
        email: "dpo@verifik.co",
        address: "Carrera 7 # 116-50 Piso 8",
        city: "Bogot\xE1",
        country: "Colombia",
        postalCode: "110111"
      },
      projectFlow: {
        integrations: {
          redirectUrl: "https://yourcompany.com/onboarding/completed",
          webhook: "https://api.yourcompany.com/webhooks/kyb-complete"
        }
      }
    });
    this.form.markAsDirty();
    this._snack.open(this._transloco?.translate("smartBusiness.setup.demoLoaded") || "Sample KYB values loaded successfully", "OK", { duration: 2500 });
    this._cdr.markForCheck();
  }
  goToStep(index) {
    this.stepIndex = index;
    const targetRoute = this.projectId === "new" ? ["/smart-business/projects", "new", "setup", index] : ["/smart-business/projects", this.projectId, "setup", index];
    void this._router.navigate(targetRoute);
  }
  nextStep() {
    if (this.stepIndex < 5) {
      this.goToStep(this.stepIndex + 1);
    } else {
      this.saveProject();
    }
  }
  previousStep() {
    if (this.stepIndex > 0) {
      this.goToStep(this.stepIndex - 1);
    } else {
      this.returnToProjects();
    }
  }
  returnToProjects() {
    void this._router.navigate(["/smart-business/projects"]);
  }
  saveProject() {
    this.saving.set(true);
    const rawValue = this.form.getRawValue();
    const isFinalOrActive = this.project?.status === "active" || this.stepIndex === 5;
    const resolvedStatus = isFinalOrActive ? "active" : rawValue.status || "draft";
    const computedLastStep = this.stepIndex === 5 ? 6 : Math.max(this.stepIndex + 1, this.maxVisitedStep + 1, Number(this.project?.lastStep || 0));
    const rawBizDocTypes = Array.isArray(rawValue.projectFlow?.business?.documentTypes) ? rawValue.projectFlow.business.documentTypes : [];
    const sanitizedBizDocTypes = rawBizDocTypes.filter((dt) => dt && dt.country).map((dt) => ({
      country: this._normalizeCountry(dt.country),
      configurations: (dt.configurations || []).map((cfg) => {
        const validTemplates = (cfg.documentTemplates || []).map((t) => ({
          promptTemplate: t?.promptTemplate && typeof t.promptTemplate === "object" ? t.promptTemplate._id : t?.promptTemplate || null,
          required: t?.required === "mandatory" ? "mandatory" : "optional"
        })).filter((t) => Boolean(t.promptTemplate));
        return {
          active: Boolean(cfg.active && validTemplates.length > 0),
          documentCategory: cfg.documentCategory,
          documentTemplates: validTemplates
        };
      })
    }));
    const docTypeCountries = sanitizedBizDocTypes.map((dt) => dt.country).filter((c) => Boolean(c) && c !== "World");
    const mergedCountries = docTypeCountries.length > 0 ? Array.from(/* @__PURE__ */ new Set([
      ...docTypeCountries,
      ...this._normalizeCountries(rawValue.allowedCountries)
    ])) : this._normalizeCountries(rawValue.allowedCountries);
    const bizEndpoints = Array.isArray(rawValue.projectFlow?.business?.criminalHistoryVerificationEndpoints) ? rawValue.projectFlow.business.criminalHistoryVerificationEndpoints : [];
    const projectFlowPayload = __spreadProps(__spreadValues({}, rawValue.projectFlow || {}), {
      target: "business",
      type: "onboarding",
      status: resolvedStatus,
      version: 3,
      business: {
        attemptLimit: Number(rawValue.projectFlow?.business?.attemptLimit || rawValue.projectFlow?.corporateDocs?.attemptLimit || 3),
        criminalHistoryVerification: Boolean(rawValue.projectFlow?.business?.criminalHistoryVerification ?? true),
        criminalHistoryVerificationEndpoints: bizEndpoints,
        informationVerification: Boolean(rawValue.projectFlow?.business?.informationVerification ?? true),
        screening: Boolean(rawValue.projectFlow?.business?.screening ?? true),
        documentTypes: sanitizedBizDocTypes
      },
      corporateDocs: __spreadProps(__spreadValues({}, rawValue.projectFlow?.corporateDocs || {}), {
        attemptLimit: Number(rawValue.projectFlow?.business?.attemptLimit || 3),
        screening: Boolean(rawValue.projectFlow?.business?.screening ?? true),
        officialRegistryChecks: endpointsToLegacyRegistryChecks(bizEndpoints)
      }),
      onboardingSettings: __spreadProps(__spreadValues({}, rawValue.projectFlow?.onboardingSettings || {}), {
        enrollmentClient: "v2",
        verifyStyle: rawValue.projectFlow?.onboardingSettings?.verifyStyle || "a"
      })
    });
    const payload = __spreadProps(__spreadValues({}, rawValue), {
      target: "business",
      status: resolvedStatus,
      version: 3,
      projectFlowType: "onboarding",
      allowedCountries: mergedCountries,
      dataProtection: __spreadProps(__spreadValues({}, rawValue.dataProtection || {}), {
        country: this._normalizeCountry(rawValue.dataProtection?.country || "Colombia"),
        postalCode: rawValue.dataProtection?.postalCode || "110111"
      }),
      projectFlow: projectFlowPayload,
      currentStep: this.stepIndex === 5 ? 6 : this.stepIndex + 1,
      lastStep: computedLastStep
    });
    const existingFlowId = this.project?.projectFlows?.[0]?._id;
    this._setup.projectId = this.projectId;
    this._setup.saveProject(payload, this.projectId, existingFlowId).subscribe({
      next: (res) => {
        this.saving.set(false);
        this._snack.open(this._transloco?.translate("smartBusiness.setup.savedSuccess") || "SmartBusiness project saved successfully", "OK", { duration: 3e3 });
        const savedId = res?.data?._id || this.projectId;
        if (savedId && savedId !== "new") {
          void this._router.navigate(["/smart-business/projects", savedId]);
        } else {
          this.returnToProjects();
        }
      },
      error: () => {
        this.saving.set(false);
        this._snack.open(this._transloco?.translate("smartBusiness.setup.savedSandbox") || "SmartBusiness project saved in local sandbox mode", "OK", { duration: 3e3 });
        this.returnToProjects();
      }
    });
  }
  static {
    this.\u0275fac = function BusinessSetupHostComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessSetupHostComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(BusinessSetupService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(MatSnackBar), \u0275\u0275directiveInject(TranslocoService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessSetupHostComponent, selectors: [["business-setup-host"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-stone-50", "dark:bg-gray-950"], [1, "border-b", "border-stone-200/90", "bg-white/95", "px-5", "py-5", "backdrop-blur-sm", "dark:border-gray-800", "dark:bg-gray-900/90", "md:px-8"], [1, "mx-auto", "flex", "w-full", "max-w-7xl", "flex-col", "gap-4"], [1, "flex", "items-center", "text-xs", "font-medium", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/smart-business/projects", 1, "cursor-pointer", "text-stone-700", "hover:underline", "dark:text-stone-300"], [1, "icon-size-4", "mx-2", "text-stone-400", "dark:text-stone-500"], [1, "text-stone-900", "font-semibold", "dark:text-white"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], [1, "flex", "items-center", "gap-3"], ["mat-icon-button", "", 1, "shrink-0", "text-stone-600", "dark:text-stone-300", 3, "click"], [1, "text-xl", "font-bold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-2xl"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-center", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "border-stone-300", "dark:border-gray-700", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], [1, "icon-size-4", "mr-1", "text-emerald-600", "dark:text-emerald-400"], [1, "text-xs"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", "bg-emerald-600", "text-white", "hover:bg-emerald-700", "disabled:opacity-60", 3, "click", "disabled"], ["diameter", "16", 1, "mr-2", "inline-block"], [1, "icon-size-4", "mr-1"], [3, "stepSelected", "currentStep", "maxVisitedStep"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-6", "md:px-8"], [1, "mx-auto", "w-full", "max-w-7xl"], [1, "flex", "flex-1", "items-center", "justify-center", "py-24"], [1, "grid", "grid-cols-1", "gap-6", "lg:grid-cols-12"], ["diameter", "40"], [1, "flex", "flex-col", "gap-6", "lg:col-span-7"], [3, "form"], [1, "flex", "items-center", "justify-between", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-4", "dark:border-gray-800", "dark:bg-gray-900"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", "dark:border-gray-700", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "rounded-xl", "bg-emerald-600", "text-white", "hover:bg-emerald-700", "min-w-32", "disabled:opacity-60", 3, "click"], [1, "icon-size-4", "ml-1"], [1, "lg:col-span-5"], [1, "sticky", "top-6"], [3, "form", "activeStepIndex"]], template: function BusinessSetupHostComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, BusinessSetupHostComponent_ng_container_0_Template, 38, 10, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      TranslocoModule,
      TranslocoDirective,
      BusinessBreadcrumbsComponent,
      BusinessBasicSetupComponent,
      CompanyIntakeComponent,
      CorporateDocsComponent,
      RepresentativesPolicyComponent,
      BusinessIntegrationsComponent,
      BusinessUserInterfaceComponent,
      BusinessPreviewComponent
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=business-setup-host.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessSetupHostComponent, [{
    type: Component,
    args: [{ selector: "business-setup-host", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      RouterModule,
      MatButtonModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      TranslocoModule,
      BusinessBreadcrumbsComponent,
      BusinessBasicSetupComponent,
      CompanyIntakeComponent,
      CorporateDocsComponent,
      RepresentativesPolicyComponent,
      BusinessIntegrationsComponent,
      BusinessUserInterfaceComponent,
      BusinessPreviewComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
<div class="flex min-h-screen min-w-0 flex-auto flex-col bg-stone-50 dark:bg-gray-950">
    <!-- Top Header -->
    <header class="border-b border-stone-200/90 bg-white/95 px-5 py-5 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/90 md:px-8">
        <div class="mx-auto flex w-full max-w-7xl flex-col gap-4">
            <!-- Breadcrumbs Link Path -->
            <div class="flex items-center text-xs font-medium text-stone-500 dark:text-stone-400">
                <a routerLink="/smart-business/projects" class="cursor-pointer text-stone-700 hover:underline dark:text-stone-300">
                    SmartBusiness
                </a>
                <mat-icon class="icon-size-4 mx-2 text-stone-400 dark:text-stone-500">chevron_right</mat-icon>
                <span class="text-stone-900 font-semibold dark:text-white">
                    {{ projectId === 'new' ? t('smartBusiness.setup.newProjectBreadcrumb') : (project?.name || projectId) }}
                </span>
            </div>

            <!-- Title & Action Bar -->
            <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                    <button mat-icon-button (click)="returnToProjects()" class="shrink-0 text-stone-600 dark:text-stone-300">
                        <mat-icon>arrow_back</mat-icon>
                    </button>
                    <div>
                        <h1 class="text-xl font-bold tracking-tight text-stone-900 dark:text-white md:text-2xl">
                            {{ projectId === 'new' ? t('smartBusiness.setup.wizardTitle') : project?.name }}
                        </h1>
                        <p class="text-xs text-stone-500 dark:text-stone-400">
                            {{ t('smartBusiness.setup.wizardSubtitle') }}
                        </p>
                    </div>
                </div>

                <div class="flex items-center gap-2">
                    <button
                        mat-stroked-button
                        type="button"
                        (click)="fillDevSample()"
                        class="rounded-xl border-stone-300 dark:border-gray-700 dark:text-stone-200 dark:hover:bg-gray-800"
                    >
                        <mat-icon class="icon-size-4 mr-1 text-emerald-600 dark:text-emerald-400">bolt</mat-icon>
                        <span class="text-xs">{{ t('smartBusiness.common.fillDemoData') }}</span>
                    </button>

                    <button
                        mat-flat-button
                        color="primary"
                        type="button"
                        (click)="saveProject()"
                        [disabled]="saving()"
                        class="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
                    >
                        @if (saving()) {
                            <mat-spinner diameter="16" class="mr-2 inline-block"></mat-spinner>
                        }
                        <mat-icon class="icon-size-4 mr-1">save</mat-icon>
                        <span class="text-xs">{{ t('smartBusiness.common.saveProject') }}</span>
                    </button>
                </div>
            </div>

            <!-- Wizard Step Breadcrumbs -->
            <business-breadcrumbs
                [currentStep]="stepIndex"
                [maxVisitedStep]="maxVisitedStep"
                (stepSelected)="goToStep($event)"
            ></business-breadcrumbs>
        </div>
    </header>

    <!-- Main Content Area with Split Layout for Live Preview -->
    <main class="flex flex-auto flex-col px-5 py-6 md:px-8">
        <div class="mx-auto w-full max-w-7xl">
            @if (loading()) {
                <div class="flex flex-1 items-center justify-center py-24">
                    <mat-spinner diameter="40"></mat-spinner>
                </div>
            } @else {
                <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <!-- Left Column: Current Wizard Step Component (7 cols) -->
                    <div class="flex flex-col gap-6 lg:col-span-7">
                        @switch (stepIndex) {
                            @case (0) {
                                <business-basic-setup [form]="form"></business-basic-setup>
                            }
                            @case (1) {
                                <company-intake [form]="form"></company-intake>
                            }
                            @case (2) {
                                <corporate-docs [form]="form"></corporate-docs>
                            }
                            @case (3) {
                                <representatives-policy [form]="form"></representatives-policy>
                            }
                            @case (4) {
                                <business-integrations [form]="form"></business-integrations>
                            }
                            @case (5) {
                                <business-user-interface [form]="form"></business-user-interface>
                            }
                        }

                        <!-- Step Navigation Actions Bar -->
                        <div class="flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                            <button
                                mat-stroked-button
                                type="button"
                                (click)="previousStep()"
                                class="rounded-xl dark:border-gray-700 dark:text-stone-200 dark:hover:bg-gray-800"
                            >
                                <mat-icon class="icon-size-4 mr-1">arrow_back</mat-icon>
                                {{ stepIndex === 0 ? t('smartBusiness.common.cancel') : t('smartBusiness.common.previousStep') }}
                            </button>

                            <button
                                mat-flat-button
                                color="primary"
                                type="button"
                                (click)="nextStep()"
                                class="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 min-w-32 disabled:opacity-60"
                            >
                                <span>{{ stepIndex === 5 ? t('smartBusiness.common.finishAndSave') : t('smartBusiness.common.nextStep') }}</span>
                                <mat-icon class="icon-size-4 ml-1">arrow_forward</mat-icon>
                            </button>
                        </div>
                    </div>

                    <!-- Right Column: Interactive Live Preview (5 cols) -->
                    <div class="lg:col-span-5">
                        <div class="sticky top-6">
                            <business-preview [form]="form" [activeStepIndex]="stepIndex"></business-preview>
                        </div>
                    </div>
                </div>
            }
        </div>
    </main>
</div>
</ng-container>
`, styles: ["/* src/app/modules/smart-business/projects/setup/business-setup-host.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=business-setup-host.component.css.map */\n"] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: FormBuilder }, { type: BusinessSetupService }, { type: ChangeDetectorRef }, { type: MatSnackBar }, { type: TranslocoService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessSetupHostComponent, { className: "BusinessSetupHostComponent", filePath: "src/app/modules/smart-business/projects/setup/business-setup-host.component.ts", lineNumber: 62 });
})();
export {
  BusinessSetupHostComponent
};
//# sourceMappingURL=chunk-VIUNPW3D.js.map
