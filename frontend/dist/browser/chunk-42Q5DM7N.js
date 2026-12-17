import {
  MatChipsModule
} from "./chunk-YXUCLLMN.js";
import {
  AttachmentService
} from "./chunk-ORV4REKF.js";
import {
  MatAutocomplete,
  MatAutocompleteModule,
  MatAutocompleteTrigger
} from "./chunk-RRK5XOQ3.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
import {
  CountryService
} from "./chunk-EWT2CZE3.js";
import {
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-X3UUREAC.js";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel
} from "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  MaxLengthValidator,
  NgControl,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  ɵNgNoValidate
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
  TranslocoDirective,
  TranslocoModule,
  TranslocoService,
  takeUntilDestroyed
} from "./chunk-6OLU52GS.js";
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  NgClass,
  NgForOf,
  NgIf,
  Optional,
  Output,
  Self,
  Subject,
  inject,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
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
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-enroll/projects/setup/steps/basic-setup/basic-setup.component.ts
var _c0 = () => ({ number: 1 });
var _c1 = () => ({ number: 2 });
var _c2 = () => ({ number: 3 });
var _c3 = (a0) => ({ count: a0 });
var _c4 = () => ({ number: 4 });
var _forTrack0 = ($index, $item) => $item.code;
var _forTrack1 = ($index, $item) => $item.country;
function SetupBasicSetupComponent_ng_container_0_For_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 21);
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
function SetupBasicSetupComponent_ng_container_0_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", t_r3("country_name.world"), " ");
  }
}
function SetupBasicSetupComponent_ng_container_0_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.journey.countriesCount", \u0275\u0275pureFunction1(1, _c3, ctx_r3.allowedCountries.length)), " ");
  }
}
function SetupBasicSetupComponent_ng_container_0_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function SetupBasicSetupComponent_ng_container_0_Conditional_74_Template_button_click_0_listener() {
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
function SetupBasicSetupComponent_ng_container_0_Conditional_75_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 43)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 44);
    \u0275\u0275listener("click", function SetupBasicSetupComponent_ng_container_0_Conditional_75_For_2_Template_button_click_3_listener() {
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
function SetupBasicSetupComponent_ng_container_0_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275repeaterCreate(1, SetupBasicSetupComponent_ng_container_0_Conditional_75_For_2_Template, 6, 2, "span", 43, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.allowedCountries);
  }
}
function SetupBasicSetupComponent_ng_container_0_For_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 21);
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
function SetupBasicSetupComponent_ng_container_0_For_153_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 21);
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
function SetupBasicSetupComponent_ng_container_0_Template(rf, ctx) {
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
    \u0275\u0275elementStart(24, "span", 11)(25, "mat-icon", 12);
    \u0275\u0275text(26, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span");
    \u0275\u0275text(28);
    \u0275\u0275elementStart(29, "strong");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(31, "div", 13)(32, "div", 14)(33, "mat-form-field", 15)(34, "mat-label");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275element(36, "input", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 17);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 18)(40, "mat-form-field", 15)(41, "mat-label");
    \u0275\u0275text(42);
    \u0275\u0275elementEnd();
    \u0275\u0275element(43, "input", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "mat-form-field", 15)(45, "mat-label");
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "mat-select", 20);
    \u0275\u0275repeaterCreate(48, SetupBasicSetupComponent_ng_container_0_For_49_Template, 2, 2, "mat-option", 21, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 22)(51, "mat-icon");
    \u0275\u0275text(52, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span");
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(55, "li", 6)(56, "div", 7);
    \u0275\u0275text(57, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "section", 8)(59, "header", 9)(60, "div")(61, "span", 10);
    \u0275\u0275text(62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "h3");
    \u0275\u0275text(64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "p");
    \u0275\u0275text(66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "span", 23);
    \u0275\u0275template(68, SetupBasicSetupComponent_ng_container_0_Conditional_68_Template, 1, 1)(69, SetupBasicSetupComponent_ng_container_0_Conditional_69_Template, 1, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(70, "div", 24)(71, "div", 25)(72, "span", 26);
    \u0275\u0275text(73);
    \u0275\u0275elementEnd();
    \u0275\u0275template(74, SetupBasicSetupComponent_ng_container_0_Conditional_74_Template, 5, 1, "button", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(75, SetupBasicSetupComponent_ng_container_0_Conditional_75_Template, 3, 0, "div", 28);
    \u0275\u0275elementStart(76, "mat-form-field", 15)(77, "mat-label");
    \u0275\u0275text(78);
    \u0275\u0275elementEnd();
    \u0275\u0275element(79, "input", 29);
    \u0275\u0275elementStart(80, "mat-autocomplete", 30, 0);
    \u0275\u0275listener("optionSelected", function SetupBasicSetupComponent_ng_container_0_Template_mat_autocomplete_optionSelected_80_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onAllowedCountryPicked($event));
    });
    \u0275\u0275repeaterCreate(82, SetupBasicSetupComponent_ng_container_0_For_83_Template, 2, 2, "mat-option", 21, _forTrack1);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(84, "li", 6)(85, "div", 7);
    \u0275\u0275text(86, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "section", 8)(88, "header", 9)(89, "div")(90, "span", 10);
    \u0275\u0275text(91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "h3");
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "p");
    \u0275\u0275text(95);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(96, "span", 23);
    \u0275\u0275text(97);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(98, "div", 13)(99, "div", 18)(100, "mat-form-field", 15)(101, "mat-label");
    \u0275\u0275text(102);
    \u0275\u0275elementEnd();
    \u0275\u0275element(103, "input", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "mat-form-field", 15)(105, "mat-label");
    \u0275\u0275text(106);
    \u0275\u0275elementEnd();
    \u0275\u0275element(107, "input", 32);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(108, "li", 33)(109, "div", 7);
    \u0275\u0275text(110, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "section", 8)(112, "header", 9)(113, "div")(114, "span", 10);
    \u0275\u0275text(115);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "h3");
    \u0275\u0275text(117);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "p");
    \u0275\u0275text(119);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(120, "span", 23);
    \u0275\u0275text(121);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(122, "div", 13)(123, "div", 18)(124, "mat-form-field", 15)(125, "mat-label");
    \u0275\u0275text(126);
    \u0275\u0275elementEnd();
    \u0275\u0275element(127, "input", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(128, "mat-form-field", 15)(129, "mat-label");
    \u0275\u0275text(130);
    \u0275\u0275elementEnd();
    \u0275\u0275element(131, "input", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(132, "mat-form-field", 36)(133, "mat-label");
    \u0275\u0275text(134);
    \u0275\u0275elementEnd();
    \u0275\u0275element(135, "input", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(136, "mat-form-field", 36)(137, "mat-label");
    \u0275\u0275text(138);
    \u0275\u0275elementEnd();
    \u0275\u0275element(139, "input", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(140, "mat-form-field", 15)(141, "mat-label");
    \u0275\u0275text(142);
    \u0275\u0275elementEnd();
    \u0275\u0275element(143, "input", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(144, "mat-form-field", 15)(145, "mat-label");
    \u0275\u0275text(146);
    \u0275\u0275elementEnd();
    \u0275\u0275element(147, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(148, "mat-form-field", 36)(149, "mat-label");
    \u0275\u0275text(150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(151, "mat-select", 41);
    \u0275\u0275repeaterCreate(152, SetupBasicSetupComponent_ng_container_0_For_153_Template, 2, 2, "mat-option", 21, _forTrack1);
    \u0275\u0275elementEnd()()()()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const allowedCountriesAuto_r10 = \u0275\u0275reference(81);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r3.form);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.journey.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.journey.subtitle"));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(47, _c0)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.identity.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.identity.subtitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.identity.defaultLanguage"), ": ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.defaultLanguageLabel);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.identity.name"));
    \u0275\u0275advance();
    \u0275\u0275property("maxlength", ctx_r3.MAX_NAME_LENGTH + 1);
    \u0275\u0275advance();
    \u0275\u0275classProp("char-counter--warning", ctx_r3.nameLengthStatus === "warning")("char-counter--danger", ctx_r3.nameLengthStatus === "danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r3.nameLength, "/", ctx_r3.MAX_NAME_LENGTH, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.identity.contactEmail"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.identity.defaultLanguage"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.defaultLanguages);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.identity.defaultLanguageHint"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(48, _c1)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.allowed.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.allowed.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.hasWorldAllowed ? 68 : 69);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.journey.selectedCountriesLabel"), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r3.hasWorldAllowed ? 74 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.allowedCountries.length ? 75 : -1);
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
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.compliance.privacyUrl"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.basicSetup.compliance.termsUrl"), " ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.documents.journey.stage", \u0275\u0275pureFunction0(52, _c4)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.subtitle"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.isDpoConfigured ? t_r3("smartEnrollProjects.setup.basicSetup.journey.configured") : t_r3("smartEnrollProjects.setup.basicSetup.journey.notConfigured"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.name"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.email"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.address"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.address2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.city"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.postalCode"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3("smartEnrollProjects.setup.basicSetup.dpo.country"));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.filteredDataProtectionCountries);
  }
}
var PROJECT_DEFAULT_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Espa\xF1ol" },
  { code: "br", label: "Portugu\xEAs" },
  { code: "fr", label: "Fran\xE7ais" },
  { code: "ja", label: "\u65E5\u672C\u8A9E" },
  { code: "kr", label: "\uD55C\uAD6D\uC5B4" },
  { code: "cn", label: "\u4E2D\u6587" }
];
var SetupBasicSetupComponent = class _SetupBasicSetupComponent {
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
    this.dataProtectionCountrySearch = "";
    this.MAX_NAME_LENGTH = 60;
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
    const code = this.form?.get("defaultLanguage")?.value || "en";
    return this.defaultLanguages.find((l) => l.code === code)?.label || "English";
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
  allowWorld() {
    this._setAllowedCountries(["All"]);
    this._cdr.markForCheck();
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
  get allowedCountries() {
    return this.form?.get("allowedCountries")?.value || [];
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
  /** `setValue` updates the list without marking the form dirty, so Continue would skip the save. */
  _setAllowedCountries(countries) {
    const control = this.form?.get("allowedCountries");
    control?.setValue(countries);
    control?.markAsDirty();
  }
  countryLabel(country) {
    if (country === "All") {
      return this._transloco.translate("country_name.world");
    }
    const found = this.countries.find((c) => c.country === country);
    return found ? this._transloco.translate(found.name) : country;
  }
  static {
    this.\u0275fac = function SetupBasicSetupComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SetupBasicSetupComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SetupBasicSetupComponent, selectors: [["setup-basic-setup"]], inputs: { form: "form", loading: "loading", saving: "saving" }, features: [\u0275\u0275NgOnChangesFeature], decls: 1, vars: 0, consts: [["allowedCountriesAuto", "matAutocomplete"], [4, "transloco"], [1, "basic-setup-journey", 3, "formGroup"], [1, "basic-setup-intro"], [1, "basic-setup-intro__icon"], [1, "basic-setup-timeline"], [1, "basic-setup-stage"], [1, "basic-setup-stage__marker"], [1, "basic-setup-panel"], [1, "basic-setup-panel__header"], [1, "basic-setup-panel__eyebrow"], [1, "basic-setup-panel__status", "basic-setup-panel__status--lang"], ["aria-hidden", "true"], [1, "panel-body"], [1, "name-field-wrapper"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "formControlName", "name", "autocomplete", "off", 3, "maxlength"], [1, "char-counter"], [1, "field-grid"], ["matInput", "", "formControlName", "contactEmail", "type", "email", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["formControlName", "defaultLanguage"], [3, "value"], [1, "language-note"], [1, "basic-setup-panel__status"], [1, "countries-box"], [1, "countries-box__top"], [1, "countries-box__label"], ["type", "button", 1, "world-pill-btn"], [1, "country-chips"], ["matInput", "", "type", "text", "autocomplete", "off", 3, "formControl", "placeholder", "matAutocomplete"], [3, "optionSelected"], ["matInput", "", "formControlName", "privacyUrl", "type", "url", "placeholder", "https://", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["matInput", "", "formControlName", "termsAndConditionsUrl", "type", "url", "placeholder", "https://", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["formGroupName", "dataProtection", 1, "basic-setup-stage"], ["matInput", "", "formControlName", "name", "autocomplete", "name"], ["matInput", "", "formControlName", "email", "type", "email", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "field-grid__full"], ["matInput", "", "formControlName", "address", "autocomplete", "address-line1"], ["matInput", "", "formControlName", "address2", "autocomplete", "address-line2"], ["matInput", "", "formControlName", "city", "autocomplete", "address-level2"], ["matInput", "", "formControlName", "postalCode", "autocomplete", "postal-code"], ["formControlName", "country"], ["type", "button", 1, "world-pill-btn", 3, "click"], [1, "country-chip"], ["type", "button", 1, "country-chip__remove", 3, "click"]], template: function SetupBasicSetupComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SetupBasicSetupComponent_ng_container_0_Template, 154, 53, "ng-container", 1);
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
    ], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.basic-setup-journey[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.basic-setup-intro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.basic-setup-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.basic-setup-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.basic-setup-intro__icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.basic-setup-timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.basic-setup-stage[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.basic-setup-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.basic-setup-stage__marker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.basic-setup-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.basic-setup-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.basic-setup-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.basic-setup-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.basic-setup-panel__eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.basic-setup-panel__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.basic-setup-panel__status--lang[_ngcontent-%COMP%] {\n  gap: 0.35rem;\n  font-weight: 500;\n}\n.basic-setup-panel__status--lang[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n  color: #78716c;\n}\n.basic-setup-panel__status--lang[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.panel-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.name-field-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n.char-counter--danger[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.language-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.language-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label[_ngcontent-%COMP%] {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\n.country-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_nghost-%COMP%]   .basic-setup-intro[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-intro[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n.dark[_nghost-%COMP%]   .basic-setup-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .basic-setup-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .basic-setup-intro__icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-intro__icon[_ngcontent-%COMP%] {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .basic-setup-stage[_ngcontent-%COMP%]:not(:last-child)::before, .dark   [_nghost-%COMP%]   .basic-setup-stage[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: #334155;\n}\n.dark[_nghost-%COMP%]   .basic-setup-stage__marker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-stage__marker[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .basic-setup-panel[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-panel[_ngcontent-%COMP%] {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n.dark[_nghost-%COMP%]   .basic-setup-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-panel__header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #f8fafc;\n}\n.dark[_nghost-%COMP%]   .basic-setup-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-panel__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .basic-setup-panel__eyebrow[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-panel__eyebrow[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .basic-setup-panel__status[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-panel__status[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n.dark[_nghost-%COMP%]   .basic-setup-panel__status--lang[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .basic-setup-panel__status--lang[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--warning[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n.dark[_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .char-counter--danger[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.dark[_nghost-%COMP%]   .language-note[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .language-note[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .language-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .language-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%] {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n.dark[_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper, .dark   [_nghost-%COMP%]   .countries-box[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n.dark[_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .countries-box__label[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n.dark[_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .world-pill-btn[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n.dark[_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip[_ngcontent-%COMP%] {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.dark[_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .country-chip__remove[_ngcontent-%COMP%]:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n@media (max-width: 768px) {\n  .basic-setup-stage[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .basic-setup-stage[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .basic-setup-stage__marker[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .basic-setup-panel__header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=basic-setup.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SetupBasicSetupComponent, [{
    type: Component,
    args: [{ selector: "setup-basic-setup", standalone: true, imports: [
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
    <form [formGroup]="form" class="basic-setup-journey">
        <div class="basic-setup-intro">
            <div class="basic-setup-intro__icon">
                <mat-icon>tune</mat-icon>
            </div>
            <div>
                <h2>{{ t('smartEnrollProjects.setup.basicSetup.journey.title') }}</h2>
                <p>{{ t('smartEnrollProjects.setup.basicSetup.journey.subtitle') }}</p>
            </div>
        </div>

        <ol class="basic-setup-timeline">
            <!-- Stage 1: Project identity -->
            <li class="basic-setup-stage">
                <div class="basic-setup-stage__marker">1</div>
                <section class="basic-setup-panel">
                    <header class="basic-setup-panel__header">
                        <div>
                            <span class="basic-setup-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 1 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.basicSetup.identity.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.basicSetup.identity.subtitle') }}</p>
                        </div>
                        <span class="basic-setup-panel__status basic-setup-panel__status--lang">
                            <mat-icon aria-hidden="true">translate</mat-icon>
                            <span>
                                {{ t('smartEnrollProjects.setup.basicSetup.identity.defaultLanguage') }}:
                                <strong>{{ defaultLanguageLabel }}</strong>
                            </span>
                        </span>
                    </header>

                    <div class="panel-body">
                        <div class="name-field-wrapper">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.identity.name') }}</mat-label>
                                <input
                                    matInput
                                    formControlName="name"
                                    [maxlength]="MAX_NAME_LENGTH + 1"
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
                                <mat-label>
                                    {{ t('smartEnrollProjects.setup.basicSetup.identity.contactEmail') }}
                                </mat-label>
                                <input
                                    matInput
                                    formControlName="contactEmail"
                                    type="email"
                                    autocomplete="email"
                                    autocorrect="off"
                                    autocapitalize="none"
                                    spellcheck="false"
                                />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>
                                    {{ t('smartEnrollProjects.setup.basicSetup.identity.defaultLanguage') }}
                                </mat-label>
                                <mat-select formControlName="defaultLanguage">
                                    @for (lang of defaultLanguages; track lang.code) {
                                        <mat-option [value]="lang.code">{{ lang.label }}</mat-option>
                                    }
                                </mat-select>
                            </mat-form-field>
                        </div>

                        <div class="language-note">
                            <mat-icon>translate</mat-icon>
                            <span>{{ t('smartEnrollProjects.setup.basicSetup.identity.defaultLanguageHint') }}</span>
                        </div>
                    </div>
                </section>
            </li>

            <!-- Stage 2: Allowed countries -->
            <li class="basic-setup-stage">
                <div class="basic-setup-stage__marker">2</div>
                <section class="basic-setup-panel">
                    <header class="basic-setup-panel__header">
                        <div>
                            <span class="basic-setup-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 2 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.basicSetup.allowed.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.basicSetup.allowed.subtitle') }}</p>
                        </div>
                        <span class="basic-setup-panel__status">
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
            <li class="basic-setup-stage">
                <div class="basic-setup-stage__marker">3</div>
                <section class="basic-setup-panel">
                    <header class="basic-setup-panel__header">
                        <div>
                            <span class="basic-setup-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 3 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.basicSetup.compliance.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.basicSetup.compliance.subtitle') }}</p>
                        </div>
                        <span class="basic-setup-panel__status">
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
                                <mat-label>
                                    {{ t('smartEnrollProjects.setup.basicSetup.compliance.privacyUrl') }}
                                </mat-label>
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
                                <mat-label>
                                    {{ t('smartEnrollProjects.setup.basicSetup.compliance.termsUrl') }}
                                </mat-label>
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
            <li class="basic-setup-stage" formGroupName="dataProtection">
                <div class="basic-setup-stage__marker">4</div>
                <section class="basic-setup-panel">
                    <header class="basic-setup-panel__header">
                        <div>
                            <span class="basic-setup-panel__eyebrow">
                                {{ t('smartEnrollProjects.setup.documents.journey.stage', { number: 4 }) }}
                            </span>
                            <h3>{{ t('smartEnrollProjects.setup.basicSetup.dpo.title') }}</h3>
                            <p>{{ t('smartEnrollProjects.setup.basicSetup.dpo.subtitle') }}</p>
                        </div>
                        <span class="basic-setup-panel__status">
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
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.dpo.name') }}</mat-label>
                                <input matInput formControlName="name" autocomplete="name" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.dpo.email') }}</mat-label>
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
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.dpo.address') }}</mat-label>
                                <input matInput formControlName="address" autocomplete="address-line1" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="field-grid__full">
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.dpo.address2') }}</mat-label>
                                <input matInput formControlName="address2" autocomplete="address-line2" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.dpo.city') }}</mat-label>
                                <input matInput formControlName="city" autocomplete="address-level2" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.dpo.postalCode') }}</mat-label>
                                <input matInput formControlName="postalCode" autocomplete="postal-code" />
                            </mat-form-field>

                            <mat-form-field appearance="outline" subscriptSizing="dynamic" class="field-grid__full">
                                <mat-label>{{ t('smartEnrollProjects.setup.basicSetup.dpo.country') }}</mat-label>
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
`, styles: ['/* src/app/modules/smart-enroll/projects/setup/steps/basic-setup/basic-setup.component.scss */\n:host {\n  display: block;\n}\n.basic-setup-journey {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.basic-setup-intro {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.25rem 1.5rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.15rem;\n  background:\n    linear-gradient(\n      135deg,\n      #fafaf9 0%,\n      #ffffff 70%);\n}\n.basic-setup-intro h2 {\n  margin: 0;\n  color: #1c1917;\n  font-size: 1.125rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.basic-setup-intro p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.875rem;\n  line-height: 1.45;\n}\n.basic-setup-intro__icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  border-radius: 0.85rem;\n  background: #1c1917;\n  color: #ffffff;\n  flex-shrink: 0;\n}\n.basic-setup-timeline {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.basic-setup-stage {\n  position: relative;\n  display: grid;\n  grid-template-columns: 2.25rem minmax(0, 1fr);\n  gap: 1rem;\n  align-items: stretch;\n}\n.basic-setup-stage:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  top: 2.4rem;\n  bottom: -1.15rem;\n  left: 1.08rem;\n  width: 1px;\n  background: #e7e5e4;\n}\n.basic-setup-stage__marker {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  margin-top: 0.2rem;\n  border-radius: 999px;\n  border: 1px solid #d6d3d1;\n  background: #1c1917;\n  color: #ffffff;\n  font-size: 0.8rem;\n  font-weight: 600;\n  z-index: 1;\n}\n.basic-setup-panel {\n  min-width: 0;\n  border: 1px solid #e7e5e4;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.04);\n  overflow: hidden;\n}\n.basic-setup-panel__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1.35rem 1.5rem 0;\n}\n.basic-setup-panel__header h3 {\n  margin: 0.2rem 0 0;\n  color: #1c1917;\n  font-size: 1rem;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.basic-setup-panel__header p {\n  margin: 0.25rem 0 0;\n  color: #57534e;\n  font-size: 0.84rem;\n  line-height: 1.45;\n}\n.basic-setup-panel__eyebrow {\n  display: inline-block;\n  color: #78716c;\n  font-size: 0.7rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.basic-setup-panel__status {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 0.32rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #fafaf9;\n  color: #292524;\n  font-size: 0.75rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.basic-setup-panel__status--lang {\n  gap: 0.35rem;\n  font-weight: 500;\n}\n.basic-setup-panel__status--lang mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n  color: #78716c;\n}\n.basic-setup-panel__status--lang strong {\n  font-weight: 600;\n}\n.panel-body {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n}\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.9rem;\n}\n.field-grid__full {\n  grid-column: 1/-1;\n}\n.name-field-wrapper {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.char-counter {\n  align-self: flex-end;\n  color: #78716c;\n  font-size: 0.72rem;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.char-counter--warning {\n  color: #b45309;\n}\n.char-counter--danger {\n  color: #dc2626;\n}\n.language-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.6rem;\n  padding: 0.8rem 0.95rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 0.9rem;\n  background: #fafaf9;\n  color: #57534e;\n  font-size: 0.78rem;\n  line-height: 1.45;\n}\n.language-note mat-icon {\n  width: 1.05rem;\n  height: 1.05rem;\n  font-size: 1.05rem;\n  color: #78716c;\n  flex-shrink: 0;\n  margin-top: 0.08rem;\n}\n.countries-box {\n  display: flex;\n  flex-direction: column;\n  gap: 0.9rem;\n  margin: 1.25rem 1.5rem 1.5rem;\n  padding: 1.1rem 1.2rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n}\n.countries-box__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.countries-box__label {\n  color: #44403c;\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.world-pill-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  padding: 0.32rem 0.7rem;\n  border: 1px solid #d6d3d1;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.74rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 140ms ease, border-color 140ms ease;\n}\n.world-pill-btn:hover {\n  background: #f5f5f4;\n  border-color: #a8a29e;\n}\n.world-pill-btn mat-icon {\n  width: 0.95rem;\n  height: 0.95rem;\n  font-size: 0.95rem;\n}\n.country-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.country-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.36rem 0.45rem 0.36rem 0.75rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 999px;\n  background: #ffffff;\n  color: #1c1917;\n  font-size: 0.78rem;\n  font-weight: 500;\n  box-shadow: 0 1px 1px rgba(28, 25, 23, 0.03);\n}\n.country-chip__remove {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.35rem;\n  height: 1.35rem;\n  border: 0;\n  border-radius: 999px;\n  background: transparent;\n  color: #78716c;\n  cursor: pointer;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.country-chip__remove:hover {\n  background: #f5f5f4;\n  color: #1c1917;\n}\n.country-chip__remove mat-icon {\n  width: 0.9rem;\n  height: 0.9rem;\n  font-size: 0.9rem;\n}\n:host-context(.dark) {\n  color-scheme: dark;\n}\n:host-context(.dark) .basic-setup-intro {\n  border-color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #131c31 70%);\n}\n:host-context(.dark) .basic-setup-intro h2 {\n  color: #f8fafc;\n}\n:host-context(.dark) .basic-setup-intro p {\n  color: #94a3b8;\n}\n:host-context(.dark) .basic-setup-intro__icon {\n  border: 1px solid #334155;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .basic-setup-stage:not(:last-child)::before {\n  background: #334155;\n}\n:host-context(.dark) .basic-setup-stage__marker {\n  border-color: #475569;\n  background: #1e293b;\n  color: #f8fafc;\n}\n:host-context(.dark) .basic-setup-panel {\n  border-color: #1e293b;\n  background: #0f172a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);\n}\n:host-context(.dark) .basic-setup-panel__header h3 {\n  color: #f8fafc;\n}\n:host-context(.dark) .basic-setup-panel__header p {\n  color: #94a3b8;\n}\n:host-context(.dark) .basic-setup-panel__eyebrow {\n  color: #94a3b8;\n}\n:host-context(.dark) .basic-setup-panel__status {\n  border-color: #334155;\n  background: #1e293b;\n  color: #e2e8f0;\n}\n:host-context(.dark) .basic-setup-panel__status--lang mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter {\n  color: #94a3b8;\n}\n:host-context(.dark) .char-counter--warning {\n  color: #fbbf24;\n}\n:host-context(.dark) .char-counter--danger {\n  color: #fca5a5;\n}\n:host-context(.dark) .language-note {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n  color: #cbd5e1;\n}\n:host-context(.dark) .language-note mat-icon {\n  color: #94a3b8;\n}\n:host-context(.dark) .countries-box {\n  border-color: #334155;\n  background: rgba(30, 41, 59, 0.55);\n}\n:host-context(.dark) .countries-box ::ng-deep .mat-mdc-form-field.mat-form-field-appearance-outline .mat-mdc-text-field-wrapper {\n  background-color: rgba(15, 23, 42, 0.85);\n}\n:host-context(.dark) .countries-box__label {\n  color: #cbd5e1;\n}\n:host-context(.dark) .world-pill-btn {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n}\n:host-context(.dark) .world-pill-btn:hover {\n  background: #1e293b;\n  border-color: #64748b;\n}\n:host-context(.dark) .country-chip {\n  border-color: #475569;\n  background: #0f172a;\n  color: #f1f5f9;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n}\n:host-context(.dark) .country-chip__remove {\n  color: #94a3b8;\n}\n:host-context(.dark) .country-chip__remove:hover {\n  background: #1e293b;\n  color: #f8fafc;\n}\n@media (max-width: 768px) {\n  .basic-setup-stage {\n    grid-template-columns: 1fr;\n  }\n  .basic-setup-stage::before {\n    display: none;\n  }\n  .basic-setup-stage__marker {\n    display: none;\n  }\n  .basic-setup-panel__header {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .field-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=basic-setup.component.css.map */\n'] }]
  }], () => [], { form: [{
    type: Input
  }], loading: [{
    type: Input
  }], saving: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SetupBasicSetupComponent, { className: "SetupBasicSetupComponent", filePath: "src/app/modules/smart-enroll/projects/setup/steps/basic-setup/basic-setup.component.ts", lineNumber: 61 });
})();

// src/app/shared/file-drop-zone/file-drop-zone.component.ts
var _c02 = (a0, a1) => [a0, a1];
var _c12 = (a0, a1) => ({ formats: a0, maxSize: a1 });
function FileDropZoneComponent_ng_container_0_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 4);
  }
}
function FileDropZoneComponent_ng_container_0_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("svgIcon", "heroicons_outline:paper-clip");
  }
}
function FileDropZoneComponent_ng_container_0_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage, " ");
  }
}
function FileDropZoneComponent_ng_container_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "button", 3);
    \u0275\u0275listener("click", function FileDropZoneComponent_ng_container_0_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openFileExplorer());
    });
    \u0275\u0275template(2, FileDropZoneComponent_ng_container_0_Conditional_1_Conditional_2_Template, 1, 0, "mat-progress-spinner", 4)(3, FileDropZoneComponent_ng_container_0_Conditional_1_Conditional_3_Template, 1, 1, "mat-icon", 5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FileDropZoneComponent_ng_container_0_Conditional_1_Conditional_4_Template, 2, 1, "p", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.disabled || ctx_r1.isUploading);
    \u0275\u0275attribute("aria-label", t_r3("supportTickets.quickChat.newTicket.attachmentsLabel"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isUploading ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.errorMessage ? 4 : -1);
  }
}
function FileDropZoneComponent_ng_container_0_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 9);
    \u0275\u0275elementStart(1, "p", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.ui.images.uploading"), " ");
  }
}
function FileDropZoneComponent_ng_container_0_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "mat-icon", 12);
    \u0275\u0275text(2, "file_upload");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 13)(4, "p", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 15);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r3 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isDragOver ? t_r3("smartEnrollProjects.setup.ui.images.dropFiles") : t_r3("smartEnrollProjects.setup.ui.images.dragFiles"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r3("smartEnrollProjects.setup.ui.images.supportedFormats", \u0275\u0275pureFunction2(2, _c12, ctx_r1.formatAccepts(), ctx_r1.formatMaxFileSize())), " ");
  }
}
function FileDropZoneComponent_ng_container_0_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
  }
}
function FileDropZoneComponent_ng_container_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 7);
    \u0275\u0275listener("click", function FileDropZoneComponent_ng_container_0_Conditional_2_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openFileExplorer());
    })("dragover", function FileDropZoneComponent_ng_container_0_Conditional_2_Template_div_dragover_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDragOver($event));
    })("dragleave", function FileDropZoneComponent_ng_container_0_Conditional_2_Template_div_dragleave_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDragLeave($event));
    })("drop", function FileDropZoneComponent_ng_container_0_Conditional_2_Template_div_drop_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDrop($event));
    });
    \u0275\u0275template(2, FileDropZoneComponent_ng_container_0_Conditional_2_Conditional_2_Template, 3, 1)(3, FileDropZoneComponent_ng_container_0_Conditional_2_Conditional_3_Template, 8, 5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FileDropZoneComponent_ng_container_0_Conditional_2_Conditional_4_Template, 2, 1, "p", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(3, _c02, ctx_r1.compact ? "min-h-[72px] gap-2 p-3" : "min-h-[120px] gap-3 p-6", ctx_r1.isDragOver ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40" : !ctx_r1.disabled && !ctx_r1.isUploading ? "border-stone-300 dark:border-gray-700 cursor-pointer hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30" : "border-stone-300 dark:border-gray-700 cursor-not-allowed" + (ctx_r1.disabled ? " opacity-60" : "")));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isUploading ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.errorMessage ? 4 : -1);
  }
}
function FileDropZoneComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FileDropZoneComponent_ng_container_0_Conditional_1_Template, 5, 4, "div", 1)(2, FileDropZoneComponent_ng_container_0_Conditional_2_Template, 5, 6, "div", 2);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.triggerOnly ? 1 : 2);
  }
}
var FileDropZoneComponent = class _FileDropZoneComponent {
  constructor() {
    this.accept = "*";
    this.maxFileSize = 10 * 1024 * 1024;
    this.expirationDays = 0;
    this.source = "project";
    this.disabled = false;
    this.compact = false;
    this.triggerOnly = false;
    this.attachmentUploaded = new EventEmitter();
    this.fileError = new EventEmitter();
    this.uploadError = new EventEmitter();
    this.fileRemoved = new EventEmitter();
    this.uploadingChange = new EventEmitter();
    this._attachments = inject(AttachmentService);
    this._cdr = inject(ChangeDetectorRef);
    this._transloco = inject(TranslocoService);
    this.isDragOver = false;
    this.isUploading = false;
    this.errorMessage = "";
  }
  onDragOver(event) {
    if (this.disabled || this.isUploading)
      return;
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
    this._cdr.markForCheck();
  }
  onDragLeave(event) {
    if (this.disabled || this.isUploading)
      return;
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
    this._cdr.markForCheck();
  }
  onDrop(event) {
    if (this.disabled || this.isUploading)
      return;
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
    const file = event.dataTransfer?.files?.[0];
    if (file)
      this._handleFile(file);
    this._cdr.markForCheck();
  }
  onFileInputChange(event) {
    if (this.disabled || this.isUploading)
      return;
    const input = event.target;
    const file = input.files?.[0];
    if (file)
      this._handleFile(file);
    input.value = "";
  }
  openFileExplorer() {
    if (this.disabled || this.isUploading)
      return;
    const input = document.createElement("input");
    input.type = "file";
    input.accept = this.accept;
    input.style.display = "none";
    input.addEventListener("change", (event) => this.onFileInputChange(event));
    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
  }
  formatAccepts() {
    return this.accept.split(",").map((t) => t.trim()).filter(Boolean).join(", ");
  }
  formatFileSize(bytes) {
    if (!bytes)
      return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  }
  formatMaxFileSize() {
    return this.formatFileSize(this.maxFileSize);
  }
  _handleFile(file) {
    this.errorMessage = "";
    if (file.size > this.maxFileSize) {
      const error = this._transloco.translate("smartEnrollProjects.setup.ui.images.tooLarge", {
        maxSize: this.formatMaxFileSize()
      });
      this.errorMessage = error;
      this.fileError.emit({ file, error });
      this._cdr.markForCheck();
      return;
    }
    if (!this._isFileTypeAccepted(file)) {
      const error = this._transloco.translate("smartEnrollProjects.setup.ui.images.notAccepted");
      this.errorMessage = error;
      this.fileError.emit({ file, error });
      this._cdr.markForCheck();
      return;
    }
    this.isUploading = true;
    this.uploadingChange.emit(true);
    this._cdr.markForCheck();
    this._attachments.uploadAttachment(file, { source: this.source, expirationDays: this.expirationDays }).subscribe({
      next: (response) => {
        this.isUploading = false;
        this.uploadingChange.emit(false);
        this.attachmentUploaded.emit({ attachment: response.data });
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.isUploading = false;
        this.uploadingChange.emit(false);
        const error = err?.error?.message || this._transloco.translate("smartEnrollProjects.setup.ui.images.uploadFailed");
        this.errorMessage = error;
        this.uploadError.emit({ error });
        this._cdr.markForCheck();
      }
    });
  }
  _isFileTypeAccepted(file) {
    if (this.accept === "*" || !this.accept)
      return true;
    const types = this.accept.split(",").map((t) => t.trim());
    return types.some((type) => {
      if (type.startsWith("."))
        return file.name.toLowerCase().endsWith(type.toLowerCase());
      if (type.includes("/"))
        return file.type === type || file.type.startsWith(type.split("/")[0] + "/");
      return false;
    });
  }
  static {
    this.\u0275fac = function FileDropZoneComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FileDropZoneComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FileDropZoneComponent, selectors: [["file-drop-zone"]], inputs: { accept: "accept", maxFileSize: "maxFileSize", expirationDays: "expirationDays", source: "source", disabled: "disabled", compact: "compact", triggerOnly: "triggerOnly" }, outputs: { attachmentUploaded: "attachmentUploaded", fileError: "fileError", uploadError: "uploadError", fileRemoved: "fileRemoved", uploadingChange: "uploadingChange" }, decls: 1, vars: 0, consts: [[4, "transloco"], [1, "flex", "flex-col", "items-center", "gap-1"], [1, "flex", "w-full", "flex-col", "gap-2"], ["type", "button", 1, "flex", "h-11", "w-11", "items-center", "justify-center", "rounded-full", "text-stone-600", "transition", "hover:bg-stone-100", "hover:text-stone-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-primary/50", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:text-stone-300", "dark:hover:bg-stone-800", "dark:hover:text-stone-50", 3, "click", "disabled"], ["mode", "indeterminate", "diameter", "22"], [1, "icon-size-5", 3, "svgIcon"], [1, "m-0", "max-w-40", "text-center", "text-[10px]", "leading-tight", "text-red-600", "dark:text-red-400"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-2xl", "border-2", "border-dashed", "bg-stone-50", "text-center", "transition-all", "dark:bg-gray-900/40", 3, "click", "dragover", "dragleave", "drop", "ngClass"], [1, "m-0", "text-xs", "text-red-600", "dark:text-red-400"], ["mode", "indeterminate", "diameter", "32"], [1, "m-0", "text-sm", "font-medium", "text-stone-600", "dark:text-stone-300"], [1, "flex", "h-10", "w-10", "items-center", "justify-center", "rounded-xl", "bg-stone-200", "text-stone-700", "dark:bg-gray-700", "dark:text-stone-200"], [1, "!h-5", "!w-5"], [1, "flex", "flex-col", "items-center", "gap-0.5"], [1, "m-0", "text-sm", "font-medium", "text-stone-800", "dark:text-stone-100"], [1, "m-0", "text-xs", "text-stone-500", "dark:text-stone-400"]], template: function FileDropZoneComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, FileDropZoneComponent_ng_container_0_Template, 3, 1, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, TranslocoModule, TranslocoDirective], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FileDropZoneComponent, [{
    type: Component,
    args: [{ selector: "file-drop-zone", standalone: true, imports: [CommonModule, MatIconModule, MatProgressSpinnerModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    @if (triggerOnly) {
        <div class="flex flex-col items-center gap-1">
            <button
                type="button"
                class="flex h-11 w-11 items-center justify-center rounded-full text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-50"
                [disabled]="disabled || isUploading"
                [attr.aria-label]="t('supportTickets.quickChat.newTicket.attachmentsLabel')"
                (click)="openFileExplorer()"
            >
                @if (isUploading) {
                    <mat-progress-spinner mode="indeterminate" diameter="22"></mat-progress-spinner>
                } @else {
                    <mat-icon
                        class="icon-size-5"
                        [svgIcon]="'heroicons_outline:paper-clip'"
                    ></mat-icon>
                }
            </button>

            @if (errorMessage) {
                <p class="m-0 max-w-40 text-center text-[10px] leading-tight text-red-600 dark:text-red-400">
                    {{ errorMessage }}
                </p>
            }
        </div>
    } @else {
        <div class="flex w-full flex-col gap-2">
            <div
                (click)="openFileExplorer()"
                (dragover)="onDragOver($event)"
                (dragleave)="onDragLeave($event)"
                (drop)="onDrop($event)"
                class="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-stone-50 text-center transition-all dark:bg-gray-900/40"
                [ngClass]="[
                    compact ? 'min-h-[72px] gap-2 p-3' : 'min-h-[120px] gap-3 p-6',
                    isDragOver
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40'
                        : !disabled && !isUploading
                          ? 'border-stone-300 dark:border-gray-700 cursor-pointer hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30'
                          : 'border-stone-300 dark:border-gray-700 cursor-not-allowed' + (disabled ? ' opacity-60' : ''),
                ]"
            >
                @if (isUploading) {
                    <mat-progress-spinner mode="indeterminate" diameter="32"></mat-progress-spinner>
                    <p class="m-0 text-sm font-medium text-stone-600 dark:text-stone-300">
                        {{ t('smartEnrollProjects.setup.ui.images.uploading') }}
                    </p>
                } @else {
                    <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-200 text-stone-700 dark:bg-gray-700 dark:text-stone-200">
                        <mat-icon class="!h-5 !w-5">file_upload</mat-icon>
                    </div>
                    <div class="flex flex-col items-center gap-0.5">
                        <p class="m-0 text-sm font-medium text-stone-800 dark:text-stone-100">
                            {{
                                isDragOver
                                    ? t('smartEnrollProjects.setup.ui.images.dropFiles')
                                    : t('smartEnrollProjects.setup.ui.images.dragFiles')
                            }}
                        </p>
                        <p class="m-0 text-xs text-stone-500 dark:text-stone-400">
                            {{
                                t('smartEnrollProjects.setup.ui.images.supportedFormats', {
                                    formats: formatAccepts(),
                                    maxSize: formatMaxFileSize()
                                })
                            }}
                        </p>
                    </div>
                }
            </div>

            @if (errorMessage) {
                <p class="m-0 text-xs text-red-600 dark:text-red-400">{{ errorMessage }}</p>
            }
        </div>
    }
</ng-container>
` }]
  }], null, { accept: [{
    type: Input
  }], maxFileSize: [{
    type: Input
  }], expirationDays: [{
    type: Input
  }], source: [{
    type: Input
  }], disabled: [{
    type: Input
  }], compact: [{
    type: Input
  }], triggerOnly: [{
    type: Input
  }], attachmentUploaded: [{
    type: Output
  }], fileError: [{
    type: Output
  }], uploadError: [{
    type: Output
  }], fileRemoved: [{
    type: Output
  }], uploadingChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FileDropZoneComponent, { className: "FileDropZoneComponent", filePath: "src/app/shared/file-drop-zone/file-drop-zone.component.ts", lineNumber: 31 });
})();

// src/app/shared/swatch-picker/swatch-picker.component.ts
function SwatchPickerComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function SwatchPickerComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 2);
    \u0275\u0275text(1);
    \u0275\u0275template(2, SwatchPickerComponent_Conditional_2_Conditional_2_Template, 2, 0, "span", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.hasError ? "text-red-600 dark:text-red-400" : "text-stone-700 dark:text-stone-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.label, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.required ? 2 : -1);
  }
}
function SwatchPickerComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 9);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r0.selectedColor);
  }
}
function SwatchPickerComponent_For_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 12);
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const color_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r0.iconContrastColor(color_r3));
  }
}
function SwatchPickerComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function SwatchPickerComponent_For_8_Template_button_click_0_listener() {
      const color_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSwatchSelect(color_r3));
    });
    \u0275\u0275template(1, SwatchPickerComponent_For_8_Conditional_1_Template, 2, 2, "mat-icon", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const color_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", color_r3);
    \u0275\u0275property("ngClass", ctx_r0.isSwatchSelected(color_r3) ? "scale-110 border-stone-800 ring-2 ring-stone-900 ring-offset-2 dark:border-white/80 dark:ring-stone-100 dark:ring-offset-gray-900" : "border-black/10 dark:border-white/25")("disabled", ctx_r0.disabled);
    \u0275\u0275attribute("aria-label", color_r3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isSwatchSelected(color_r3) ? 1 : -1);
  }
}
function SwatchPickerComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 13)(1, "mat-icon", 14);
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 15);
    \u0275\u0275listener("input", function SwatchPickerComponent_Conditional_9_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onCustomColorChange($event.target.value));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background-color", ctx_r0.customColor);
    \u0275\u0275property("ngClass", ctx_r0.isCustomSelected ? "scale-110 border-stone-800 ring-2 ring-stone-900 ring-offset-2 dark:border-white/80 dark:ring-stone-100 dark:ring-offset-gray-900" : "border-black/10 dark:border-white/25");
    \u0275\u0275attribute("aria-label", "Custom color");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r0.iconContrastColor(ctx_r0.customColor));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r0.customColor || "#ffffff")("disabled", ctx_r0.disabled);
  }
}
var SwatchPickerComponent = class _SwatchPickerComponent {
  constructor(ngControl) {
    this.ngControl = ngControl;
    this.label = "";
    this.colors = ["#2563eb"];
    this.custom = true;
    this.required = false;
    this.disabled = false;
    this.colorChange = new EventEmitter();
    this._cdr = inject(ChangeDetectorRef);
    this.selectedColor = "";
    this.customColor = "#ffffff";
    this.isCustomSelected = false;
    this._onChange = () => {
    };
    this._onTouched = () => {
    };
    if (this.ngControl)
      this.ngControl.valueAccessor = this;
  }
  ngOnInit() {
    if (this.ngControl)
      this.control = this.ngControl.control || void 0;
  }
  onSwatchSelect(color) {
    if (this.disabled)
      return;
    this.selectedColor = color;
    this.isCustomSelected = false;
    this.control?.markAsDirty();
    this._onChange(color);
    this._onTouched();
    this.colorChange.emit(color);
    this._cdr.markForCheck();
  }
  onCustomColorChange(value) {
    if (this.disabled)
      return;
    const color = value || this.customColor;
    this.customColor = color;
    this.selectedColor = color;
    this.isCustomSelected = true;
    this.control?.markAsDirty();
    this._onChange(color);
    this._onTouched();
    this.colorChange.emit(color);
    this._cdr.markForCheck();
  }
  isSwatchSelected(color) {
    return this.selectedColor === color && !this.isCustomSelected;
  }
  get hasError() {
    return !!(this.control && this.control.invalid && this.control.touched);
  }
  /** Compute icon color (white on dark backgrounds, dark on light). */
  iconContrastColor(hex) {
    const value = (hex || "").replace("#", "");
    if (value.length !== 6)
      return "#1F2937";
    const r = parseInt(value.slice(0, 2), 16);
    const g = parseInt(value.slice(2, 4), 16);
    const b = parseInt(value.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.5 ? "#FFFFFF" : "#1F2937";
  }
  writeValue(value) {
    if (!value) {
      this.selectedColor = "";
      this.isCustomSelected = false;
    } else {
      this.selectedColor = value;
      if (this.colors.includes(value)) {
        this.isCustomSelected = false;
      } else {
        this.customColor = value;
        this.isCustomSelected = true;
      }
    }
    this._cdr.markForCheck();
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this._cdr.markForCheck();
  }
  static {
    this.\u0275fac = function SwatchPickerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SwatchPickerComponent)(\u0275\u0275directiveInject(NgControl, 10));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SwatchPickerComponent, selectors: [["swatch-picker"]], inputs: { label: "label", colors: "colors", custom: "custom", required: "required", disabled: "disabled" }, outputs: { colorChange: "colorChange" }, decls: 10, vars: 9, consts: [[1, "flex", "w-full", "flex-col", "gap-3", "rounded-xl", "border", "bg-white", "px-4", "py-3", "dark:bg-gray-900/40", 3, "ngClass"], [1, "flex", "items-center", "justify-between", "gap-3"], [1, "text-sm", "font-semibold", "tracking-tight", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1.5", "font-mono", "text-[11px]", "uppercase", "tracking-wide", "text-stone-500", "dark:text-stone-400"], [1, "inline-block", "h-3", "w-3", "rounded-full", "border", "border-black/15", "dark:border-white/30", 3, "background-color"], [1, "grid", "grid-cols-7", "gap-2"], ["type", "button", 1, "relative", "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-full", "border-2", "transition-transform", "hover:scale-105", 3, "background-color", "ngClass", "disabled"], [1, "relative", "flex", "h-9", "w-9", "cursor-pointer", "items-center", "justify-center", "rounded-full", "border-2", "transition-transform", "hover:scale-105", 3, "background-color", "ngClass"], [1, "ml-0.5", "text-red-500"], [1, "inline-block", "h-3", "w-3", "rounded-full", "border", "border-black/15", "dark:border-white/30"], ["type", "button", 1, "relative", "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-full", "border-2", "transition-transform", "hover:scale-105", 3, "click", "ngClass", "disabled"], [1, "!h-3", "!w-3", "!text-[14px]", 3, "color"], [1, "!h-3", "!w-3", "!text-[14px]"], [1, "relative", "flex", "h-9", "w-9", "cursor-pointer", "items-center", "justify-center", "rounded-full", "border-2", "transition-transform", "hover:scale-105", 3, "ngClass"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["type", "color", 1, "absolute", "inset-0", "h-full", "w-full", "cursor-pointer", "opacity-0", 3, "input", "value", "disabled"]], template: function SwatchPickerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275template(2, SwatchPickerComponent_Conditional_2_Template, 3, 3, "label", 2);
        \u0275\u0275elementStart(3, "span", 3);
        \u0275\u0275template(4, SwatchPickerComponent_Conditional_4_Template, 1, 2, "span", 4);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 5);
        \u0275\u0275repeaterCreate(7, SwatchPickerComponent_For_8_Template, 2, 6, "button", 6, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275template(9, SwatchPickerComponent_Conditional_9_Template, 4, 8, "label", 7);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275property("ngClass", ctx.hasError ? "border-red-400 dark:border-red-500/80" : "border-stone-200 dark:border-gray-700");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.label ? 2 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.selectedColor ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.selectedColor || "\u2014", " ");
        \u0275\u0275advance();
        \u0275\u0275classProp("opacity-50", ctx.disabled)("cursor-not-allowed", ctx.disabled);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.colors);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.custom ? 9 : -1);
      }
    }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwatchPickerComponent, [{
    type: Component,
    args: [{ selector: "swatch-picker", standalone: true, imports: [CommonModule, MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div
    class="flex w-full flex-col gap-3 rounded-xl border bg-white px-4 py-3 dark:bg-gray-900/40"
    [ngClass]="hasError ? 'border-red-400 dark:border-red-500/80' : 'border-stone-200 dark:border-gray-700'"
>
    <div class="flex items-center justify-between gap-3">
        @if (label) {
            <label
                class="text-sm font-semibold tracking-tight"
                [ngClass]="hasError ? 'text-red-600 dark:text-red-400' : 'text-stone-700 dark:text-stone-200'"
            >
                {{ label }}@if (required) {<span class="ml-0.5 text-red-500">*</span>}
            </label>
        }
        <span
            class="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-stone-500 dark:text-stone-400"
        >
            @if (selectedColor) {
                <span
                    class="inline-block h-3 w-3 rounded-full border border-black/15 dark:border-white/30"
                    [style.background-color]="selectedColor"
                ></span>
            }
            {{ selectedColor || '\u2014' }}
        </span>
    </div>

    <div
        class="grid grid-cols-7 gap-2"
        [class.opacity-50]="disabled"
        [class.cursor-not-allowed]="disabled"
    >
        @for (color of colors; track color) {
            <button
                type="button"
                class="relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform hover:scale-105"
                [style.background-color]="color"
                [ngClass]="
                    isSwatchSelected(color)
                        ? 'scale-110 border-stone-800 ring-2 ring-stone-900 ring-offset-2 dark:border-white/80 dark:ring-stone-100 dark:ring-offset-gray-900'
                        : 'border-black/10 dark:border-white/25'
                "
                [disabled]="disabled"
                [attr.aria-label]="color"
                (click)="onSwatchSelect(color)"
            >
                @if (isSwatchSelected(color)) {
                    <mat-icon class="!h-3 !w-3 !text-[14px]" [style.color]="iconContrastColor(color)">check</mat-icon>
                }
            </button>
        }

        @if (custom) {
            <label
                class="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 transition-transform hover:scale-105"
                [style.background-color]="customColor"
                [ngClass]="
                    isCustomSelected
                        ? 'scale-110 border-stone-800 ring-2 ring-stone-900 ring-offset-2 dark:border-white/80 dark:ring-stone-100 dark:ring-offset-gray-900'
                        : 'border-black/10 dark:border-white/25'
                "
                [attr.aria-label]="'Custom color'"
            >
                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" [style.color]="iconContrastColor(customColor)">edit</mat-icon>
                <input
                    type="color"
                    class="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    [value]="customColor || '#ffffff'"
                    [disabled]="disabled"
                    (input)="onCustomColorChange($any($event.target).value)"
                />
            </label>
        }
    </div>
</div>
` }]
  }], () => [{ type: NgControl, decorators: [{
    type: Optional
  }, {
    type: Self
  }] }], { label: [{
    type: Input
  }], colors: [{
    type: Input
  }], custom: [{
    type: Input
  }], required: [{
    type: Input
  }], disabled: [{
    type: Input
  }], colorChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SwatchPickerComponent, { className: "SwatchPickerComponent", filePath: "src/app/shared/swatch-picker/swatch-picker.component.ts", lineNumber: 35 });
})();

// src/app/modules/smart-enroll/projects/verify-style-picker.component.ts
function VerifyStylePickerComponent_ng_container_0_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function VerifyStylePickerComponent_ng_container_0_button_8_Template_button_click_0_listener() {
      const style_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.choose(style_r2.id));
    });
    \u0275\u0275elementStart(1, "span", 6)(2, "span", 7)(3, "span", 8);
    \u0275\u0275text(4, "Aa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 9);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "span", 10)(8, "span", 11);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 12);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const style_r2 = ctx.$implicit;
    const t_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("on", ctx_r2.selected() === style_r2.id);
    \u0275\u0275attribute("aria-checked", ctx_r2.selected() === style_r2.id);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", style_r2.page);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", style_r2.card)("border", style_r2.id === "f" ? "1px solid #000" : "0");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", style_r2.ink)("font-family", style_r2.titleFont)("font-weight", style_r2.titleWeight)("text-transform", style_r2.titleTransform)("letter-spacing", style_r2.titleTracking);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", style_r2.button)("color", style_r2.buttonText)("border-radius", style_r2.buttonRadius)("border", style_r2.buttonBorder);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.integrations.verifyStyle.sample"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(style_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.integrations.verifyStyle.names." + style_r2.id), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r4("smartEnrollProjects.setup.integrations.verifyStyle.descriptions." + style_r2.id), " ");
  }
}
function VerifyStylePickerComponent_ng_container_0_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.integrations.verifyStyle.unset"));
  }
}
function VerifyStylePickerComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "section", 1)(2, "header")(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 2);
    \u0275\u0275template(8, VerifyStylePickerComponent_ng_container_0_button_8_Template, 13, 31, "button", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, VerifyStylePickerComponent_ng_container_0_p_9_Template, 2, 1, "p", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.integrations.verifyStyle.title"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r4("smartEnrollProjects.setup.integrations.verifyStyle.subtitle"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r4("smartEnrollProjects.setup.integrations.verifyStyle.title"));
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.styles);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.selected());
  }
}
var STYLES = [
  {
    id: "a",
    page: "#e8ebe6",
    card: "#ffffff",
    ink: "#0e0f0c",
    titleFont: '"Inter", sans-serif',
    titleWeight: "900",
    titleTransform: "none",
    titleTracking: "-0.04em",
    button: "#9fe870",
    buttonText: "#163300",
    buttonRadius: "999px",
    buttonBorder: "0"
  },
  {
    id: "b",
    page: "#e5e5e5",
    card: "#ffffff",
    ink: "#000000",
    titleFont: '"Barlow Condensed", sans-serif',
    titleWeight: "700",
    titleTransform: "uppercase",
    titleTracking: "-0.03em",
    button: "#000000",
    buttonText: "#ffffff",
    buttonRadius: "8px",
    buttonBorder: "0"
  },
  {
    id: "c",
    page: "#ffffff",
    card: "#fafafa",
    ink: "#1e1e1e",
    titleFont: '"Outfit", sans-serif',
    titleWeight: "600",
    titleTransform: "none",
    titleTracking: "-0.03em",
    button: "#0d111b",
    buttonText: "#ffffff",
    buttonRadius: "999px",
    buttonBorder: "0"
  },
  {
    id: "d",
    page: "#000814",
    card: "#010d1e",
    ink: "#ffffff",
    titleFont: '"Space Grotesk", sans-serif',
    titleWeight: "600",
    titleTransform: "none",
    titleTracking: "-0.02em",
    button: "#1c6cff",
    buttonText: "#ffffff",
    buttonRadius: "16px",
    buttonBorder: "0"
  },
  {
    id: "e",
    page: "#f6f6fa",
    card: "#ffffff",
    ink: "#151581",
    titleFont: '"Inter Tight", "Inter", sans-serif',
    titleWeight: "400",
    titleTransform: "none",
    titleTracking: "-0.03em",
    button: "#ffffff",
    buttonText: "#151581",
    buttonRadius: "48px",
    buttonBorder: "1px solid #a1a1cd"
  },
  {
    id: "f",
    page: "#f2f2f2",
    card: "#ffffff",
    ink: "#000000",
    titleFont: '"Roboto Condensed", sans-serif',
    titleWeight: "900",
    titleTransform: "none",
    titleTracking: "-0.033em",
    button: "#adff02",
    buttonText: "#000000",
    buttonRadius: "16px",
    buttonBorder: "1px solid #000000"
  }
];
var FONT_HREF = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Inter+Tight:wght@400&family=Inter:wght@400;900&family=Outfit:wght@600&family=Roboto+Condensed:wght@900&family=Space+Grotesk:wght@600&display=swap";
var VerifyStylePickerComponent = class _VerifyStylePickerComponent {
  constructor() {
    this.control = null;
    this.styles = STYLES;
    this._cdr = inject(ChangeDetectorRef);
    this._destroy$ = new Subject();
  }
  ngOnInit() {
    this._loadFonts();
    this.control?.valueChanges.pipe(takeUntil(this._destroy$)).subscribe(() => this._cdr.markForCheck());
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  selected() {
    return String(this.control?.value || "");
  }
  choose(id) {
    if (!this.control)
      return;
    const next = this.selected() === id ? "" : id;
    this.control.setValue(next);
    this.control.markAsDirty();
    this.control.markAsTouched();
  }
  _loadFonts() {
    if (document.getElementById("verify-style-picker-fonts"))
      return;
    const sheet = document.createElement("link");
    sheet.id = "verify-style-picker-fonts";
    sheet.rel = "stylesheet";
    sheet.href = FONT_HREF;
    document.head.appendChild(sheet);
  }
  static {
    this.\u0275fac = function VerifyStylePickerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VerifyStylePickerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VerifyStylePickerComponent, selectors: [["verify-style-picker"]], inputs: { control: "control" }, decls: 1, vars: 0, consts: [[4, "transloco"], [1, "picker"], ["role", "radiogroup", 1, "grid"], ["type", "button", "role", "radio", "class", "choice", 3, "on", "click", 4, "ngFor", "ngForOf"], ["class", "unset", 4, "ngIf"], ["type", "button", "role", "radio", 1, "choice", 3, "click"], [1, "swatch"], [1, "mini"], [1, "sample-title"], [1, "sample-button"], [1, "caption"], [1, "letter"], [1, "desc"], [1, "unset"]], template: function VerifyStylePickerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, VerifyStylePickerComponent_ng_container_0_Template, 10, 5, "ng-container", 0);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, TranslocoModule, TranslocoDirective], styles: ["\n\n.picker[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 24px;\n  border-radius: 16px;\n  background: #ffffff;\n  border: 1px solid #e7e5e4;\n}\n.dark[_nghost-%COMP%]   .picker[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .picker[_ngcontent-%COMP%] {\n  background: rgba(17, 24, 39, 0.4);\n  border-color: #374151;\n}\nh2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  color: #111827;\n}\n.dark[_nghost-%COMP%]   h2[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\np[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  line-height: 1.45;\n  color: #57534e;\n}\n.dark[_nghost-%COMP%]   p[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 520px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (min-width: 720px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n.choice[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 8px;\n  border: 1px solid transparent;\n  border-radius: 14px;\n  background: transparent;\n  text-align: left;\n  cursor: pointer;\n  min-width: 0;\n  transition: all 0.2s ease;\n}\n.choice[_ngcontent-%COMP%]:hover:not(.on) {\n  background: rgba(0, 0, 0, 0.03);\n  border-color: #d6d3d1;\n}\n.choice[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.choice[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .choice[_ngcontent-%COMP%]:hover:not(.on), .dark   [_nghost-%COMP%]   .choice[_ngcontent-%COMP%]:hover:not(.on) {\n  background: rgba(255, 255, 255, 0.04);\n  border-color: #4b5563;\n}\n.choice.on[_ngcontent-%COMP%] {\n  border-color: #111827;\n  background: #ffffff;\n  box-shadow: 0 0 0 2px #111827;\n}\n.dark[_nghost-%COMP%]   .choice.on[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice.on[_ngcontent-%COMP%] {\n  border-color: #f3f4f6;\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 0 0 2px #f3f4f6;\n}\n.swatch[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  min-height: 132px;\n  border-radius: 12px;\n  padding: 12px;\n  transition: border-color 0.2s ease;\n}\n.dark[_nghost-%COMP%]   .swatch[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .swatch[_ngcontent-%COMP%] {\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.mini[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  min-height: 108px;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 12px;\n  border-radius: 10px;\n  padding: 12px;\n  box-sizing: border-box;\n}\n.sample-title[_ngcontent-%COMP%] {\n  font-size: 28px;\n  line-height: 0.95;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.sample-button[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  padding: 6px 12px;\n  font-family: Inter, sans-serif;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1;\n  white-space: nowrap;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  box-sizing: border-box;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.caption[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #1c1917;\n}\n.dark[_nghost-%COMP%]   .caption[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .caption[_ngcontent-%COMP%] {\n  color: #f3f4f6;\n}\n.desc[_ngcontent-%COMP%] {\n  font-size: 11px;\n  line-height: 1.4;\n  color: #78716c;\n  margin: 0;\n}\n.dark[_nghost-%COMP%]   .desc[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .desc[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.letter[_ngcontent-%COMP%] {\n  display: grid;\n  width: 22px;\n  height: 22px;\n  place-items: center;\n  border-radius: 999px;\n  background: #111827;\n  color: #ffffff;\n  font-size: 11px;\n  text-transform: uppercase;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n.dark[_nghost-%COMP%]   .letter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .letter[_ngcontent-%COMP%] {\n  background: #374151;\n  color: #f3f4f6;\n}\n.dark[_nghost-%COMP%]   .choice.on[_ngcontent-%COMP%]   .letter[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .choice.on[_ngcontent-%COMP%]   .letter[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #111827;\n}\n.unset[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 13px;\n  color: #78716c;\n}\n.dark[_nghost-%COMP%]   .unset[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .unset[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n/*# sourceMappingURL=verify-style-picker.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerifyStylePickerComponent, [{
    type: Component,
    args: [{ selector: "verify-style-picker", standalone: true, imports: [CommonModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <section class="picker">
        <header>
            <h2>{{ t('smartEnrollProjects.setup.integrations.verifyStyle.title') }}</h2>
            <p>{{ t('smartEnrollProjects.setup.integrations.verifyStyle.subtitle') }}</p>
        </header>
        <div class="grid" role="radiogroup" [attr.aria-label]="t('smartEnrollProjects.setup.integrations.verifyStyle.title')">
            <button
                *ngFor="let style of styles"
                type="button"
                role="radio"
                class="choice"
                [class.on]="selected() === style.id"
                [attr.aria-checked]="selected() === style.id"
                (click)="choose(style.id)"
            >
                <span class="swatch" [style.background]="style.page">
                    <span class="mini" [style.background]="style.card" [style.border]="style.id === 'f' ? '1px solid #000' : '0'">
                        <span
                            class="sample-title"
                            [style.color]="style.ink"
                            [style.fontFamily]="style.titleFont"
                            [style.fontWeight]="style.titleWeight"
                            [style.textTransform]="style.titleTransform"
                            [style.letterSpacing]="style.titleTracking"
                            >Aa</span
                        >
                        <span
                            class="sample-button"
                            [style.background]="style.button"
                            [style.color]="style.buttonText"
                            [style.borderRadius]="style.buttonRadius"
                            [style.border]="style.buttonBorder"
                            >{{ t('smartEnrollProjects.setup.integrations.verifyStyle.sample') }}</span
                        >
                    </span>
                </span>
                <span class="caption">
                    <span class="letter">{{ style.id }}</span>
                    {{ t('smartEnrollProjects.setup.integrations.verifyStyle.names.' + style.id) }}
                </span>
                <p class="desc">
                    {{ t('smartEnrollProjects.setup.integrations.verifyStyle.descriptions.' + style.id) }}
                </p>
            </button>
        </div>
        <p class="unset" *ngIf="!selected()">{{ t('smartEnrollProjects.setup.integrations.verifyStyle.unset') }}</p>
    </section>
</ng-container>
`, styles: ["/* src/app/modules/smart-enroll/projects/verify-style-picker.component.scss */\n.picker {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 24px;\n  border-radius: 16px;\n  background: #ffffff;\n  border: 1px solid #e7e5e4;\n}\n:host-context(.dark) .picker {\n  background: rgba(17, 24, 39, 0.4);\n  border-color: #374151;\n}\nh2 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: -0.02em;\n  color: #111827;\n}\n:host-context(.dark) h2 {\n  color: #ffffff;\n}\np {\n  margin: 4px 0 0;\n  font-size: 13px;\n  line-height: 1.45;\n  color: #57534e;\n}\n:host-context(.dark) p {\n  color: #9ca3af;\n}\n.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 520px) {\n  .grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (min-width: 720px) {\n  .grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n.choice {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 8px;\n  border: 1px solid transparent;\n  border-radius: 14px;\n  background: transparent;\n  text-align: left;\n  cursor: pointer;\n  min-width: 0;\n  transition: all 0.2s ease;\n}\n.choice:hover:not(.on) {\n  background: rgba(0, 0, 0, 0.03);\n  border-color: #d6d3d1;\n}\n.choice:active {\n  transform: scale(0.98);\n}\n.choice:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n:host-context(.dark) .choice:hover:not(.on) {\n  background: rgba(255, 255, 255, 0.04);\n  border-color: #4b5563;\n}\n.choice.on {\n  border-color: #111827;\n  background: #ffffff;\n  box-shadow: 0 0 0 2px #111827;\n}\n:host-context(.dark) .choice.on {\n  border-color: #f3f4f6;\n  background: rgba(255, 255, 255, 0.08);\n  box-shadow: 0 0 0 2px #f3f4f6;\n}\n.swatch {\n  display: grid;\n  place-items: center;\n  min-height: 132px;\n  border-radius: 12px;\n  padding: 12px;\n  transition: border-color 0.2s ease;\n}\n:host-context(.dark) .swatch {\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.mini {\n  display: flex;\n  width: 100%;\n  min-height: 108px;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 12px;\n  border-radius: 10px;\n  padding: 12px;\n  box-sizing: border-box;\n}\n.sample-title {\n  font-size: 28px;\n  line-height: 0.95;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.sample-button {\n  align-self: flex-start;\n  padding: 6px 12px;\n  font-family: Inter, sans-serif;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1;\n  white-space: nowrap;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  box-sizing: border-box;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.caption {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #1c1917;\n}\n:host-context(.dark) .caption {\n  color: #f3f4f6;\n}\n.desc {\n  font-size: 11px;\n  line-height: 1.4;\n  color: #78716c;\n  margin: 0;\n}\n:host-context(.dark) .desc {\n  color: #9ca3af;\n}\n.letter {\n  display: grid;\n  width: 22px;\n  height: 22px;\n  place-items: center;\n  border-radius: 999px;\n  background: #111827;\n  color: #ffffff;\n  font-size: 11px;\n  text-transform: uppercase;\n  font-weight: 700;\n  flex-shrink: 0;\n}\n:host-context(.dark) .letter {\n  background: #374151;\n  color: #f3f4f6;\n}\n:host-context(.dark) .choice.on .letter {\n  background: #f3f4f6;\n  color: #111827;\n}\n.unset {\n  font-weight: 600;\n  font-size: 13px;\n  color: #78716c;\n}\n:host-context(.dark) .unset {\n  color: #9ca3af;\n}\n/*# sourceMappingURL=verify-style-picker.component.css.map */\n"] }]
  }], null, { control: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VerifyStylePickerComponent, { className: "VerifyStylePickerComponent", filePath: "src/app/modules/smart-enroll/projects/verify-style-picker.component.ts", lineNumber: 120 });
})();

export {
  FileDropZoneComponent,
  SwatchPickerComponent,
  VerifyStylePickerComponent,
  PROJECT_DEFAULT_LANGUAGES,
  SetupBasicSetupComponent
};
//# sourceMappingURL=chunk-42Q5DM7N.js.map
