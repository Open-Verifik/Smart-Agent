import {
  DemoStepPillsComponent
} from "./chunk-ZGZ2FM2T.js";
import {
  DemoSandboxResultBannerComponent
} from "./chunk-4CDO3JHI.js";
import {
  DemoCapturePanelComponent
} from "./chunk-HKYZS2DG.js";
import "./chunk-A67ANJUH.js";
import "./chunk-X6WYFOS7.js";
import {
  DemoResultActionsComponent
} from "./chunk-O5WV4RAY.js";
import {
  BiometricsDemoApiService,
  DEFAULT_LIVENESS_STANDALONE_MIN_SCORE,
  DemoPageShellComponent,
  DemoStageHeroComponent,
  applySandboxFaceFailMarker,
  fileToBase64,
  getDemoOs,
  imageUrlToRawBase64,
  parseLivenessResult,
  translateLivenessApiError
} from "./chunk-2ISPVPJG.js";
import "./chunk-P3OAUBJ5.js";
import {
  DemoRelatedDocsSectionComponent
} from "./chunk-YM4NB6HZ.js";
import {
  isInsufficientCreditsError
} from "./chunk-SMRM7GCJ.js";
import {
  AccountEnvironmentService
} from "./chunk-T73DI7DQ.js";
import "./chunk-ZGJZPJFV.js";
import "./chunk-IEDGIT2X.js";
import "./chunk-DWI6MM5S.js";
import "./chunk-4RMNSJRL.js";
import "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import "./chunk-M3252ONK.js";
import "./chunk-Q6MQA5OI.js";
import "./chunk-RIXASSWT.js";
import "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-MTVFKSFA.js";
import {
  RouterLink
} from "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  NgClass,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ZLFIHVQ6.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/pages/liveness/liveness-demo.component.ts
var _forTrack0 = ($index, $item) => $item.src;
function LivenessDemoComponent_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 16);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function LivenessDemoComponent_Conditional_6_For_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.common.sampleFailHint"), " ");
  }
}
function LivenessDemoComponent_Conditional_6_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function LivenessDemoComponent_Conditional_6_For_15_Template_button_click_0_listener() {
      const sample_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.runSampleImage(sample_r4));
    });
    \u0275\u0275element(1, "img", 18);
    \u0275\u0275template(2, LivenessDemoComponent_Conditional_6_For_15_Conditional_2_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sample_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", sample_r4.src, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(sample_r4.fail ? 2 : -1);
  }
}
function LivenessDemoComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, LivenessDemoComponent_Conditional_6_Conditional_0_Template, 5, 1, "div", 5);
    \u0275\u0275elementStart(1, "div", 6)(2, "section", 7)(3, "header", 8)(4, "div")(5, "h3", 9);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 10);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "span", 11);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 12);
    \u0275\u0275repeaterCreate(14, LivenessDemoComponent_Conditional_6_For_15_Template, 3, 2, "button", 13, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 14)(17, "app-demo-capture-panel", 15);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275twoWayListener("captureModeChange", function LivenessDemoComponent_Conditional_6_Template_app_demo_capture_panel_captureModeChange_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.captureMode, $event) || (ctx_r1.captureMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("filePicked", function LivenessDemoComponent_Conditional_6_Template_app_demo_capture_panel_filePicked_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFilePicked($event));
    })("captured", function LivenessDemoComponent_Conditional_6_Template_app_demo_capture_panel_captured_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCapture($event));
    })("captureError", function LivenessDemoComponent_Conditional_6_Template_app_demo_capture_panel_captureError_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.error = $event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.error ? 0 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 12, "smartEnrollDemos.liveness.samplesTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 14, "smartEnrollDemos.liveness.samplesDescription"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.defaultMinScore.toFixed(2), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.sampleImages);
    \u0275\u0275advance(3);
    \u0275\u0275property("title", \u0275\u0275pipeBind1(18, 16, "smartEnrollDemos.demoStage.captureTitle"))("subtitle", \u0275\u0275pipeBind1(19, 18, "smartEnrollDemos.liveness.chooseOneDescription"))("uploadTitle", \u0275\u0275pipeBind1(20, 20, "smartEnrollDemos.liveness.uploadPrimary"))("uploadHint", \u0275\u0275pipeBind1(21, 22, "smartEnrollDemos.faceComparison.dropzoneHint"))("uploadButtonLabel", \u0275\u0275pipeBind1(22, 24, "smartEnrollDemos.liveness.uploadSecondary"))("cameraFooterText", \u0275\u0275pipeBind1(23, 26, "smartEnrollDemos.demoStage.captureHelp"))("disabled", ctx_r1.uploadReading);
    \u0275\u0275twoWayProperty("captureMode", ctx_r1.captureMode);
  }
}
function LivenessDemoComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 21);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.previewUrl, \u0275\u0275sanitizeUrl);
  }
}
function LivenessDemoComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 22);
  }
}
function LivenessDemoComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 20);
    \u0275\u0275template(2, LivenessDemoComponent_Conditional_7_Conditional_2_Template, 1, 1, "img", 21)(3, LivenessDemoComponent_Conditional_7_Conditional_3_Template, 1, 0, "div", 22);
    \u0275\u0275elementStart(4, "p", 23);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 24);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.previewUrl ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "smartEnrollDemos.liveness.analyzingTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 5, "smartEnrollDemos.liveness.engineLine"));
  }
}
function LivenessDemoComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "app-demo-sandbox-result-banner");
    \u0275\u0275elementStart(2, "div", 25)(3, "div", 26)(4, "span", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "h2", 28);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 29);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 30)(12, "div", 31)(13, "p", 32);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 33);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 31)(19, "p", 34);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 33);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 31)(26, "p", 35);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 33);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 36)(32, "app-demo-result-actions", 37);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275pipe(34, "transloco");
    \u0275\u0275listener("secondary", function LivenessDemoComponent_Conditional_8_Template_app_demo_result_actions_secondary_32_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reset());
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.result.isLive ? "border-emerald-200 bg-white dark:border-emerald-800/60 dark:bg-gray-900" : "border-red-200 bg-white dark:border-red-800/60 dark:bg-gray-900");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.result.isLive ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300" : "border-red-200 bg-red-50 text-red-600 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300");
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-variation-settings", "'FILL' 1");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.result.isLive ? "verified_user" : "gpp_bad", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 16, ctx_r1.result.isLive ? "smartEnrollDemos.liveness.liveTitle" : "smartEnrollDemos.liveness.spoofTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.result.message);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.result.confidence != null ? (ctx_r1.result.confidence * 100).toFixed(1) + "%" : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 18, "smartEnrollDemos.liveness.confidence"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.result.isLive ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-300");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 20, ctx_r1.result.isLive ? "smartEnrollDemos.liveness.pass" : "smartEnrollDemos.liveness.fail"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 22, "smartEnrollDemos.liveness.verdict"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.result.price != null ? "$" + ctx_r1.result.price.toFixed(4) : "\u2014", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(30, 24, "smartEnrollDemos.liveness.cost"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("secondaryLabel", \u0275\u0275pipeBind1(33, 26, "smartEnrollDemos.liveness.tryAgain"))("primaryLabel", \u0275\u0275pipeBind1(34, 28, "smartEnrollDemos.common.backToDemos"));
  }
}
function LivenessDemoComponent_Conditional_9_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 46)(1, "span", 45);
    \u0275\u0275text(2, "add_card");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "smartEnrollDemos.common.addCredits"), " ");
  }
}
function LivenessDemoComponent_Conditional_9_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 47);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "span", 45);
    \u0275\u0275text(4, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "smartEnrollDemos.common.backToDemos"), " ");
  }
}
function LivenessDemoComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 38)(2, "div", 39)(3, "span", 40);
    \u0275\u0275text(4, "error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2", 41);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 42);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 43)(11, "button", 44);
    \u0275\u0275listener("click", function LivenessDemoComponent_Conditional_9_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reset());
    });
    \u0275\u0275elementStart(12, "span", 45);
    \u0275\u0275text(13, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, LivenessDemoComponent_Conditional_9_Conditional_16_Template, 5, 3, "a", 46)(17, LivenessDemoComponent_Conditional_9_Conditional_17_Template, 5, 3, "a", 47);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "smartEnrollDemos.liveness.errorResultTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.result.message);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 6, "smartEnrollDemos.liveness.tryAgain"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.result.isInsufficientCredits ? 16 : 17);
  }
}
var LIVENESS_SAMPLE_IMAGES = [
  { src: "/demos/assets/ppic1.jpg", fail: false },
  { src: "/demos/assets/ppic2.jpg", fail: false },
  { src: "/demos/assets/ppic3.jpg", fail: false },
  { src: "/demos/assets/ppic4.jpg", fail: false },
  { src: "/demos/assets/ppic5.jpg", fail: true },
  { src: "/demos/assets/ppic6.jpg", fail: true }
];
var DOCS_BASE = "https://docs.verifik.co";
var RELATED_DOC_HREFS = [
  `${DOCS_BASE}/biometrics/liveness`,
  `${DOCS_BASE}/biometrics/humanauthn`,
  `${DOCS_BASE}/biometrics/humanID-encrypt`,
  `${DOCS_BASE}/biometrics/humanID-encrypt-qr-code`,
  `${DOCS_BASE}/biometrics/humanID-decrypt`,
  `${DOCS_BASE}/biometrics/humanID-preview`
];
var LivenessDemoComponent = class _LivenessDemoComponent {
  constructor() {
    this.sampleImages = LIVENESS_SAMPLE_IMAGES;
    this.defaultMinScore = DEFAULT_LIVENESS_STANDALONE_MIN_SCORE;
    this.stepLabels = [
      "smartEnrollDemos.liveness.stepCapture",
      "smartEnrollDemos.liveness.stepResult"
    ];
    this.step = "capture";
    this.captureMode = "upload";
    this.result = null;
    this.error = null;
    this.previewUrl = null;
    this.uploadReading = false;
    this.relatedDocs = [];
    this._api = inject(BiometricsDemoApiService);
    this._cdr = inject(ChangeDetectorRef);
    this._transloco = inject(TranslocoService);
    this._accountEnv = inject(AccountEnvironmentService);
    this._api.ensureAuthenticated();
  }
  ngOnInit() {
    this.relatedDocs = this.buildRelatedDocs();
  }
  get numericStep() {
    return this.step === "capture" ? 1 : 2;
  }
  onFilePicked(file) {
    this.uploadReading = true;
    this.error = null;
    this._cdr.markForCheck();
    void fileToBase64(file).then((b64) => {
      this.previewUrl = URL.createObjectURL(file);
      this.uploadReading = false;
      this.runLiveness(b64);
    }).catch(() => {
      this.uploadReading = false;
      this.error = this._transloco.translate("smartEnrollDemos.liveness.sampleLoadError");
      this._cdr.markForCheck();
    });
  }
  runSampleImage(sample) {
    void imageUrlToRawBase64(sample.src).then((b64) => {
      this.previewUrl = sample.src;
      const payload = this._accountEnv.isSandboxModeActive() && sample.fail ? applySandboxFaceFailMarker(b64) : b64;
      this.runLiveness(payload);
    }).catch(() => {
      this.error = this._transloco.translate("smartEnrollDemos.liveness.sampleLoadError");
      this._cdr.markForCheck();
    });
  }
  onCapture(payload) {
    this.previewUrl = payload.dataUrl;
    this.runLiveness(payload.base64);
  }
  runLiveness(base64Image) {
    if (!this._api.ensureAuthenticated()) {
      this.error = this._transloco.translate("smartEnrollDemos.common.mustBeSignedIn");
      this.uploadReading = false;
      this._cdr.markForCheck();
      return;
    }
    this.step = "processing";
    this.error = null;
    this.result = null;
    this.uploadReading = false;
    this._cdr.markForCheck();
    this._api.detectLiveness({ os: getDemoOs(), image: base64Image, includeCost: true }).subscribe({
      next: (data) => {
        const parsed = parseLivenessResult(data);
        this.result = {
          isLive: parsed.passed,
          confidence: parsed.livenessScore,
          message: parsed.message || this._transloco.translate(parsed.passed ? "smartEnrollDemos.liveness.defaultPass" : "smartEnrollDemos.liveness.defaultFail"),
          price: parsed.creditsCharged,
          isApiError: false
        };
        this.error = null;
        this.step = "result";
        this._cdr.markForCheck();
      },
      error: (err) => {
        this.result = {
          isLive: false,
          confidence: null,
          message: translateLivenessApiError((key) => this._transloco.translate(key), err),
          price: typeof err?.creditsCharged === "number" ? err.creditsCharged : null,
          isApiError: true,
          isInsufficientCredits: isInsufficientCreditsError(err)
        };
        this.error = null;
        this.step = "result";
        this._cdr.markForCheck();
      }
    });
  }
  reset() {
    this.step = "capture";
    this.result = null;
    this.error = null;
    this.previewUrl = null;
    this.uploadReading = false;
    this._cdr.markForCheck();
  }
  buildRelatedDocs() {
    return RELATED_DOC_HREFS.map((href, i) => ({
      href,
      title: this._transloco.translate(`smartEnrollDemos.liveness.relatedDocs.${i}.title`),
      description: this._transloco.translate(`smartEnrollDemos.liveness.relatedDocs.${i}.description`),
      badge: this._transloco.translate(`smartEnrollDemos.liveness.relatedDocs.${i}.badge`),
      badgeMuted: false
    }));
  }
  static {
    this.\u0275fac = function LivenessDemoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LivenessDemoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LivenessDemoComponent, selectors: [["app-liveness-demo"]], decls: 11, vars: 16, consts: [["sectionLink", "/smart-enroll/demos", "sectionLabelKey", "nav.smart_enroll", "demosLink", "/smart-enroll/demos"], [3, "eyebrow", "title", "subtitle"], ["ariaLabel", "Progress", 3, "labels", "currentStep"], [1, "mx-auto", "w-full", "max-w-2xl"], [3, "items"], ["role", "alert", 1, "mx-auto", "flex", "w-full", "max-w-2xl", "items-start", "gap-2.5", "rounded-xl", "border", "border-red-200", "bg-red-50", "px-4", "py-3", "text-sm", "text-red-700", "dark:border-red-900/60", "dark:bg-red-950/40", "dark:text-red-300"], [1, "grid", "grid-cols-1", "items-start", "gap-6", "lg:grid-cols-12"], [1, "flex", "flex-col", "gap-5", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "sm:p-6", "lg:col-span-5", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "text-base", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "shrink-0", "rounded-md", "bg-blue-50", "px-2", "py-0.5", "font-mono", "text-xs", "font-bold", "tabular-nums", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "grid", "grid-cols-3", "gap-2.5"], ["type", "button", 1, "group", "relative", "aspect-square", "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "transition-all", "hover:border-blue-500", "hover:ring-2", "hover:ring-blue-500/20", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-blue-600", "dark:border-gray-800", "dark:bg-gray-800"], [1, "lg:col-span-7"], ["fileInputId", "liveness-upload-file", "stepBadge", "01", 3, "captureModeChange", "filePicked", "captured", "captureError", "title", "subtitle", "uploadTitle", "uploadHint", "uploadButtonLabel", "cameraFooterText", "disabled", "captureMode"], ["aria-hidden", "true", 1, "material-symbols-outlined", "shrink-0", "text-base", "mt-0.5"], ["type", "button", 1, "group", "relative", "aspect-square", "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "transition-all", "hover:border-blue-500", "hover:ring-2", "hover:ring-blue-500/20", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-blue-600", "dark:border-gray-800", "dark:bg-gray-800", 3, "click"], ["alt", "", 1, "h-full", "w-full", "object-cover", "transition-transform", "duration-200", "group-hover:scale-105", 3, "src"], [1, "absolute", "bottom-1.5", "left-1.5", "right-1.5", "rounded-md", "bg-stone-900/80", "px-1.5", "py-0.5", "text-[9px]", "font-semibold", "uppercase", "tracking-wide", "text-white", "backdrop-blur-xs"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-12", "text-center", "dark:border-gray-800", "dark:bg-gray-900"], ["alt", "", 1, "mx-auto", "mb-5", "h-24", "w-24", "rounded-2xl", "border", "border-stone-200", "object-cover", "opacity-80", "grayscale", "dark:border-gray-700", 3, "src"], [1, "mx-auto", "mb-4", "h-12", "w-12", "animate-spin", "rounded-full", "border-2", "border-blue-600/30", "border-t-blue-600"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "font-mono", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "rounded-2xl", "border", "p-6", "sm:p-8", "text-center", 3, "ngClass"], [1, "mx-auto", "mb-5", "flex", "h-16", "w-16", "items-center", "justify-center", "rounded-2xl", "border", 3, "ngClass"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-3xl"], [1, "mb-2", "text-2xl", "sm:text-3xl", "font-black", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mb-6", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "mb-8", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-3"], [1, "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-4", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "font-mono", "text-2xl", "font-black", "tabular-nums", "text-blue-600", "dark:text-blue-400"], [1, "mt-1", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-stone-400"], [1, "text-2xl", "font-black", 3, "ngClass"], [1, "font-mono", "text-2xl", "font-black", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "flex", "justify-center"], ["primaryRouterLink", "/smart-enroll/demos", 3, "secondary", "secondaryLabel", "primaryLabel"], ["role", "alert", 1, "rounded-2xl", "border", "border-red-200", "bg-white", "p-8", "text-center", "dark:border-red-900/60", "dark:bg-gray-900"], [1, "mx-auto", "mb-5", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-full", "border", "border-red-200", "bg-red-50", "text-red-600", "dark:border-red-800", "dark:bg-red-950/50", "dark:text-red-400"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-2xl"], [1, "mb-2", "text-2xl", "font-black", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "mb-8", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "flex", "flex-col-reverse", "justify-center", "gap-3", "sm:flex-row"], ["type", "button", 1, "demo-btn-secondary", "demo-btn-inline", 3, "click"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-lg"], ["routerLink", "/add-credits", 1, "demo-btn-primary", "demo-btn-inline"], ["routerLink", "/smart-enroll/demos", 1, "demo-btn-primary", "demo-btn-inline"]], template: function LivenessDemoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-demo-page-shell", 0);
        \u0275\u0275element(1, "app-demo-stage-hero", 1);
        \u0275\u0275pipe(2, "transloco");
        \u0275\u0275pipe(3, "transloco");
        \u0275\u0275pipe(4, "transloco");
        \u0275\u0275element(5, "app-demo-step-pills", 2);
        \u0275\u0275template(6, LivenessDemoComponent_Conditional_6_Template, 24, 28)(7, LivenessDemoComponent_Conditional_7_Template, 10, 7, "div", 3)(8, LivenessDemoComponent_Conditional_8_Template, 35, 30, "div", 3)(9, LivenessDemoComponent_Conditional_9_Template, 18, 8, "div", 3);
        \u0275\u0275element(10, "app-demo-related-docs-section", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("eyebrow", \u0275\u0275pipeBind1(2, 10, "smartEnrollDemos.demoStage.humanAuthn"))("title", \u0275\u0275pipeBind1(3, 12, ctx.step === "result" && (ctx.result == null ? null : ctx.result.isApiError) ? "smartEnrollDemos.liveness.errorResultTitle" : ctx.step === "result" ? "smartEnrollDemos.liveness.heroAnalysisComplete" : "smartEnrollDemos.liveness.heroLivenessDefault"))("subtitle", ctx.step === "result" && (ctx.result == null ? null : ctx.result.isApiError) ? ctx.result.message : \u0275\u0275pipeBind1(4, 14, ctx.step === "capture" ? "smartEnrollDemos.liveness.heroCapture" : ctx.step === "processing" ? "smartEnrollDemos.liveness.heroProcessing" : "smartEnrollDemos.liveness.heroResultComplete"));
        \u0275\u0275advance(4);
        \u0275\u0275property("labels", ctx.stepLabels)("currentStep", ctx.numericStep);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "capture" ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "processing" ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "result" && ctx.result && !ctx.result.isApiError ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "result" && (ctx.result == null ? null : ctx.result.isApiError) && ctx.result ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("items", ctx.relatedDocs);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      RouterLink,
      TranslocoModule,
      TranslocoPipe,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStepPillsComponent,
      DemoCapturePanelComponent,
      DemoRelatedDocsSectionComponent,
      DemoResultActionsComponent,
      DemoSandboxResultBannerComponent
    ], styles: ['@charset "UTF-8";\n\n\n\n.smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .material-symbols-outlined[_ngcontent-%COMP%] {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scan-line[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: _ngcontent-%COMP%_demoScanAnim 3s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%], \n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tl[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-tr[_ngcontent-%COMP%] {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-bl[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanner-corner-br[_ngcontent-%COMP%] {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .blueprint-grid[_ngcontent-%COMP%] {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-cta[_ngcontent-%COMP%] {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary.demo-btn-inline[_ngcontent-%COMP%] {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-primary[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ring-frost[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .shadow-ambient[_ngcontent-%COMP%] {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-frost[_ngcontent-%COMP%] {\n  border-color: var(--frost);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .scanning-ring[_ngcontent-%COMP%] {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-low[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-high[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-surface-container-lowest[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-error-container\\/20[_ngcontent-%COMP%] {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-surface-variant[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-on-primary-container[_ngcontent-%COMP%] {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-primary[_ngcontent-%COMP%] {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .text-error[_ngcontent-%COMP%] {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/30[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/15[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-outline-variant\\/10[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error\\/20[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .border-error[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .placeholder-on-surface-variant\\/50[_ngcontent-%COMP%]::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:bg-surface-container[_ngcontent-%COMP%]:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .focus\\:border-primary\\/60[_ngcontent-%COMP%]:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .hover\\:border-primary\\/40[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .ring-primary-20[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .bg-primary-10[_ngcontent-%COMP%] {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-liveness[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle[_ngcontent-%COMP%]:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle--on[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__icon--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--decrypt[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__track--on[_ngcontent-%COMP%] {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-callout[_ngcontent-%COMP%] {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .selected-tolerance[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%]::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%] {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .glass-panel-dark[_ngcontent-%COMP%] {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%] {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .human-id-liveness-toggle__stage--encrypt[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  color-scheme: dark;\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-range-input[_ngcontent-%COMP%] {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%] {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos[_ngcontent-%COMP%]   .demo-input[_ngcontent-%COMP%]:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%], \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%] {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark[_ngcontent-%COMP%]   .smart-enroll-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover, \n.dark[_ngcontent-%COMP%]   .human-authn-demos-hub[_ngcontent-%COMP%]   .demo-card[_ngcontent-%COMP%]:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LivenessDemoComponent, [{
    type: Component,
    args: [{ selector: "app-liveness-demo", standalone: true, imports: [
      CommonModule,
      RouterLink,
      TranslocoModule,
      DemoPageShellComponent,
      DemoStageHeroComponent,
      DemoStepPillsComponent,
      DemoCapturePanelComponent,
      DemoRelatedDocsSectionComponent,
      DemoResultActionsComponent,
      DemoSandboxResultBannerComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-demo-page-shell sectionLink="/smart-enroll/demos" sectionLabelKey="nav.smart_enroll" demosLink="/smart-enroll/demos">
    <app-demo-stage-hero
        [eyebrow]="'smartEnrollDemos.demoStage.humanAuthn' | transloco"
        [title]="
            (step === 'result' && result?.isApiError
                ? 'smartEnrollDemos.liveness.errorResultTitle'
                : step === 'result'
                  ? 'smartEnrollDemos.liveness.heroAnalysisComplete'
                  : 'smartEnrollDemos.liveness.heroLivenessDefault'
            ) | transloco
        "
        [subtitle]="
            step === 'result' && result?.isApiError
                ? result!.message
                : ((step === 'capture'
                      ? 'smartEnrollDemos.liveness.heroCapture'
                      : step === 'processing'
                        ? 'smartEnrollDemos.liveness.heroProcessing'
                        : 'smartEnrollDemos.liveness.heroResultComplete') | transloco)
        "
    />

    <app-demo-step-pills [labels]="stepLabels" [currentStep]="numericStep" ariaLabel="Progress" />

    @if (step === 'capture') {
        @if (error) {
            <div role="alert" class="mx-auto flex w-full max-w-2xl items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                <span class="material-symbols-outlined shrink-0 text-base mt-0.5" aria-hidden="true">error_outline</span>
                <span>{{ error }}</span>
            </div>
        }

        <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <!-- Left Column: Preset Sample Portraits + Liveness Cutoff -->
            <section class="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-gray-800 dark:bg-gray-900">
                <header class="flex items-start justify-between gap-3">
                    <div>
                        <h3 class="text-base font-semibold tracking-tight text-stone-900 dark:text-white">
                            {{ 'smartEnrollDemos.liveness.samplesTitle' | transloco }}
                        </h3>
                        <p class="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                            {{ 'smartEnrollDemos.liveness.samplesDescription' | transloco }}
                        </p>
                    </div>
                    <span class="shrink-0 rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                        {{ defaultMinScore.toFixed(2) }}
                    </span>
                </header>

                <div class="grid grid-cols-3 gap-2.5">
                    @for (sample of sampleImages; track sample.src) {
                        <button
                            type="button"
                            (click)="runSampleImage(sample)"
                            class="group relative aspect-square overflow-hidden rounded-xl border border-stone-200 bg-stone-100 transition-all hover:border-blue-500 hover:ring-2 hover:ring-blue-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-gray-800 dark:bg-gray-800"
                        >
                            <img [src]="sample.src" alt="" class="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105" />
                            @if (sample.fail) {
                                <span class="absolute bottom-1.5 left-1.5 right-1.5 rounded-md bg-stone-900/80 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white backdrop-blur-xs">
                                    {{ 'smartEnrollDemos.common.sampleFailHint' | transloco }}
                                </span>
                            }
                        </button>
                    }
                </div>
            </section>

            <!-- Right Column: Compact Upload-First Capture Panel -->
            <div class="lg:col-span-7">
                <app-demo-capture-panel
                    fileInputId="liveness-upload-file"
                    stepBadge="01"
                    [title]="'smartEnrollDemos.demoStage.captureTitle' | transloco"
                    [subtitle]="'smartEnrollDemos.liveness.chooseOneDescription' | transloco"
                    [uploadTitle]="'smartEnrollDemos.liveness.uploadPrimary' | transloco"
                    [uploadHint]="'smartEnrollDemos.faceComparison.dropzoneHint' | transloco"
                    [uploadButtonLabel]="'smartEnrollDemos.liveness.uploadSecondary' | transloco"
                    [cameraFooterText]="'smartEnrollDemos.demoStage.captureHelp' | transloco"
                    [disabled]="uploadReading"
                    [(captureMode)]="captureMode"
                    (filePicked)="onFilePicked($event)"
                    (captured)="onCapture($event)"
                    (captureError)="error = $event"
                />
            </div>
        </div>
    }

    @if (step === 'processing') {
        <div class="mx-auto w-full max-w-2xl">
            <div class="rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
                @if (previewUrl) {
                    <img [src]="previewUrl" alt="" class="mx-auto mb-5 h-24 w-24 rounded-2xl border border-stone-200 object-cover opacity-80 grayscale dark:border-gray-700" />
                } @else {
                    <div class="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-2 border-blue-600/30 border-t-blue-600"></div>
                }
                <p class="text-base font-semibold text-stone-900 dark:text-white">{{ 'smartEnrollDemos.liveness.analyzingTitle' | transloco }}</p>
                <p class="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">{{ 'smartEnrollDemos.liveness.engineLine' | transloco }}</p>
            </div>
        </div>
    }

    @if (step === 'result' && result && !result.isApiError) {
        <div class="mx-auto w-full max-w-2xl">
            <app-demo-sandbox-result-banner />
            <div
                class="rounded-2xl border p-6 sm:p-8 text-center"
                [ngClass]="
                    result.isLive
                        ? 'border-emerald-200 bg-white dark:border-emerald-800/60 dark:bg-gray-900'
                        : 'border-red-200 bg-white dark:border-red-800/60 dark:bg-gray-900'
                "
            >
                <div
                    class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border"
                    [ngClass]="
                        result.isLive
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border-red-200 bg-red-50 text-red-600 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300'
                    "
                >
                    <span class="material-symbols-outlined text-3xl" [style.font-variation-settings]="'\\'FILL\\' 1'" aria-hidden="true">
                        {{ result.isLive ? 'verified_user' : 'gpp_bad' }}
                    </span>
                </div>
                <h2 class="mb-2 text-2xl sm:text-3xl font-black tracking-tight text-stone-900 dark:text-white">
                    {{ (result.isLive ? 'smartEnrollDemos.liveness.liveTitle' : 'smartEnrollDemos.liveness.spoofTitle') | transloco }}
                </h2>
                <p class="mb-6 text-sm text-stone-600 dark:text-stone-400">{{ result.message }}</p>

                <div class="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div class="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-800/50">
                        <p class="font-mono text-2xl font-black tabular-nums text-blue-600 dark:text-blue-400">
                            {{ result.confidence != null ? (result.confidence * 100).toFixed(1) + '%' : '\u2014' }}
                        </p>
                        <p class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            {{ 'smartEnrollDemos.liveness.confidence' | transloco }}
                        </p>
                    </div>
                    <div class="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-800/50">
                        <p
                            class="text-2xl font-black"
                            [ngClass]="result.isLive ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-600 dark:text-red-300'"
                        >
                            {{ (result.isLive ? 'smartEnrollDemos.liveness.pass' : 'smartEnrollDemos.liveness.fail') | transloco }}
                        </p>
                        <p class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            {{ 'smartEnrollDemos.liveness.verdict' | transloco }}
                        </p>
                    </div>
                    <div class="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-gray-800 dark:bg-gray-800/50">
                        <p class="font-mono text-2xl font-black tabular-nums text-stone-900 dark:text-white">
                            {{ result.price != null ? '$' + result.price.toFixed(4) : '\u2014' }}
                        </p>
                        <p class="mt-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                            {{ 'smartEnrollDemos.liveness.cost' | transloco }}
                        </p>
                    </div>
                </div>

                <div class="flex justify-center">
                    <app-demo-result-actions
                        [secondaryLabel]="'smartEnrollDemos.liveness.tryAgain' | transloco"
                        [primaryLabel]="'smartEnrollDemos.common.backToDemos' | transloco"
                        primaryRouterLink="/smart-enroll/demos"
                        (secondary)="reset()"
                    />
                </div>
            </div>
        </div>
    }

    @if (step === 'result' && result?.isApiError && result) {
        <div class="mx-auto w-full max-w-2xl">
            <div role="alert" class="rounded-2xl border border-red-200 bg-white p-8 text-center dark:border-red-900/60 dark:bg-gray-900">
                <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-950/50 dark:text-red-400">
                    <span class="material-symbols-outlined text-2xl" aria-hidden="true">error</span>
                </div>
                <h2 class="mb-2 text-2xl font-black tracking-tight text-stone-900 dark:text-white">
                    {{ 'smartEnrollDemos.liveness.errorResultTitle' | transloco }}
                </h2>
                <p class="mb-8 text-sm text-stone-600 dark:text-stone-400">{{ result.message }}</p>
                <div class="flex flex-col-reverse justify-center gap-3 sm:flex-row">
                    <button type="button" (click)="reset()" class="demo-btn-secondary demo-btn-inline">
                        <span class="material-symbols-outlined text-lg" aria-hidden="true">refresh</span>
                        {{ 'smartEnrollDemos.liveness.tryAgain' | transloco }}
                    </button>
                    @if (result.isInsufficientCredits) {
                        <a routerLink="/add-credits" class="demo-btn-primary demo-btn-inline">
                            <span class="material-symbols-outlined text-lg" aria-hidden="true">add_card</span>
                            {{ 'smartEnrollDemos.common.addCredits' | transloco }}
                        </a>
                    } @else {
                        <a routerLink="/smart-enroll/demos" class="demo-btn-primary demo-btn-inline">
                            {{ 'smartEnrollDemos.common.backToDemos' | transloco }}
                            <span class="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                        </a>
                    }
                </div>
            </div>
        </div>
    }

    <app-demo-related-docs-section [items]="relatedDocs" />
</app-demo-page-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/smart-enroll/demos/styles/_demos-theme.scss */\n.smart-enroll-demos {\n  --color-surface: 250 250 249;\n  --color-surface-container-lowest: 255 255 255;\n  --color-surface-container-low: 255 255 255;\n  --color-surface-container: 245 245 244;\n  --color-surface-container-high: 231 229 228;\n  --color-surface-container-highest: 214 211 209;\n  --color-surface-bright: 255 255 255;\n  --color-surface-dim: 250 250 249;\n  --color-surface-variant: 231 229 228;\n  --color-surface-tint: 38 66 255;\n  --color-primary: 38 66 255;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 219 234 254;\n  --color-primary-container: 219 234 254;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 28 25 23;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 28 25 23;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 87 83 78;\n  --color-secondary-fixed: 245 245 244;\n  --color-secondary-fixed-dim: 231 229 228;\n  --color-secondary-container: 231 229 228;\n  --color-on-secondary: 28 25 23;\n  --color-on-secondary-fixed: 28 25 23;\n  --color-on-secondary-fixed-variant: 68 64 60;\n  --color-on-secondary-container: 68 64 60;\n  --color-tertiary: 13 148 136;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 153 246 228;\n  --color-tertiary-container: 204 251 241;\n  --color-on-tertiary: 255 255 255;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 19 78 74;\n  --color-background: 250 250 249;\n  --color-on-background: 28 25 23;\n  --color-on-surface: 28 25 23;\n  --color-on-surface-variant: 87 83 78;\n  --color-inverse-surface: 28 25 23;\n  --color-inverse-on-surface: 250 250 249;\n  --color-outline: 168 162 158;\n  --color-outline-variant: 214 211 209;\n  --color-error: 185 28 28;\n  --color-error-container: 254 226 226;\n  --color-on-error: 255 255 255;\n  --color-on-error-container: 127 29 29;\n  --frost: rgb(38 66 255 / 0.12);\n  --frost-variant: rgb(38 66 255 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(28 25 23 / 0.08);\n  --shadow-float: 0 16px 60px rgb(28 25 23 / 0.12);\n  --shadow-glow: 0 0 40px rgb(38 66 255 / 0.08);\n  --shadow-scan-line: 0 0 15px rgb(38 66 255 / 0.35);\n  --shadow-primary: 0 1px 2px rgb(38 66 255 / 0.12), 0 4px 14px rgb(38 66 255 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(38 66 255 / 0.12);\n  --bg-primary-gradient:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta:\n    linear-gradient(\n      135deg,\n      #2642ff 0%,\n      #1a2f99 100%);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 38 66 255;\n  --utility-text-gradient-to: 26 47 153;\n  --utility-scanning-ring-outer: 38 66 255;\n  --utility-scanning-ring-inner: 26 47 153;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n  min-height: 100%;\n  width: 100%;\n}\n.smart-enroll-demos .material-symbols-outlined {\n  font-family: "Material Symbols Outlined", sans-serif;\n  font-weight: normal;\n  font-style: normal;\n  line-height: 1;\n  letter-spacing: normal;\n  text-transform: none;\n  display: inline-block;\n  white-space: nowrap;\n  word-wrap: normal;\n  direction: ltr;\n  font-variation-settings:\n    "FILL" 0,\n    "wght" 400,\n    "GRAD" 0,\n    "opsz" 24;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.smart-enroll-demos .glass-panel-dark {\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(20px);\n  -webkit-backdrop-filter: blur(20px);\n  border-bottom: 1px solid rgb(var(--color-outline-variant)/0.35);\n}\n.smart-enroll-demos .scan-line {\n  position: absolute;\n  z-index: 28;\n  pointer-events: none;\n  width: 100%;\n  height: 2px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgb(var(--color-surface-tint)),\n      transparent);\n  box-shadow: var(--shadow-scan-line);\n  animation: demoScanAnim 3s linear infinite;\n}\n@keyframes demoScanAnim {\n  0% {\n    top: 20%;\n    opacity: 0;\n  }\n  20% {\n    opacity: 1;\n  }\n  80% {\n    opacity: 1;\n  }\n  100% {\n    top: 80%;\n    opacity: 0;\n  }\n}\n.smart-enroll-demos .scanner-corner-tl,\n.smart-enroll-demos .scanner-corner-tr,\n.smart-enroll-demos .scanner-corner-bl,\n.smart-enroll-demos .scanner-corner-br {\n  position: absolute;\n  z-index: 30;\n  pointer-events: none;\n  width: 2rem;\n  height: 2rem;\n  border-color: rgb(var(--color-surface-tint));\n}\n.smart-enroll-demos .scanner-corner-tl {\n  top: 1.5rem;\n  left: 1.5rem;\n  border-top: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-tr {\n  top: 1.5rem;\n  right: 1.5rem;\n  border-top: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-bl {\n  bottom: 1.5rem;\n  left: 1.5rem;\n  border-bottom: 2px solid;\n  border-left: 2px solid;\n}\n.smart-enroll-demos .scanner-corner-br {\n  bottom: 1.5rem;\n  right: 1.5rem;\n  border-bottom: 2px solid;\n  border-right: 2px solid;\n}\n.smart-enroll-demos .blueprint-grid {\n  background-image: radial-gradient(rgb(var(--color-primary)/0.45) 0.5px, transparent 0.5px);\n  background-size: 20px 20px;\n}\n.smart-enroll-demos .bg-primary-cta {\n  background: var(--utility-primary-cta);\n  color: rgb(var(--utility-primary-cta-color));\n}\n.smart-enroll-demos .demo-btn-primary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgba(28, 25, 23, 0.08);\n  background-color: rgb(28, 25, 23);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(255, 255, 255);\n  box-shadow: 0 1px 2px rgba(28, 25, 23, 0.06);\n  text-decoration: none;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(41, 37, 36);\n  border-color: rgba(28, 25, 23, 0.12);\n}\n.smart-enroll-demos .demo-btn-primary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-primary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-primary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .demo-btn-secondary {\n  display: inline-flex;\n  width: 100%;\n  min-height: 2.75rem;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(231, 229, 228);\n  background-color: rgb(255, 255, 255);\n  padding: 0.75rem 1.25rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  color: rgb(28, 25, 23);\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 100ms ease;\n}\n.smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(250, 250, 249);\n  border-color: rgb(214, 211, 209);\n}\n.smart-enroll-demos .demo-btn-secondary:active:not(:disabled) {\n  transform: scale(0.99);\n}\n.smart-enroll-demos .demo-btn-secondary:disabled {\n  cursor: not-allowed;\n  opacity: 0.45;\n}\n.smart-enroll-demos .demo-btn-secondary.demo-btn-inline {\n  width: auto;\n  flex: 1 1 0;\n}\n.smart-enroll-demos .shadow-primary {\n  box-shadow: var(--shadow-primary);\n}\n.smart-enroll-demos .shadow-ring-frost {\n  box-shadow: var(--shadow-ring-frost);\n}\n.smart-enroll-demos .shadow-ambient {\n  box-shadow: var(--shadow-ambient);\n}\n.smart-enroll-demos .border-frost {\n  border-color: var(--frost);\n}\n.smart-enroll-demos .scanning-ring {\n  box-shadow: 0 0 20px 2px rgb(var(--utility-scanning-ring-outer)/0.25), inset 0 0 20px 2px rgb(var(--utility-scanning-ring-inner)/0.15);\n}\n.smart-enroll-demos .bg-surface {\n  background-color: rgb(var(--color-surface));\n}\n.smart-enroll-demos .bg-surface-container {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .bg-surface-container-low {\n  background-color: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .bg-surface-container-high {\n  background-color: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .bg-surface-container-lowest {\n  background-color: rgb(var(--color-surface-container-lowest));\n}\n.smart-enroll-demos .bg-error-container\\/20 {\n  background-color: rgb(var(--color-error-container)/0.2);\n}\n.smart-enroll-demos .text-on-surface {\n  color: rgb(var(--color-on-surface));\n}\n.smart-enroll-demos .text-on-surface-variant {\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .text-on-primary-container {\n  color: rgb(var(--color-on-primary-container));\n}\n.smart-enroll-demos .text-primary {\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .text-error {\n  color: rgb(var(--color-error));\n}\n.smart-enroll-demos .border-outline-variant\\/20 {\n  border-color: rgb(var(--color-outline-variant)/0.2);\n}\n.smart-enroll-demos .border-outline-variant\\/30 {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n}\n.smart-enroll-demos .border-outline-variant\\/15 {\n  border-color: rgb(var(--color-outline-variant)/0.15);\n}\n.smart-enroll-demos .border-outline-variant\\/10 {\n  border-color: rgb(var(--color-outline-variant)/0.1);\n}\n.smart-enroll-demos .border-error\\/20 {\n  border-color: rgb(var(--color-error)/0.2);\n}\n.smart-enroll-demos .border-error {\n  border-color: rgb(var(--color-error));\n}\n.smart-enroll-demos .placeholder-on-surface-variant\\/50::placeholder {\n  color: rgb(var(--color-on-surface-variant)/0.5);\n}\n.smart-enroll-demos .hover\\:bg-surface-container:hover {\n  background-color: rgb(var(--color-surface-container));\n}\n.smart-enroll-demos .focus\\:border-primary\\/60:focus {\n  border-color: rgb(var(--color-primary)/0.6);\n}\n.smart-enroll-demos .hover\\:border-primary\\/40:hover {\n  border-color: rgb(var(--color-primary)/0.4);\n}\n.smart-enroll-demos .ring-primary-20 {\n  box-shadow: 0 0 0 4px rgba(38, 66, 255, 0.2);\n}\n.smart-enroll-demos .bg-primary-10 {\n  background: rgba(38, 66, 255, 0.06);\n}\n.smart-enroll-demos .selected-liveness {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle {\n  border-color: rgb(var(--color-outline-variant)/0.3);\n  background: rgb(var(--color-surface-container-low));\n}\n.smart-enroll-demos .human-id-liveness-toggle:hover {\n  border-color: rgb(var(--color-outline-variant)/0.5);\n}\n.smart-enroll-demos .human-id-liveness-toggle--on {\n  border-color: rgb(var(--color-primary)/0.4);\n  background: rgb(var(--color-primary)/0.06);\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon {\n  background: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .human-id-liveness-toggle__icon--on {\n  background: rgb(var(--color-primary)/0.15);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage {\n  display: inline-flex;\n  align-items: center;\n  border-radius: 9999px;\n  padding: 0.125rem 0.5rem;\n  font-size: 0.625rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.15);\n  color: rgb(180, 83, 9);\n}\n.smart-enroll-demos .human-id-liveness-toggle__stage--decrypt {\n  background: rgb(var(--color-primary)/0.12);\n  color: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track {\n  background: rgb(var(--color-surface-container-high));\n}\n.smart-enroll-demos .human-id-liveness-toggle__track--on {\n  background: rgb(var(--color-primary));\n}\n.smart-enroll-demos .human-id-liveness-callout {\n  border: 1px solid rgb(var(--color-outline-variant)/0.25);\n  background: rgb(var(--color-surface-container-low));\n  border-radius: 0.75rem;\n  padding: 0.875rem 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.5;\n  color: rgb(var(--color-on-surface-variant));\n}\n.smart-enroll-demos .selected-tolerance {\n  border-color: rgb(var(--color-primary)/0.5);\n  background: rgb(var(--color-primary)/0.08);\n}\n.smart-enroll-demos .demo-range-input {\n  --slider-track-size: 0.5rem;\n  --slider-thumb-size: 1.125rem;\n  --slider-track-radius: 999px;\n  --slider-thumb-radius: 50%;\n  --slider-track-color: rgb(214 211 209);\n  --slider-fill-color: rgb(var(--color-primary));\n  --slider-thumb-color: var(--slider-fill-color);\n  --slider-direction: to right;\n  --slider-progress: calc(progress(var(--control-value, 0.65), var(--attr-min, 0.5), var(--attr-max, 0.75)) * 100%);\n  appearance: none;\n  width: 100%;\n  height: 2rem;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  accent-color: var(--slider-fill-color);\n  cursor: pointer;\n}\n.smart-enroll-demos .demo-range-input:dir(rtl) {\n  --slider-direction: to left;\n}\n.smart-enroll-demos .demo-range-input:focus-visible {\n  outline: 2px solid var(--slider-fill-color);\n  outline-offset: 4px;\n  border-radius: 0.375rem;\n}\n@supports not (opacity: progress(1, 0, 100)) {\n  .smart-enroll-demos .demo-range-input {\n    --slider-progress: calc( ((var(--control-value, 0.65) - var(--attr-min, 0.5)) / max(var(--attr-max, 0.75) - var(--attr-min, 0.5), 0.0001)) * 100% );\n  }\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-runnable-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background:\n    linear-gradient(\n      var(--slider-direction),\n      var(--slider-fill-color) var(--slider-progress),\n      var(--slider-track-color) var(--slider-progress));\n}\n.smart-enroll-demos .demo-range-input::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  margin-block-start: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-track {\n  height: var(--slider-track-size);\n  border: 0;\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-track-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-progress {\n  height: var(--slider-track-size);\n  border-radius: var(--slider-track-radius);\n  background: var(--slider-fill-color);\n}\n.smart-enroll-demos .demo-range-input::-moz-range-thumb {\n  width: var(--slider-thumb-size);\n  height: var(--slider-thumb-size);\n  border: 2px solid rgb(255, 255, 255);\n  border-radius: var(--slider-thumb-radius);\n  background: var(--slider-thumb-color);\n  box-shadow: 0 1px 3px rgba(28, 25, 23, 0.25);\n}\n.smart-enroll-demos .demo-input {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid rgb(214, 211, 209);\n  background-color: rgba(250, 250, 249, 0.75);\n  padding: 0.625rem 0.875rem;\n  font-size: 1rem;\n  line-height: 1.4;\n  color: rgb(28, 25, 23);\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease,\n    box-shadow 150ms ease;\n}\n.smart-enroll-demos .demo-input::placeholder {\n  color: rgb(120, 113, 108);\n}\n.smart-enroll-demos .demo-input:focus-visible {\n  outline: none;\n  border-color: rgb(37, 99, 235);\n  background-color: rgb(255, 255, 255);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}\n.smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(185, 28, 28);\n  background-color: rgba(254, 242, 242, 0.65);\n}\n.dark .smart-enroll-demos {\n  --color-surface: 15 23 42;\n  --color-surface-container-lowest: 2 6 23;\n  --color-surface-container-low: 15 23 42;\n  --color-surface-container: 30 41 59;\n  --color-surface-container-high: 51 65 85;\n  --color-surface-container-highest: 71 85 105;\n  --color-surface-bright: 30 41 59;\n  --color-surface-dim: 2 6 23;\n  --color-surface-variant: 51 65 85;\n  --color-surface-tint: 37 99 235;\n  --color-primary: 96 165 250;\n  --color-primary-fixed: 239 246 255;\n  --color-primary-fixed-dim: 191 219 254;\n  --color-primary-container: 37 99 235;\n  --color-on-primary: 255 255 255;\n  --color-on-primary-fixed: 15 23 42;\n  --color-on-primary-fixed-variant: 30 58 138;\n  --color-on-primary-container: 248 250 252;\n  --color-inverse-primary: 59 130 246;\n  --color-secondary: 148 163 184;\n  --color-secondary-fixed: 226 232 240;\n  --color-secondary-fixed-dim: 148 163 184;\n  --color-secondary-container: 51 65 85;\n  --color-on-secondary: 248 250 252;\n  --color-on-secondary-fixed: 15 23 42;\n  --color-on-secondary-fixed-variant: 51 65 85;\n  --color-on-secondary-container: 203 213 225;\n  --color-tertiary: 45 212 191;\n  --color-tertiary-fixed: 204 251 241;\n  --color-tertiary-fixed-dim: 94 234 212;\n  --color-tertiary-container: 13 148 136;\n  --color-on-tertiary: 4 47 46;\n  --color-on-tertiary-fixed: 19 78 74;\n  --color-on-tertiary-fixed-variant: 17 94 89;\n  --color-on-tertiary-container: 248 250 252;\n  --color-background: 15 23 42;\n  --color-on-background: 248 250 252;\n  --color-on-surface: 248 250 252;\n  --color-on-surface-variant: 148 163 184;\n  --color-inverse-surface: 248 250 252;\n  --color-inverse-on-surface: 15 23 42;\n  --color-outline: 100 116 139;\n  --color-outline-variant: 51 65 85;\n  --color-error: 252 165 165;\n  --color-error-container: 127 29 29;\n  --color-on-error: 127 29 29;\n  --color-on-error-container: 254 226 226;\n  --frost: rgb(96 165 250 / 0.12);\n  --frost-variant: rgb(96 165 250 / 0.06);\n  --shadow-ambient: 0 8px 40px rgb(2 6 23 / 0.35);\n  --shadow-float: 0 16px 60px rgb(2 6 23 / 0.45);\n  --shadow-glow: 0 0 40px rgb(37 99 235 / 0.1);\n  --shadow-scan-line: 0 0 15px rgb(96 165 250 / 0.4);\n  --shadow-primary: 0 1px 2px rgb(37 99 235 / 0.12), 0 4px 14px rgb(37 99 235 / 0.16);\n  --shadow-ring-frost: 0 0 0 1px rgb(96 165 250 / 0.12);\n  --utility-primary-cta-color: 255 255 255;\n  --utility-text-gradient-from: 96 165 250;\n  --utility-text-gradient-to: 37 99 235;\n  --utility-scanning-ring-outer: 96 165 250;\n  --utility-scanning-ring-inner: 37 99 235;\n  background-color: rgb(var(--color-surface));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .glass-panel-dark {\n  background: rgb(var(--color-surface-container)/0.85);\n  border-bottom-color: rgb(var(--color-outline-variant)/0.35);\n}\n.dark .smart-enroll-demos .demo-btn-primary {\n  border-color: rgba(255, 255, 255, 0.1);\n  background-color: rgb(248, 250, 252);\n  color: rgb(15, 23, 42);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.dark .smart-enroll-demos .demo-btn-primary:hover:not(:disabled) {\n  background-color: rgb(226, 232, 240);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.dark .smart-enroll-demos .demo-btn-secondary {\n  border-color: rgb(var(--color-outline-variant));\n  background-color: rgb(var(--color-surface-container));\n  color: rgb(var(--color-on-surface));\n}\n.dark .smart-enroll-demos .demo-btn-secondary:hover:not(:disabled) {\n  background-color: rgb(var(--color-surface-container-high));\n  border-color: rgb(var(--color-outline));\n}\n.dark .smart-enroll-demos .human-id-liveness-toggle__stage--encrypt {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(251, 191, 36);\n}\n.dark .smart-enroll-demos input[type=date] {\n  color-scheme: dark;\n}\n.dark .smart-enroll-demos input[type=date]::-webkit-calendar-picker-indicator {\n  cursor: pointer;\n  opacity: 0.85;\n  filter: invert(1);\n}\n.dark .smart-enroll-demos .demo-range-input {\n  --slider-track-color: rgb(51 65 85);\n}\n.dark .smart-enroll-demos .demo-input {\n  border-color: rgb(55, 65, 81);\n  background-color: rgba(31, 41, 55, 0.7);\n  color: rgb(249, 250, 251);\n}\n.dark .smart-enroll-demos .demo-input::placeholder {\n  color: rgb(156, 163, 175);\n}\n.dark .smart-enroll-demos .demo-input:focus-visible {\n  border-color: rgb(96, 165, 250);\n  background-color: rgb(17, 24, 39);\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.22);\n}\n.dark .smart-enroll-demos .demo-input:user-invalid {\n  border-color: rgb(248, 113, 113);\n  background-color: rgba(127, 29, 29, 0.25);\n}\n.smart-enroll-demos-hub .demo-card,\n.human-authn-demos-hub .demo-card {\n  transition: all 0.3s;\n}\n.smart-enroll-demos-hub .demo-card:hover,\n.human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(255, 255, 255, 0.02);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n.dark .smart-enroll-demos-hub .demo-card:hover,\n.dark .human-authn-demos-hub .demo-card:hover {\n  border-color: rgba(96, 165, 250, 0.35);\n  background: rgba(30, 41, 59, 0.5);\n  box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.12);\n}\n/*# sourceMappingURL=_demos-theme.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LivenessDemoComponent, { className: "LivenessDemoComponent", filePath: "src/app/modules/smart-enroll/demos/pages/liveness/liveness-demo.component.ts", lineNumber: 76 });
})();
export {
  LivenessDemoComponent
};
//# sourceMappingURL=chunk-3PXUF3FG.js.map
