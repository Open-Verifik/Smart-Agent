import {
  criminalCheckDocsUrl,
  getCriminalCheckEndpointDetail
} from "./chunk-C4CSWF75.js";
import {
  DocumentTypePreviewDialogComponent
} from "./chunk-F77XP5HV.js";
import {
  DEFAULT_ENROLL_LOOKUP_DISCOUNT_PERCENT,
  discountedOveragePrice
} from "./chunk-2VZFS2JK.js";
import {
  calibrateSliderCompareThreshold
} from "./chunk-X2HAE4SE.js";
import {
  FuseHighlightService
} from "./chunk-VEEXJ547.js";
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
import {
  MatOption
} from "./chunk-WF4LQYBZ.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatPrefix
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
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef
} from "./chunk-Q6MQA5OI.js";
import {
  MatAnchor,
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-MRSOK62J.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControl,
  FormControlDirective,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators
} from "./chunk-2WYJ6R7E.js";
import {
  TranslocoDirective,
  TranslocoModule,
  TranslocoService,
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
  CurrencyPipe,
  DestroyRef,
  DomSanitizer,
  EMPTY,
  ElementRef,
  HttpClient,
  Injectable,
  Input,
  NgClass,
  SecurityContext,
  catchError,
  computed,
  expand,
  inject,
  map,
  reduce,
  setClassMetadata,
  signal,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-ZLFIHVQ6.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/setup/setup.service.ts
var SetupService = class _SetupService {
  constructor() {
    this._http = inject(HttpClient);
    this._projectId$ = new BehaviorSubject("new");
    this._project$ = new BehaviorSubject(null);
    this._stepIndex$ = new BehaviorSubject(0);
    this._stepIndex = 0;
    this._projectId = "new";
    this._project = null;
    this.project = this.getDefaultProject();
    this.projectId = "new";
    this.stepIndex = 0;
  }
  get apiUrl() {
    return environment.apiUrl;
  }
  get baseUrl() {
    return `${this.apiUrl}/v3`;
  }
  get authHeaders() {
    const token = localStorage.getItem("accessToken");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  // ---------------------------------------------------------------------------
  // Form key arrays — mirrored from verifik-client-panel projects-smart-enroll.service
  // ---------------------------------------------------------------------------
  get basicSetupFormKeys() {
    return [
      "name",
      "allowedCountries",
      "contactEmail",
      "defaultLanguage",
      "privacyUrl",
      "termsAndConditionsUrl",
      "dataProtection.name",
      "dataProtection.email",
      "dataProtection.address",
      "dataProtection.address2",
      "dataProtection.country",
      "dataProtection.postalCode",
      "dataProtection.city"
    ];
  }
  get businessFormKeys() {
    return [
      "projectFlow.steps.businessVerification",
      "projectFlow.business",
      "projectFlow.business.attemptLimit",
      "projectFlow.business.documentTypes",
      "projectFlow.business.screening"
    ];
  }
  get businessPreviewViews() {
    return {
      0: [],
      1: ["signup"],
      2: ["document-scan", "document-upload", "document-result"],
      3: ["signup", "document-scan", "document-upload", "document-result", "liveness", "liveness-result"],
      4: [],
      5: ["signup", "document-scan", "document-upload", "document-result", "liveness", "liveness-result"]
    };
  }
  get businessSteps() {
    return [
      "smartEnrollProjects.setup.steps.basic_setup",
      "smartEnrollProjects.setup.steps.signup_form",
      "smartEnrollProjects.setup.steps.business",
      "smartEnrollProjects.setup.steps.representatives",
      "smartEnrollProjects.setup.steps.integrations",
      "smartEnrollProjects.setup.steps.user_interface"
    ];
  }
  get businessTargetFormKeys() {
    return {
      0: this.basicSetupFormKeys,
      1: this.signUpFormFormBusinessKeys,
      2: this.businessFormKeys,
      3: this.representativesFormKeys,
      4: this.integrationFormKeys,
      5: this.userInterfaceFormKeys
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
  get defaultFormKeys() {
    return {
      0: this.basicSetupFormKeys,
      1: this.signUpFormFormPersonalKeys
    };
  }
  get documentsFormKeys() {
    return [
      "projectFlow.steps.document",
      "projectFlow.documents",
      "projectFlow.documents.attemptLimit",
      "projectFlow.documents.documentTypes",
      "projectFlow.documents.screening",
      "projectFlow.documents.verificationMethods"
    ];
  }
  get initialSteps() {
    return [
      "smartEnrollProjects.setup.steps.basic_setup",
      "smartEnrollProjects.setup.steps.signup_form"
    ];
  }
  get integrationFormKeys() {
    return [
      "projectFlow.integrations.redirectUrl",
      "projectFlow.integrations.webhook",
      "projectFlow.integrations.apiTestType",
      "projectFlow.integrations.apiTestValue",
      "projectFlow.integrations.apiUrl",
      "projectFlow.integrations.source",
      "projectFlow.integrations.strategy"
    ];
  }
  get livenessFormKeys() {
    return [
      "projectFlow.steps.liveness",
      "projectFlow.liveness.attemptLimit",
      "projectFlow.liveness.minScore",
      "projectFlow.liveness.compareMinScore",
      "projectFlow.liveness.searchMode",
      "projectFlow.humanAuthn.mode",
      "projectFlow.humanAuthn.outputFormat",
      "projectFlow.humanAuthn.tolerance",
      "projectFlow.humanAuthn.compareMinScore",
      "projectFlow.humanAuthn.verifierKey",
      "projectFlow.storage.provider"
    ];
  }
  get personalPreviewViews() {
    return {
      0: ["signup"],
      1: ["signup"],
      2: ["document-scan", "document-upload", "document-result"],
      3: ["liveness", "liveness-result"],
      4: [],
      5: ["signup", "document-scan", "document-upload", "document-result", "liveness", "liveness-result"]
    };
  }
  get personalSteps() {
    return [
      "smartEnrollProjects.setup.steps.basic_setup",
      "smartEnrollProjects.setup.steps.signup_form",
      "smartEnrollProjects.setup.steps.documents",
      "smartEnrollProjects.setup.steps.liveness",
      "smartEnrollProjects.setup.steps.integrations",
      "smartEnrollProjects.setup.steps.user_interface"
    ];
  }
  get personalTargetFormKeys() {
    return {
      0: this.basicSetupFormKeys,
      1: this.signUpFormFormPersonalKeys,
      2: this.documentsFormKeys,
      3: this.livenessFormKeys,
      4: this.integrationFormKeys,
      5: this.userInterfaceFormKeys
    };
  }
  get representativesFormKeys() {
    return [
      "projectFlow.steps.legalRepresentative",
      "projectFlow.representatives.information.additionalFields",
      "projectFlow.representatives.information.allowAdditionalFields",
      "projectFlow.representatives.information.email",
      "projectFlow.representatives.information.emailGateway",
      "projectFlow.representatives.information.fullName",
      "projectFlow.representatives.information.fullNameStyle",
      "projectFlow.representatives.information.phone",
      "projectFlow.representatives.information.phoneGateway",
      "projectFlow.representatives.information.showPrivacyNotice",
      "projectFlow.representatives.information.showTermsAndConditions",
      "projectFlow.representatives.documents.attemptLimit",
      "projectFlow.representatives.documents.criminalHistoryVerification",
      "projectFlow.representatives.documents.documentTypes",
      "projectFlow.representatives.documents.informationVerification",
      "projectFlow.representatives.documents.screening",
      "projectFlow.representatives.documents.verificationMethods",
      "projectFlow.representatives.liveness.attemptLimit",
      "projectFlow.representatives.liveness.minScore",
      "projectFlow.representatives.liveness.compareMinScore",
      "projectFlow.representatives.liveness.searchMode"
    ];
  }
  get signUpFormFormBusinessKeys() {
    return [
      "target",
      "projectFlow.signUpForm.address",
      "projectFlow.signUpForm.businessBasicInfo",
      "projectFlow.signUpForm.businessBasicInfoStyle",
      "projectFlow.signUpForm.countryCode",
      "projectFlow.signUpForm.email",
      "projectFlow.signUpForm.emailGateway",
      "projectFlow.signUpForm.phone",
      "projectFlow.signUpForm.phoneGateway",
      "projectFlow.signUpForm.showPrivacyNotice",
      "projectFlow.signUpForm.showTermsAndConditions"
    ];
  }
  get signUpFormFormPersonalKeys() {
    return [
      "target",
      "projectFlow.signUpForm.additionalFields",
      "projectFlow.signUpForm.allowAdditionalFields",
      "projectFlow.signUpForm.countryCode",
      "projectFlow.signUpForm.email",
      "projectFlow.signUpForm.emailGateway",
      "projectFlow.signUpForm.fullName",
      "projectFlow.signUpForm.fullNameStyle",
      "projectFlow.signUpForm.phone",
      "projectFlow.signUpForm.phoneGateway",
      "projectFlow.signUpForm.showPrivacyNotice",
      "projectFlow.signUpForm.showTermsAndConditions"
    ];
  }
  get userInterfaceFormKeys() {
    return [
      "branding.backgroundColor",
      "branding.buttonColor",
      "branding.buttonTextColor",
      "branding.logo",
      "branding.imageBackgroundColor",
      "branding.image",
      "branding.titleColor",
      "branding.textColor"
    ];
  }
  // ---------------------------------------------------------------------------
  // Reactive shared state
  // ---------------------------------------------------------------------------
  get project() {
    return this._project;
  }
  set project(project) {
    this._project = project;
    this._project$.next(project);
  }
  get project$() {
    return this._project$.asObservable();
  }
  get projectId() {
    return this._projectId;
  }
  set projectId(id) {
    this._projectId = id;
    this._projectId$.next(id);
  }
  get projectId$() {
    return this._projectId$.asObservable();
  }
  get stepIndex() {
    return this._stepIndex;
  }
  set stepIndex(value) {
    this._stepIndex = value;
    this._stepIndex$.next(value);
  }
  get stepIndex$() {
    return this._stepIndex$.asObservable();
  }
  // ---------------------------------------------------------------------------
  // Default factories — match verifik-client-panel defaults
  // ---------------------------------------------------------------------------
  getDefaultProject() {
    return {
      allowedCountries: [],
      assignedCollection: "",
      client: "",
      collectionCode: "",
      contactEmail: "",
      currentStep: 0,
      defaultLanguage: "en",
      identifier: "",
      lastStep: 0,
      name: "",
      privacyUrl: "",
      projectMembers: [],
      status: "draft",
      target: "",
      termsAndConditionsUrl: "",
      dataProtection: {
        address: "",
        address2: "",
        city: "",
        country: "",
        email: "",
        name: "",
        postalCode: ""
      },
      branding: {
        backgroundColor: "",
        buttonColor: "",
        buttonTextColor: "",
        image: null,
        imageBackgroundColor: "",
        logo: null,
        textColor: "",
        titleColor: ""
      }
    };
  }
  getDefaultPersonalProjectFlow() {
    return {
      target: "personal",
      status: "draft",
      type: "onboarding",
      version: 3,
      client: "",
      project: "",
      documents: {
        attemptLimit: 3,
        colombianBarcodeValidation: false,
        criminalHistoryVerification: false,
        documentLiveness: false,
        documentTypes: [],
        informationVerification: false,
        screening: false,
        verificationMethods: []
      },
      integrations: {
        redirectUrl: "",
        webhook: null
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.5,
        searchMinScore: 0.3,
        searchMode: "FAST"
      },
      signUpForm: {
        additionalFields: [],
        allowAdditionalFields: false,
        countryCode: "",
        email: false,
        emailGateway: "none",
        fullName: false,
        fullNameStyle: "together",
        phone: false,
        phoneGateway: "sms",
        showPrivacyNotice: false,
        showTermsAndConditions: false
      },
      steps: {
        document: "mandatory",
        liveness: "mandatory"
      }
    };
  }
  getDefaultBusinessProjectFlow() {
    return {
      target: "business",
      status: "draft",
      type: "onboarding",
      version: 3,
      client: "",
      project: "",
      business: {
        attemptLimit: 3,
        criminalHistoryVerification: false,
        documentTypes: [],
        informationVerification: false,
        screening: false
      },
      integrations: {
        redirectUrl: "",
        webhook: null
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.5,
        searchMinScore: 0.3,
        searchMode: "FAST"
      },
      representatives: {
        information: {
          additionalFields: [],
          allowAdditionalFields: false,
          email: false,
          emailGateway: "none",
          fullName: true,
          fullNameStyle: "separate",
          phone: false,
          phoneGateway: "whatsapp",
          showPrivacyNotice: true,
          showTermsAndConditions: true
        },
        documents: {
          attemptLimit: 3,
          criminalHistoryVerification: false,
          documentTypes: [],
          informationVerification: false,
          screening: false,
          verificationMethods: []
        },
        liveness: {
          attemptLimit: 3,
          minScore: 0.5,
          searchMinScore: 0.3,
          searchMode: "FAST"
        }
      },
      signUpForm: {
        additionalFields: [],
        allowAdditionalFields: false,
        address: false,
        countryCode: "",
        email: false,
        emailGateway: "mailgun",
        phone: false,
        phoneGateway: "sms",
        showPrivacyNotice: false,
        showTermsAndConditions: false,
        businessBasicInfo: true,
        businessBasicInfoStyle: "name_number"
      },
      steps: {
        businessVerification: false,
        legalRepresentative: "skip",
        liveness: "mandatory"
      }
    };
  }
  getDefaultProjectFlow() {
    return { target: "" };
  }
  // ---------------------------------------------------------------------------
  // HTTP — backend already supports v3 via project.route.js
  // ---------------------------------------------------------------------------
  _params(query) {
    const out = {};
    Object.entries(query || {}).forEach(([key, value]) => {
      if (value === void 0 || value === null)
        return;
      out[key] = Array.isArray(value) ? value.map(String) : String(value);
    });
    return out;
  }
  requestProjects(query = {}) {
    return this._http.get(`${this.baseUrl}/projects`, {
      params: this._params(query),
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  requestProject(id, query = {}) {
    return this._http.get(`${this.baseUrl}/projects/${id}`, {
      params: this._params(query),
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  createProject(data) {
    return this._http.post(`${this.baseUrl}/projects`, data, {
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  updateProject(id, data) {
    return this._http.put(`${this.baseUrl}/projects/${id}`, data, {
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  deleteProject(id, query = {}) {
    return this._http.delete(`${this.baseUrl}/projects/${id}`, {
      params: this._params(query),
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  /** Background-check feature catalog used by the documents step. */
  getAppFeatures(query = {}) {
    return this._http.get(`${this.apiUrl}/v2/app-features`, {
      params: this._params(query),
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  /**
   * Catalog of prompt templates used by the documents step to populate the
   * per-country, per-category list. Mirrors the call client-panel issues
   * (`{ in_country: [country, 'World'], populates: ['documentType'] }`).
   *
   * Backend MongoORM defaults to 20 rows per page; US state licenses alone
   * exceed that, so callers that need the full catalog should use
   * {@link listAllPromptTemplates}.
   */
  listPromptTemplates(query = {}) {
    return this._http.get(`${this.apiUrl}/v2/prompt-templates`, {
      params: this._params(query),
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  /**
   * Loads every approved prompt template matching the query by paging until
   * `page >= pages` (needed for countries with many license templates).
   */
  listAllPromptTemplates(query = {}) {
    const perPage = 200;
    const baseQuery = __spreadProps(__spreadValues({}, query), {
      perPage,
      sort: "name"
    });
    return this.listPromptTemplates(__spreadProps(__spreadValues({}, baseQuery), { page: 1 })).pipe(expand((response) => {
      const page = Number(response.page) || 1;
      const pages = Number(response.pages);
      const batch = response?.data?.length || 0;
      const hasMorePages = Number.isFinite(pages) ? page < pages : batch >= perPage;
      if (!hasMorePages)
        return EMPTY;
      return this.listPromptTemplates(__spreadProps(__spreadValues({}, baseQuery), { page: page + 1 }));
    }), reduce((acc, response) => {
      acc.push(...response?.data || []);
      return acc;
    }, []), map((data) => ({ data })), catchError((err) => throwError(() => err)));
  }
  /** List webhooks for the integrations step. */
  listWebhooks(query = {}) {
    return this._http.get(`${this.apiUrl}/v2/webhooks`, {
      params: this._params(query),
      headers: this.authHeaders
    }).pipe(catchError((err) => throwError(() => err)));
  }
  /** Test the redirect API endpoint with a payload chosen from the form. */
  testApi(apiUrl, apiTestType, apiTestValue) {
    return this._http.post(apiUrl, { [apiTestType]: apiTestValue }).pipe(catchError((err) => throwError(() => err)));
  }
  static {
    this.\u0275fac = function SetupService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SetupService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SetupService, factory: _SetupService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SetupService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/modules/smart-enroll/projects/setup/setup-form.factory.ts
var SetupFormFactory = class _SetupFormFactory {
  constructor(_formBuilder) {
    this._formBuilder = _formBuilder;
  }
  static {
    this.validators = {
      additionalFields: () => {
        return (control) => {
          const allowAdditionalFields = control.value;
          const additionalFields = control?.parent?.get("additionalFields")?.value;
          if (allowAdditionalFields && (!additionalFields || additionalFields.length === 0)) {
            return { additionalFieldsRequired: true };
          }
          return null;
        };
      },
      documentsScreening: () => {
        return (group) => {
          const screening = group.get("screening")?.value;
          const criminalHistoryVerification = group.get("criminalHistoryVerification")?.value;
          const informationVerification = group.get("informationVerification")?.value;
          if (screening && !criminalHistoryVerification && !informationVerification) {
            return { screeningRequiresVerification: true };
          }
          return null;
        };
      },
      documentVerificationTypes: () => {
        return (control) => {
          const documentTypesArray = control;
          const errors = {};
          if (!documentTypesArray || documentTypesArray.length === 0)
            errors.atLeastOneDocumentVerificationTypeRequired = true;
          if (documentTypesArray && documentTypesArray.length > 0) {
            const countries = documentTypesArray.controls.map((typeControl) => typeControl.get("country")?.value).filter(Boolean);
            const uniqueCountries = new Set(countries);
            if (countries.length !== uniqueCountries.size)
              errors.duplicateCountriesNotAllowed = true;
            if (documentTypesArray.controls.some((typeControl) => !typeControl.get("country")?.value)) {
              errors.emptyCountryValuesNotAllowed = true;
            }
            if (documentTypesArray.controls.some((typeControl) => typeControl.invalid)) {
              errors.allDocumentVerificationTypesMustBeValid = true;
            }
          }
          return Object.keys(errors).length ? errors : null;
        };
      },
      requiredIfDocumentStep: () => {
        return (control) => {
          if (!control)
            return null;
          const documentStep = control?.value;
          const verificationMethodsControl = control?.root?.get("projectFlow.documents.verificationMethods");
          const attemptLimitControl = control?.root?.get("projectFlow.documents.attemptLimit");
          if (!documentStep || documentStep === "skip") {
            verificationMethodsControl?.setValidators([]);
            verificationMethodsControl?.updateValueAndValidity({ onlySelf: true });
            attemptLimitControl?.setValidators([]);
            attemptLimitControl?.updateValueAndValidity({ onlySelf: true });
            return null;
          }
          verificationMethodsControl?.setValidators([Validators.required]);
          verificationMethodsControl?.updateValueAndValidity({ onlySelf: true });
          attemptLimitControl?.setValidators([Validators.required]);
          attemptLimitControl?.updateValueAndValidity({ onlySelf: true });
          return null;
        };
      },
      atLeastOneContactMethod: () => {
        return (group) => {
          const email = group.get("email")?.value;
          const phone = group.get("phone")?.value;
          if (!email && !phone) {
            return { atLeastOneContactMethodRequired: true };
          }
          return null;
        };
      },
      promptTemplate: (target = "personal") => {
        return (control) => {
          if (target === "business") {
            return (control2) => !control2.value ? { promptTemplateRequired: true } : null;
          }
          return !control.value ? { promptTemplateRequired: true } : null;
        };
      },
      documentTemplates: () => {
        return (control) => {
          const documentTemplatesArray = control;
          const errors = {};
          if (!documentTemplatesArray || !documentTemplatesArray.length)
            return { atLeastOnePromptTemplateRequired: true };
          const nonEmptyTemplates = documentTemplatesArray.controls.filter((templateControl) => templateControl.get("promptTemplate")?.value);
          if (nonEmptyTemplates.length === 0)
            return { atLeastOnePromptTemplateRequired: true };
          const uniquePromptTemplateIds = new Set(nonEmptyTemplates.map((templateControl) => templateControl.get("promptTemplate")?.value));
          if (uniquePromptTemplateIds.size !== nonEmptyTemplates.length)
            errors.allPromptTemplatesMustBeUnique = true;
          if (nonEmptyTemplates.some((templateControl) => templateControl.invalid))
            errors.allPromptTemplatesMustBeSelected = true;
          return Object.keys(errors).length ? errors : null;
        };
      },
      configurationActive: () => {
        return (control) => {
          const isActive = control.value;
          if (!isActive)
            return null;
          const configurationGroup = control.parent;
          const documentTemplatesArray = configurationGroup?.get("documentTemplates");
          if (!documentTemplatesArray || documentTemplatesArray.length === 0) {
            return { activeConfigurationRequiresValidDocumentTemplates: true };
          }
          const nonEmptyTemplates = documentTemplatesArray.controls.filter((templateControl) => templateControl.get("promptTemplate")?.value);
          if (nonEmptyTemplates.length === 0) {
            return { activeConfigurationRequiresValidDocumentTemplates: true };
          }
          if (nonEmptyTemplates.some((templateControl) => templateControl.invalid)) {
            return { activeConfigurationRequiresValidDocumentTemplates: true };
          }
          return null;
        };
      },
      configurations: () => {
        return (control) => {
          const configurationsArray = control;
          const errors = {};
          if (!configurationsArray || !configurationsArray.length)
            errors.configurationsRequired = true;
          if (configurationsArray?.length) {
            const activeConfigurations = configurationsArray.controls.filter((configurationControl) => configurationControl.get("active")?.value === true);
            if (!activeConfigurations.length)
              errors.atLeastOneActiveConfigurationRequired = true;
            if (activeConfigurations.some((configurationControl) => configurationControl.invalid || configurationControl.get("documentTemplates")?.invalid || configurationControl.get("active")?.invalid)) {
              errors.allConfigurationsMustBeValid = true;
            }
          }
          return Object.keys(errors).length ? errors : null;
        };
      },
      documentVerificationType: () => {
        return (control) => {
          const documentVerificationTypeGroup = control;
          const country = documentVerificationTypeGroup.get("country")?.value;
          const configurations = documentVerificationTypeGroup.get("configurations");
          const errors = {};
          if (!country)
            errors.countryRequired = true;
          if (!configurations || configurations.invalid)
            errors.configurationsInvalid = true;
          return Object.keys(errors).length ? errors : null;
        };
      }
    };
  }
  /**
   * Sets up validators for document templates array and all its prompt template controls
   */
  _setupDocumentTemplatesValidation(documentTemplatesArray) {
    documentTemplatesArray?.setValidators([_SetupFormFactory.validators.documentTemplates()]);
    documentTemplatesArray?.controls.forEach((documentTemplate) => {
      documentTemplate.get("promptTemplate")?.setValidators([_SetupFormFactory.validators.promptTemplate()]);
      documentTemplate.get("promptTemplate")?.updateValueAndValidity();
      documentTemplate.updateValueAndValidity();
    });
  }
  /**
   * Removes validators from document templates array and all its prompt template controls
   */
  _removeDocumentTemplatesValidation(documentTemplatesArray) {
    documentTemplatesArray?.setValidators([]);
    documentTemplatesArray?.controls.forEach((documentTemplate) => {
      documentTemplate.get("promptTemplate")?.setValidators([]);
      documentTemplate.get("promptTemplate")?.updateValueAndValidity();
      documentTemplate.updateValueAndValidity();
    });
  }
  /**
   * Adds default document types to an existing form array
   */
  addDocumentTypesWithDefaults(documentTypes, target = "personal") {
    const defaultConfigurationsArray = target === "business" ? this.createDefaultBusinessConfigurations() : this.createDefaultPersonalConfigurations();
    const defaultDocumentType = this._formBuilder.group({
      country: ["", [Validators.required]],
      configurations: defaultConfigurationsArray
    });
    documentTypes?.push(defaultDocumentType);
  }
  /**
   * Creates a document template FormGroup
   */
  createDocumentTemplateFormGroup(documentTemplate, target = "personal") {
    const rawPt = documentTemplate?.promptTemplate;
    const ptId = rawPt && typeof rawPt === "object" ? rawPt._id || null : rawPt || null;
    return this._formBuilder.group({
      promptTemplate: [ptId, [_SetupFormFactory.validators.promptTemplate(target)]],
      required: [documentTemplate?.required || "optional", [Validators.required]]
    });
  }
  /**
   * Creates a document templates FormArray
   */
  createDocumentTemplatesFormArray(documentTemplates, target = "personal") {
    const templates = documentTemplates?.map((template) => this.createDocumentTemplateFormGroup(template, target)) || [];
    const formArray = this._formBuilder.array(templates, [Validators.required]);
    formArray.setValidators([_SetupFormFactory.validators.documentTemplates()]);
    return formArray;
  }
  /**
   * Creates a configuration FormGroup
   */
  createConfigurationFormGroup(config, target = "personal") {
    const documentTemplatesArray = this.createDocumentTemplatesFormArray(config?.documentTemplates, target);
    return this._formBuilder.group({
      active: [config?.active ?? false, [_SetupFormFactory.validators.configurationActive()]],
      documentCategory: [config?.documentCategory, [Validators.required]],
      documentTemplates: documentTemplatesArray
    });
  }
  /**
   * Creates a configurations FormArray
   */
  createConfigurationsFormArray(configurations, target = "personal") {
    const expectedCategories = target === "business" ? [
      "business_document",
      "tax_document",
      "bank_document",
      "proof_of_address"
    ] : ["government_id", "license", "passport"];
    const existingList = configurations ? [...configurations] : [];
    for (const cat of expectedCategories) {
      if (!existingList.some((c) => c?.documentCategory === cat)) {
        existingList.push({
          documentCategory: cat,
          active: false,
          documentTemplates: []
        });
      }
    }
    const configs = existingList.map((config) => this.createConfigurationFormGroup(config, target));
    const formArray = this._formBuilder.array(configs);
    formArray.setValidators([_SetupFormFactory.validators.configurations()]);
    return formArray;
  }
  /**
   * Creates a document type FormGroup
   */
  createDocumentTypeFormGroup(documentType, target = "personal") {
    const configurationsArray = this.createConfigurationsFormArray(documentType?.configurations, target);
    const formGroup = this._formBuilder.group({
      country: [documentType?.country || "", [Validators.required]],
      configurations: configurationsArray
    });
    formGroup.setValidators([_SetupFormFactory.validators.documentVerificationType()]);
    return formGroup;
  }
  /**
   * Creates a document types FormArray
   */
  createDocumentTypesFormArray(documentTypes, target = "personal") {
    const types = documentTypes?.map((docType) => this.createDocumentTypeFormGroup(docType, target)) || [];
    const formArray = this._formBuilder.array(types);
    formArray.setValidators([_SetupFormFactory.validators.documentVerificationTypes()]);
    return formArray;
  }
  /**
   * Creates default personal configurations
   */
  createDefaultPersonalConfigurations() {
    const configurationsArray = this._formBuilder.array([]);
    const defaultConfigs = [
      {
        documentCategory: "government_id",
        active: false,
        documentTemplates: [{ promptTemplate: null }]
      },
      {
        documentCategory: "license",
        active: false,
        documentTemplates: [{ promptTemplate: null }]
      },
      {
        documentCategory: "passport",
        active: false,
        documentTemplates: [{ promptTemplate: null }]
      }
    ];
    defaultConfigs.forEach((config) => {
      const documentTemplatesArray = this.createDocumentTemplatesFormArray(config?.documentTemplates);
      const configurationFormGroup = this.createDefaultConfigurationFormGroup(config, documentTemplatesArray);
      configurationsArray.push(configurationFormGroup);
    });
    configurationsArray.setValidators([_SetupFormFactory.validators.configurations()]);
    return configurationsArray;
  }
  /**
   * Creates default business configurations
   */
  createDefaultBusinessConfigurations() {
    const configurationsArray = this._formBuilder.array([]);
    const defaultConfigs = [
      {
        documentCategory: "business_document",
        active: false,
        documentTemplates: [{ promptTemplate: null, required: "mandatory" }]
      },
      {
        documentCategory: "tax_document",
        active: false,
        documentTemplates: [{ promptTemplate: null, required: "mandatory" }]
      },
      {
        documentCategory: "bank_document",
        active: false,
        documentTemplates: [{ promptTemplate: null, required: "optional" }]
      },
      {
        documentCategory: "proof_of_address",
        active: false,
        documentTemplates: [{ promptTemplate: null, required: "optional" }]
      }
    ];
    defaultConfigs.forEach((config) => {
      const documentTemplatesArray = this.createDocumentTemplatesFormArray(config?.documentTemplates);
      const configurationFormGroup = this.createDefaultConfigurationFormGroup(config, documentTemplatesArray);
      configurationsArray.push(configurationFormGroup);
    });
    configurationsArray.setValidators([_SetupFormFactory.validators.configurations()]);
    return configurationsArray;
  }
  createDefaultConfigurationFormGroup(config, documentTemplatesArray) {
    return this._formBuilder.group({
      active: [config?.active ?? false, [_SetupFormFactory.validators.configurationActive()]],
      documentCategory: [config?.documentCategory, [Validators.required]],
      documentTemplates: documentTemplatesArray
    });
  }
  /**
   * Creates an empty document types form array
   */
  createDocumentTypesWithDefaults(documentTypes, target) {
    if (!documentTypes || !documentTypes.length) {
      const formArray = this._formBuilder.array([]);
      formArray.setValidators([_SetupFormFactory.validators.documentVerificationTypes()]);
      return formArray;
    }
    return this.createDocumentTypesFormArray(documentTypes, target);
  }
  /**
   * Sets up all validators for a document verification type control
   * This method centralizes the validator setup logic used by both components
   */
  setupDocumentVerificationTypeValidators(documentVerificationTypeControl, target = "personal") {
    documentVerificationTypeControl.setValidators([
      _SetupFormFactory.validators.documentVerificationType()
    ]);
    const configurationsArray = documentVerificationTypeControl.get("configurations");
    if (!configurationsArray)
      return;
    configurationsArray.setValidators([_SetupFormFactory.validators.configurations()]);
    configurationsArray.controls.forEach((configuration, index) => {
      if (target === "personal") {
        if (index === 0)
          configuration.get("documentCategory")?.setValue("license");
        if (index === 1)
          configuration.get("documentCategory")?.setValue("passport");
        if (index === 2)
          configuration.get("documentCategory")?.setValue("government_id");
      }
      configuration.get("active")?.setValidators([_SetupFormFactory.validators.configurationActive()]);
      const documentTemplates = configuration.get("documentTemplates");
      if (!documentTemplates)
        return;
      this._setupDocumentTemplatesValidation(documentTemplates);
    });
    documentVerificationTypeControl.updateValueAndValidity();
  }
  /**
   * Updates validators for a single configuration control based on its active state
   * This method can be called individually or as part of the full document types array update
   */
  updateConfigurationControlValidation(configurationControl) {
    const isActive = configurationControl.get("active")?.value;
    const documentTemplatesArray = configurationControl.get("documentTemplates");
    if (isActive) {
      this._setupDocumentTemplatesValidation(documentTemplatesArray);
    } else {
      this._removeDocumentTemplatesValidation(documentTemplatesArray);
    }
    documentTemplatesArray?.updateValueAndValidity();
    configurationControl.updateValueAndValidity();
  }
  /**
   * Updates validators for active state - matches child component behavior
   * This method should be called after form creation to remove validators from inactive configurations
   */
  updateValidatorsForActiveState(documentTypesArray) {
    documentTypesArray.controls.forEach((documentTypeControl) => {
      const configurationsArray = documentTypeControl.get("configurations");
      if (!configurationsArray)
        return;
      configurationsArray.controls.forEach((configurationControl) => {
        this.updateConfigurationControlValidation(configurationControl);
      });
      documentTypeControl.updateValueAndValidity();
    });
    documentTypesArray.updateValueAndValidity();
  }
  /**
   * Creates the `projectFlow.humanAuthn` FormGroup for unified SmartEnroll + HumanID flows.
   */
  createHumanAuthnFormGroup(humanAuthn, flowType = "onboarding") {
    const mode = humanAuthn?.mode === "active_user" ? "active_user" : "standard";
    const defaultTolerance = mode === "active_user" ? "HARDENED" : "REGULAR";
    const defaultPublicKeys = Array.isArray(humanAuthn?.publicDataKeys) ? humanAuthn.publicDataKeys : ["fullName", "email", "phone", "documentNumber"];
    const enabled = flowType === "humanAuthn" ? true : Boolean(humanAuthn?.enabled);
    return this._formBuilder.group({
      enabled: [enabled],
      mode: [mode, [Validators.required]],
      livenessAtCreation: [humanAuthn?.livenessAtCreation ?? true],
      outputFormat: [
        humanAuthn?.outputFormat === "qrCode" ? "qrCode" : "string",
        [Validators.required]
      ],
      tolerance: [humanAuthn?.tolerance || defaultTolerance, [Validators.required]],
      compareMinScore: [
        calibrateSliderCompareThreshold(humanAuthn?.compareMinScore),
        [Validators.min(0.6), Validators.max(0.95)]
      ],
      verifierKey: [humanAuthn?.verifierKey || "", [Validators.maxLength(128)]],
      publicDataKeys: [defaultPublicKeys]
    });
  }
  /**
   * Creates the `projectFlow.storage` FormGroup (`ipfs` default for all SmartEnroll & HumanID flows).
   */
  createStorageFormGroup(storage, _flowType = "onboarding") {
    const provider = storage?.provider || "ipfs";
    return this._formBuilder.group({
      provider: [provider, [Validators.required]]
    });
  }
  /**
   * Applies one of the two Step 0 starter templates onto the setup wizard form:
   * - `kyc_human_id`: Full KYC + HumanID (`steps.document = 'mandatory'`, `steps.liveness = 'mandatory'`)
   * - `human_id_biometric`: HumanID Biometric-Only (`steps.document = 'skip'`, `steps.liveness = 'mandatory'`, `humanAuthn.enabled = true`, `storage.provider = 'ipfs'`)
   */
  applyStarterTemplatePreset(form, template) {
    if (!form)
      return;
    const stepsGroup = form.get("projectFlow.steps");
    const humanAuthnGroup = form.get("projectFlow.humanAuthn");
    const storageGroup = form.get("projectFlow.storage");
    if (template === "human_id_biometric") {
      stepsGroup?.patchValue({
        document: "skip",
        liveness: "mandatory"
      });
      humanAuthnGroup?.patchValue({
        enabled: true,
        mode: "standard",
        outputFormat: "string",
        tolerance: "REGULAR",
        livenessAtCreation: true,
        publicDataKeys: ["fullName", "email", "phone", "documentNumber"]
      });
      storageGroup?.patchValue({
        provider: "ipfs"
      });
      form.get("projectFlow.signUpForm.fullName")?.setValue(true);
    } else {
      stepsGroup?.patchValue({
        document: "mandatory",
        liveness: "mandatory"
      });
      humanAuthnGroup?.patchValue({
        enabled: false
      });
    }
    stepsGroup?.markAsDirty();
    humanAuthnGroup?.markAsDirty();
    storageGroup?.markAsDirty();
    form.markAsDirty();
  }
  /**
   * Infers the active Step 0 starter template from the current form state.
   */
  resolveStarterTemplate(form) {
    if (!form)
      return "kyc_human_id";
    const docStep = form.get("projectFlow.steps.document")?.value;
    const flowType = form.get("projectFlow.type")?.value;
    const humanAuthnEnabled = Boolean(form.get("projectFlow.humanAuthn.enabled")?.value);
    if (docStep === "skip" && (humanAuthnEnabled || flowType === "humanAuthn")) {
      return "human_id_biometric";
    }
    return "kyc_human_id";
  }
  static {
    this.\u0275fac = function SetupFormFactory_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SetupFormFactory)(\u0275\u0275inject(FormBuilder));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SetupFormFactory, factory: _SetupFormFactory.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SetupFormFactory, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: FormBuilder }], null);
})();

// src/app/modules/smart-enroll/projects/setup/steps/documents/criminal-check-detail-dialog/criminal-check-detail-dialog.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.field;
var _forTrack2 = ($index, $item) => $item.status + $index;
var _forTrack3 = ($index, $item) => $item.lang;
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_3_0 = ctx_r1.detail()) == null ? null : tmp_3_0.method, " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_3_0 = ctx_r1.detail()) == null ? null : tmp_3_0.endpointPath, " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind4(2, 2, ctx_r1.listPrice(), "USD", "symbol", "1.2-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" -", ctx_r1.discountPercent(), "% SmartEnroll ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8)(1, "span", 28);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_9_Conditional_4_Template, 5, 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind4(3, 2, ctx_r1.smartEnrollPrice(), "USD", "symbol", "1.2-2"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.listPrice() !== ctx_r1.smartEnrollPrice() ? 4 : -1);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10)(1, "mat-icon", 31);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.meta.statusActive"));
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.meta.statusInactive"));
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.paramsList().length);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.responseSamples().length);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_45_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind4(2, 1, ctx_r1.listPrice(), "USD", "symbol", "1.2-2"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 32)(2, "div", 33)(3, "span", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 33)(8, "span", 34);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 36);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 33)(13, "span", 34);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 37)(16, "span", 38);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_45_Conditional_19_Template, 3, 6, "span", 39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 33)(21, "span", 34);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 36);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "section", 40)(26, "h4", 41);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 42);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 43)(31, "div", 44)(32, "mat-icon", 45);
    \u0275\u0275text(33, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 46)(35, "strong", 47);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p", 48);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsAuthority"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3(ctx_r1.data.check.sourceKey));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsType"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsTypeVal"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsCost"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.smartEnrollPrice() != null ? \u0275\u0275pipeBind4(18, 13, ctx_r1.smartEnrollPrice(), "USD", "symbol", "1.2-2") : "Included", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.listPrice() && ctx_r1.listPrice() !== ctx_r1.smartEnrollPrice() ? 19 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsHit"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsHitVal"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.aboutTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r1.data.check.aboutKey), " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.howItWorksTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.overview.howItWorksBody"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.empty"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r4 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", group_r4.badgeKey ? t_r3(group_r4.badgeKey) || group_r4.badgeFallback : group_r4.badgeFallback, " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r4 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", group_r4.hintKey ? t_r3(group_r4.hintKey) || group_r4.hintFallback : group_r4.hintFallback, " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275element(1, "span", 79);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.required"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", param_r5.conditionalHint, " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72)(1, "span", 80);
    \u0275\u0275element(2, "span", 81);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_7_Conditional_4_Template, 2, 1, "span", 82);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r5 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.conditional"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(param_r5.conditionalHint ? 4 : -1);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(5).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.optional"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const val_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(val_r6);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", param_r5.allowed.length - 6, " more");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275repeaterCreate(1, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_10_For_2_Template, 2, 1, "span", 83, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(3, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_10_Conditional_3_Template, 2, 1, "span", 84);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(param_r5.allowed.slice(0, 6));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(param_r5.allowed.length > 6 ? 3 : -1);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(param_r5.dateFormat);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 67)(1, "td", 68);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 69);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 70);
    \u0275\u0275template(6, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_6_Template, 3, 1, "span", 71)(7, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_7_Template, 5, 2, "div", 72)(8, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_8_Template, 2, 1, "span", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 70);
    \u0275\u0275template(10, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_10_Template, 4, 1, "div", 74)(11, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_11_Template, 2, 1, "span", 75)(12, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Conditional_12_Template, 2, 0, "span", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 70)(14, "div", 77)(15, "mat-icon", 31);
    \u0275\u0275text(16, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "td", 78);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const param_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", param_r5.field, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", param_r5.type || "String", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(param_r5.requirementKind === "required" ? 6 : param_r5.requirementKind === "conditional" ? 7 : 8);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((param_r5.allowed == null ? null : param_r5.allowed.length) ? 10 : param_r5.dateFormat ? 11 : 12);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(param_r5.sourceHint);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", param_r5.description || "\u2014", " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 57)(2, "div", 26)(3, "mat-icon", 58);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h5", 59);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_Conditional_7_Template, 2, 1, "span", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_Conditional_8_Template, 2, 1, "div", 61);
    \u0275\u0275elementStart(9, "div", 62)(10, "table", 63)(11, "thead", 64)(12, "tr")(13, "th", 65);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 65);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 65);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 65);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th", 65);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th", 65);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "tbody", 66);
    \u0275\u0275repeaterCreate(26, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_For_27_Template, 21, 6, "tr", 67, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const group_r4 = ctx.$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(group_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", group_r4.titleKey ? t_r3(group_r4.titleKey) || group_r4.titleFallback : group_r4.titleFallback, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(group_r4.badgeFallback ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(group_r4.hintFallback ? 8 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colField"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colType"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colRequirement"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colFormat"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colExtraction"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colDescription"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(group_r4.params);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "mat-icon", 54);
    \u0275\u0275text(2, "alt_route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 55);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 21);
    \u0275\u0275repeaterCreate(6, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_For_7_Template, 28, 10, "div", 56, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.searchGroupsIntro"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.paramGroups());
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.required"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", param_r7.conditionalHint, " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72)(1, "span", 89);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_7_Conditional_3_Template, 2, 1, "span", 90);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r7 = \u0275\u0275nextContext().$implicit;
    const t_r3 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.conditional"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(param_r7.conditionalHint ? 3 : -1);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.optional"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 83);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const val_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(val_r8);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", param_r7.allowed.length - 6, " more");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275repeaterCreate(1, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_10_For_2_Template, 2, 1, "span", 83, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(3, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_10_Conditional_3_Template, 2, 1, "span", 84);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(param_r7.allowed.slice(0, 6));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(param_r7.allowed.length > 6 ? 3 : -1);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(param_r7.dateFormat);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 67)(1, "td", 68);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 86);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 70);
    \u0275\u0275template(6, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_6_Template, 2, 1, "span", 87)(7, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_7_Template, 4, 2, "div", 72)(8, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_8_Template, 2, 1, "span", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 70);
    \u0275\u0275template(10, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_10_Template, 4, 1, "div", 74)(11, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_11_Template, 2, 1, "span", 75)(12, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Conditional_12_Template, 2, 0, "span", 76);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 70)(14, "div", 77)(15, "mat-icon", 31);
    \u0275\u0275text(16, "auto_awesome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "td", 78);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const param_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", param_r7.field, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", param_r7.type || "String", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(param_r7.requirementKind === "required" || param_r7.required ? 6 : param_r7.requirementKind === "conditional" ? 7 : 8);
    \u0275\u0275advance(4);
    \u0275\u0275conditional((param_r7.allowed == null ? null : param_r7.allowed.length) ? 10 : param_r7.dateFormat ? 11 : 12);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(param_r7.sourceHint);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", param_r7.description || "\u2014", " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "table", 63)(2, "thead", 85)(3, "tr")(4, "th", 65);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 65);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 65);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 65);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 65);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 65);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody", 66);
    \u0275\u0275repeaterCreate(17, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_For_18_Template, 21, 6, "tr", 67, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colField"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colType"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colRequirement"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colFormat"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colExtraction"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.colDescription"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.paramsList());
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div")(2, "h4", 49);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 50);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_6_Template, 2, 1, "p", 51)(7, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_7_Template, 8, 1)(8, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Conditional_8_Template, 19, 6, "div", 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.params.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.paramsList().length ? 6 : ctx_r1.hasSearchGroups() ? 7 : 8);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 91);
    \u0275\u0275text(1, "No response samples available.");
    \u0275\u0275elementEnd();
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "warning");
    \u0275\u0275elementEnd();
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "verified_user");
    \u0275\u0275elementEnd();
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 101);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_For_2_Template_button_click_0_listener() {
      const \u0275$index_433_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectResponse(\u0275$index_433_r11));
    });
    \u0275\u0275template(1, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_For_2_Conditional_1_Template, 2, 0, "mat-icon", 31)(2, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_For_2_Conditional_2_Template, 2, 0, "mat-icon", 31);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const res_r12 = ctx.$implicit;
    const \u0275$index_433_r11 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("is-selected", ctx_r1.selectedResponseIndex() === \u0275$index_433_r11)("is-hit", res_r12.isHit)("is-clean", res_r12.isClean);
    \u0275\u0275advance();
    \u0275\u0275conditional(res_r12.isHit ? 1 : res_r12.isClean ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(res_r12.label);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275repeaterCreate(1, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_For_2_Template, 5, 8, "button", 92, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 93)(4, "div", 94)(5, "div", 26)(6, "span", 95);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 96);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 97);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_Template_button_click_10_listener() {
      let tmp_5_0;
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.copy(((tmp_5_0 = ctx_r1.currentResponse()) == null ? null : tmp_5_0.formattedJson) || "", "response"));
    });
    \u0275\u0275elementStart(11, "mat-icon", 31);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "pre", 98);
    \u0275\u0275element(16, "code", 99);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "p", 100);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.responseSamples());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (tmp_5_0 = ctx_r1.currentResponse()) == null ? null : tmp_5_0.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_6_0 = ctx_r1.currentResponse()) == null ? null : tmp_6_0.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedKey() === "response" ? "check" : "content_copy", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedKey() === "response" ? t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.responses.copied") : t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.responses.copyJson"));
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", ctx_r1.highlightedResponseHtml(), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.responses.notice"), " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div")(2, "h4", 49);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 50);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_6_Template, 2, 0, "p", 91)(7, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Conditional_7_Template, 19, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.responses.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.responses.subtitle"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.responseSamples().length ? 6 : 7);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_48_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 105);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_48_For_8_Template_button_click_0_listener() {
      const \u0275$index_487_r15 = \u0275\u0275restoreView(_r14).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectCode(\u0275$index_487_r15));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = ctx.$implicit;
    const \u0275$index_487_r15 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("is-selected", ctx_r1.selectedCodeIndex() === \u0275$index_487_r15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.label, " ");
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div")(2, "h4", 49);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 50);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 26);
    \u0275\u0275repeaterCreate(7, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_48_For_8_Template, 2, 3, "button", 102, _forTrack3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 93)(10, "div", 94)(11, "span", 103);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 97);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Conditional_48_Template_button_click_13_listener() {
      let tmp_4_0;
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copy(((tmp_4_0 = ctx_r1.currentCodeExample()) == null ? null : tmp_4_0.code) || "", "code"));
    });
    \u0275\u0275elementStart(14, "mat-icon", 31);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "pre", 104);
    \u0275\u0275element(19, "code", 99);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.code.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.code.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.codeExamples());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_6_0 = ctx_r1.currentCodeExample()) == null ? null : tmp_6_0.label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedKey() === "code" ? "check" : "content_copy", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.copiedKey() === "code" ? t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.responses.copied") : t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.code.copyCode"));
    \u0275\u0275advance(2);
    \u0275\u0275property("innerHTML", ctx_r1.highlightedCodeHtml(), \u0275\u0275sanitizeHtml);
  }
}
function CriminalCheckDetailDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "div", 4)(5, "span", 5);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_7_Template, 2, 1, "span", 6)(8, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_8_Template, 2, 1, "span", 7)(9, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_9_Template, 5, 7, "span", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 9);
    \u0275\u0275template(11, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_11_Template, 5, 1, "span", 10)(12, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_12_Template, 3, 1, "span", 11);
    \u0275\u0275elementStart(13, "button", 12);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15, "close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "div")(17, "h2", 13);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 14);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "nav", 15)(22, "button", 16);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectTab("overview"));
    });
    \u0275\u0275elementStart(23, "mat-icon", 17);
    \u0275\u0275text(24, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "button", 16);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectTab("params"));
    });
    \u0275\u0275elementStart(28, "mat-icon", 17);
    \u0275\u0275text(29, "input");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_32_Template, 2, 1, "span", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 16);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectTab("responses"));
    });
    \u0275\u0275elementStart(34, "mat-icon", 17);
    \u0275\u0275text(35, "data_object");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275template(38, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_38_Template, 2, 1, "span", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 16);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectTab("code"));
    });
    \u0275\u0275elementStart(40, "mat-icon", 17);
    \u0275\u0275text(41, "code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "span");
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(44, "div", 19);
    \u0275\u0275template(45, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_45_Template, 39, 18, "div", 20)(46, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_46_Template, 9, 3, "div", 21)(47, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_47_Template, 8, 3, "div", 21)(48, CriminalCheckDetailDialogComponent_ng_container_0_Conditional_48_Template, 20, 6, "div", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "footer", 22)(50, "div", 23)(51, "a", 24)(52, "mat-icon", 25);
    \u0275\u0275text(53, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "a", 24)(56, "mat-icon", 25);
    \u0275\u0275text(57, "play_arrow");
    \u0275\u0275elementEnd();
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 26)(60, "button", 27);
    \u0275\u0275listener("click", function CriminalCheckDetailDialogComponent_ng_container_0_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleCheck());
    });
    \u0275\u0275elementStart(61, "mat-icon", 25);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const t_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r1.data.check.sourceKey), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_3_0 = ctx_r1.detail()) == null ? null : tmp_3_0.method) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_4_0 = ctx_r1.detail()) == null ? null : tmp_4_0.endpointPath) ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.smartEnrollPrice() != null ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isSelected() ? 11 : 12);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r1.data.check.titleKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3(ctx_r1.data.check.descriptionKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-active", ctx_r1.activeTab() === "overview");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.tabs.overview"));
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", ctx_r1.activeTab() === "params");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.tabs.params"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.paramsList().length ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", ctx_r1.activeTab() === "responses");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.tabs.responses"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.responseSamples().length ? 38 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", ctx_r1.activeTab() === "code");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.tabs.code"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.activeTab() === "overview" ? 45 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "params" ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "responses" ? 47 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.activeTab() === "code" ? 48 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("href", ctx_r1.docsUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.actions.readDocs"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.postmanUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.actions.tryInPostman"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("color", ctx_r1.isSelected() ? "warn" : "primary");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isSelected() ? "remove_circle_outline" : "add_circle_outline", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isSelected() ? t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.meta.removeFromProject") : t_r3("smartEnrollProjects.setup.documents.screening.detailsModal.meta.addToProject"), " ");
  }
}
var CriminalCheckDetailDialogComponent = class _CriminalCheckDetailDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.dialogRef = inject(MatDialogRef);
    this._transloco = inject(TranslocoService);
    this._highlight = inject(FuseHighlightService);
    this._sanitizer = inject(DomSanitizer);
    this.activeTab = signal("overview");
    this.selectedResponseIndex = signal(0);
    this.selectedCodeIndex = signal(0);
    this.copiedKey = signal(null);
    this.isSelected = signal(this.data?.isSelected ?? false);
    this.detail = signal(getCriminalCheckEndpointDetail(this.data.check.value, this._transloco.getActiveLang()));
    this.localizedOverview = computed(() => {
      const d = this.detail();
      const activeLang = this._transloco.getActiveLang()?.toLowerCase() || "en";
      if (activeLang.startsWith("es") && d?.description) {
        return d.description;
      }
      return d?.description || "";
    });
    this.listPrice = computed(() => {
      return this.detail()?.price ?? null;
    });
    this.discountPercent = computed(() => {
      return DEFAULT_ENROLL_LOOKUP_DISCOUNT_PERCENT;
    });
    this.smartEnrollPrice = computed(() => {
      const list = this.listPrice();
      if (list == null)
        return null;
      return discountedOveragePrice(list, this.discountPercent());
    });
    this.paramsList = computed(() => {
      return this.detail()?.params || [];
    });
    this.paramGroups = computed(() => {
      return this.detail()?.paramGroups || [];
    });
    this.hasSearchGroups = computed(() => {
      return this.detail()?.hasSearchGroups ?? false;
    });
    this.responseSamples = computed(() => {
      return this.detail()?.responses || [];
    });
    this.currentResponse = computed(() => {
      const list = this.responseSamples();
      if (!list.length)
        return null;
      const idx = this.selectedResponseIndex();
      return list[idx] ?? list[0];
    });
    this.highlightedResponseHtml = computed(() => {
      const current = this.currentResponse();
      if (!current)
        return "";
      return this._highlightSafe(current.formattedJson, "json");
    });
    this.codeExamples = computed(() => {
      return this.detail()?.requestExamples || [];
    });
    this.currentCodeExample = computed(() => {
      const list = this.codeExamples();
      if (!list.length)
        return null;
      const idx = this.selectedCodeIndex();
      return list[idx] ?? list[0];
    });
    this.highlightedCodeHtml = computed(() => {
      const current = this.currentCodeExample();
      if (!current)
        return "";
      return this._highlightSafe(current.code, current.language || "bash");
    });
    this.docsUrl = computed(() => {
      return criminalCheckDocsUrl(this.data.check.docs, this._transloco.getActiveLang());
    });
    this.postmanUrl = computed(() => {
      return `/postman?code=${encodeURIComponent(this.data.check.value)}`;
    });
  }
  selectTab(tab) {
    this.activeTab.set(tab);
  }
  selectResponse(index) {
    this.selectedResponseIndex.set(index);
  }
  selectCode(index) {
    this.selectedCodeIndex.set(index);
  }
  toggleCheck() {
    const next = !this.isSelected();
    this.isSelected.set(next);
    this.data.onToggle?.();
  }
  copy(text, key) {
    return __async(this, null, function* () {
      if (!text)
        return;
      try {
        yield navigator.clipboard.writeText(text);
        this.copiedKey.set(key);
        setTimeout(() => {
          if (this.copiedKey() === key) {
            this.copiedKey.set(null);
          }
        }, 1800);
      } catch {
      }
    });
  }
  close() {
    this.dialogRef.close(this.isSelected());
  }
  _highlightSafe(code, language) {
    if (!code)
      return "";
    try {
      const html = this._highlight.highlight(code, language);
      return this._sanitizer.sanitize(SecurityContext.HTML, html) ?? "";
    } catch {
      return this._sanitizer.sanitize(SecurityContext.HTML, code) ?? "";
    }
  }
  static {
    this.\u0275fac = function CriminalCheckDetailDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CriminalCheckDetailDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CriminalCheckDetailDialogComponent, selectors: [["app-criminal-check-detail-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "criminal-check-dialog", "flex", "max-h-[92vh]", "w-full", "flex-col", "overflow-hidden", "bg-white", "dark:bg-slate-900"], [1, "flex", "flex-col", "gap-3", "border-b", "border-stone-200", "bg-stone-50/70", "p-5", "dark:border-slate-800", "dark:bg-slate-900/90"], [1, "flex", "items-center", "justify-between", "gap-4"], [1, "flex", "flex-wrap", "items-center", "gap-2", "min-w-0"], [1, "inline-flex", "items-center", "rounded-md", "bg-stone-200/80", "px-2.5", "py-0.5", "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-stone-700", "dark:bg-slate-800", "dark:text-stone-300"], [1, "inline-flex", "items-center", "rounded-md", "bg-emerald-100", "px-2", "py-0.5", "font-mono", "text-[11px]", "font-bold", "text-emerald-800", "dark:bg-emerald-950", "dark:text-emerald-300"], [1, "inline-flex", "items-center", "rounded-md", "bg-stone-100", "px-2.5", "py-0.5", "font-mono", "text-xs", "text-stone-600", "dark:bg-slate-800/80", "dark:text-stone-300"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-emerald-800", "dark:border-emerald-800/80", "dark:bg-emerald-950/60", "dark:text-emerald-300"], [1, "flex", "items-center", "gap-3", "shrink-0"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-emerald-100", "px-3", "py-1", "text-xs", "font-semibold", "text-emerald-800", "dark:bg-emerald-950/80", "dark:text-emerald-300", "whitespace-nowrap", "shrink-0"], [1, "inline-flex", "items-center", "rounded-full", "bg-stone-200/80", "px-3", "py-1", "text-xs", "font-medium", "text-stone-600", "dark:bg-slate-800", "dark:text-stone-300", "whitespace-nowrap", "shrink-0"], ["mat-icon-button", "", 1, "text-stone-400", "hover:text-stone-600", "dark:hover:text-stone-200", 3, "click"], [1, "m-0", "text-xl", "font-bold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "m-0", "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "mt-2", "flex", "items-center", "gap-2", "border-b", "border-stone-200/60", "pt-1", "dark:border-slate-800/80"], ["type", "button", 1, "nav-tab", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "count-badge"], [1, "flex-1", "overflow-y-auto", "p-6", "space-y-6"], [1, "space-y-6"], [1, "space-y-4"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "border-t", "border-stone-200", "bg-stone-50/90", "p-4", "dark:border-slate-800", "dark:bg-slate-900/90"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["mat-stroked-button", "", "target", "_blank", "rel", "noopener noreferrer", 1, "!rounded-xl", 3, "href"], [1, "!h-4", "!w-4", "!text-[16px]", "mr-1.5"], [1, "flex", "items-center", "gap-2"], ["mat-flat-button", "", 1, "!rounded-xl", "shadow-sm", 3, "click", "color"], [1, "font-bold", "text-emerald-700", "dark:text-emerald-400"], [1, "text-stone-400", "line-through", "text-[11px]"], [1, "rounded", "bg-emerald-600", "px-1", "py-0.2", "text-[9px]", "font-bold", "text-white", "uppercase", "tracking-wider"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "grid", "grid-cols-2", "divide-y", "divide-stone-200/60", "rounded-xl", "border", "border-stone-200", "bg-stone-50/60", "dark:divide-slate-800", "dark:border-slate-800", "dark:bg-slate-800/40", "md:grid-cols-4", "md:divide-x", "md:divide-y-0"], [1, "p-3.5"], [1, "stat-label", "block"], [1, "stat-value", "mt-1", "block", "truncate"], [1, "stat-value", "mt-1", "block"], [1, "mt-1", "flex", "items-baseline", "gap-1.5"], [1, "stat-value", "font-bold", "text-emerald-600", "dark:text-emerald-400"], [1, "text-xs", "text-stone-400", "line-through"], [1, "space-y-2"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-slate-400"], [1, "m-0", "text-sm", "leading-relaxed", "text-stone-700", "dark:text-stone-300"], [1, "rounded-r-xl", "border-l-4", "border-blue-500", "bg-blue-50/60", "p-4", "text-blue-900", "dark:bg-blue-950/30", "dark:text-blue-200"], [1, "flex", "items-start", "gap-3"], [1, "!h-5", "!w-5", "!text-[20px]", "text-blue-600", "dark:text-blue-400", "shrink-0", "mt-0.5"], [1, "space-y-1"], [1, "block", "text-sm", "font-semibold"], [1, "m-0", "text-xs", "leading-relaxed", "text-blue-800/90", "dark:text-blue-300"], [1, "text-sm", "font-bold", "text-stone-900", "dark:text-white"], [1, "m-0", "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "text-sm", "text-stone-500", "dark:text-stone-400", "italic"], [1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "dark:border-slate-800"], [1, "flex", "items-start", "gap-2.5", "rounded-lg", "border", "border-sky-200/80", "bg-sky-50/60", "p-3", "text-xs", "text-sky-950", "dark:border-sky-900/50", "dark:bg-sky-950/30", "dark:text-sky-200"], [1, "!h-4", "!w-4", "!text-[16px]", "text-sky-600", "dark:text-sky-400", "shrink-0", "mt-0.5"], [1, "m-0", "leading-relaxed"], [1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-white", "shadow-xs", "dark:border-slate-800", "dark:bg-slate-900/40"], [1, "flex", "flex-col", "gap-1", "border-b", "border-stone-200/80", "bg-stone-50/90", "px-4", "py-2.5", "dark:border-slate-800", "dark:bg-slate-800/60", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "!h-4", "!w-4", "!text-[16px]", "text-stone-600", "dark:text-slate-300"], [1, "m-0", "text-xs", "font-bold", "uppercase", "tracking-wider", "text-stone-800", "dark:text-stone-200"], [1, "inline-flex", "w-fit", "items-center", "rounded", "bg-stone-200/70", "px-2", "py-0.5", "font-mono", "text-[10px]", "font-semibold", "text-stone-700", "dark:bg-slate-800", "dark:text-stone-300"], [1, "border-b", "border-stone-100", "bg-stone-50/30", "px-4", "py-2", "text-xs", "text-stone-600", "dark:border-slate-800/60", "dark:bg-slate-900/40", "dark:text-stone-400"], [1, "overflow-x-auto"], [1, "w-full", "text-left", "text-xs"], [1, "bg-stone-100/60", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:bg-slate-800/40", "dark:text-slate-400"], [1, "px-3.5", "py-2.5"], [1, "divide-y", "divide-stone-100", "dark:divide-slate-800"], [1, "align-top", "hover:bg-stone-50/60", "dark:hover:bg-slate-800/40"], [1, "px-3.5", "py-3", "font-mono", "font-bold", "text-stone-900", "dark:text-white"], [1, "px-3.5", "py-3", "font-mono", "text-stone-600", "dark:text-stone-300"], [1, "px-3.5", "py-3"], [1, "inline-flex", "items-center", "gap-1", "rounded", "bg-rose-50", "px-2", "py-0.5", "text-[10px]", "font-bold", "uppercase", "text-rose-700", "dark:bg-rose-950/60", "dark:text-rose-300", "border", "border-rose-200/60", "dark:border-rose-900/50"], [1, "flex", "flex-col", "gap-0.5"], [1, "inline-flex", "rounded", "bg-stone-100", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-stone-600", "dark:bg-slate-800", "dark:text-stone-400"], [1, "flex", "flex-wrap", "gap-1", "max-w-[140px]"], [1, "font-mono", "text-[10px]", "text-stone-500"], [1, "text-stone-400"], [1, "flex", "items-center", "gap-1.5", "font-medium", "text-blue-700", "dark:text-blue-300", "text-xs"], [1, "px-3.5", "py-3", "text-stone-600", "dark:text-stone-300", "max-w-[200px]"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-rose-500"], [1, "inline-flex", "w-fit", "items-center", "gap-1", "rounded", "bg-amber-50", "px-2", "py-0.5", "text-[10px]", "font-bold", "uppercase", "text-amber-700", "dark:bg-amber-950/60", "dark:text-amber-300", "border", "border-amber-200/60", "dark:border-amber-900/50"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-amber-500"], [1, "text-[10px]", "text-stone-500", "dark:text-stone-400", "leading-tight"], [1, "rounded", "bg-stone-100", "px-1", "py-0.5", "font-mono", "text-[10px]", "text-stone-700", "dark:bg-slate-800", "dark:text-stone-300"], [1, "text-[10px]", "text-stone-400"], [1, "bg-stone-100/80", "uppercase", "font-semibold", "text-stone-600", "dark:bg-slate-800/70", "dark:text-slate-300"], [1, "px-3.5", "py-3", "text-stone-600", "dark:text-stone-300", "font-mono"], [1, "inline-flex", "rounded", "bg-rose-100", "px-1.5", "py-0.5", "text-[10px]", "font-bold", "uppercase", "text-rose-700", "dark:bg-rose-950", "dark:text-rose-300"], [1, "inline-flex", "rounded", "bg-stone-100", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-stone-600", "dark:bg-slate-800", "dark:text-stone-400"], [1, "inline-flex", "w-fit", "rounded", "bg-amber-100", "px-1.5", "py-0.5", "text-[10px]", "font-bold", "uppercase", "text-amber-700", "dark:bg-amber-950", "dark:text-amber-300"], [1, "text-[10px]", "text-stone-500", "dark:text-stone-400"], [1, "text-sm", "text-stone-500", "italic"], ["type", "button", 1, "response-pill", 3, "is-selected", "is-hit", "is-clean"], [1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "dark:border-slate-800", "bg-slate-950"], [1, "flex", "items-center", "justify-between", "border-b", "border-slate-800/80", "bg-slate-900/90", "px-4", "py-2", "text-xs"], [1, "font-mono", "text-emerald-400", "font-bold"], [1, "text-slate-400"], ["type", "button", 1, "copy-btn", 3, "click"], [1, "hljs", "m-0", "max-h-[380px]", "overflow-auto", "p-4", "font-mono", "text-xs", "leading-relaxed", "text-slate-100"], [3, "innerHTML"], [1, "m-0", "text-xs", "text-stone-500", "dark:text-stone-400", "italic"], ["type", "button", 1, "response-pill", 3, "click"], ["type", "button", 1, "lang-tab", 3, "is-selected"], [1, "font-mono", "text-slate-400"], [1, "hljs", "m-0", "max-h-[340px]", "overflow-auto", "p-4", "font-mono", "text-xs", "leading-relaxed", "text-slate-100"], ["type", "button", 1, "lang-tab", 3, "click"]], template: function CriminalCheckDetailDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, CriminalCheckDetailDialogComponent_ng_container_0_Template, 64, 32, "ng-container", 0);
      }
    }, dependencies: [
      CommonModule,
      CurrencyPipe,
      MatButtonModule,
      MatAnchor,
      MatButton,
      MatIconButton,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatTooltipModule,
      TranslocoModule,
      TranslocoDirective
    ], styles: ["\n\n  .criminal-check-dialog-panel {\n  max-width: min(840px, 95vw) !important;\n  max-height: min(880px, 92vh) !important;\n  padding: 0 !important;\n}\n  .criminal-check-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  background-color: transparent !important;\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.2) !important;\n}\n  .criminal-check-dialog-panel .mat-mdc-dialog-surface {\n  padding: 0 !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n}\n.criminal-check-dialog[_ngcontent-%COMP%] {\n  --cl-card: rgb(255, 255, 255);\n  --cl-ink: rgb(15, 23, 42);\n  --cl-muted: rgb(100, 116, 139);\n  --cl-line: rgba(148, 163, 184, 0.22);\n}\n.nav-tab[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--cl-muted);\n  border-bottom: 2px solid transparent;\n  transition: color 150ms ease, border-bottom-color 150ms ease;\n}\n.nav-tab[_ngcontent-%COMP%]:hover {\n  color: var(--cl-ink);\n}\n.nav-tab.is-active[_ngcontent-%COMP%] {\n  color: rgb(37, 99, 235);\n  border-bottom-color: rgb(37, 99, 235);\n}\n.dark[_nghost-%COMP%]   .nav-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .nav-tab[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .nav-tab[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .nav-tab[_ngcontent-%COMP%]:hover {\n  color: rgb(241, 245, 249);\n}\n.dark[_nghost-%COMP%]   .nav-tab.is-active[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .nav-tab.is-active[_ngcontent-%COMP%] {\n  color: rgb(96, 165, 250);\n  border-bottom-color: rgb(96, 165, 250);\n}\n.count-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1px 6px;\n  border-radius: 999px;\n  font-size: 10px;\n  font-weight: 700;\n  background-color: rgba(148, 163, 184, 0.2);\n  color: inherit;\n}\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: rgb(100, 116, 139);\n}\n.dark[_nghost-%COMP%]   .stat-label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  color: rgb(148, 163, 184);\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .stat-value[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  color: rgb(241, 245, 249);\n}\n.response-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1px solid rgba(148, 163, 184, 0.25);\n  background-color: rgb(255, 255, 255);\n  color: rgb(71, 85, 105);\n  font-size: 12px;\n  font-weight: 600;\n  transition: all 150ms ease;\n}\n.response-pill[_ngcontent-%COMP%]:hover {\n  border-color: rgba(37, 99, 235, 0.5);\n  color: rgb(15, 23, 42);\n}\n.response-pill.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(15, 23, 42);\n  color: rgb(255, 255, 255);\n  border-color: transparent;\n}\n.response-pill.is-hit[_ngcontent-%COMP%] {\n  border-color: rgba(245, 158, 11, 0.4);\n  color: rgb(180, 83, 9);\n  background-color: rgba(254, 243, 199, 0.4);\n}\n.response-pill.is-hit.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(180, 83, 9);\n  color: #fff;\n  border-color: transparent;\n}\n.response-pill.is-clean[_ngcontent-%COMP%] {\n  border-color: rgba(16, 185, 129, 0.4);\n  color: rgb(4, 120, 87);\n  background-color: rgba(209, 250, 229, 0.4);\n}\n.response-pill.is-clean.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(4, 120, 87);\n  color: #fff;\n  border-color: transparent;\n}\n.dark[_nghost-%COMP%]   .response-pill[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .response-pill[_ngcontent-%COMP%] {\n  background-color: rgb(30, 41, 59);\n  border-color: rgba(51, 65, 85, 0.8);\n  color: rgb(203, 213, 225);\n}\n.dark[_nghost-%COMP%]   .response-pill[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .response-pill[_ngcontent-%COMP%]:hover {\n  color: #fff;\n}\n.dark[_nghost-%COMP%]   .response-pill.is-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .response-pill.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(241, 245, 249);\n  color: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .response-pill.is-hit[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .response-pill.is-hit[_ngcontent-%COMP%] {\n  background-color: rgba(120, 53, 15, 0.3);\n  border-color: rgba(245, 158, 11, 0.4);\n  color: rgb(251, 191, 36);\n}\n.dark[_nghost-%COMP%]   .response-pill.is-hit.is-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .response-pill.is-hit.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(245, 158, 11);\n  color: rgb(15, 23, 42);\n}\n.dark[_nghost-%COMP%]   .response-pill.is-clean[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .response-pill.is-clean[_ngcontent-%COMP%] {\n  background-color: rgba(6, 78, 59, 0.3);\n  border-color: rgba(16, 185, 129, 0.4);\n  color: rgb(52, 211, 153);\n}\n.dark[_nghost-%COMP%]   .response-pill.is-clean.is-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .response-pill.is-clean.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(16, 185, 129);\n  color: rgb(15, 23, 42);\n}\n.copy-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 8px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.25);\n  background-color: rgba(255, 255, 255, 0.05);\n  color: rgb(203, 213, 225);\n  font-size: 11px;\n  font-weight: 500;\n  transition: all 150ms ease;\n}\n.copy-btn[_ngcontent-%COMP%]:hover {\n  background-color: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n.lang-tab[_ngcontent-%COMP%] {\n  padding: 4px 12px;\n  border-radius: 8px;\n  border: 1px solid rgba(148, 163, 184, 0.2);\n  background-color: rgba(248, 250, 252, 0.8);\n  color: rgb(100, 116, 139);\n  font-size: 12px;\n  font-weight: 600;\n  transition: all 150ms ease;\n}\n.lang-tab.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(15, 23, 42);\n  color: #fff;\n  border-color: transparent;\n}\n.dark[_nghost-%COMP%]   .lang-tab[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .lang-tab[_ngcontent-%COMP%] {\n  background-color: rgb(30, 41, 59);\n  border-color: rgba(51, 65, 85, 0.6);\n  color: rgb(148, 163, 184);\n}\n.dark[_nghost-%COMP%]   .lang-tab.is-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .lang-tab.is-selected[_ngcontent-%COMP%] {\n  background-color: rgb(241, 245, 249);\n  color: rgb(15, 23, 42);\n}\npre.hljs[_ngcontent-%COMP%] {\n  background-color: rgb(2, 6, 23);\n  color: rgb(226, 232, 240);\n  border-radius: 0.5rem;\n  margin: 0;\n}\n/*# sourceMappingURL=criminal-check-detail-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CriminalCheckDetailDialogComponent, [{
    type: Component,
    args: [{ selector: "app-criminal-check-detail-dialog", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatTooltipModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="criminal-check-dialog flex max-h-[92vh] w-full flex-col overflow-hidden bg-white dark:bg-slate-900">
        <!-- Dialog Header -->
        <header class="flex flex-col gap-3 border-b border-stone-200 bg-stone-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/90">
            <div class="flex items-center justify-between gap-4">
                <div class="flex flex-wrap items-center gap-2 min-w-0">
                    <span class="inline-flex items-center rounded-md bg-stone-200/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-stone-700 dark:bg-slate-800 dark:text-stone-300">
                        {{ t(data.check.sourceKey) }}
                    </span>
                    @if (detail()?.method) {
                        <span class="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            {{ detail()?.method }}
                        </span>
                    }
                    @if (detail()?.endpointPath) {
                        <span class="inline-flex items-center rounded-md bg-stone-100 px-2.5 py-0.5 font-mono text-xs text-stone-600 dark:bg-slate-800/80 dark:text-stone-300">
                            {{ detail()?.endpointPath }}
                        </span>
                    }
                    @if (smartEnrollPrice() != null) {
                        <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/80 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <span class="font-bold text-emerald-700 dark:text-emerald-400">
                                {{ smartEnrollPrice() | currency:'USD':'symbol':'1.2-2' }}
                            </span>
                            @if (listPrice() !== smartEnrollPrice()) {
                                <span class="text-stone-400 line-through text-[11px]">
                                    {{ listPrice() | currency:'USD':'symbol':'1.2-2' }}
                                </span>
                                <span class="rounded bg-emerald-600 px-1 py-0.2 text-[9px] font-bold text-white uppercase tracking-wider">
                                    -{{ discountPercent() }}% SmartEnroll
                                </span>
                            }
                        </span>
                    }
                </div>

                <div class="flex items-center gap-3 shrink-0">
                    @if (isSelected()) {
                        <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 whitespace-nowrap shrink-0">
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">check_circle</mat-icon>
                            <span>{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.meta.statusActive') }}</span>
                        </span>
                    } @else {
                        <span class="inline-flex items-center rounded-full bg-stone-200/80 px-3 py-1 text-xs font-medium text-stone-600 dark:bg-slate-800 dark:text-stone-300 whitespace-nowrap shrink-0">
                            <span>{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.meta.statusInactive') }}</span>
                        </span>
                    }
                    <button mat-icon-button (click)="close()" class="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
            </div>

            <div>
                <h2 class="m-0 text-xl font-bold tracking-tight text-stone-900 dark:text-white">
                    {{ t(data.check.titleKey) }}
                </h2>
                <p class="m-0 mt-1 text-sm text-stone-500 dark:text-stone-400">
                    {{ t(data.check.descriptionKey) }}
                </p>
            </div>

            <!-- Segmented Navigation Tabs -->
            <nav class="mt-2 flex items-center gap-2 border-b border-stone-200/60 pt-1 dark:border-slate-800/80">
                <button
                    type="button"
                    class="nav-tab"
                    [class.is-active]="activeTab() === 'overview'"
                    (click)="selectTab('overview')"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px]">info</mat-icon>
                    <span>{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.tabs.overview') }}</span>
                </button>

                <button
                    type="button"
                    class="nav-tab"
                    [class.is-active]="activeTab() === 'params'"
                    (click)="selectTab('params')"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px]">input</mat-icon>
                    <span>{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.tabs.params') }}</span>
                    @if (paramsList().length) {
                        <span class="count-badge">{{ paramsList().length }}</span>
                    }
                </button>

                <button
                    type="button"
                    class="nav-tab"
                    [class.is-active]="activeTab() === 'responses'"
                    (click)="selectTab('responses')"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px]">data_object</mat-icon>
                    <span>{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.tabs.responses') }}</span>
                    @if (responseSamples().length) {
                        <span class="count-badge">{{ responseSamples().length }}</span>
                    }
                </button>

                <button
                    type="button"
                    class="nav-tab"
                    [class.is-active]="activeTab() === 'code'"
                    (click)="selectTab('code')"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px]">code</mat-icon>
                    <span>{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.tabs.code') }}</span>
                </button>
            </nav>
        </header>

        <!-- Dialog Scrollable Body -->
        <div class="flex-1 overflow-y-auto p-6 space-y-6">
            <!-- TAB 1: OVERVIEW -->
            @if (activeTab() === 'overview') {
                <div class="space-y-6">
                    <!-- Clean Unified Metadata Strip (Anti-slop: single bar instead of nested box-cards) -->
                    <div class="grid grid-cols-2 divide-y divide-stone-200/60 rounded-xl border border-stone-200 bg-stone-50/60 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-800/40 md:grid-cols-4 md:divide-x md:divide-y-0">
                        <div class="p-3.5">
                            <span class="stat-label block">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsAuthority') }}</span>
                            <span class="stat-value mt-1 block truncate">{{ t(data.check.sourceKey) }}</span>
                        </div>
                        <div class="p-3.5">
                            <span class="stat-label block">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsType') }}</span>
                            <span class="stat-value mt-1 block">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsTypeVal') }}</span>
                        </div>
                        <div class="p-3.5">
                            <span class="stat-label block">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsCost') }}</span>
                            <div class="mt-1 flex items-baseline gap-1.5">
                                <span class="stat-value font-bold text-emerald-600 dark:text-emerald-400">
                                    {{ smartEnrollPrice() != null ? (smartEnrollPrice() | currency:'USD':'symbol':'1.2-2') : 'Included' }}
                                </span>
                                @if (listPrice() && listPrice() !== smartEnrollPrice()) {
                                    <span class="text-xs text-stone-400 line-through">
                                        {{ listPrice() | currency:'USD':'symbol':'1.2-2' }}
                                    </span>
                                }
                            </div>
                        </div>
                        <div class="p-3.5">
                            <span class="stat-label block">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsHit') }}</span>
                            <span class="stat-value mt-1 block">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.statsHitVal') }}</span>
                        </div>
                    </div>

                    <!-- Clean About Text (Anti-slop: natural typography instead of card-in-card) -->
                    <section class="space-y-2">
                        <h4 class="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.aboutTitle') }}
                        </h4>
                        <p class="m-0 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                            {{ t(data.check.aboutKey) }}
                        </p>
                    </section>

                    <!-- SmartEnroll Automated Background Execution Callout (Anti-slop: clean left-accent strip) -->
                    <div class="rounded-r-xl border-l-4 border-blue-500 bg-blue-50/60 p-4 text-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
                        <div class="flex items-start gap-3">
                            <mat-icon class="!h-5 !w-5 !text-[20px] text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">bolt</mat-icon>
                            <div class="space-y-1">
                                <strong class="block text-sm font-semibold">
                                    {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.howItWorksTitle') }}
                                </strong>
                                <p class="m-0 text-xs leading-relaxed text-blue-800/90 dark:text-blue-300">
                                    {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.overview.howItWorksBody') }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            }

            <!-- TAB 2: WHAT IT SENDS (PARAMETERS) -->
            @if (activeTab() === 'params') {
                <div class="space-y-4">
                    <div>
                        <h4 class="text-sm font-bold text-stone-900 dark:text-white">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.title') }}
                        </h4>
                        <p class="m-0 mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.subtitle') }}
                        </p>
                    </div>

                    @if (!paramsList().length) {
                        <p class="text-sm text-stone-500 dark:text-stone-400 italic">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.empty') }}
                        </p>
                    } @else if (hasSearchGroups()) {
                        <!-- Search Modes Callout Notice -->
                        <div class="flex items-start gap-2.5 rounded-lg border border-sky-200/80 bg-sky-50/60 p-3 text-xs text-sky-950 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-200">
                            <mat-icon class="!h-4 !w-4 !text-[16px] text-sky-600 dark:text-sky-400 shrink-0 mt-0.5">alt_route</mat-icon>
                            <p class="m-0 leading-relaxed">
                                {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.searchGroupsIntro') }}
                            </p>
                        </div>

                        <!-- Search Mode Groups (Postman-aligned Option A / Option B) -->
                        <div class="space-y-4">
                            @for (group of paramGroups(); track group.id) {
                                <div class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/40">
                                    <div class="flex flex-col gap-1 border-b border-stone-200/80 bg-stone-50/90 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-800/60 sm:flex-row sm:items-center sm:justify-between">
                                        <div class="flex items-center gap-2">
                                            <mat-icon class="!h-4 !w-4 !text-[16px] text-stone-600 dark:text-slate-300">{{ group.icon }}</mat-icon>
                                            <h5 class="m-0 text-xs font-bold uppercase tracking-wider text-stone-800 dark:text-stone-200">
                                                {{ group.titleKey ? (t(group.titleKey) || group.titleFallback) : group.titleFallback }}
                                            </h5>
                                        </div>
                                        @if (group.badgeFallback) {
                                            <span class="inline-flex w-fit items-center rounded bg-stone-200/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-700 dark:bg-slate-800 dark:text-stone-300">
                                                {{ group.badgeKey ? (t(group.badgeKey) || group.badgeFallback) : group.badgeFallback }}
                                            </span>
                                        }
                                    </div>

                                    @if (group.hintFallback) {
                                        <div class="border-b border-stone-100 bg-stone-50/30 px-4 py-2 text-xs text-stone-600 dark:border-slate-800/60 dark:bg-slate-900/40 dark:text-stone-400">
                                            {{ group.hintKey ? (t(group.hintKey) || group.hintFallback) : group.hintFallback }}
                                        </div>
                                    }

                                    <div class="overflow-x-auto">
                                        <table class="w-full text-left text-xs">
                                            <thead class="bg-stone-100/60 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:bg-slate-800/40 dark:text-slate-400">
                                                <tr>
                                                    <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colField') }}</th>
                                                    <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colType') }}</th>
                                                    <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colRequirement') }}</th>
                                                    <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colFormat') }}</th>
                                                    <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colExtraction') }}</th>
                                                    <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colDescription') }}</th>
                                                </tr>
                                            </thead>
                                            <tbody class="divide-y divide-stone-100 dark:divide-slate-800">
                                                @for (param of group.params; track param.field) {
                                                    <tr class="align-top hover:bg-stone-50/60 dark:hover:bg-slate-800/40">
                                                        <td class="px-3.5 py-3 font-mono font-bold text-stone-900 dark:text-white">
                                                            {{ param.field }}
                                                        </td>
                                                        <td class="px-3.5 py-3 font-mono text-stone-600 dark:text-stone-300">
                                                            {{ param.type || 'String' }}
                                                        </td>
                                                        <td class="px-3.5 py-3">
                                                            @if (param.requirementKind === 'required') {
                                                                <span class="inline-flex items-center gap-1 rounded bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200/60 dark:border-rose-900/50">
                                                                    <span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
                                                                    {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.required') }}
                                                                </span>
                                                            } @else if (param.requirementKind === 'conditional') {
                                                                <div class="flex flex-col gap-0.5">
                                                                    <span class="inline-flex w-fit items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/60 dark:border-amber-900/50">
                                                                        <span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                                                                        {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.conditional') }}
                                                                    </span>
                                                                    @if (param.conditionalHint) {
                                                                        <span class="text-[10px] text-stone-500 dark:text-stone-400 leading-tight">
                                                                            {{ param.conditionalHint }}
                                                                        </span>
                                                                    }
                                                                </div>
                                                            } @else {
                                                                <span class="inline-flex rounded bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-600 dark:bg-slate-800 dark:text-stone-400">
                                                                    {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.optional') }}
                                                                </span>
                                                            }
                                                        </td>
                                                        <td class="px-3.5 py-3">
                                                            @if (param.allowed?.length) {
                                                                <div class="flex flex-wrap gap-1 max-w-[140px]">
                                                                    @for (val of param.allowed.slice(0, 6); track val) {
                                                                        <span class="rounded bg-stone-100 px-1 py-0.5 font-mono text-[10px] text-stone-700 dark:bg-slate-800 dark:text-stone-300">{{ val }}</span>
                                                                    }
                                                                    @if (param.allowed.length > 6) {
                                                                        <span class="text-[10px] text-stone-400">+{{ param.allowed.length - 6 }} more</span>
                                                                    }
                                                                </div>
                                                            } @else if (param.dateFormat) {
                                                                <span class="font-mono text-[10px] text-stone-500">{{ param.dateFormat }}</span>
                                                            } @else {
                                                                <span class="text-stone-400">\u2014</span>
                                                            }
                                                        </td>
                                                        <td class="px-3.5 py-3">
                                                            <div class="flex items-center gap-1.5 font-medium text-blue-700 dark:text-blue-300 text-xs">
                                                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">auto_awesome</mat-icon>
                                                                <span>{{ param.sourceHint }}</span>
                                                            </div>
                                                        </td>
                                                        <td class="px-3.5 py-3 text-stone-600 dark:text-stone-300 max-w-[200px]">
                                                            {{ param.description || '\u2014' }}
                                                        </td>
                                                    </tr>
                                                }
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            }
                        </div>
                    } @else {
                        <!-- Standard Flat Parameters Table -->
                        <div class="overflow-hidden rounded-xl border border-stone-200 dark:border-slate-800">
                            <table class="w-full text-left text-xs">
                                <thead class="bg-stone-100/80 uppercase font-semibold text-stone-600 dark:bg-slate-800/70 dark:text-slate-300">
                                    <tr>
                                        <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colField') }}</th>
                                        <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colType') }}</th>
                                        <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colRequirement') }}</th>
                                        <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colFormat') }}</th>
                                        <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colExtraction') }}</th>
                                        <th class="px-3.5 py-2.5">{{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.colDescription') }}</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-stone-100 dark:divide-slate-800">
                                    @for (param of paramsList(); track param.field) {
                                        <tr class="align-top hover:bg-stone-50/60 dark:hover:bg-slate-800/40">
                                            <td class="px-3.5 py-3 font-mono font-bold text-stone-900 dark:text-white">
                                                {{ param.field }}
                                            </td>
                                            <td class="px-3.5 py-3 text-stone-600 dark:text-stone-300 font-mono">
                                                {{ param.type || 'String' }}
                                            </td>
                                            <td class="px-3.5 py-3">
                                                @if (param.requirementKind === 'required' || param.required) {
                                                    <span class="inline-flex rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                                                        {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.required') }}
                                                    </span>
                                                } @else if (param.requirementKind === 'conditional') {
                                                    <div class="flex flex-col gap-0.5">
                                                        <span class="inline-flex w-fit rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                                                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.conditional') }}
                                                        </span>
                                                        @if (param.conditionalHint) {
                                                            <span class="text-[10px] text-stone-500 dark:text-stone-400">
                                                                {{ param.conditionalHint }}
                                                            </span>
                                                        }
                                                    </div>
                                                } @else {
                                                    <span class="inline-flex rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600 dark:bg-slate-800 dark:text-stone-400">
                                                        {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.params.optional') }}
                                                    </span>
                                                }
                                            </td>
                                            <td class="px-3.5 py-3">
                                                @if (param.allowed?.length) {
                                                    <div class="flex flex-wrap gap-1 max-w-[140px]">
                                                        @for (val of param.allowed.slice(0, 6); track val) {
                                                            <span class="rounded bg-stone-100 px-1 py-0.5 font-mono text-[10px] text-stone-700 dark:bg-slate-800 dark:text-stone-300">{{ val }}</span>
                                                        }
                                                        @if (param.allowed.length > 6) {
                                                            <span class="text-[10px] text-stone-400">+{{ param.allowed.length - 6 }} more</span>
                                                        }
                                                    </div>
                                                } @else if (param.dateFormat) {
                                                    <span class="font-mono text-[10px] text-stone-500">{{ param.dateFormat }}</span>
                                                } @else {
                                                    <span class="text-stone-400">\u2014</span>
                                                }
                                            </td>
                                            <td class="px-3.5 py-3">
                                                <div class="flex items-center gap-1.5 font-medium text-blue-700 dark:text-blue-300 text-xs">
                                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">auto_awesome</mat-icon>
                                                    <span>{{ param.sourceHint }}</span>
                                                </div>
                                            </td>
                                            <td class="px-3.5 py-3 text-stone-600 dark:text-stone-300 max-w-[200px]">
                                                {{ param.description || '\u2014' }}
                                            </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    }
                </div>
            }

            <!-- TAB 3: SAMPLE RESPONSES -->
            @if (activeTab() === 'responses') {
                <div class="space-y-4">
                    <div>
                        <h4 class="text-sm font-bold text-stone-900 dark:text-white">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.responses.title') }}
                        </h4>
                        <p class="m-0 mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.responses.subtitle') }}
                        </p>
                    </div>

                    @if (!responseSamples().length) {
                        <p class="text-sm text-stone-500 italic">No response samples available.</p>
                    } @else {
                        <!-- Response Status Switcher Pills -->
                        <div class="flex flex-wrap items-center gap-2">
                            @for (res of responseSamples(); let i = $index; track res.status + i) {
                                <button
                                    type="button"
                                    class="response-pill"
                                    [class.is-selected]="selectedResponseIndex() === i"
                                    [class.is-hit]="res.isHit"
                                    [class.is-clean]="res.isClean"
                                    (click)="selectResponse(i)"
                                >
                                    @if (res.isHit) {
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">warning</mat-icon>
                                    } @else if (res.isClean) {
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">verified_user</mat-icon>
                                    }
                                    <span>{{ res.label }}</span>
                                </button>
                            }
                        </div>

                        <!-- Response Code Container -->
                        <div class="overflow-hidden rounded-xl border border-stone-200 dark:border-slate-800 bg-slate-950">
                            <div class="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-4 py-2 text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="font-mono text-emerald-400 font-bold">
                                        {{ currentResponse()?.status }}
                                    </span>
                                    <span class="text-slate-400">{{ currentResponse()?.label }}</span>
                                </div>
                                <button
                                    type="button"
                                    class="copy-btn"
                                    (click)="copy(currentResponse()?.formattedJson || '', 'response')"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                        {{ copiedKey() === 'response' ? 'check' : 'content_copy' }}
                                    </mat-icon>
                                    <span>{{ copiedKey() === 'response' ? t('smartEnrollProjects.setup.documents.screening.detailsModal.responses.copied') : t('smartEnrollProjects.setup.documents.screening.detailsModal.responses.copyJson') }}</span>
                                </button>
                            </div>

                            <pre class="hljs m-0 max-h-[380px] overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-100"><code [innerHTML]="highlightedResponseHtml()"></code></pre>
                        </div>

                        <p class="m-0 text-xs text-stone-500 dark:text-stone-400 italic">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.responses.notice') }}
                        </p>
                    }
                </div>
            }

            <!-- TAB 4: API EXAMPLE -->
            @if (activeTab() === 'code') {
                <div class="space-y-4">
                    <div>
                        <h4 class="text-sm font-bold text-stone-900 dark:text-white">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.code.title') }}
                        </h4>
                        <p class="m-0 mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.code.subtitle') }}
                        </p>
                    </div>

                    <!-- Code Language Selector -->
                    <div class="flex items-center gap-2">
                        @for (item of codeExamples(); let i = $index; track item.lang) {
                            <button
                                type="button"
                                class="lang-tab"
                                [class.is-selected]="selectedCodeIndex() === i"
                                (click)="selectCode(i)"
                            >
                                {{ item.label }}
                            </button>
                        }
                    </div>

                    <!-- Code Snippet Box -->
                    <div class="overflow-hidden rounded-xl border border-stone-200 dark:border-slate-800 bg-slate-950">
                        <div class="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-4 py-2 text-xs">
                            <span class="font-mono text-slate-400">{{ currentCodeExample()?.label }}</span>
                            <button
                                type="button"
                                class="copy-btn"
                                (click)="copy(currentCodeExample()?.code || '', 'code')"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                    {{ copiedKey() === 'code' ? 'check' : 'content_copy' }}
                                </mat-icon>
                                <span>{{ copiedKey() === 'code' ? t('smartEnrollProjects.setup.documents.screening.detailsModal.responses.copied') : t('smartEnrollProjects.setup.documents.screening.detailsModal.code.copyCode') }}</span>
                            </button>
                        </div>
                        <pre class="hljs m-0 max-h-[340px] overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-100"><code [innerHTML]="highlightedCodeHtml()"></code></pre>
                    </div>
                </div>
            }
        </div>

        <!-- Dialog Footer: Only 2 action areas, no redundant Close button -->
        <footer class="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-stone-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/90">
            <div class="flex flex-wrap items-center gap-2">
                <a
                    mat-stroked-button
                    [href]="docsUrl()"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="!rounded-xl"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] mr-1.5">open_in_new</mat-icon>
                    {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.actions.readDocs') }}
                </a>

                <a
                    mat-stroked-button
                    [href]="postmanUrl()"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="!rounded-xl"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] mr-1.5">play_arrow</mat-icon>
                    {{ t('smartEnrollProjects.setup.documents.screening.detailsModal.actions.tryInPostman') }}
                </a>
            </div>

            <div class="flex items-center gap-2">
                <button
                    mat-flat-button
                    [color]="isSelected() ? 'warn' : 'primary'"
                    (click)="toggleCheck()"
                    class="!rounded-xl shadow-sm"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px] mr-1.5">
                        {{ isSelected() ? 'remove_circle_outline' : 'add_circle_outline' }}
                    </mat-icon>
                    {{ isSelected() ? t('smartEnrollProjects.setup.documents.screening.detailsModal.meta.removeFromProject') : t('smartEnrollProjects.setup.documents.screening.detailsModal.meta.addToProject') }}
                </button>
            </div>
        </footer>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-enroll/projects/setup/steps/documents/criminal-check-detail-dialog/criminal-check-detail-dialog.component.scss */\n::ng-deep .criminal-check-dialog-panel {\n  max-width: min(840px, 95vw) !important;\n  max-height: min(880px, 92vh) !important;\n  padding: 0 !important;\n}\n::ng-deep .criminal-check-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  background-color: transparent !important;\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.2) !important;\n}\n::ng-deep .criminal-check-dialog-panel .mat-mdc-dialog-surface {\n  padding: 0 !important;\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n}\n.criminal-check-dialog {\n  --cl-card: rgb(255, 255, 255);\n  --cl-ink: rgb(15, 23, 42);\n  --cl-muted: rgb(100, 116, 139);\n  --cl-line: rgba(148, 163, 184, 0.22);\n}\n.nav-tab {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--cl-muted);\n  border-bottom: 2px solid transparent;\n  transition: color 150ms ease, border-bottom-color 150ms ease;\n}\n.nav-tab:hover {\n  color: var(--cl-ink);\n}\n.nav-tab.is-active {\n  color: rgb(37, 99, 235);\n  border-bottom-color: rgb(37, 99, 235);\n}\n:host-context(.dark) .nav-tab {\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .nav-tab:hover {\n  color: rgb(241, 245, 249);\n}\n:host-context(.dark) .nav-tab.is-active {\n  color: rgb(96, 165, 250);\n  border-bottom-color: rgb(96, 165, 250);\n}\n.count-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1px 6px;\n  border-radius: 999px;\n  font-size: 10px;\n  font-weight: 700;\n  background-color: rgba(148, 163, 184, 0.2);\n  color: inherit;\n}\n.stat-label {\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: rgb(100, 116, 139);\n}\n:host-context(.dark) .stat-label {\n  color: rgb(148, 163, 184);\n}\n.stat-value {\n  font-size: 13px;\n  font-weight: 600;\n  color: rgb(15, 23, 42);\n}\n:host-context(.dark) .stat-value {\n  color: rgb(241, 245, 249);\n}\n.response-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1px solid rgba(148, 163, 184, 0.25);\n  background-color: rgb(255, 255, 255);\n  color: rgb(71, 85, 105);\n  font-size: 12px;\n  font-weight: 600;\n  transition: all 150ms ease;\n}\n.response-pill:hover {\n  border-color: rgba(37, 99, 235, 0.5);\n  color: rgb(15, 23, 42);\n}\n.response-pill.is-selected {\n  background-color: rgb(15, 23, 42);\n  color: rgb(255, 255, 255);\n  border-color: transparent;\n}\n.response-pill.is-hit {\n  border-color: rgba(245, 158, 11, 0.4);\n  color: rgb(180, 83, 9);\n  background-color: rgba(254, 243, 199, 0.4);\n}\n.response-pill.is-hit.is-selected {\n  background-color: rgb(180, 83, 9);\n  color: #fff;\n  border-color: transparent;\n}\n.response-pill.is-clean {\n  border-color: rgba(16, 185, 129, 0.4);\n  color: rgb(4, 120, 87);\n  background-color: rgba(209, 250, 229, 0.4);\n}\n.response-pill.is-clean.is-selected {\n  background-color: rgb(4, 120, 87);\n  color: #fff;\n  border-color: transparent;\n}\n:host-context(.dark) .response-pill {\n  background-color: rgb(30, 41, 59);\n  border-color: rgba(51, 65, 85, 0.8);\n  color: rgb(203, 213, 225);\n}\n:host-context(.dark) .response-pill:hover {\n  color: #fff;\n}\n:host-context(.dark) .response-pill.is-selected {\n  background-color: rgb(241, 245, 249);\n  color: rgb(15, 23, 42);\n}\n:host-context(.dark) .response-pill.is-hit {\n  background-color: rgba(120, 53, 15, 0.3);\n  border-color: rgba(245, 158, 11, 0.4);\n  color: rgb(251, 191, 36);\n}\n:host-context(.dark) .response-pill.is-hit.is-selected {\n  background-color: rgb(245, 158, 11);\n  color: rgb(15, 23, 42);\n}\n:host-context(.dark) .response-pill.is-clean {\n  background-color: rgba(6, 78, 59, 0.3);\n  border-color: rgba(16, 185, 129, 0.4);\n  color: rgb(52, 211, 153);\n}\n:host-context(.dark) .response-pill.is-clean.is-selected {\n  background-color: rgb(16, 185, 129);\n  color: rgb(15, 23, 42);\n}\n.copy-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 3px 8px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.25);\n  background-color: rgba(255, 255, 255, 0.05);\n  color: rgb(203, 213, 225);\n  font-size: 11px;\n  font-weight: 500;\n  transition: all 150ms ease;\n}\n.copy-btn:hover {\n  background-color: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n.lang-tab {\n  padding: 4px 12px;\n  border-radius: 8px;\n  border: 1px solid rgba(148, 163, 184, 0.2);\n  background-color: rgba(248, 250, 252, 0.8);\n  color: rgb(100, 116, 139);\n  font-size: 12px;\n  font-weight: 600;\n  transition: all 150ms ease;\n}\n.lang-tab.is-selected {\n  background-color: rgb(15, 23, 42);\n  color: #fff;\n  border-color: transparent;\n}\n:host-context(.dark) .lang-tab {\n  background-color: rgb(30, 41, 59);\n  border-color: rgba(51, 65, 85, 0.6);\n  color: rgb(148, 163, 184);\n}\n:host-context(.dark) .lang-tab.is-selected {\n  background-color: rgb(241, 245, 249);\n  color: rgb(15, 23, 42);\n}\npre.hljs {\n  background-color: rgb(2, 6, 23);\n  color: rgb(226, 232, 240);\n  border-radius: 0.5rem;\n  margin: 0;\n}\n/*# sourceMappingURL=criminal-check-detail-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CriminalCheckDetailDialogComponent, { className: "CriminalCheckDetailDialogComponent", filePath: "src/app/modules/smart-enroll/projects/setup/steps/documents/criminal-check-detail-dialog/criminal-check-detail-dialog.component.ts", lineNumber: 56 });
})();

// src/app/modules/smart-enroll/projects/setup/steps/documents/document-verification-type/document-verification-type-list.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0, a1) => ({ category: a0, country: a1 });
var _c2 = (a0, a1) => ({ selected: a0, total: a1 });
var _c3 = (a0) => ({ categories: a0 });
var _forTrack02 = ($index, $item) => $item.country;
var _forTrack12 = ($index, $item) => $item._id;
function DocumentVerificationTypeListComponent_ng_container_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.empty"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_Conditional_3_For_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 13);
    \u0275\u0275text(1, " warning ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275property("matTooltip", t_r2("smartEnrollProjects.setup.documents.types.needsAttention"));
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_Conditional_3_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275elementStart(3, "button", 12);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_Conditional_3_For_5_Template_button_click_3_listener() {
      const \u0275$index_19_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.focusCountry(\u0275$index_19_r4));
    });
    \u0275\u0275template(4, DocumentVerificationTypeListComponent_ng_container_0_Conditional_3_For_5_Conditional_4_Template, 2, 1, "mat-icon", 13);
    \u0275\u0275elementStart(5, "span", 14);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 15);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_15_0;
    const group_r6 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    const g_r7 = ctx_r4.asGroup(group_r6);
    const countryValue_r8 = ((tmp_15_0 = g_r7.get("country")) == null ? null : tmp_15_0.value) || "";
    const needsAttention_r9 = ctx_r4.countryNeedsAttention(g_r7);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", needsAttention_r9 ? "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200" : "border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-600 dark:bg-gray-800 dark:text-stone-200");
    \u0275\u0275advance();
    \u0275\u0275conditional(needsAttention_r9 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", countryValue_r8 ? t_r2(ctx_r4.countryNameKey(countryValue_r8)) : t_r2("smartEnrollProjects.setup.documents.types.country"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.summaryDocs", \u0275\u0275pureFunction1(4, _c0, ctx_r4.totalSelected(g_r7))), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "p", 9);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 10);
    \u0275\u0275repeaterCreate(4, DocumentVerificationTypeListComponent_ng_container_0_Conditional_3_For_5_Template, 9, 6, "button", 11, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.countriesConfigured", \u0275\u0275pureFunction1(1, _c0, ctx_r4.documentTypes.controls.length)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r4.documentTypes.controls);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23)(1, "mat-icon", 31);
    \u0275\u0275text(2, " warning ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.needsAttention"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_20_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r12 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.category." + cat_r12), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(2, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_20_For_3_Template, 2, 1, "span", 33, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const activeCats_r13 = \u0275\u0275readContextLet(5);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(activeCats_r13);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_For_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-option", 34);
    \u0275\u0275listener("mousedown", function DocumentVerificationTypeListComponent_ng_container_0_For_5_For_30_Template_mat_option_mousedown_0_listener($event) {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView($event.preventDefault());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r15 = ctx.$implicit;
    const t_r2 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("value", c_r15.country);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2(c_r15.name), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.pickCountryFirst"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "mat-progress-spinner", 37);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2("smartEnrollProjects.setup.documents.types.loading"));
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const category_r17 = \u0275\u0275readContextLet(1);
    \u0275\u0275nextContext(3);
    const countryValue_r18 = \u0275\u0275readContextLet(1);
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.noTemplatesShort", \u0275\u0275pureFunction2(1, _c1, t_r2("smartEnrollProjects.setup.documents.category." + category_r17), countryValue_r18)), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const templates_r19 = \u0275\u0275readContextLet(2);
    const selected_r20 = \u0275\u0275readContextLet(3);
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.selectedOfAvailable", \u0275\u0275pureFunction2(1, _c2, selected_r20, templates_r19.length)), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const category_r17 = \u0275\u0275readContextLet(1);
    \u0275\u0275nextContext(3);
    const countryValue_r18 = \u0275\u0275readContextLet(1);
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.tryOtherCategories", \u0275\u0275pureFunction1(1, _c3, ctx_r4.otherCategoryLabels(countryValue_r18, category_r17))), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_16_Conditional_2_Template, 2, 3, "p", 47);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const category_r17 = \u0275\u0275readContextLet(1);
    const otherCategories_r23 = \u0275\u0275readContextLet(4);
    \u0275\u0275nextContext(3);
    const countryValue_r18 = \u0275\u0275readContextLet(1);
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.noTemplates", \u0275\u0275pureFunction2(2, _c1, t_r2("smartEnrollProjects.setup.documents.category." + category_r17), countryValue_r18)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(otherCategories_r23.length ? 2 : -1);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_0_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      \u0275\u0275nextContext(2);
      const category_r17 = \u0275\u0275readContextLet(1);
      const \u0275$index_35_r11 = \u0275\u0275nextContext(3).$index;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.toggleCategoryList(\u0275$index_35_r11, category_r17, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const listExpanded_r25 = \u0275\u0275readContextLet(5);
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275attribute("aria-expanded", listExpanded_r25);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", listExpanded_r25 ? "unfold_less" : "unfold_more", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", listExpanded_r25 ? t_r2("smartEnrollProjects.setup.documents.types.hideDocuments") : t_r2("smartEnrollProjects.setup.documents.types.showDocuments"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pt_r27 = \u0275\u0275nextContext().$implicit;
    const fieldsCount_r28 = \u0275\u0275readContextLet(1);
    const t_r2 = \u0275\u0275nextContext(7).$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("matTooltip", ctx_r4.templateFieldsTooltip(pt_r27));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartBusiness.setup.docs.ocrFieldsCount", \u0275\u0275pureFunction1(2, _c0, fieldsCount_r28)), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56)(1, "mat-icon", 31);
    \u0275\u0275text(2, " public ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(8).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.globalBadge"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Conditional_11_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r29);
      const pt_r27 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275nextContext(3);
      const configCtrl_r21 = \u0275\u0275readContextLet(0);
      const ctx_r4 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r4.toggleTemplateRequired(configCtrl_r21, pt_r27._id, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const reqMode_r30 = \u0275\u0275readContextLet(2);
    const t_r2 = \u0275\u0275nextContext(7).$implicit;
    \u0275\u0275property("ngClass", reqMode_r30 === "mandatory" ? "border-stone-900 bg-stone-900 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950" : "border-stone-200 bg-stone-100 text-stone-600 hover:bg-stone-200 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", reqMode_r30 === "mandatory" ? t_r2("smartBusiness.setup.docs.mandatory") : t_r2("smartBusiness.setup.docs.optional"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275elementStart(3, "li", 51)(4, "mat-checkbox", 52);
    \u0275\u0275listener("change", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Template_mat_checkbox_change_4_listener($event) {
      const pt_r27 = \u0275\u0275restoreView(_r26).$implicit;
      \u0275\u0275nextContext(3);
      const configCtrl_r21 = \u0275\u0275readContextLet(0);
      const ctx_r4 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r4.toggleTemplate(configCtrl_r21, pt_r27, $event.checked));
    });
    \u0275\u0275elementStart(5, "span", 53)(6, "span", 54);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Conditional_8_Template, 2, 4, "span", 55)(9, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Conditional_9_Template, 4, 1, "span", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 57);
    \u0275\u0275template(11, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Conditional_11_Template, 2, 2, "button", 58);
    \u0275\u0275elementStart(12, "button", 59);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Template_button_click_12_listener() {
      const pt_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(8);
      return \u0275\u0275resetView(ctx_r4.openPreview(pt_r27));
    });
    \u0275\u0275elementStart(13, "mat-icon", 60);
    \u0275\u0275text(14, " visibility ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const pt_r27 = ctx.$implicit;
    \u0275\u0275nextContext(3);
    const configCtrl_r21 = \u0275\u0275readContextLet(0);
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    const isSel_r31 = ctx_r4.isTemplateSelected(configCtrl_r21, pt_r27._id);
    \u0275\u0275advance();
    const fieldsCount_r32 = \u0275\u0275storeLet(ctx_r4.templateFieldsCount(pt_r27));
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r4.getTemplateRequired(configCtrl_r21, pt_r27._id));
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", isSel_r31);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r4.templateLabel(pt_r27), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(fieldsCount_r32 > 0 ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.isGlobalTemplate(pt_r27) ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r4.target === "business" && isSel_r31 ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", t_r2("smartEnrollProjects.setup.documents.types.preview"));
    \u0275\u0275attribute("aria-label", t_r2("smartEnrollProjects.setup.documents.types.preview"));
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 49);
    \u0275\u0275repeaterCreate(1, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_For_2_Template, 15, 9, "li", 51, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const templates_r19 = \u0275\u0275readContextLet(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(templates_r19);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_0_Template, 4, 3, "button", 48)(1, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Conditional_1_Template, 3, 0, "ul", 49);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const listExpanded_r25 = \u0275\u0275readContextLet(5);
    const canCollapseList_r33 = \u0275\u0275readContextLet(6);
    \u0275\u0275conditional(canCollapseList_r33 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(listExpanded_r25 ? 1 : -1);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2)(3)(4)(5)(6);
    \u0275\u0275elementStart(7, "div", 39)(8, "div", 41)(9, "div", 42)(10, "p", 43);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 44);
    \u0275\u0275template(13, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_13_Template, 1, 4)(14, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_14_Template, 1, 4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "mat-slide-toggle", 45);
    \u0275\u0275listener("change", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Template_mat_slide_toggle_change_15_listener($event) {
      \u0275\u0275restoreView(_r16);
      const configCtrl_r21 = \u0275\u0275readContextLet(0);
      const category_r17 = \u0275\u0275readContextLet(1);
      \u0275\u0275nextContext(3);
      const g_r22 = \u0275\u0275readContextLet(0);
      const countryValue_r18 = \u0275\u0275readContextLet(1);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.onActiveToggleChange(g_r22, configCtrl_r21, countryValue_r18, category_r17, $event.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_16_Template, 3, 5)(17, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Conditional_17_Template, 2, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_33_0;
    const cfg_r34 = ctx.$implicit;
    const \u0275$index_35_r11 = \u0275\u0275nextContext(3).$index;
    const countryValue_r18 = \u0275\u0275readContextLet(1);
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    const configCtrl_r35 = \u0275\u0275storeLet(cfg_r34);
    \u0275\u0275advance();
    const category_r36 = \u0275\u0275storeLet(((tmp_33_0 = configCtrl_r35.get("documentCategory")) == null ? null : tmp_33_0.value) || "");
    \u0275\u0275advance();
    const templates_r37 = \u0275\u0275storeLet(ctx_r4.templatesFor(countryValue_r18, category_r36));
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r4.selectedCount(configCtrl_r35));
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r4.categoriesWithTemplates(countryValue_r18, category_r36));
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r4.isCategoryListExpanded(\u0275$index_35_r11, category_r36, templates_r37.length));
    \u0275\u0275advance();
    \u0275\u0275storeLet(templates_r37.length > ctx_r4.categoryListCollapseThreshold);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r4.asGroup(configCtrl_r35));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.category." + category_r36), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(templates_r37.length === 0 ? 13 : 14);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", templates_r37.length === 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(templates_r37.length === 0 ? 16 : 17);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.activateHint"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275repeaterCreate(1, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_For_2_Template, 18, 12, "div", 39, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_Conditional_3_Template, 2, 1, "p", 40);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const g_r22 = \u0275\u0275readContextLet(0);
    const activeCats_r13 = \u0275\u0275readContextLet(5);
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.orderedConfigurationControls(g_r22));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(activeCats_r13.length === 0 ? 3 : -1);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_0_Template, 2, 1, "p", 35)(1, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_1_Template, 4, 1, "div", 36)(2, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Conditional_2_Template, 4, 1);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const countryValue_r18 = \u0275\u0275readContextLet(1);
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!countryValue_r18 ? 0 : ctx_r4.isLoading(countryValue_r18) ? 1 : 2);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0)(1)(2)(3)(4)(5);
    \u0275\u0275elementStart(6, "div", 5)(7, "div", 16)(8, "div", 17)(9, "button", 18);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Template_button_click_9_listener($event) {
      const \u0275$index_35_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.toggleCountry(\u0275$index_35_r11, $event));
    });
    \u0275\u0275elementStart(10, "mat-icon", 19);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 20)(13, "div", 21)(14, "span", 22);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_16_Template, 4, 1, "span", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 24)(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_20_Template, 4, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "mat-form-field", 25);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Template_mat_form_field_click_21_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(22, "mat-label");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "mat-icon", 26);
    \u0275\u0275text(25, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 27);
    \u0275\u0275listener("focus", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Template_input_focus_26_listener($event) {
      const \u0275$index_35_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.onCountrySearchFocus(\u0275$index_35_r11, $event.target));
    })("blur", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Template_input_blur_26_listener() {
      const \u0275$index_35_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.onCountrySearchBlur(\u0275$index_35_r11));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "mat-autocomplete", 28, 0);
    \u0275\u0275listener("optionSelected", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Template_mat_autocomplete_optionSelected_27_listener($event) {
      const \u0275$index_35_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.onCountryPicked(\u0275$index_35_r11, $event));
    });
    \u0275\u0275repeaterCreate(29, DocumentVerificationTypeListComponent_ng_container_0_For_5_For_30_Template, 2, 2, "mat-option", 29, _forTrack02);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "button", 30);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_For_5_Template_button_click_31_listener() {
      const \u0275$index_35_r11 = \u0275\u0275restoreView(_r10).$index;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.removeType(\u0275$index_35_r11));
    });
    \u0275\u0275elementStart(32, "mat-icon", 7);
    \u0275\u0275text(33, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(35, DocumentVerificationTypeListComponent_ng_container_0_For_5_Conditional_35_Template, 3, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_15_0;
    const group_r38 = ctx.$implicit;
    const \u0275$index_35_r11 = ctx.$index;
    const countryAuto_r39 = \u0275\u0275reference(28);
    const t_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    const g_r40 = \u0275\u0275storeLet(ctx_r4.asGroup(group_r38));
    \u0275\u0275advance();
    const countryValue_r41 = \u0275\u0275storeLet(((tmp_15_0 = g_r40.get("country")) == null ? null : tmp_15_0.value) || "");
    const expanded_r42 = ctx_r4.isCountryExpanded(\u0275$index_35_r11);
    const needsAttention_r43 = ctx_r4.countryNeedsAttention(g_r40);
    const selectedTotal_r44 = ctx_r4.totalSelected(g_r40);
    \u0275\u0275advance(4);
    const activeCats_r45 = \u0275\u0275storeLet(ctx_r4.activeCategories(g_r40));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", needsAttention_r43 ? "border-amber-300/80 dark:border-amber-800" : "border-stone-200/90 dark:border-gray-700")("formGroup", g_r40);
    \u0275\u0275attribute("id", "doc-country-" + \u0275$index_35_r11);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-expanded", expanded_r42)("aria-label", expanded_r42 ? t_r2("smartEnrollProjects.setup.documents.types.collapseCountry") : t_r2("smartEnrollProjects.setup.documents.types.expandCountry"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", expanded_r42 ? "expand_more" : "chevron_right", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", countryValue_r41 ? t_r2(ctx_r4.countryNameKey(countryValue_r41)) : t_r2("smartEnrollProjects.setup.documents.types.country"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(needsAttention_r43 ? 16 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.summaryDocs", \u0275\u0275pureFunction1(19, _c0, selectedTotal_r44)), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(activeCats_r45.length ? 20 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.country"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("formControl", ctx_r4.countrySearchCtrl(\u0275$index_35_r11))("placeholder", t_r2("smartEnrollProjects.setup.documents.types.searchCountry"))("matAutocomplete", countryAuto_r39);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r4.filteredCountries(\u0275$index_35_r11));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.remove"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(expanded_r42 ? 35 : -1);
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.invalid"), " ");
  }
}
function DocumentVerificationTypeListComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 2);
    \u0275\u0275template(2, DocumentVerificationTypeListComponent_ng_container_0_Conditional_2_Template, 2, 1, "p", 3)(3, DocumentVerificationTypeListComponent_ng_container_0_Conditional_3_Template, 6, 3, "div", 4);
    \u0275\u0275repeaterCreate(4, DocumentVerificationTypeListComponent_ng_container_0_For_5_Template, 36, 21, "div", 5, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(6, "button", 6);
    \u0275\u0275listener("click", function DocumentVerificationTypeListComponent_ng_container_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.addType());
    });
    \u0275\u0275elementStart(7, "mat-icon", 7);
    \u0275\u0275text(8, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, DocumentVerificationTypeListComponent_ng_container_0_Conditional_10_Template, 2, 1, "p", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r4.documentTypes.controls.length === 0 ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r4.documentTypes.controls);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r2("smartEnrollProjects.setup.documents.types.add"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.verificationErrors.length ? 10 : -1);
  }
}
var CATEGORY_LIST_COLLAPSE_THRESHOLD = 6;
var DocumentVerificationTypeListComponent = class _DocumentVerificationTypeListComponent {
  constructor() {
    this.target = "personal";
    this._factory = inject(SetupFormFactory);
    this._countries = inject(CountryService);
    this._setup = inject(SetupService);
    this._dialog = inject(MatDialog);
    this._cdr = inject(ChangeDetectorRef);
    this._destroyRef = inject(DestroyRef);
    this._host = inject(ElementRef);
    this._transloco = inject(TranslocoService);
    this.countries = this._countries.worldCountries;
    this._countrySearch = /* @__PURE__ */ new Map();
    this._pickingCountry = -1;
    this._templatesByCountry = {};
    this._loadingCountries = /* @__PURE__ */ new Set();
    this._fetchedCountries = /* @__PURE__ */ new Set();
    this._expandedCountries = /* @__PURE__ */ new Set();
    this._userCollapsedCountries = /* @__PURE__ */ new Set();
    this._expandedCategoryLists = /* @__PURE__ */ new Set();
    this._watchedGroups = /* @__PURE__ */ new WeakSet();
    this.categoryListCollapseThreshold = CATEGORY_LIST_COLLAPSE_THRESHOLD;
  }
  ngOnInit() {
    this._syncWatchedGroups();
    this.documentTypes?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => {
      this._syncWatchedGroups();
      this._cdr.markForCheck();
    });
  }
  _syncWatchedGroups() {
    if (!this.documentTypes?.controls)
      return;
    this.documentTypes.controls.forEach((ctrl, idx) => {
      const group = ctrl;
      if (!this._watchedGroups.has(group)) {
        this._watchedGroups.add(group);
        this._watchCountry(group);
      }
      const code = group.get("country")?.value || "";
      const searchCtrl = this._countrySearch.get(idx);
      if (searchCtrl && this._pickingCountry !== idx) {
        const expected = this._displayCountry(code);
        if (searchCtrl.value !== expected) {
          searchCtrl.setValue(expected, { emitEvent: false });
        }
      }
    });
  }
  get verificationErrors() {
    const errors = this.documentTypes?.errors;
    if (!errors)
      return [];
    return Object.keys(errors).filter((k) => errors[k] === true);
  }
  asGroup(control) {
    return control;
  }
  asArray(control) {
    return control;
  }
  /**
   * Transloco key for the country display name, or the raw code / empty.
   */
  countryNameKey(countryCode) {
    if (!countryCode)
      return "";
    const match = this.countries.find((c) => c.country === countryCode);
    return match?.name || countryCode;
  }
  countrySearchCtrl(index) {
    let ctrl = this._countrySearch.get(index);
    if (ctrl)
      return ctrl;
    const code = this.asGroup(this.documentTypes.at(index)).get("country")?.value || "";
    ctrl = new FormControl(this._displayCountry(code), { nonNullable: true });
    ctrl.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => this._cdr.markForCheck());
    this._countrySearch.set(index, ctrl);
    return ctrl;
  }
  filteredCountries(index) {
    const term = (this._countrySearch.get(index)?.value || "").trim().toLowerCase();
    const taken = this._takenCountries(index);
    return this.countries.filter((c) => {
      if (taken.has(c.country))
        return false;
      if (!term)
        return true;
      const label = this._transloco.translate(c.name).toLowerCase();
      return label.includes(term) || c.country.toLowerCase().includes(term);
    });
  }
  onCountrySearchFocus(index, input) {
    input.select();
  }
  onCountrySearchBlur(index) {
    setTimeout(() => {
      if (this._pickingCountry === index)
        return;
      const code = this.asGroup(this.documentTypes.at(index)).get("country")?.value || "";
      this.countrySearchCtrl(index).setValue(this._displayCountry(code), {
        emitEvent: false
      });
      this._cdr.markForCheck();
    }, 0);
  }
  onCountryPicked(index, event) {
    this._pickingCountry = index;
    const code = `${event.option.value || ""}`;
    const group = this.asGroup(this.documentTypes.at(index));
    group.get("country")?.setValue(code);
    group.get("country")?.markAsDirty();
    this.countrySearchCtrl(index).setValue(this._displayCountry(code), { emitEvent: false });
    this._cdr.markForCheck();
    setTimeout(() => {
      if (this._pickingCountry === index)
        this._pickingCountry = -1;
    }, 0);
  }
  totalSelected(group) {
    const arr = this.asArray(group.get("configurations"));
    if (!arr)
      return 0;
    return arr.controls.reduce((sum, cfg) => sum + this.selectedCount(cfg), 0);
  }
  /**
   * True when the country row needs user attention (empty, invalid, or no active category).
   */
  countryNeedsAttention(group) {
    const country = group.get("country")?.value || "";
    if (!country)
      return true;
    if (group.invalid)
      return true;
    if (this.activeCategories(group).length === 0)
      return true;
    return false;
  }
  isCountryExpanded(index) {
    const group = this.asGroup(this.documentTypes.at(index));
    if (this.countryNeedsAttention(group))
      return true;
    if (this._userCollapsedCountries.has(index))
      return false;
    if (this.target === "business" || index === 0)
      return true;
    return this._expandedCountries.has(index);
  }
  toggleCountry(index, event) {
    event?.stopPropagation();
    const group = this.asGroup(this.documentTypes.at(index));
    if (this.countryNeedsAttention(group))
      return;
    if (this.isCountryExpanded(index)) {
      this._userCollapsedCountries.add(index);
      this._expandedCountries.delete(index);
    } else {
      this._expandedCountries.add(index);
      this._userCollapsedCountries.delete(index);
    }
    this._cdr.markForCheck();
  }
  focusCountry(index) {
    this._expandedCountries.add(index);
    this._userCollapsedCountries.delete(index);
    this._cdr.markForCheck();
    queueMicrotask(() => {
      const el = this._host.nativeElement.querySelector(`#doc-country-${index}`);
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
  categoryListKey(countryIndex, category) {
    return `${countryIndex}:${category}`;
  }
  isCategoryListExpanded(countryIndex, category, templatesLength) {
    if (templatesLength === 0)
      return false;
    if (templatesLength <= CATEGORY_LIST_COLLAPSE_THRESHOLD)
      return true;
    return this._expandedCategoryLists.has(this.categoryListKey(countryIndex, category));
  }
  toggleCategoryList(countryIndex, category, event) {
    event?.stopPropagation();
    const key = this.categoryListKey(countryIndex, category);
    if (this._expandedCategoryLists.has(key)) {
      this._expandedCategoryLists.delete(key);
    } else {
      this._expandedCategoryLists.add(key);
    }
    this._cdr.markForCheck();
  }
  addType() {
    this._factory.addDocumentTypesWithDefaults(this.documentTypes, this.target);
    const lastIndex = this.documentTypes.length - 1;
    const last = this.documentTypes.at(lastIndex);
    this._watchCountry(last);
    this._expandedCountries.add(lastIndex);
    this._userCollapsedCountries.delete(lastIndex);
    this._factory.updateValidatorsForActiveState(this.documentTypes);
    this.documentTypes?.updateValueAndValidity();
    this._cdr.markForCheck();
  }
  removeType(index) {
    this.documentTypes.removeAt(index);
    this._reindexCollapseState(index);
    this._reindexCountrySearch(index);
    this._cdr.markForCheck();
  }
  activeCategories(group) {
    const arr = this.asArray(group.get("configurations"));
    return arr?.controls?.filter((c) => c.get("active")?.value).map((c) => c.get("documentCategory")?.value) ?? [];
  }
  isLoading(country) {
    return !!country && this._loadingCountries.has(country);
  }
  /** Templates available for a given country/category combo. Empty array when none. */
  templatesFor(country, category) {
    if (!country || !category)
      return [];
    return this._templatesByCountry[country]?.[category] || [];
  }
  /**
   * Categories with catalog templates first so empty Government ID does not
   * hide License (e.g. United States state driver licenses).
   */
  orderedConfigurationControls(group) {
    const country = group?.get("country")?.value;
    const arr = this.asArray(group?.get("configurations"));
    const controls = arr?.controls ? [...arr.controls] : [];
    if (!country || !this._fetchedCountries.has(country))
      return controls;
    return controls.sort((a, b) => {
      const catA = a.get("documentCategory")?.value;
      const catB = b.get("documentCategory")?.value;
      const countA = this.templatesFor(country, catA).length;
      const countB = this.templatesFor(country, catB).length;
      if (countA > 0 && countB === 0)
        return -1;
      if (countA === 0 && countB > 0)
        return 1;
      return 0;
    });
  }
  /** Other categories on this country that have catalog templates (for empty-state hints). */
  categoriesWithTemplates(country, excludeCategory) {
    if (!country)
      return [];
    const buckets = this._templatesByCountry[country] || {};
    return Object.keys(buckets).filter((category) => category !== excludeCategory && (buckets[category]?.length || 0) > 0);
  }
  /** Comma-separated translated labels for empty-state “try other categories” hints. */
  otherCategoryLabels(country, excludeCategory) {
    return this.categoriesWithTemplates(country, excludeCategory).map((category) => this._transloco.translate(`smartEnrollProjects.setup.documents.category.${category}`)).join(", ");
  }
  /** Helper to look up the populated DocumentType on a prompt template. */
  documentTypeOf(pt) {
    if (!pt?.documentType || typeof pt.documentType === "string")
      return null;
    return pt.documentType;
  }
  templateLabel(pt) {
    const dt = this.documentTypeOf(pt);
    return dt?.name || pt?.name || "";
  }
  /** True when the prompt template (or its populated DocumentType) is global (`country: 'World'`). */
  isGlobalTemplate(pt) {
    const ptCountry = pt?.country;
    const dtCountry = this.documentTypeOf(pt)?.country;
    return ptCountry === "World" || dtCountry === "World";
  }
  isTemplateSelected(configCtrl, promptTemplateId) {
    const arr = configCtrl?.get("documentTemplates");
    if (!arr)
      return false;
    return arr.controls.some((c) => {
      const val = c.get("promptTemplate")?.value;
      const id = val && typeof val === "object" ? val._id : val;
      return id === promptTemplateId;
    });
  }
  templateFieldsCount(pt) {
    const dt = this.documentTypeOf(pt);
    return pt?.fields?.length || dt?.fields?.length || 0;
  }
  templateFieldsTooltip(pt) {
    const dt = this.documentTypeOf(pt);
    const fields = pt?.fields?.length ? pt.fields : dt?.fields || [];
    if (!fields.length)
      return "";
    return fields.map((f) => `${f.name} (${f.mapKey})`).join(", ");
  }
  getTemplateRequired(configCtrl, promptTemplateId) {
    const arr = configCtrl?.get("documentTemplates");
    if (!arr)
      return "optional";
    const match = arr.controls.find((c) => {
      const val = c.get("promptTemplate")?.value;
      const id = val && typeof val === "object" ? val._id : val;
      return id === promptTemplateId;
    });
    return match?.get("required")?.value || "optional";
  }
  toggleTemplateRequired(configCtrl, promptTemplateId, event) {
    event?.stopPropagation();
    const arr = configCtrl?.get("documentTemplates");
    if (!arr)
      return;
    const match = arr.controls.find((c) => {
      const val = c.get("promptTemplate")?.value;
      const id = val && typeof val === "object" ? val._id : val;
      return id === promptTemplateId;
    });
    if (!match)
      return;
    const current = match.get("required")?.value === "mandatory" ? "mandatory" : "optional";
    const next = current === "mandatory" ? "optional" : "mandatory";
    match.get("required")?.setValue(next);
    match.markAsDirty();
    arr.markAsDirty();
    this._cdr.markForCheck();
  }
  toggleTemplate(configCtrl, pt, checked) {
    if (!pt?._id)
      return;
    const arr = configCtrl?.get("documentTemplates");
    const activeCtrl = configCtrl?.get("active");
    const category = configCtrl?.get("documentCategory")?.value || "";
    if (!arr)
      return;
    if (checked) {
      const placeholderIndex = arr.controls.findIndex((c) => !c.get("promptTemplate")?.value);
      if (placeholderIndex >= 0) {
        arr.removeAt(placeholderIndex);
      }
      const exists = arr.controls.some((c) => {
        const val = c.get("promptTemplate")?.value;
        const id = val && typeof val === "object" ? val._id : val;
        return id === pt._id;
      });
      if (!exists) {
        const defaultReq = this.target === "business" && (category === "business_document" || category === "tax_document") ? "mandatory" : "optional";
        arr.push(this._factory.createDocumentTemplateFormGroup({ promptTemplate: pt._id, required: defaultReq }, this.target));
      }
      activeCtrl?.setValue(true);
    } else {
      const idx = arr.controls.findIndex((c) => {
        const val = c.get("promptTemplate")?.value;
        const id = val && typeof val === "object" ? val._id : val;
        return id === pt._id;
      });
      if (idx >= 0)
        arr.removeAt(idx);
      const stillSelected = arr.controls.some((c) => !!c.get("promptTemplate")?.value);
      if (!stillSelected)
        activeCtrl?.setValue(false);
    }
    arr.markAsDirty();
    arr.updateValueAndValidity();
    configCtrl?.updateValueAndValidity();
    this.documentTypes?.updateValueAndValidity();
    this._cdr.markForCheck();
  }
  selectedCount(configCtrl) {
    const arr = configCtrl?.get("documentTemplates");
    if (!arr)
      return 0;
    return arr.controls.filter((c) => !!c.get("promptTemplate")?.value).length;
  }
  /**
   * When a category toggle turns on: pre-select **all** templates for that bucket so UX is opt-out.
   * When it turns off: clear selections (prior behavior).
   */
  onActiveToggleChange(documentGroup, configCtrl, countryValue, category, checked) {
    if (!checked) {
      const arr = configCtrl?.get("documentTemplates");
      if (!arr)
        return;
      for (let i = arr.length - 1; i >= 0; i--) {
        if (arr.at(i).get("promptTemplate")?.value)
          arr.removeAt(i);
      }
      arr.markAsDirty();
      arr.updateValueAndValidity();
      configCtrl?.updateValueAndValidity();
      documentGroup?.updateValueAndValidity();
      this.documentTypes?.updateValueAndValidity();
      this._cdr.markForCheck();
      return;
    }
    const templates = this.templatesFor(countryValue, category);
    this._selectAllTemplates(configCtrl, templates);
    documentGroup?.updateValueAndValidity();
    configCtrl?.updateValueAndValidity();
    this.documentTypes?.updateValueAndValidity();
    this._cdr.markForCheck();
  }
  _selectAllTemplates(configCtrl, templates) {
    if (!templates.length)
      return;
    for (const pt of templates) {
      if (!pt?._id)
        continue;
      if (this.isTemplateSelected(configCtrl, pt._id))
        continue;
      this.toggleTemplate(configCtrl, pt, true);
    }
  }
  /**
   * If templates load after `active` was already true (e.g. latency), backfill selections.
   */
  _selectAllTemplatesForActiveEmptyCategories(country) {
    if (!this.documentTypes?.length)
      return;
    for (const ctrl of this.documentTypes.controls) {
      const dg = ctrl;
      if (dg.get("country")?.value !== country)
        continue;
      const configs = dg.get("configurations");
      if (!configs)
        continue;
      for (let i = 0; i < configs.length; i++) {
        const configCtrl = configs.at(i);
        if (!configCtrl.get("active")?.value)
          continue;
        const category = configCtrl.get("documentCategory")?.value;
        const templates = this.templatesFor(country, category);
        if (!templates.length)
          continue;
        if (this.selectedCount(configCtrl) > 0)
          continue;
        this._selectAllTemplates(configCtrl, templates);
      }
    }
  }
  openPreview(pt) {
    const dt = this.documentTypeOf(pt);
    const data = {
      name: dt?.name || pt?.name || "",
      code: dt?.code,
      country: dt?.country || pt?.country,
      category: pt?.documentCategory || dt?.category,
      description: pt?.description,
      fields: pt?.fields?.length ? pt.fields : dt?.fields || [],
      frontImage: dt?.frontImage,
      backImage: dt?.backImage
    };
    this._dialog.open(DocumentTypePreviewDialogComponent, {
      data,
      width: "720px",
      maxWidth: "95vw",
      maxHeight: "90vh",
      autoFocus: false
    });
  }
  _reindexCollapseState(removedIndex) {
    const nextExpanded = /* @__PURE__ */ new Set();
    const nextCollapsed = /* @__PURE__ */ new Set();
    for (const i of this._expandedCountries) {
      if (i === removedIndex)
        continue;
      nextExpanded.add(i > removedIndex ? i - 1 : i);
    }
    for (const i of this._userCollapsedCountries) {
      if (i === removedIndex)
        continue;
      nextCollapsed.add(i > removedIndex ? i - 1 : i);
    }
    this._expandedCountries = nextExpanded;
    this._userCollapsedCountries = nextCollapsed;
    const nextCategory = /* @__PURE__ */ new Set();
    for (const key of this._expandedCategoryLists) {
      const [idxStr, category] = key.split(":");
      const idx = Number(idxStr);
      if (Number.isNaN(idx) || idx === removedIndex)
        continue;
      const newIdx = idx > removedIndex ? idx - 1 : idx;
      nextCategory.add(`${newIdx}:${category}`);
    }
    this._expandedCategoryLists = nextCategory;
  }
  _reindexCountrySearch(removedIndex) {
    const next = /* @__PURE__ */ new Map();
    for (const [i, ctrl] of this._countrySearch) {
      if (i === removedIndex)
        continue;
      next.set(i > removedIndex ? i - 1 : i, ctrl);
    }
    this._countrySearch = next;
  }
  _takenCountries(exceptIndex) {
    const taken = /* @__PURE__ */ new Set();
    this.documentTypes?.controls.forEach((ctrl, i) => {
      if (i === exceptIndex)
        return;
      const code = ctrl.get("country")?.value;
      if (code)
        taken.add(code);
    });
    return taken;
  }
  _displayCountry(code) {
    if (!code)
      return "";
    return this._transloco.translate(this.countryNameKey(code));
  }
  _watchCountry(group) {
    const countryCtrl = group?.get("country");
    if (!countryCtrl)
      return;
    const initial = countryCtrl.value;
    if (initial)
      this._fetchTemplatesForCountry(initial);
    countryCtrl.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((country) => {
      if (country)
        this._fetchTemplatesForCountry(country);
      this._cdr.markForCheck();
    });
  }
  _fetchTemplatesForCountry(country) {
    if (!country)
      return;
    if (this._loadingCountries.has(country))
      return;
    if (this._fetchedCountries.has(country))
      return;
    this._loadingCountries.add(country);
    this._cdr.markForCheck();
    this._setup.listAllPromptTemplates({
      in_country: country === "World" ? ["World"] : [country, "World"],
      populates: ["documentType"]
    }).subscribe({
      next: (response) => {
        const buckets = {};
        for (const pt of response?.data || []) {
          const dt = this.documentTypeOf(pt);
          const category = pt.documentCategory || dt?.category;
          if (!category)
            continue;
          if (!buckets[category])
            buckets[category] = [];
          buckets[category].push(pt);
        }
        Object.keys(buckets).forEach((k) => buckets[k].sort((a, b) => this.templateLabel(a).localeCompare(this.templateLabel(b))));
        this._templatesByCountry[country] = buckets;
        this._fetchedCountries.add(country);
        this._loadingCountries.delete(country);
        this._selectAllTemplatesForActiveEmptyCategories(country);
        this._cdr.markForCheck();
      },
      error: () => {
        this._templatesByCountry[country] = {};
        this._fetchedCountries.add(country);
        this._loadingCountries.delete(country);
        this._cdr.markForCheck();
      }
    });
  }
  static {
    this.\u0275fac = function DocumentVerificationTypeListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DocumentVerificationTypeListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentVerificationTypeListComponent, selectors: [["document-verification-type-list"]], inputs: { form: "form", documentTypes: "documentTypes", target: "target" }, decls: 1, vars: 0, consts: [["countryAuto", "matAutocomplete"], [4, "transloco"], [1, "flex", "flex-col", "gap-3"], [1, "rounded-xl", "border", "border-dashed", "border-stone-300/80", "px-4", "py-6", "text-center", "text-xs", "text-stone-500", "dark:border-gray-700", "dark:text-stone-400"], [1, "flex", "flex-col", "gap-2", "rounded-xl", "border", "border-stone-200/90", "bg-white", "px-3", "py-3", "dark:border-gray-700", "dark:bg-gray-900/60"], [1, "flex", "flex-col", "gap-3", "rounded-2xl", "border", "bg-stone-50", "p-4", "dark:bg-gray-900/40", 3, "ngClass", "formGroup"], ["mat-stroked-button", "", "type", "button", 1, "self-start", "rounded-xl", 3, "click"], [1, "!h-4", "!w-4"], [1, "text-xs", "text-red-700", "dark:text-red-300"], [1, "m-0", "text-xs", "font-semibold", "text-stone-700", "dark:text-stone-200"], [1, "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "inline-flex", "max-w-full", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-1", "text-left", "text-[11px]", "transition-colors", 3, "ngClass"], ["type", "button", 1, "inline-flex", "max-w-full", "items-center", "gap-1.5", "rounded-full", "border", "px-2.5", "py-1", "text-left", "text-[11px]", "transition-colors", 3, "click", "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "!leading-none", "text-amber-600", "dark:text-amber-300", 3, "matTooltip"], [1, "truncate", "font-medium"], [1, "flex-shrink-0", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "flex-1", "flex-col", "gap-2"], ["type", "button", 1, "flex", "w-full", "items-start", "gap-2", "rounded-lg", "text-left", 3, "click"], [1, "mt-0.5", "!h-5", "!w-5", "flex-shrink-0", "text-stone-500", "dark:text-stone-400"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "text-sm", "font-semibold", "text-stone-800", "dark:text-stone-100"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-amber-100", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-amber-800", "dark:bg-amber-950/50", "dark:text-amber-200"], [1, "mt-1", "flex", "flex-wrap", "items-center", "gap-1.5", "text-[11px]", "text-stone-500", "dark:text-stone-400"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "min-w-[16rem]", "max-w-md", 3, "click"], ["matPrefix", "", 1, "!h-4", "!w-4", "text-stone-400"], ["matInput", "", "type", "text", "autocomplete", "off", 3, "focus", "blur", "formControl", "placeholder", "matAutocomplete"], ["autoActiveFirstOption", "", 3, "optionSelected"], [3, "value"], ["mat-stroked-button", "", "type", "button", "color", "warn", 1, "rounded-full", 3, "click"], [1, "!h-3", "!w-3", "!text-[12px]", "!leading-3"], ["aria-hidden", "true"], [1, "rounded-full", "border", "border-stone-200", "bg-white", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-stone-600", "dark:border-gray-600", "dark:bg-gray-800", "dark:text-stone-300"], [3, "mousedown", "value"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "flex", "items-center", "gap-2", "py-3", "text-xs", "text-stone-500", "dark:text-stone-400"], ["mode", "indeterminate", "diameter", "18"], [1, "flex", "flex-col", "gap-3", "border-t", "border-stone-200/80", "pt-3", "dark:border-gray-700"], [1, "flex", "flex-col", "gap-3", "rounded-xl", "border", "border-stone-200/80", "bg-white", "p-3", "dark:border-gray-700", "dark:bg-gray-900", 3, "formGroup"], [1, "text-[11px]", "text-amber-700", "dark:text-amber-400"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "min-w-0"], [1, "m-0", "text-sm", "font-semibold", "text-stone-800", "dark:text-stone-100"], [1, "m-0", "mt-0.5", "text-[11px]", "text-stone-500", "dark:text-stone-400"], ["formControlName", "active", 3, "change", "disabled"], [1, "text-[11px]", "text-stone-500", "dark:text-stone-400"], [1, "text-[11px]", "text-amber-700", "dark:text-amber-300"], ["type", "button", "mat-stroked-button", "", 1, "self-start", "rounded-lg", "!text-xs"], [1, "m-0", "flex", "list-none", "flex-col", "gap-1.5", "p-0"], ["type", "button", "mat-stroked-button", "", 1, "self-start", "rounded-lg", "!text-xs", 3, "click"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "border-stone-200/70", "px-3", "py-2", "dark:border-gray-700"], [1, "min-w-0", "flex-1", 3, "change", "checked"], [1, "inline-flex", "min-w-0", "flex-wrap", "items-center", "gap-1.5"], [1, "truncate", "text-sm", "text-stone-800", "dark:text-stone-100"], [1, "inline-flex", "flex-shrink-0", "items-center", "gap-1", "rounded-full", "border", "border-emerald-200", "bg-emerald-50", "px-2", "py-0.5", "text-[10px]", "font-medium", "text-emerald-700", "dark:border-emerald-900", "dark:bg-emerald-950/40", "dark:text-emerald-300", 3, "matTooltip"], [1, "inline-flex", "flex-shrink-0", "items-center", "gap-1", "rounded-full", "border", "border-blue-200", "bg-blue-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", "text-blue-700", "dark:border-blue-900", "dark:bg-blue-950/40", "dark:text-blue-200"], [1, "flex", "flex-shrink-0", "items-center", "gap-1.5"], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "transition-colors", 3, "ngClass"], ["type", "button", "mat-icon-button", "", 1, "!h-8", "!w-8", "!min-w-0", "flex-shrink-0", 3, "click", "matTooltip"], [1, "!h-4", "!w-4", "text-stone-600", "dark:text-stone-300"], ["type", "button", 1, "rounded-full", "border", "px-2.5", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "transition-colors", 3, "click", "ngClass"]], template: function DocumentVerificationTypeListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, DocumentVerificationTypeListComponent_ng_container_0_Template, 11, 3, "ng-container", 1);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      ReactiveFormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      FormControlDirective,
      FormGroupDirective,
      FormControlName,
      MatAutocompleteModule,
      MatAutocomplete,
      MatOption,
      MatAutocompleteTrigger,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatCheckboxModule,
      MatCheckbox,
      MatDialogModule,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatPrefix,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSlideToggleModule,
      MatSlideToggle,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoDirective
    ], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DocumentVerificationTypeListComponent, [{
    type: Component,
    args: [{ selector: "document-verification-type-list", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatAutocompleteModule,
      MatButtonModule,
      MatCheckboxModule,
      MatDialogModule,
      MatFormFieldModule,
      MatIconModule,
      MatInputModule,
      MatProgressSpinnerModule,
      MatSlideToggleModule,
      MatTooltipModule,
      TranslocoModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <div class="flex flex-col gap-3">
        @if (documentTypes.controls.length === 0) {
            <p
                class="rounded-xl border border-dashed border-stone-300/80 px-4 py-6 text-center text-xs text-stone-500 dark:border-gray-700 dark:text-stone-400"
            >
                {{ t('smartEnrollProjects.setup.documents.types.empty') }}
            </p>
        } @else {
            <div
                class="flex flex-col gap-2 rounded-xl border border-stone-200/90 bg-white px-3 py-3 dark:border-gray-700 dark:bg-gray-900/60"
            >
                <p class="m-0 text-xs font-semibold text-stone-700 dark:text-stone-200">
                    {{
                        t('smartEnrollProjects.setup.documents.types.countriesConfigured', {
                            count: documentTypes.controls.length,
                        })
                    }}
                </p>
                <div class="flex flex-wrap gap-1.5">
                    @for (group of documentTypes.controls; track group; let i = $index) {
                        @let g = asGroup(group);
                        @let countryValue = g.get('country')?.value || '';
                        @let needsAttention = countryNeedsAttention(g);
                        <button
                            type="button"
                            class="inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-left text-[11px] transition-colors"
                            [ngClass]="
                                needsAttention
                                    ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                                    : 'border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-600 dark:bg-gray-800 dark:text-stone-200'
                            "
                            (click)="focusCountry(i)"
                        >
                            @if (needsAttention) {
                                <mat-icon
                                    class="!h-3.5 !w-3.5 !text-[14px] !leading-none text-amber-600 dark:text-amber-300"
                                    [matTooltip]="
                                        t(
                                            'smartEnrollProjects.setup.documents.types.needsAttention'
                                        )
                                    "
                                >
                                    warning
                                </mat-icon>
                            }
                            <span class="truncate font-medium">
                                {{
                                    countryValue
                                        ? t(countryNameKey(countryValue))
                                        : t('smartEnrollProjects.setup.documents.types.country')
                                }}
                            </span>
                            <span class="flex-shrink-0 text-stone-500 dark:text-stone-400">
                                {{
                                    t('smartEnrollProjects.setup.documents.types.summaryDocs', {
                                        count: totalSelected(g),
                                    })
                                }}
                            </span>
                        </button>
                    }
                </div>
            </div>
        }

        @for (group of documentTypes.controls; track group; let i = $index) {
            @let g = asGroup(group);
            @let countryValue = g.get('country')?.value || '';
            @let expanded = isCountryExpanded(i);
            @let needsAttention = countryNeedsAttention(g);
            @let selectedTotal = totalSelected(g);
            @let activeCats = activeCategories(g);

            <div
                [attr.id]="'doc-country-' + i"
                class="flex flex-col gap-3 rounded-2xl border bg-stone-50 p-4 dark:bg-gray-900/40"
                [ngClass]="
                    needsAttention
                        ? 'border-amber-300/80 dark:border-amber-800'
                        : 'border-stone-200/90 dark:border-gray-700'
                "
                [formGroup]="g"
            >
                <div class="flex flex-wrap items-start justify-between gap-3">
                    <div class="flex min-w-0 flex-1 flex-col gap-2">
                        <button
                            type="button"
                            class="flex w-full items-start gap-2 rounded-lg text-left"
                            (click)="toggleCountry(i, $event)"
                            [attr.aria-expanded]="expanded"
                            [attr.aria-label]="
                                expanded
                                    ? t('smartEnrollProjects.setup.documents.types.collapseCountry')
                                    : t('smartEnrollProjects.setup.documents.types.expandCountry')
                            "
                        >
                            <mat-icon
                                class="mt-0.5 !h-5 !w-5 flex-shrink-0 text-stone-500 dark:text-stone-400"
                            >
                                {{ expanded ? 'expand_more' : 'chevron_right' }}
                            </mat-icon>
                            <div class="min-w-0 flex-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span
                                        class="text-sm font-semibold text-stone-800 dark:text-stone-100"
                                    >
                                        {{
                                            countryValue
                                                ? t(countryNameKey(countryValue))
                                                : t(
                                                      'smartEnrollProjects.setup.documents.types.country'
                                                  )
                                        }}
                                    </span>
                                    @if (needsAttention) {
                                        <span
                                            class="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                                        >
                                            <mat-icon class="!h-3 !w-3 !text-[12px] !leading-3">
                                                warning
                                            </mat-icon>
                                            {{
                                                t(
                                                    'smartEnrollProjects.setup.documents.types.needsAttention'
                                                )
                                            }}
                                        </span>
                                    }
                                </div>
                                <div
                                    class="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400"
                                >
                                    <span>
                                        {{
                                            t(
                                                'smartEnrollProjects.setup.documents.types.summaryDocs',
                                                {
                                                    count: selectedTotal,
                                                }
                                            )
                                        }}
                                    </span>
                                    @if (activeCats.length) {
                                        <span aria-hidden="true">\xB7</span>
                                        @for (cat of activeCats; track cat) {
                                            <span
                                                class="rounded-full border border-stone-200 bg-white px-2 py-0.5 text-[10px] font-medium text-stone-600 dark:border-gray-600 dark:bg-gray-800 dark:text-stone-300"
                                            >
                                                {{
                                                    t(
                                                        'smartEnrollProjects.setup.documents.category.' +
                                                            cat
                                                    )
                                                }}
                                            </span>
                                        }
                                    }
                                </div>
                            </div>
                        </button>

                        <mat-form-field
                            appearance="outline"
                            subscriptSizing="dynamic"
                            class="min-w-[16rem] max-w-md"
                            (click)="$event.stopPropagation()"
                        >
                            <mat-label>
                                {{ t('smartEnrollProjects.setup.documents.types.country') }}
                            </mat-label>
                            <mat-icon matPrefix class="!h-4 !w-4 text-stone-400">search</mat-icon>
                            <input
                                matInput
                                type="text"
                                autocomplete="off"
                                [formControl]="countrySearchCtrl(i)"
                                [placeholder]="
                                    t('smartEnrollProjects.setup.documents.types.searchCountry')
                                "
                                [matAutocomplete]="countryAuto"
                                (focus)="onCountrySearchFocus(i, $any($event.target))"
                                (blur)="onCountrySearchBlur(i)"
                            />
                            <mat-autocomplete
                                #countryAuto="matAutocomplete"
                                autoActiveFirstOption
                                (optionSelected)="onCountryPicked(i, $event)"
                            >
                                @for (c of filteredCountries(i); track c.country) {
                                    <mat-option
                                        [value]="c.country"
                                        (mousedown)="$event.preventDefault()"
                                    >
                                        {{ t(c.name) }}
                                    </mat-option>
                                }
                            </mat-autocomplete>
                        </mat-form-field>
                    </div>

                    <button
                        mat-stroked-button
                        type="button"
                        color="warn"
                        class="rounded-full"
                        (click)="removeType(i)"
                    >
                        <mat-icon class="!h-4 !w-4">delete</mat-icon>
                        {{ t('smartEnrollProjects.setup.documents.types.remove') }}
                    </button>
                </div>

                @if (expanded) {
                    @if (!countryValue) {
                        <p class="text-xs text-stone-500 dark:text-stone-400">
                            {{ t('smartEnrollProjects.setup.documents.types.pickCountryFirst') }}
                        </p>
                    } @else if (isLoading(countryValue)) {
                        <div
                            class="flex items-center gap-2 py-3 text-xs text-stone-500 dark:text-stone-400"
                        >
                            <mat-progress-spinner
                                mode="indeterminate"
                                diameter="18"
                            ></mat-progress-spinner>
                            <span>{{
                                t('smartEnrollProjects.setup.documents.types.loading')
                            }}</span>
                        </div>
                    } @else {
                        <div
                            class="flex flex-col gap-3 border-t border-stone-200/80 pt-3 dark:border-gray-700"
                        >
                            @for (cfg of orderedConfigurationControls(g); track cfg) {
                                @let configCtrl = cfg;
                                @let category = configCtrl.get('documentCategory')?.value || '';
                                @let templates = templatesFor(countryValue, category);
                                @let selected = selectedCount(configCtrl);
                                @let otherCategories =
                                    categoriesWithTemplates(countryValue, category);
                                @let listExpanded =
                                    isCategoryListExpanded(i, category, templates.length);
                                @let canCollapseList =
                                    templates.length > categoryListCollapseThreshold;

                                <div
                                    class="flex flex-col gap-3 rounded-xl border border-stone-200/80 bg-white p-3 dark:border-gray-700 dark:bg-gray-900"
                                    [formGroup]="asGroup(configCtrl)"
                                >
                                    <div class="flex items-start justify-between gap-3">
                                        <div class="min-w-0">
                                            <p
                                                class="m-0 text-sm font-semibold text-stone-800 dark:text-stone-100"
                                            >
                                                {{
                                                    t(
                                                        'smartEnrollProjects.setup.documents.category.' +
                                                            category
                                                    )
                                                }}
                                            </p>
                                            <p
                                                class="m-0 mt-0.5 text-[11px] text-stone-500 dark:text-stone-400"
                                            >
                                                @if (templates.length === 0) {
                                                    {{
                                                        t(
                                                            'smartEnrollProjects.setup.documents.types.noTemplatesShort',
                                                            {
                                                                category: t(
                                                                    'smartEnrollProjects.setup.documents.category.' +
                                                                        category
                                                                ),
                                                                country: countryValue,
                                                            }
                                                        )
                                                    }}
                                                } @else {
                                                    {{
                                                        t(
                                                            'smartEnrollProjects.setup.documents.types.selectedOfAvailable',
                                                            {
                                                                selected: selected,
                                                                total: templates.length,
                                                            }
                                                        )
                                                    }}
                                                }
                                            </p>
                                        </div>
                                        <mat-slide-toggle
                                            formControlName="active"
                                            [disabled]="templates.length === 0"
                                            (change)="
                                                onActiveToggleChange(
                                                    g,
                                                    configCtrl,
                                                    countryValue,
                                                    category,
                                                    $event.checked
                                                )
                                            "
                                        ></mat-slide-toggle>
                                    </div>

                                    @if (templates.length === 0) {
                                        <p class="text-[11px] text-stone-500 dark:text-stone-400">
                                            {{
                                                t(
                                                    'smartEnrollProjects.setup.documents.types.noTemplates',
                                                    {
                                                        category: t(
                                                            'smartEnrollProjects.setup.documents.category.' +
                                                                category
                                                        ),
                                                        country: countryValue,
                                                    }
                                                )
                                            }}
                                        </p>
                                        @if (otherCategories.length) {
                                            <p
                                                class="text-[11px] text-amber-700 dark:text-amber-300"
                                            >
                                                {{
                                                    t(
                                                        'smartEnrollProjects.setup.documents.types.tryOtherCategories',
                                                        {
                                                            categories: otherCategoryLabels(
                                                                countryValue,
                                                                category
                                                            ),
                                                        }
                                                    )
                                                }}
                                            </p>
                                        }
                                    } @else {
                                        @if (canCollapseList) {
                                            <button
                                                type="button"
                                                mat-stroked-button
                                                class="self-start rounded-lg !text-xs"
                                                (click)="toggleCategoryList(i, category, $event)"
                                                [attr.aria-expanded]="listExpanded"
                                            >
                                                <mat-icon class="!h-4 !w-4">
                                                    {{
                                                        listExpanded ? 'unfold_less' : 'unfold_more'
                                                    }}
                                                </mat-icon>
                                                {{
                                                    listExpanded
                                                        ? t(
                                                              'smartEnrollProjects.setup.documents.types.hideDocuments'
                                                          )
                                                        : t(
                                                              'smartEnrollProjects.setup.documents.types.showDocuments'
                                                          )
                                                }}
                                            </button>
                                        }

                                        @if (listExpanded) {
                                            <ul class="m-0 flex list-none flex-col gap-1.5 p-0">
                                                @for (pt of templates; track pt._id) {
                                                    @let isSel =
                                                        isTemplateSelected(configCtrl, pt._id);
                                                    @let fieldsCount = templateFieldsCount(pt);
                                                    @let reqMode =
                                                        getTemplateRequired(configCtrl, pt._id);
                                                    <li
                                                        class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200/70 px-3 py-2 dark:border-gray-700"
                                                    >
                                                        <mat-checkbox
                                                            [checked]="isSel"
                                                            (change)="
                                                                toggleTemplate(
                                                                    configCtrl,
                                                                    pt,
                                                                    $event.checked
                                                                )
                                                            "
                                                            class="min-w-0 flex-1"
                                                        >
                                                            <span
                                                                class="inline-flex min-w-0 flex-wrap items-center gap-1.5"
                                                            >
                                                                <span
                                                                    class="truncate text-sm text-stone-800 dark:text-stone-100"
                                                                >
                                                                    {{ templateLabel(pt) }}
                                                                </span>
                                                                @if (fieldsCount > 0) {
                                                                    <span
                                                                        class="inline-flex flex-shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                                                                        [matTooltip]="
                                                                            templateFieldsTooltip(
                                                                                pt
                                                                            )
                                                                        "
                                                                    >
                                                                        {{
                                                                            t(
                                                                                'smartBusiness.setup.docs.ocrFieldsCount',
                                                                                {
                                                                                    count: fieldsCount,
                                                                                }
                                                                            )
                                                                        }}
                                                                    </span>
                                                                }
                                                                @if (isGlobalTemplate(pt)) {
                                                                    <span
                                                                        class="inline-flex flex-shrink-0 items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200"
                                                                    >
                                                                        <mat-icon
                                                                            class="!h-3 !w-3 !text-[12px] !leading-3"
                                                                        >
                                                                            public
                                                                        </mat-icon>
                                                                        {{
                                                                            t(
                                                                                'smartEnrollProjects.setup.documents.types.globalBadge'
                                                                            )
                                                                        }}
                                                                    </span>
                                                                }
                                                            </span>
                                                        </mat-checkbox>
                                                        <div
                                                            class="flex flex-shrink-0 items-center gap-1.5"
                                                        >
                                                            @if (target === 'business' && isSel) {
                                                                <button
                                                                    type="button"
                                                                    class="rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider transition-colors"
                                                                    [ngClass]="
                                                                        reqMode === 'mandatory'
                                                                            ? 'border-stone-900 bg-stone-900 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-stone-950'
                                                                            : 'border-stone-200 bg-stone-100 text-stone-600 hover:bg-stone-200 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300'
                                                                    "
                                                                    (click)="
                                                                        toggleTemplateRequired(
                                                                            configCtrl,
                                                                            pt._id,
                                                                            $event
                                                                        )
                                                                    "
                                                                >
                                                                    {{
                                                                        reqMode === 'mandatory'
                                                                            ? t(
                                                                                  'smartBusiness.setup.docs.mandatory'
                                                                              )
                                                                            : t(
                                                                                  'smartBusiness.setup.docs.optional'
                                                                              )
                                                                    }}
                                                                </button>
                                                            }
                                                            <button
                                                                type="button"
                                                                mat-icon-button
                                                                class="!h-8 !w-8 !min-w-0 flex-shrink-0"
                                                                (click)="openPreview(pt)"
                                                                [matTooltip]="
                                                                    t(
                                                                        'smartEnrollProjects.setup.documents.types.preview'
                                                                    )
                                                                "
                                                                [attr.aria-label]="
                                                                    t(
                                                                        'smartEnrollProjects.setup.documents.types.preview'
                                                                    )
                                                                "
                                                            >
                                                                <mat-icon
                                                                    class="!h-4 !w-4 text-stone-600 dark:text-stone-300"
                                                                >
                                                                    visibility
                                                                </mat-icon>
                                                            </button>
                                                        </div>
                                                    </li>
                                                }
                                            </ul>
                                        }
                                    }
                                </div>
                            }
                        </div>

                        @if (activeCats.length === 0) {
                            <p class="text-[11px] text-amber-700 dark:text-amber-400">
                                {{ t('smartEnrollProjects.setup.documents.types.activateHint') }}
                            </p>
                        }
                    }
                }
            </div>
        }

        <button mat-stroked-button type="button" class="self-start rounded-xl" (click)="addType()">
            <mat-icon class="!h-4 !w-4">add</mat-icon>
            {{ t('smartEnrollProjects.setup.documents.types.add') }}
        </button>

        @if (verificationErrors.length) {
            <p class="text-xs text-red-700 dark:text-red-300">
                {{ t('smartEnrollProjects.setup.documents.types.invalid') }}
            </p>
        }
    </div>
</ng-container>
` }]
  }], null, { form: [{
    type: Input
  }], documentTypes: [{
    type: Input
  }], target: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentVerificationTypeListComponent, { className: "DocumentVerificationTypeListComponent", filePath: "src/app/modules/smart-enroll/projects/setup/steps/documents/document-verification-type/document-verification-type-list.component.ts", lineNumber: 82 });
})();

export {
  SetupService,
  SetupFormFactory,
  CriminalCheckDetailDialogComponent,
  DocumentVerificationTypeListComponent
};
//# sourceMappingURL=chunk-6YRUOXG5.js.map
