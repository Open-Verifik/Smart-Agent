import {
  escapeCsvRow,
  getBatchInputCsvHeaders,
  inputDataValueForCsvCell
} from "./chunk-L6CGGJKY.js";
import {
  BatchExecutorControlComponent
} from "./chunk-OAMIE7ED.js";
import {
  SmartBatchInputModeService,
  inferBatchCategory
} from "./chunk-PVKCQVKZ.js";
import {
  utils,
  writeFileSync
} from "./chunk-Y6TEY4ZA.js";
import {
  getStepDisplayFields
} from "./chunk-7JS7OPMT.js";
import {
  endpointsNotInAccountCodes
} from "./chunk-B4JQSWW7.js";
import "./chunk-4BOI5ECA.js";
import {
  BatchBrowserRunnerService
} from "./chunk-HQF6NW2E.js";
import {
  SmartBatchService
} from "./chunk-HGMRFP5S.js";
import {
  getBatchSkippedStepsFromInput,
  prepareStepsForRun
} from "./chunk-7E6UL4CI.js";
import "./chunk-G5UUZJ6Q.js";
import {
  MatProgressBar,
  MatProgressBarModule
} from "./chunk-IP76AHJR.js";
import {
  FuseConfirmationService
} from "./chunk-AZJKYWX3.js";
import "./chunk-7PU5MXA7.js";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-LWVEZI5J.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import {
  MatInputModule
} from "./chunk-PM3ZUNX6.js";
import "./chunk-H7FI7BE5.js";
import {
  MatSelectModule
} from "./chunk-3HYL6F6E.js";
import "./chunk-NOINB7C5.js";
import {
  MatFormFieldModule
} from "./chunk-CF4IDGAL.js";
import {
  fuseAnimations
} from "./chunk-Y7T5PHRT.js";
import "./chunk-PR2F6EKT.js";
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
  isSafePdfDataUrl
} from "./chunk-M3252ONK.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-DECLK5W6.js";
import {
  CdkFixedSizeVirtualScroll,
  CdkVirtualForOf,
  CdkVirtualScrollViewport,
  ScrollingModule
} from "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  DomSanitizer,
  NgClass,
  NgTemplateOutlet,
  Subject,
  ViewChild,
  computed,
  effect,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction5,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/dashboard/batch-processing/batch-processing.component.ts
var _c0 = ["rowDetailPanel"];
var _c1 = (a0, a1, a2, a3, a4) => ({ "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60": a0, "bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700": a1, "bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60": a2, "bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60": a3, "bg-indigo-50 text-indigo-700 border border-indigo-200/80 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800/60": a4 });
var _c2 = (a0) => ({ count: a0 });
var _c3 = (a0, a1, a2) => ({ completed: a0, failed: a1, total: a2 });
var _c4 = (a0, a1) => ({ credits: a0, rows: a1 });
var _c5 = (a0) => ({ credits: a0 });
var _c6 = (a0) => ({ "bg-indigo-50 dark:bg-indigo-950/30": a0 });
var _c7 = (a0) => ({ index: a0 });
var _c8 = (a0) => ({ $implicit: a0 });
var _c9 = (a0) => ({ "bg-indigo-50/70 dark:bg-indigo-950/30": a0 });
var _c10 = (a0) => ({ step: a0 });
var _c11 = (a0) => ({ "bg-red-50 dark:bg-red-950/30": a0 });
var _c12 = (a0) => ({ attempt: a0 });
var _c13 = (a0, a1) => ({ step: a0, code: a1 });
var _forTrack0 = ($index, $item) => $item.sequence;
var _forTrack1 = ($index, $item) => $item.label;
var _forTrack2 = ($index, $item) => $item.attempt;
var _forTrack3 = ($index, $item) => $item.step;
function BatchProcessingComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "batch-executor-control", 27);
    \u0275\u0275listener("executorChange", function BatchProcessingComponent_Conditional_28_Template_batch_executor_control_executorChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setExecutor($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("executor", ctx_r1.liveExecutor())("saving", ctx_r1.savingExecutor())("showBadge", false)("compact", true);
  }
}
function BatchProcessingComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.editInputs());
    });
    \u0275\u0275elementStart(1, "span", 29)(2, "mat-icon");
    \u0275\u0275text(3, "playlist_add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "batchProcessing.addInputs"), " ");
  }
}
function BatchProcessingComponent_Conditional_30_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.starting"), " ");
  }
}
function BatchProcessingComponent_Conditional_30_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "play_arrow");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, ctx_r1.hasBatchRunProgress() ? "batchProcessing.resume" : "batchProcessing.startProcessing"), " ");
  }
}
function BatchProcessingComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_30_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startProcessing());
    });
    \u0275\u0275elementStart(1, "span", 29);
    \u0275\u0275template(2, BatchProcessingComponent_Conditional_30_Conditional_2_Template, 4, 3)(3, BatchProcessingComponent_Conditional_30_Conditional_3_Template, 4, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isStarting());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isStarting() ? 2 : 3);
  }
}
function BatchProcessingComponent_Conditional_31_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.pausing"), " ");
  }
}
function BatchProcessingComponent_Conditional_31_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "pause");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.pause"), " ");
  }
}
function BatchProcessingComponent_Conditional_31_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.cancelling"), " ");
  }
}
function BatchProcessingComponent_Conditional_31_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "stop_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.cancel"), " ");
  }
}
function BatchProcessingComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pauseProcessing());
    });
    \u0275\u0275elementStart(1, "span", 29);
    \u0275\u0275template(2, BatchProcessingComponent_Conditional_31_Conditional_2_Template, 4, 3)(3, BatchProcessingComponent_Conditional_31_Conditional_3_Template, 4, 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "button", 33);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_31_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelProcessing());
    });
    \u0275\u0275elementStart(5, "span", 29);
    \u0275\u0275template(6, BatchProcessingComponent_Conditional_31_Conditional_6_Template, 4, 3)(7, BatchProcessingComponent_Conditional_31_Conditional_7_Template, 4, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isPausing());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isPausing() ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isCancelling());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isCancelling() ? 6 : 7);
  }
}
function BatchProcessingComponent_Conditional_32_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.resuming"), " ");
  }
}
function BatchProcessingComponent_Conditional_32_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "play_arrow");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.resume"), " ");
  }
}
function BatchProcessingComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resumeProcessing());
    });
    \u0275\u0275elementStart(1, "span", 29);
    \u0275\u0275template(2, BatchProcessingComponent_Conditional_32_Conditional_2_Template, 4, 3)(3, BatchProcessingComponent_Conditional_32_Conditional_3_Template, 4, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isResuming());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isResuming() ? 2 : 3);
  }
}
function BatchProcessingComponent_Conditional_33_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.retrying"), " ");
  }
}
function BatchProcessingComponent_Conditional_33_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "replay");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "batchProcessing.retryFailedRows", \u0275\u0275pureFunction1(4, _c2, ctx_r1.retryableRowCount())), " ");
  }
}
function BatchProcessingComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_33_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retryAllFailedRows($event));
    });
    \u0275\u0275elementStart(2, "span", 29);
    \u0275\u0275template(3, BatchProcessingComponent_Conditional_33_Conditional_3_Template, 4, 3)(4, BatchProcessingComponent_Conditional_33_Conditional_4_Template, 4, 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isRetryingFailed())("matTooltip", \u0275\u0275pipeBind1(1, 3, "batchProcessing.retryFailedTooltip"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isRetryingFailed() ? 3 : 4);
  }
}
function BatchProcessingComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.generateReport());
    });
    \u0275\u0275elementStart(1, "mat-icon", 36);
    \u0275\u0275text(2, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "batchProcessing.generateReport"), " ");
  }
}
function BatchProcessingComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "mat-icon", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "p", 38);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 39);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.runModeIcon());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 3, ctx_r1.isBrowserSync() ? "createBatchConfig.runModeSyncWarningTitle" : "createBatchConfig.runModeAsyncWarningTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, ctx_r1.isBrowserSync() ? "createBatchConfig.runModeSyncWarningBody" : "createBatchConfig.runModeAsyncWarningBody"), " ");
  }
}
function BatchProcessingComponent_Conditional_36_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\xB7 ", ctx_r1.runConcurrencyLabel(), "");
  }
}
function BatchProcessingComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 40)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "mat-progress-bar", 41);
    \u0275\u0275elementStart(8, "p", 42);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275template(11, BatchProcessingComponent_Conditional_36_Conditional_11_Template, 2, 1, "span", 43);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 6, ctx_r1.isPaused() ? "batchProcessing.paused" : "batchProcessing.processing"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.progress(), "%");
    \u0275\u0275advance();
    \u0275\u0275property("mode", ctx_r1.isPaused() ? "determinate" : "buffer")("value", ctx_r1.progress());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 8, "batchProcessing.serverProgressHint", \u0275\u0275pureFunction3(11, _c3, ((tmp_5_0 = ctx_r1.batch()) == null ? null : tmp_5_0.completedRows) || 0, ((tmp_5_0 = ctx_r1.batch()) == null ? null : tmp_5_0.failedRows) || 0, ((tmp_5_0 = ctx_r1.batch()) == null ? null : tmp_5_0.totalRows) || 0)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.runConcurrencyLabel() ? 11 : -1);
  }
}
function BatchProcessingComponent_Conditional_37_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const est_r9 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "batchProcessing.estimateShortfall", \u0275\u0275pureFunction1(4, _c5, est_r9.shortfall)));
  }
}
function BatchProcessingComponent_Conditional_37_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "span", 45)(2, "mat-icon", 46);
    \u0275\u0275text(3, "calculate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, BatchProcessingComponent_Conditional_37_Conditional_0_Conditional_12_Template, 3, 6, "span", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const est_r9 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", est_r9.sufficientCredits ? "border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-800 dark:bg-gray-900/60 dark:text-stone-300" : "border-red-300 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 5, "batchProcessing.estimateCost", \u0275\u0275pureFunction2(14, _c4, est_r9.totalCredits, est_r9.pendingRows)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 8, "batchProcessing.estimatePerRecord", \u0275\u0275pureFunction1(17, _c5, est_r9.creditsPerItem)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 11, "batchProcessing.estimateAvailable", \u0275\u0275pureFunction1(19, _c5, est_r9.availableCredits)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!est_r9.sufficientCredits ? 12 : -1);
  }
}
function BatchProcessingComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BatchProcessingComponent_Conditional_37_Conditional_0_Template, 13, 21, "div", 44);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx.pendingRows > 0 && !ctx_r1.isProcessing() ? 0 : -1);
  }
}
function BatchProcessingComponent_Conditional_38_For_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("matTooltip", ctx_r1.getStepUrl(step_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStepUrl(step_r10), " ");
  }
}
function BatchProcessingComponent_Conditional_38_For_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(2, 2, ctx_r1.getStepPrice(step_r10), "1.2-2"), " ", \u0275\u0275pipeBind1(3, 5, "batchProcessing.credits"), " ");
  }
}
function BatchProcessingComponent_Conditional_38_For_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 57);
    \u0275\u0275text(1, "arrow_forward");
    \u0275\u0275elementEnd();
  }
}
function BatchProcessingComponent_Conditional_38_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "div", 52);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 53)(4, "span", 54);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, BatchProcessingComponent_Conditional_38_For_7_Conditional_6_Template, 2, 2, "span", 55)(7, BatchProcessingComponent_Conditional_38_For_7_Conditional_7_Template, 4, 7, "span", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, BatchProcessingComponent_Conditional_38_For_7_Conditional_8_Template, 2, 0, "mat-icon", 57);
  }
  if (rf & 2) {
    const step_r10 = ctx.$implicit;
    const \u0275$index_223_r11 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", step_r10.sequence, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r1.getStepName(step_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStepName(step_r10), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getStepUrl(step_r10) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getStepPrice(step_r10) > 0 ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_223_r11 < ctx_r1.configSteps().length - 1 ? 8 : -1);
  }
}
function BatchProcessingComponent_Conditional_38_Conditional_8_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_38_Conditional_8_Conditional_29_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("partial"));
    });
    \u0275\u0275elementStart(1, "div", 74)(2, "mat-icon", 61);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 9)(5, "p", 75);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 76);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 77);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("ring-2", ctx_r1.recordFilter() === "partial")("ring-indigo-400", ctx_r1.recordFilter() === "partial");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "batchProcessing.partial"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.partialRows().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 9, "batchProcessing.requestsPartial"));
  }
}
function BatchProcessingComponent_Conditional_38_Conditional_8_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_38_Conditional_8_Conditional_30_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("failed"));
    });
    \u0275\u0275elementStart(1, "div", 79)(2, "mat-icon", 80);
    \u0275\u0275text(3, "error");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 9)(5, "p", 81);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 82);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 83);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("ring-2", ctx_r1.recordFilter() === "failed")("ring-red-400", ctx_r1.recordFilter() === "failed");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 7, "batchProcessing.failed"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.failedRowsIgnoringSearch().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 9, "batchProcessing.requestsFailed"));
  }
}
function BatchProcessingComponent_Conditional_38_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "div", 58)(2, "div", 59)(3, "div", 60)(4, "mat-icon", 61);
    \u0275\u0275text(5, "payments");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 9)(7, "p", 62);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 63);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementStart(13, "span", 64);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "div", 65);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_38_Conditional_8_Template_div_click_16_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("completed"));
    });
    \u0275\u0275elementStart(17, "div", 66)(18, "mat-icon", 67);
    \u0275\u0275text(19, "check_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 9)(21, "p", 68);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 69);
    \u0275\u0275text(25);
    \u0275\u0275elementStart(26, "span", 70);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(29, BatchProcessingComponent_Conditional_38_Conditional_8_Conditional_29_Template, 13, 11, "div", 71)(30, BatchProcessingComponent_Conditional_38_Conditional_8_Conditional_30_Template, 13, 11, "div", 72);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 12, "batchProcessing.totalCost"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(12, 14, ctx_r1.totalCreditsCost(), "1.2-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 17, "batchProcessing.credits"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("ring-2", ctx_r1.recordFilter() === "completed")("ring-emerald-400", ctx_r1.recordFilter() === "completed");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 19, "batchProcessing.successful"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.completedRows().length, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(28, 21, "batchProcessing.requestsSuccessful"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.partialRows().length > 0 ? 29 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.failedRowsIgnoringSearch().length > 0 ? 30 : -1);
  }
}
function BatchProcessingComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "div", 47)(2, "h3", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 49);
    \u0275\u0275repeaterCreate(6, BatchProcessingComponent_Conditional_38_For_7_Template, 9, 6, null, null, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, BatchProcessingComponent_Conditional_38_Conditional_8_Template, 31, 23, "div", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "batchProcessing.processingSteps"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.configSteps());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.completedRows().length > 0 || ctx_r1.partialRows().length > 0 || ctx_r1.failedRows().length > 0 ? 8 : -1);
  }
}
function BatchProcessingComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "mat-spinner", 84);
    \u0275\u0275elementEnd();
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("pending"));
    });
    \u0275\u0275elementStart(1, "span", 96);
    \u0275\u0275element(2, "span", 111);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementStart(5, "span", 98);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.recordFilter() === "pending" ? "bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "batchProcessing.pending"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.pendingRowsIgnoringSearch().length);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("partial"));
    });
    \u0275\u0275elementStart(1, "span", 96);
    \u0275\u0275element(2, "span", 112);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementStart(5, "span", 113);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.recordFilter() === "partial" ? "bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "batchProcessing.partial"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.partialRows().length);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("failed"));
    });
    \u0275\u0275elementStart(1, "span", 96);
    \u0275\u0275element(2, "span", 114);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementStart(5, "span", 98);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.recordFilter() === "failed" ? "bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "batchProcessing.failed"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.failedRowsIgnoringSearch().length);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 115);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.retryAllFailedRows());
    });
    \u0275\u0275elementStart(2, "mat-icon", 116);
    \u0275\u0275text(3, "replay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 117);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r1.canOperateRetryFailed())("matTooltip", \u0275\u0275pipeBind1(1, 3, "batchProcessing.retryAllFailedTooltip"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 5, "batchProcessing.retryAllFailed", \u0275\u0275pureFunction1(8, _c2, ctx_r1.failedRowsIgnoringSearch().length)));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "button", 118);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "span", 119);
    \u0275\u0275element(4, "span", 120);
    \u0275\u0275elementStart(5, "mat-icon", 121);
    \u0275\u0275text(6, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 122);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-icon", 123);
    \u0275\u0275text(11, "arrow_drop_down");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "mat-menu", null, 1)(14, "button", 124);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_33_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadInputsExport("xlsx"));
    });
    \u0275\u0275elementStart(15, "mat-icon", 125);
    \u0275\u0275text(16, "table_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 124);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_33_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadInputsExport("csv"));
    });
    \u0275\u0275elementStart(21, "mat-icon", 125);
    \u0275\u0275text(22, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 124);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_33_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadInputsExport("json"));
    });
    \u0275\u0275elementStart(27, "mat-icon", 125);
    \u0275\u0275text(28, "data_object");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const inputsExportMenu_r21 = \u0275\u0275reference(13);
    const exportUi_r22 = \u0275\u0275nextContext(2).inputsExportButtonUi();
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", inputsExportMenu_r21)("ngClass", exportUi_r22.accentClass)("matTooltip", \u0275\u0275pipeBind1(2, 9, exportUi_r22.tooltipKey));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", exportUi_r22.dotClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", exportUi_r22.iconClass);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 11, exportUi_r22.labelKey));
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 13, "batchProcessing.exportAsExcel"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 15, "batchProcessing.exportAsCsv"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 17, "batchProcessing.exportAsJson"));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 126);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_39_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateSearchQuery(""));
    });
    \u0275\u0275elementStart(1, "mat-icon", 127);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function BatchProcessingComponent_Conditional_41_ng_template_47_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 128);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r24 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "batchProcessing.attempts", \u0275\u0275pureFunction1(4, _c2, row_r24.attemptCount)), " ");
  }
}
function BatchProcessingComponent_Conditional_41_ng_template_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BatchProcessingComponent_Conditional_41_ng_template_47_Conditional_0_Template, 3, 6, "span", 128);
  }
  if (rf & 2) {
    const row_r24 = ctx.$implicit;
    \u0275\u0275conditional(row_r24.attemptCount ? 0 : -1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_1_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 132);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r25);
      const item_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectRow(item_r26.row));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "span", 133);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9)(5, "p", 134);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 135)(9, "span", 136);
    \u0275\u0275element(10, "span", 137);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_1_ng_container_13_Template, 1, 0, "ng-container", 138);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const attemptBadge_r27 = \u0275\u0275reference(48);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(11, _c6, ((tmp_6_0 = ctx_r1.selectedRow()) == null ? null : tmp_6_0.rowIndex) === item_r26.row.rowIndex));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r26.row.rowIndex + 1, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (item_r26.row.inputData == null ? null : item_r26.row.inputData.documentNumber) || (item_r26.row.inputData == null ? null : item_r26.row.inputData.name) || \u0275\u0275pipeBind2(7, 6, "batchProcessing.rowNumber", \u0275\u0275pureFunction1(13, _c7, item_r26.row.rowIndex + 1)), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 9, "batchProcessing." + item_r26.row.status), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", attemptBadge_r27)("ngTemplateOutletContext", \u0275\u0275pureFunction1(15, _c8, item_r26.row));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_2_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 142)(1, "mat-icon", 145);
    \u0275\u0275text(2, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r29 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", ctx_r1.getStepName(step_r29));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_2_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 132);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_2_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const item_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectRow(item_r26.row));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "span", 139);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9)(5, "p", 134);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 140)(9, "div", 141);
    \u0275\u0275repeaterCreate(10, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_2_For_11_Template, 3, 1, "div", 142, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 143);
    \u0275\u0275element(13, "span", 97);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_2_ng_container_16_Template, 1, 0, "ng-container", 138);
    \u0275\u0275elementStart(17, "mat-icon", 144);
    \u0275\u0275text(18, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const attemptBadge_r27 = \u0275\u0275reference(48);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(11, _c6, ((tmp_6_0 = ctx_r1.selectedRow()) == null ? null : tmp_6_0.rowIndex) === item_r26.row.rowIndex));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r26.row.rowIndex + 1, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (item_r26.row.inputData == null ? null : item_r26.row.inputData.documentNumber) || (item_r26.row.inputData == null ? null : item_r26.row.inputData.name) || \u0275\u0275pipeBind2(7, 6, "batchProcessing.rowNumber", \u0275\u0275pureFunction1(13, _c7, item_r26.row.rowIndex + 1)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.configSteps());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 9, "batchProcessing.verified"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", attemptBadge_r27)("ngTemplateOutletContext", \u0275\u0275pureFunction1(15, _c8, item_r26.row));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 142);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 145);
    \u0275\u0275text(3, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r31 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(1, 1, "batchProcessing.stepStatusCompleted", \u0275\u0275pureFunction1(4, _c10, ctx_r1.getStepName(step_r31))));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 150);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 152);
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r31 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(1, 1, "batchProcessing.stepStatusFailed", \u0275\u0275pureFunction1(4, _c10, ctx_r1.getStepName(step_r31))));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 151);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 153);
    \u0275\u0275text(3, "remove");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r31 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(1, 1, "batchProcessing.stepStatusSkipped", \u0275\u0275pureFunction1(4, _c10, ctx_r1.getStepName(step_r31))));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Case_0_Template, 4, 6, "div", 142)(1, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Case_1_Template, 4, 6, "div", 150)(2, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Case_2_Template, 4, 6, "div", 151);
  }
  if (rf & 2) {
    let tmp_16_0;
    const step_r31 = ctx.$implicit;
    const item_r26 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional((tmp_16_0 = ctx_r1.getRowStepStatus(item_r26.row, step_r31.sequence)) === "completed" ? 0 : tmp_16_0 === "failed" ? 1 : 2);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 146);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r30);
      const item_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectRow(item_r26.row));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "span", 147);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9)(5, "p", 134);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 148);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 140)(12, "div", 141);
    \u0275\u0275repeaterCreate(13, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_For_14_Template, 3, 1, null, null, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 149);
    \u0275\u0275element(16, "span", 112);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_ng_container_19_Template, 1, 0, "ng-container", 138);
    \u0275\u0275elementStart(20, "mat-icon", 144);
    \u0275\u0275text(21, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const attemptBadge_r27 = \u0275\u0275reference(48);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(14, _c9, ((tmp_6_0 = ctx_r1.selectedRow()) == null ? null : tmp_6_0.rowIndex) === item_r26.row.rowIndex));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r26.row.rowIndex + 1, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (item_r26.row.inputData == null ? null : item_r26.row.inputData.documentNumber) || (item_r26.row.inputData == null ? null : item_r26.row.inputData.name) || \u0275\u0275pipeBind2(7, 7, "batchProcessing.rowNumber", \u0275\u0275pureFunction1(16, _c7, item_r26.row.rowIndex + 1)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (item_r26.row.errors == null ? null : item_r26.row.errors[0] == null ? null : item_r26.row.errors[0].message) || \u0275\u0275pipeBind1(10, 10, "batchProcessing.partial"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.configSteps());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 12, "batchProcessing.partial"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", attemptBadge_r27)("ngTemplateOutletContext", \u0275\u0275pureFunction1(18, _c8, item_r26.row));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 156);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "replay");
    \u0275\u0275elementEnd();
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 142);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 145);
    \u0275\u0275text(3, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r33 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(1, 1, "batchProcessing.stepStatusCompleted", \u0275\u0275pureFunction1(4, _c10, ctx_r1.getStepName(step_r33))));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 150);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 152);
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r33 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(1, 1, "batchProcessing.stepStatusFailed", \u0275\u0275pureFunction1(4, _c10, ctx_r1.getStepName(step_r33))));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 151);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "mat-icon", 153);
    \u0275\u0275text(3, "remove");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r33 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(1, 1, "batchProcessing.stepStatusSkipped", \u0275\u0275pureFunction1(4, _c10, ctx_r1.getStepName(step_r33))));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Case_0_Template, 4, 6, "div", 142)(1, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Case_1_Template, 4, 6, "div", 150)(2, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Case_2_Template, 4, 6, "div", 151);
  }
  if (rf & 2) {
    let tmp_16_0;
    const step_r33 = ctx.$implicit;
    const item_r26 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional((tmp_16_0 = ctx_r1.getRowStepStatus(item_r26.row, step_r33.sequence)) === "completed" ? 0 : tmp_16_0 === "failed" ? 1 : 2);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_ng_container_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 132);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r32);
      const item_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectRow(item_r26.row));
    });
    \u0275\u0275elementStart(1, "div", 7)(2, "span", 154);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 9)(5, "p", 134);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 148);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 140)(12, "button", 155);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Template_button_click_12_listener($event) {
      \u0275\u0275restoreView(_r32);
      const item_r26 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.retrySingleFailedRow(item_r26.row, $event));
    });
    \u0275\u0275template(14, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Conditional_14_Template, 1, 0, "mat-spinner", 156)(15, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Conditional_15_Template, 2, 0, "mat-icon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 141);
    \u0275\u0275repeaterCreate(17, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_For_18_Template, 3, 1, null, null, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 157);
    \u0275\u0275element(20, "span", 114);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_ng_container_23_Template, 1, 0, "ng-container", 138);
    \u0275\u0275elementStart(24, "mat-icon", 144);
    \u0275\u0275text(25, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const item_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const attemptBadge_r27 = \u0275\u0275reference(48);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(19, _c11, ((tmp_6_0 = ctx_r1.selectedRow()) == null ? null : tmp_6_0.rowIndex) === item_r26.row.rowIndex));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", item_r26.row.rowIndex + 1, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (item_r26.row.inputData == null ? null : item_r26.row.inputData.documentNumber) || (item_r26.row.inputData == null ? null : item_r26.row.inputData.name) || \u0275\u0275pipeBind2(7, 10, "batchProcessing.rowNumber", \u0275\u0275pureFunction1(21, _c7, item_r26.row.rowIndex + 1)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (item_r26.row.errors == null ? null : item_r26.row.errors[0] == null ? null : item_r26.row.errors[0].message) || \u0275\u0275pipeBind1(10, 13, "batchProcessing.failed"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.canOperateRetryFailed() || ctx_r1.isRetryingRow(item_r26.row))("matTooltip", \u0275\u0275pipeBind1(13, 15, "batchProcessing.retryThisFailedRow"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isRetryingRow(item_r26.row) ? 14 : 15);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.configSteps());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 17, "batchProcessing.failed"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", attemptBadge_r27)("ngTemplateOutletContext", \u0275\u0275pureFunction1(23, _c8, item_r26.row));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_1_Template, 14, 17, "div", 130)(2, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_2_Template, 19, 17, "div", 130)(3, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_3_Template, 22, 20, "div", 131)(4, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Case_4_Template, 26, 25, "div", 130);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const item_r26 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = item_r26.kind) === "pending" ? 1 : tmp_5_0 === "completed" ? 2 : tmp_5_0 === "partial" ? 3 : tmp_5_0 === "failed" ? 4 : -1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "cdk-virtual-scroll-viewport", 108);
    \u0275\u0275template(1, BatchProcessingComponent_Conditional_41_Conditional_49_ng_container_1_Template, 5, 1, "ng-container", 129);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("cdkVirtualForOf", ctx_r1.virtualTableItems())("cdkVirtualForTrackBy", ctx_r1.trackByVirtualRow);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_50_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "batchProcessing.noResultsFound"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_50_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "batchProcessing.noCompletedRecordsYet"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 109)(1, "mat-icon", 158);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 159);
    \u0275\u0275template(4, BatchProcessingComponent_Conditional_41_Conditional_50_Conditional_4_Template, 2, 3)(5, BatchProcessingComponent_Conditional_41_Conditional_50_Conditional_5_Template, 2, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.searchQuery() ? "search_off" : "hourglass_empty");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.searchQuery() ? 4 : 5);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160)(1, "div", 161);
    \u0275\u0275element(2, "div", 162)(3, "div", 163);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 164);
    \u0275\u0275element(5, "div", 165);
    \u0275\u0275elementStart(6, "div", 166);
    \u0275\u0275element(7, "div", 167)(8, "div", 168)(9, "div", 169);
    \u0275\u0275elementEnd()()();
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 184);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.continuing"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 46);
    \u0275\u0275text(1, "play_arrow");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "batchProcessing.continuePendingSteps", \u0275\u0275pureFunction1(4, _c2, ctx_r1.getPendingStepCount(ctx_r1.selectedRow()))), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 183);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.retrySingleFailedRow(ctx_r1.selectedRow()));
    });
    \u0275\u0275elementStart(2, "span", 29);
    \u0275\u0275template(3, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_13_Conditional_3_Template, 4, 3)(4, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_13_Conditional_4_Template, 4, 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r1.isRetryingRow(ctx_r1.selectedRow()))("matTooltip", \u0275\u0275pipeBind2(1, 3, "batchProcessing.continuePendingStepsHint", \u0275\u0275pureFunction1(6, _c2, ctx_r1.getPendingStepCount(ctx_r1.selectedRow()))));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isRetryingRow(ctx_r1.selectedRow()) ? 3 : 4);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 185);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r36);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.generateRowReport(ctx_r1.selectedRow()));
    });
    \u0275\u0275elementStart(1, "mat-icon", 186);
    \u0275\u0275text(2, "picture_as_pdf");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "batchProcessing.generatePdfReport"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSelectedRuesCategoryValue(), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 195);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "batchProcessing.ruesCategoryNone"));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 202);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.retrying"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 203);
    \u0275\u0275text(1, "restart_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.retryRow"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 200);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r1 = \u0275\u0275nextContext(7);
      return \u0275\u0275resetView(ctx_r1.retrySingleFailedRow(ctx_r1.selectedRow()));
    });
    \u0275\u0275elementStart(1, "span", 201);
    \u0275\u0275template(2, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_17_Conditional_2_Template, 4, 3)(3, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_17_Conditional_3_Template, 4, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275property("disabled", ctx_r1.savingRuesCategory() || ctx_r1.isRetryingRow(ctx_r1.selectedRow()));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isRetryingRow(ctx_r1.selectedRow()) ? 2 : 3);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 191)(1, "div", 135)(2, "p", 192);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 193);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275text(7, "info_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 194);
    \u0275\u0275template(9, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_9_Template, 1, 1)(10, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_10_Template, 3, 3, "span", 195);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 196)(12, "button", 197);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.beginRuesCategoryEdit());
    });
    \u0275\u0275elementStart(15, "mat-icon", 198);
    \u0275\u0275text(16, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Conditional_17_Template, 4, 2, "button", 199);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 7, "batchProcessing.ruesCategory"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(6, 9, "batchProcessing.ruesCategoryHint"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.getSelectedRuesCategoryValue() ? 9 : 10);
    \u0275\u0275advance(3);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(13, 11, "batchProcessing.ruesCategoryEdit"))("disabled", ctx_r1.savingRuesCategory());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(14, 13, "batchProcessing.ruesCategoryEdit"));
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.canOperateRetryFailed() ? 17 : -1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_2_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 207);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r40 = ctx.$implicit;
    \u0275\u0275property("value", opt_r40);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opt_r40, " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 190)(1, "label", 191)(2, "span", 204);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 205);
    \u0275\u0275listener("ngModelChange", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_2_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r39);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.ruesCategoryDraft.set($event));
    });
    \u0275\u0275elementStart(6, "option", 206);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_2_For_10_Template, 2, 2, "option", 207, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 208)(12, "button", 209);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_2_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r39);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.cancelRuesCategoryEdit());
    });
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 200);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_2_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r39);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.applyRuesCategoryEdit());
    });
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 8, "batchProcessing.ruesCategory"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.ruesCategoryDraft())("disabled", ctx_r1.savingRuesCategory());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 10, "batchProcessing.ruesCategoryNone"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.ruesCategorySelectOptionsResolved());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.savingRuesCategory());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 12, "batchProcessing.ruesCategoryCancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.savingRuesCategory());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 14, "batchProcessing.ruesCategoryApply"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 187);
    \u0275\u0275template(1, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_1_Template, 18, 15)(2, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Conditional_2_Template, 18, 16, "div", 190);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.ruesCategoryEditing() ? 1 : 2);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 210)(1, "span", 211);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 212);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r41 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(field_r41.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(field_r41.value);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 188);
    \u0275\u0275repeaterCreate(1, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_2_For_2_Template, 5, 2, "div", 210, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.getInputDataFields());
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 189);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 181);
    \u0275\u0275template(1, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_1_Template, 3, 1, "div", 187)(2, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_2_Template, 3, 0, "div", 188)(3, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Conditional_3_Template, 2, 0, "p", 189);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canEditRuesCategory() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getInputDataFields().length > 0 ? 2 : !ctx_r1.canEditRuesCategory() ? 3 : -1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 182);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatJson((tmp_6_0 = ctx_r1.selectedRow()) == null ? null : tmp_6_0.inputData));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 98);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r42 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, item_r42.at, "short"));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 217);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r42 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r42.statusCode);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 218);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r42 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r42.code);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 219);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r42 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r42.message);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 214)(1, "span", 215);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_4_Template, 3, 4, "span", 98);
    \u0275\u0275elementStart(5, "span", 216);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_7_Template, 2, 1, "span", 217)(8, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_8_Template, 2, 1, "span", 218)(9, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Conditional_9_Template, 2, 1, "span", 219);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r42 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 6, "batchProcessing.attemptLabel", \u0275\u0275pureFunction1(9, _c12, item_r42.attempt)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(item_r42.at ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r42.status);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r42.statusCode ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r42.code ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r42.message ? 9 : -1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 178)(1, "h4", 179);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 213);
    \u0275\u0275repeaterCreate(5, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_For_6_Template, 10, 11, "div", 214, _forTrack2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.attemptTimeline"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.selectedRow().attempts);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 202);
    \u0275\u0275text(1, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.retrying"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_11_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 203);
    \u0275\u0275text(1, "restart_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.retryRow"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r43 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 227);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r43);
      const ctx_r1 = \u0275\u0275nextContext(6);
      return \u0275\u0275resetView(ctx_r1.retrySingleFailedRow(ctx_r1.selectedRow()));
    });
    \u0275\u0275elementStart(2, "span", 201);
    \u0275\u0275template(3, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_11_Conditional_3_Template, 4, 3)(4, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_11_Conditional_4_Template, 4, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275property("disabled", ctx_r1.isRetryingRow(ctx_r1.selectedRow()))("matTooltip", \u0275\u0275pipeBind1(1, 3, "batchProcessing.retryRowTooltip"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isRetryingRow(ctx_r1.selectedRow()) ? 3 : 4);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 229)(1, "span", 230);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "iframe", 231);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementStart(5, "div", 232)(6, "button", 233);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Conditional_0_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r44);
      const field_r45 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(8);
      return \u0275\u0275resetView(ctx_r1.openPdfInNewTab(field_r45.dataUrl));
    });
    \u0275\u0275elementStart(7, "span", 29)(8, "mat-icon", 198);
    \u0275\u0275text(9, "open_in_new");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 233);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Conditional_0_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r44);
      const field_r45 = \u0275\u0275nextContext().$implicit;
      const step_r46 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.downloadPdf(field_r45.dataUrl, ctx_r1.getStepPdfFilename(ctx_r1.selectedRow().rowIndex, step_r46.sequence)));
    });
    \u0275\u0275elementStart(13, "span", 29)(14, "mat-icon", 198);
    \u0275\u0275text(15, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const field_r45 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(8);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(field_r45.label);
    \u0275\u0275advance();
    \u0275\u0275property("title", \u0275\u0275pipeBind1(4, 5, "batchProcessing.pdfPreview"))("src", ctx_r1.sanitizePdfIframeSrc(field_r45.dataUrl), \u0275\u0275sanitizeResourceUrl);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 7, "batchProcessing.openPdfInNewTab"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 9, "batchProcessing.downloadPdf"), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 210)(1, "span", 211);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 212);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r45 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(field_r45.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(field_r45.value);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Conditional_0_Template, 18, 11, "div", 229)(1, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Conditional_1_Template, 5, 2, "div", 210);
  }
  if (rf & 2) {
    const field_r45 = ctx.$implicit;
    \u0275\u0275conditional(field_r45.kind === "pdf" ? 0 : 1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 228)(1, "div", 188);
    \u0275\u0275repeaterCreate(2, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_For_3_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const step_r46 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.getStepResultDisplayFields((tmp_18_0 = ctx_r1.selectedRow()) == null ? null : tmp_18_0.results == null ? null : tmp_18_0.results[step_r46.sequence], ctx_r1.getStepFeatureCode(step_r46)));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 238);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "smartReport.copied"));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 239);
    \u0275\u0275text(1, "content_copy");
    \u0275\u0275elementEnd();
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 237);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r47);
      const step_r46 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.copyBatchStepJsonToClipboard(ctx_r1.selectedRow().rowIndex, step_r46.sequence));
    });
    \u0275\u0275template(3, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Conditional_2_Conditional_3_Template, 3, 3, "span", 238)(4, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Conditional_2_Conditional_4_Template, 2, 0, "mat-icon", 239);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r46 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(1, 3, "smartReport.copyJson"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 5, "smartReport.copyJson"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.batchJsonCopyShowsCopied(ctx_r1.selectedRow().rowIndex, step_r46.sequence) ? 3 : 4);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 228)(1, "div", 234);
    \u0275\u0275template(2, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Conditional_2_Template, 5, 7, "button", 235);
    \u0275\u0275elementStart(3, "pre", 236);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    let tmp_19_0;
    const step_r46 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_18_0 = ctx_r1.selectedRow()) == null ? null : tmp_18_0.results == null ? null : tmp_18_0.results[step_r46.sequence]) != null ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatStepResultJsonForDetail((tmp_19_0 = ctx_r1.selectedRow()) == null ? null : tmp_19_0.results == null ? null : tmp_19_0.results[step_r46.sequence]));
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_0_Template, 4, 0, "div", 228)(1, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Conditional_1_Template, 5, 2, "div", 228);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275conditional(ctx_r1.detailsViewMode() === "readable" ? 0 : 1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 221)(1, "div", 222)(2, "div", 140)(3, "div", 223);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 224);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 140)(8, "span", 225);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_11_Template, 5, 5, "button", 226);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Conditional_12_Template, 2, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_22_0;
    const step_r46 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(ctx_r1.getRowStepStatus(ctx_r1.selectedRow(), step_r46.sequence) === "completed" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300" : ctx_r1.getRowStepStatus(ctx_r1.selectedRow(), step_r46.sequence) === "failed" ? "bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-300" : "bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", step_r46.sequence, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getStepName(step_r46));
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r1.getRowStepStatus(ctx_r1.selectedRow(), step_r46.sequence) === "completed" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300" : ctx_r1.getRowStepStatus(ctx_r1.selectedRow(), step_r46.sequence) === "failed" ? "bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-300" : "bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 9, "batchProcessing." + ctx_r1.getRowStepStatus(ctx_r1.selectedRow(), step_r46.sequence)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.canEditRuesCategory() && ctx_r1.canOperateRetryFailed() && ctx_r1.getRowStepStatus(ctx_r1.selectedRow(), step_r46.sequence) === "failed" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_22_0 = ctx_r1.selectedRow()) == null ? null : tmp_22_0.results == null ? null : tmp_22_0.results[step_r46.sequence]) ? 12 : -1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 178)(1, "h4", 179);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 220);
    \u0275\u0275repeaterCreate(5, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_For_6_Template, 13, 11, "div", 221, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.stepResults"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.configSteps());
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_27_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 241)(1, "p", 242);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 243);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const error_r48 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 2, "batchProcessing.stepError", \u0275\u0275pureFunction2(5, _c13, error_r48.step, error_r48.code)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.rowErrorMessage(error_r48), " ");
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h4", 240);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 213);
    \u0275\u0275repeaterCreate(5, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_27_For_6_Template, 6, 8, "div", 241, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "batchProcessing.errors"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.selectedRow().errors);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 170)(1, "h3", 171);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 172)(5, "div", 173);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementStart(7, "button", 174);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.detailsViewMode.set("readable"));
    });
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 174);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.detailsViewMode.set("json"));
    });
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_13_Template, 5, 8, "button", 175)(14, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_14_Template, 5, 3, "button", 176);
    \u0275\u0275elementStart(15, "button", 177);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectedRow.set(null));
    });
    \u0275\u0275elementStart(16, "mat-icon");
    \u0275\u0275text(17, "close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(18, "div", 178)(19, "h4", 179);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 180);
    \u0275\u0275template(23, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_23_Template, 4, 2, "div", 181)(24, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_24_Template, 2, 1, "pre", 182);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(25, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_25_Template, 7, 3, "div", 178)(26, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_26_Template, 7, 3, "div", 178)(27, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Conditional_27_Template, 7, 3, "div");
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_24_0;
    let tmp_27_0;
    let tmp_29_0;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 39, "batchProcessing.rowDetails", \u0275\u0275pureFunction1(50, _c7, ((tmp_5_0 = (tmp_5_0 = ctx_r1.selectedRow()) == null ? null : tmp_5_0.rowIndex) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : 0) + 1)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(6, 42, "batchProcessing.readable"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-white", ctx_r1.detailsViewMode() === "readable")("text-stone-900", ctx_r1.detailsViewMode() === "readable")("shadow-sm", ctx_r1.detailsViewMode() === "readable")("text-stone-500", ctx_r1.detailsViewMode() !== "readable")("dark:bg-gray-950", ctx_r1.detailsViewMode() === "readable")("dark:text-white", ctx_r1.detailsViewMode() === "readable")("dark:text-stone-400", ctx_r1.detailsViewMode() !== "readable");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 44, "batchProcessing.readable"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-white", ctx_r1.detailsViewMode() === "json")("text-stone-900", ctx_r1.detailsViewMode() === "json")("shadow-sm", ctx_r1.detailsViewMode() === "json")("text-stone-500", ctx_r1.detailsViewMode() !== "json")("dark:bg-gray-950", ctx_r1.detailsViewMode() === "json")("dark:text-white", ctx_r1.detailsViewMode() === "json")("dark:text-stone-400", ctx_r1.detailsViewMode() !== "json");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 46, "batchProcessing.json"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.selectedRow() && ctx_r1.hasPendingSteps(ctx_r1.selectedRow()) && ctx_r1.canOperateRetryFailed() ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_24_0 = ctx_r1.selectedRow()) == null ? null : tmp_24_0.status) === "completed" ? 14 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 48, "batchProcessing.inputData"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.detailsViewMode() === "readable" ? 23 : 24);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_27_0 = ctx_r1.selectedRow()) == null ? null : tmp_27_0.attempts == null ? null : tmp_27_0.attempts.length) ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.configSteps().length > 0 && ctx_r1.selectedRow() ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_29_0 = ctx_r1.selectedRow()) == null ? null : tmp_29_0.errors) && ctx_r1.selectedRow().errors.length > 0 ? 27 : -1);
  }
}
function BatchProcessingComponent_Conditional_41_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 110, 2);
    \u0275\u0275template(2, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_2_Template, 10, 0, "div", 160)(3, BatchProcessingComponent_Conditional_41_Conditional_51_Conditional_3_Template, 28, 52);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isLoadingDetail() ? 2 : 3);
  }
}
function BatchProcessingComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 85)(1, "div", 86)(2, "div", 87)(3, "mat-icon", 88);
    \u0275\u0275text(4, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "p", 38);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 89);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 90)(13, "div", 91)(14, "div", 92)(15, "button", 93);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("all"));
    });
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementStart(18, "span", 94);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, BatchProcessingComponent_Conditional_41_Conditional_20_Template, 7, 5, "button", 95);
    \u0275\u0275elementStart(21, "button", 93);
    \u0275\u0275listener("click", function BatchProcessingComponent_Conditional_41_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setRecordFilter("completed"));
    });
    \u0275\u0275elementStart(22, "span", 96);
    \u0275\u0275element(23, "span", 97);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementStart(26, "span", 98);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(28, BatchProcessingComponent_Conditional_41_Conditional_28_Template, 7, 5, "button", 95)(29, BatchProcessingComponent_Conditional_41_Conditional_29_Template, 7, 5, "button", 95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 99)(31, "div", 100);
    \u0275\u0275template(32, BatchProcessingComponent_Conditional_41_Conditional_32_Template, 7, 10, "button", 101)(33, BatchProcessingComponent_Conditional_41_Conditional_33_Template, 32, 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 102)(35, "mat-icon", 103);
    \u0275\u0275text(36, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 104);
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275listener("ngModelChange", function BatchProcessingComponent_Conditional_41_Template_input_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateSearchQuery($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, BatchProcessingComponent_Conditional_41_Conditional_39_Template, 3, 0, "button", 105);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(40, "div", 106)(41, "span", 107);
    \u0275\u0275text(42);
    \u0275\u0275pipe(43, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span", 107);
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(47, BatchProcessingComponent_Conditional_41_ng_template_47_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(49, BatchProcessingComponent_Conditional_41_Conditional_49_Template, 2, 2, "cdk-virtual-scroll-viewport", 108)(50, BatchProcessingComponent_Conditional_41_Conditional_50_Template, 6, 2, "div", 109);
    \u0275\u0275elementEnd();
    \u0275\u0275template(51, BatchProcessingComponent_Conditional_41_Conditional_51_Template, 4, 1, "div", 110);
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 20, "batchProcessing.continueOnFailureTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 22, "batchProcessing.continueOnFailureBody"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r1.recordFilter() === "all" ? "bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 24, "batchProcessing.all"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(((tmp_6_0 = ctx_r1.batch()) == null ? null : tmp_6_0.totalRows) || 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.pendingRowsIgnoringSearch().length > 0 ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.recordFilter() === "completed" ? "bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white" : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 26, "batchProcessing.successful"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.completedRows().length);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.partialRows().length > 0 ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.failedRowsIgnoringSearch().length > 0 ? 29 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.failedRowsIgnoringSearch().length > 0 ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canDownloadInputs() ? 33 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.searchQuery())("placeholder", \u0275\u0275pipeBind1(38, 28, "smartReport.searchRecords"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.searchQuery() ? 39 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(43, 30, "batchProcessing.records"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(46, 32, "batchProcessing.status"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.virtualTableItems().length > 0 ? 49 : 50);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.selectedRow() ? 51 : -1);
  }
}
var PROGRESS_POLL_INTERVAL_MS = 2500;
var IDLE_POLL_INTERVAL_MS = 15e3;
var RUES_SMART_BATCH_FEATURE_CODES = /* @__PURE__ */ new Set([
  "colombia_api_rues",
  "colombia_api_rues_full",
  "colombia_api_rues_v3",
  "colombia_api_rues_full_v3"
]);
var RUES_CATEGORY_FALLBACK_SORTED = [
  "RM",
  "PROP",
  "RUNEOL",
  "RNT",
  "ESAL",
  "ESOL",
  "RESAL",
  "JUEGOS",
  "EXTRANJERAS"
];
var BatchProcessingComponent = class _BatchProcessingComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._smartBatchService = inject(SmartBatchService);
    this._sanitizer = inject(DomSanitizer);
    this._transloco = inject(TranslocoService);
    this._snack = inject(MatSnackBar);
    this._confirm = inject(FuseConfirmationService);
    this._inputModeService = inject(SmartBatchInputModeService);
    this._browserRunner = inject(BatchBrowserRunnerService);
    this._destroy$ = new Subject();
    this._pollTimer = null;
    this._shouldAutostart = false;
    this._reportOnComplete = false;
    this._reportRowIndex = null;
    this._reportRedirectDone = false;
    this._didRefetchRowsForRunner = false;
    this.configId = signal(null);
    this.batchId = signal(null);
    this.batch = signal(null);
    this.configuration = signal(null);
    this.progressDetail = signal(null);
    this.estimate = signal(null);
    this.isLoading = signal(true);
    this.isStarting = signal(false);
    this.isPausing = signal(false);
    this.isResuming = signal(false);
    this.isRetryingFailed = signal(false);
    this.isCancelling = signal(false);
    this.isLoadingEstimate = signal(false);
    this.retryingRowIndex = signal(null);
    this.batchJsonCopyFeedbackKey = signal(null);
    this._batchJsonCopyClearTimer = null;
    this.savingRuesCategory = signal(false);
    this.ruesCategoryEditing = signal(false);
    this.ruesCategoryDraft = signal("");
    this.isProcessing = computed(() => this.batch()?.status === "processing");
    this.isPaused = computed(() => this.batch()?.status === "paused");
    this.liveExecutor = computed(() => {
      const fromConfig = this.configuration()?.executor;
      const raw = fromConfig || this.batch()?.executor;
      return raw === "queue" ? "queue" : "browser";
    });
    this.isServerManaged = computed(() => this.liveExecutor() === "queue");
    this.isBrowserSync = computed(() => this.liveExecutor() !== "queue");
    this.canEditExecutor = computed(() => {
      const status = this.batch()?.status;
      return status === "draft" || status === "pending" || status === "cancelled";
    });
    this.savingExecutor = signal(false);
    this.runModeLabelKey = computed(() => {
      if (this.liveExecutor() === "queue")
        return "createBatchConfig.runModeAsync";
      return "createBatchConfig.runModeSync";
    });
    this.runModeHintKey = computed(() => {
      if (this.liveExecutor() === "queue")
        return "createBatchConfig.runModeAsyncHint";
      return "createBatchConfig.runModeSyncHint";
    });
    this.runModeIcon = computed(() => this.liveExecutor() === "queue" ? "cloud_queue" : "bolt");
    this.runModeBadgeClass = computed(() => {
      if (this.liveExecutor() === "queue") {
        return "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200";
      }
      return "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200";
    });
    this.configSteps = computed(() => {
      const config = this.configuration();
      if (!config?.steps)
        return [];
      return config.steps.filter((s) => s.enabled !== false).sort((a, b) => a.sequence - b.sequence);
    });
    this.runConcurrencyLabel = computed(() => {
      const strategy = this.progressDetail()?.run?.mergeStrategy;
      if (!strategy)
        return "";
      return strategy === "sequential" ? "sequential" : "parallel";
    });
    this.pendingRows = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return [];
      const query = this.searchQuery().toLowerCase().trim();
      let rows = b.rows.filter((r) => r.status === "pending" || r.status === "processing");
      if (query)
        rows = rows.filter((r) => this._matchesSearch(r, query));
      return rows;
    });
    this.pendingRowsIgnoringSearch = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return [];
      return b.rows.filter((r) => r.status === "pending" || r.status === "processing");
    });
    this.completedRows = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return [];
      const query = this.searchQuery().toLowerCase().trim();
      let rows = b.rows.filter((r) => r.status === "completed");
      if (query)
        rows = rows.filter((r) => this._matchesSearch(r, query));
      return rows;
    });
    this.failedRows = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return [];
      const query = this.searchQuery().toLowerCase().trim();
      let rows = b.rows.filter((r) => r.status === "failed");
      if (query)
        rows = rows.filter((r) => this._matchesSearch(r, query));
      return rows;
    });
    this.failedRowsIgnoringSearch = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return [];
      return b.rows.filter((r) => r.status === "failed");
    });
    this.retryableRowCount = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return 0;
      return b.rows.filter((r) => r.status === "failed" || r.status === "partial").length;
    });
    this.canOperateRetryFailed = computed(() => {
      if (this.retryableRowCount() === 0)
        return false;
      if (this.isProcessing() || this.isStarting() || this.isRetryingFailed())
        return false;
      return true;
    });
    this.rowsForInputsCsvExport = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return [];
      switch (this.recordFilter()) {
        case "pending":
          return this.pendingRowsIgnoringSearch();
        case "completed":
          return b.rows.filter((r) => r.status === "completed");
        case "failed":
          return b.rows.filter((r) => r.status === "failed");
        case "partial":
          return b.rows.filter((r) => r.status === "partial");
        default:
          return [...b.rows];
      }
    });
    this.canDownloadInputs = computed(() => !!this.configuration() && this.rowsForInputsCsvExport().length > 0);
    this.inputsExportButtonUi = computed(() => {
      switch (this.recordFilter()) {
        case "pending":
          return {
            labelKey: "batchProcessing.downloadInputsPending",
            tooltipKey: "batchProcessing.downloadInputsTooltipPending",
            accentClass: "!border-blue-500 !text-blue-800 hover:!bg-blue-50/90 dark:!text-blue-300 dark:hover:!bg-blue-950/30",
            dotClass: "bg-blue-500",
            iconClass: "text-blue-600"
          };
        case "completed":
          return {
            labelKey: "batchProcessing.downloadInputsSuccessful",
            tooltipKey: "batchProcessing.downloadInputsTooltipSuccessful",
            accentClass: "!border-emerald-500 !text-emerald-800 hover:!bg-emerald-50/90 dark:!text-emerald-300 dark:hover:!bg-emerald-950/30",
            dotClass: "bg-emerald-500",
            iconClass: "text-emerald-600"
          };
        case "failed":
          return {
            labelKey: "batchProcessing.downloadInputsFailed",
            tooltipKey: "batchProcessing.downloadInputsTooltipFailed",
            accentClass: "!border-red-500 !text-red-800 hover:!bg-red-50/90 dark:!text-red-300 dark:hover:!bg-red-950/30",
            dotClass: "bg-red-500",
            iconClass: "text-red-600"
          };
        case "partial":
          return {
            labelKey: "batchProcessing.downloadInputsPartial",
            tooltipKey: "batchProcessing.downloadInputsTooltipPartial",
            accentClass: "!border-indigo-500 !text-indigo-800 hover:!bg-indigo-50/90 dark:!text-indigo-300 dark:hover:!bg-indigo-950/30",
            dotClass: "bg-indigo-500",
            iconClass: "text-indigo-600 dark:text-indigo-400"
          };
        default:
          return {
            labelKey: "batchProcessing.downloadInputsAll",
            tooltipKey: "batchProcessing.downloadInputsTooltipAll",
            accentClass: "!border-zinc-300 !text-zinc-800 hover:!bg-zinc-50/90 dark:!border-zinc-700 dark:!text-zinc-200 dark:hover:!bg-zinc-800/50",
            dotClass: "bg-zinc-500",
            iconClass: "text-indigo-600 dark:text-indigo-400"
          };
      }
    });
    this.partialRows = computed(() => {
      const b = this.batch();
      if (!b?.rows)
        return [];
      const query = this.searchQuery().toLowerCase().trim();
      let rows = b.rows.filter((r) => r.status === "partial");
      if (query)
        rows = rows.filter((r) => this._matchesSearch(r, query));
      return rows;
    });
    this.virtualTableItems = computed(() => {
      const toItems = (kind, rows) => rows.map((row) => ({ kind, row }));
      switch (this.recordFilter()) {
        case "pending":
          return toItems("pending", this.pendingRows());
        case "completed":
          return toItems("completed", this.completedRows());
        case "partial":
          return toItems("partial", this.partialRows());
        case "failed":
          return toItems("failed", this.failedRows());
        default:
          return [
            ...toItems("pending", this.pendingRows()),
            ...toItems("completed", this.completedRows()),
            ...toItems("partial", this.partialRows()),
            ...toItems("failed", this.failedRows())
          ];
      }
    });
    this.totalCreditsCost = computed(() => {
      const spent = this.progressDetail()?.spend?.credits ?? this.batch()?.creditsSpent;
      if (typeof spent === "number" && spent > 0)
        return spent;
      const completed = this.completedRows().length;
      if (completed === 0)
        return 0;
      const costPerRow = this.configSteps().reduce((sum, step) => sum + this.getStepPrice(step), 0);
      return completed * costPerRow;
    });
    this.creditsAreMeasured = computed(() => (this.progressDetail()?.spend?.credits ?? 0) > 0);
    this.progress = computed(() => {
      const b = this.batch();
      if (!b || b.totalRows === 0)
        return 0;
      const finishedRows = (b.completedRows || 0) + (b.failedRows || 0) + (b.partialRows || 0);
      return Math.round(finishedRows / b.totalRows * 100);
    });
    this.hasBatchRunProgress = computed(() => {
      const b = this.batch();
      if (!b)
        return false;
      return (b.completedRows ?? 0) + (b.failedRows ?? 0) + (b.partialRows ?? 0) > 0;
    });
    this.selectedRow = signal(null);
    this._syncSelectedRowWithBatch = effect(() => {
      const batch = this.batch();
      const selected = this.selectedRow();
      if (selected == null || !batch?.rows?.length) {
        return;
      }
      const next = batch.rows.find((r) => r.rowIndex === selected.rowIndex);
      if (!next) {
        this.selectedRow.set(null);
        return;
      }
      if (next !== selected) {
        this.selectedRow.set(next);
      }
    });
    this.detailsViewMode = signal("readable");
    this.isLoadingDetail = signal(false);
    this.recordFilter = signal("all");
    this.searchQuery = signal("");
    this.canEditRuesCategory = computed(() => this.configSteps().some((step) => {
      const feat = step.appFeature;
      return !!feat?.code && RUES_SMART_BATCH_FEATURE_CODES.has(feat.code) && (feat.dependencies || []).some((d) => d.field === "category");
    }));
    this.ruesCategorySelectOptionsResolved = computed(() => {
      const union = /* @__PURE__ */ new Set();
      for (const step of this.configSteps()) {
        const feat = step.appFeature;
        if (!feat?.code || !RUES_SMART_BATCH_FEATURE_CODES.has(feat.code))
          continue;
        const catDep = (feat.dependencies || []).find((d) => d.field === "category");
        if (catDep?.enum?.length) {
          catDep.enum.forEach((e) => union.add(String(e)));
        }
      }
      return union.size > 0 ? [...union].sort((a, b) => a.localeCompare(b)) : [...RUES_CATEGORY_FALLBACK_SORTED];
    });
  }
  ngOnInit() {
    this._route.queryParams.subscribe((query) => {
      this._shouldAutostart = query["autostart"] === "1";
      this._reportOnComplete = query["reportOnComplete"] === "1";
      this._reportRowIndex = typeof query["rowIndex"] === "string" ? query["rowIndex"] : null;
    });
    this._route.params.subscribe((params) => {
      this.configId.set(params["configId"]);
      this.batchId.set(params["batchId"]);
      this._didRefetchRowsForRunner = false;
      this._loadConfiguration();
      this._loadBatch();
    });
  }
  ngOnDestroy() {
    this._browserRunner.stop();
    this._stopPolling();
    this._clearBatchJsonCopyTimer();
    this._destroy$.next();
    this._destroy$.complete();
  }
  _loadConfiguration() {
    const configId = this.configId();
    if (!configId)
      return;
    this._smartBatchService.getConfiguration(configId).subscribe({
      next: (res) => {
        this.configuration.set(res.data);
        this._maybeStartBrowserRunner();
      }
    });
  }
  /** Drive Sync from this tab when the batch is processing and has leftover rows. */
  _maybeStartBrowserRunner() {
    const batch = this.batch();
    if (!batch?._id || !this.isBrowserSync())
      return;
    if (batch.status !== "processing" || this._browserRunner.running())
      return;
    if (!this.configSteps().length)
      return;
    if (!batch.rows?.length) {
      this._refetchBatchThenStartRunner();
      return;
    }
    const pending = batch.rows.filter((row) => row.status === "pending" || row.status === "processing");
    if (!pending.length)
      return;
    void this._browserRunner.runBatch(batch, prepareStepsForRun(this.configSteps(), this.configuration()), (next) => this.batch.set(next), (err) => this._reportFailure("batchProcessing.runInTabFailed", err));
  }
  _refetchBatchThenStartRunner() {
    const id = this.batchId();
    if (!id || this._didRefetchRowsForRunner)
      return;
    this._didRefetchRowsForRunner = true;
    this._smartBatchService.getSmartBatch(id).subscribe({
      next: (res) => {
        this.batch.set(res.data);
        this._maybeStartBrowserRunner();
      }
    });
  }
  /**
   * @param options.silent When true, skip full-page loading spinner (poll refresh).
   */
  _loadBatch(options) {
    const id = this.batchId();
    if (!id)
      return;
    const silent = options?.silent === true;
    if (!silent) {
      this.isLoading.set(true);
    }
    this._smartBatchService.getSmartBatch(id).subscribe({
      next: (res) => {
        this.batch.set(res.data);
        if (!silent) {
          this.isLoading.set(false);
          this.loadEstimate();
        }
        if (this._shouldAutostart && !this.isProcessing() && !this.isStarting()) {
          this._shouldAutostart = false;
          void this.startProcessing();
          return;
        }
        this._maybeStartBrowserRunner();
        this._schedulePoll();
      },
      error: (err) => {
        console.error("Failed to load batch:", err);
        if (!silent) {
          this.isLoading.set(false);
        }
      }
    });
  }
  /** Pre-flight credit cost for the pending rows. */
  loadEstimate() {
    const id = this.batchId();
    if (!id)
      return;
    this.isLoadingEstimate.set(true);
    this._smartBatchService.getBatchEstimate(id).subscribe({
      next: (res) => {
        this.estimate.set(res.data);
        this.isLoadingEstimate.set(false);
      },
      error: () => {
        this.isLoadingEstimate.set(false);
      }
    });
  }
  // -------------------------------------------------------------------------
  // Run control — every operation is a single server call
  // -------------------------------------------------------------------------
  setExecutor(executor) {
    const config = this.configuration();
    const id = this.configId();
    if (!id || !config || !this.canEditExecutor() || this.savingExecutor())
      return;
    if (this.liveExecutor() === executor)
      return;
    this.savingExecutor.set(true);
    this._smartBatchService.updateConfiguration(id, { executor }).subscribe({
      next: (res) => {
        this.configuration.set(__spreadProps(__spreadValues(__spreadValues({}, config), res.data), { executor }));
        this.batch.update((current) => current ? __spreadProps(__spreadValues({}, current), { executor }) : current);
        this.savingExecutor.set(false);
        if (executor === "queue")
          this._browserRunner.stop();
        else
          this._maybeStartBrowserRunner();
      },
      error: (err) => {
        this.savingExecutor.set(false);
        this._reportFailure("batchProcessing.executorUpdateFailed", err);
      }
    });
  }
  /**
   * Async queues the Python worker. Sync starts catalog calls in this tab.
   */
  startProcessing() {
    return __async(this, null, function* () {
      const batchId = this.batchId();
      if (!batchId || this.isStarting() || this.isProcessing())
        return;
      const estimate = this.estimate();
      if (estimate && !estimate.sufficientCredits) {
        const confirmed = yield this._askConfirmation({
          titleKey: "batchProcessing.insufficientCreditsTitle",
          messageKey: "batchProcessing.insufficientCreditsMessage",
          messageParams: { required: estimate.totalCredits, available: estimate.availableCredits },
          confirmKey: "batchProcessing.startAnyway"
        });
        if (!confirmed)
          return;
      }
      this.isStarting.set(true);
      try {
        const res = yield firstValueFrom(this._smartBatchService.startSmartBatch(batchId));
        this.batch.set(res.data);
        this._warnRunMode();
        this._maybeStartBrowserRunner();
        this._schedulePoll(true);
      } catch (err) {
        this._reportFailure("batchProcessing.startFailed", err);
      } finally {
        this.isStarting.set(false);
      }
    });
  }
  pauseProcessing() {
    return __async(this, null, function* () {
      const batchId = this.batchId();
      if (!batchId || this.isPausing())
        return;
      this.isPausing.set(true);
      try {
        this._browserRunner.stop();
        const res = yield firstValueFrom(this._smartBatchService.pauseSmartBatch(batchId));
        this.batch.set(res.data);
        this._notify("batchProcessing.runPaused");
      } catch (err) {
        this._reportFailure("batchProcessing.pauseFailed", err);
      } finally {
        this.isPausing.set(false);
        this._schedulePoll(true);
      }
    });
  }
  resumeProcessing() {
    return __async(this, null, function* () {
      const batchId = this.batchId();
      if (!batchId || this.isResuming())
        return;
      this.isResuming.set(true);
      try {
        const res = yield firstValueFrom(this._smartBatchService.resumeSmartBatch(batchId));
        this.batch.set(res.data);
        this._notify("batchProcessing.runResumed");
        this._maybeStartBrowserRunner();
      } catch (err) {
        this._reportFailure("batchProcessing.resumeFailed", err);
      } finally {
        this.isResuming.set(false);
        this._schedulePoll(true);
      }
    });
  }
  /**
   * Re-run failed and partial rows. The engine keeps completed step results, so
   * only the steps that actually failed are billed again.
   */
  retryAllFailedRows(event) {
    return __async(this, null, function* () {
      event?.stopPropagation();
      const batchId = this.batchId();
      if (!batchId || !this.canOperateRetryFailed())
        return;
      const confirmed = yield this._askConfirmation({
        titleKey: "batchProcessing.retryFailedTitle",
        messageKey: "batchProcessing.retryFailedMessage",
        messageParams: { count: this.retryableRowCount() },
        confirmKey: "batchProcessing.retryFailedConfirm"
      });
      if (!confirmed)
        return;
      this.isRetryingFailed.set(true);
      try {
        const res = yield firstValueFrom(this._smartBatchService.retrySmartBatchFailedRows(batchId));
        this.batch.set(res.data.batch);
        this._notify("batchProcessing.retryQueued", { count: res.data.retried });
        this._maybeStartBrowserRunner();
      } catch (err) {
        this._reportFailure("batchProcessing.retryAllFailedError", err);
      } finally {
        this.isRetryingFailed.set(false);
        this._schedulePoll(true);
      }
    });
  }
  /** Re-run a single failed row via the same server endpoint, scoped by row index. */
  retrySingleFailedRow(row, event) {
    return __async(this, null, function* () {
      event?.stopPropagation();
      const batchId = this.batchId();
      if (!batchId || !this.canOperateRetryFailed())
        return;
      if (row.status !== "failed" && row.status !== "partial")
        return;
      this.retryingRowIndex.set(row.rowIndex);
      try {
        const res = yield firstValueFrom(this._smartBatchService.retrySmartBatchFailedRows(batchId, [row.rowIndex]));
        this.batch.set(res.data.batch);
        this._notify("batchProcessing.retryQueued", { count: res.data.retried });
        this._maybeStartBrowserRunner();
      } catch (err) {
        this._reportFailure("batchProcessing.retryRowFailedError", err);
      } finally {
        this.retryingRowIndex.set(null);
        this._schedulePoll(true);
      }
    });
  }
  isRetryingRow(row) {
    return this.retryingRowIndex() === row.rowIndex;
  }
  cancelProcessing() {
    return __async(this, null, function* () {
      const batchId = this.batchId();
      if (!batchId || this.isCancelling())
        return;
      const confirmed = yield this._askConfirmation({
        titleKey: "batchProcessing.cancelTitle",
        messageKey: "batchProcessing.cancelMessage",
        confirmKey: "batchProcessing.cancelConfirm"
      });
      if (!confirmed)
        return;
      this.isCancelling.set(true);
      try {
        this._browserRunner.stop();
        const res = yield firstValueFrom(this._smartBatchService.cancelSmartBatch(batchId));
        this.batch.set(res.data);
        this._notify("batchProcessing.runCancelled");
      } catch (err) {
        this._reportFailure("batchProcessing.cancelFailed", err);
      } finally {
        this.isCancelling.set(false);
        this._schedulePoll(true);
      }
    });
  }
  // -------------------------------------------------------------------------
  // Progress polling
  // -------------------------------------------------------------------------
  _isTerminalStatus(status) {
    return status === "completed" || status === "failed" || status === "cancelled";
  }
  /**
   * Queue the next progress poll while work can still change. Finished batches
   * do not poll; Start / Resume / Retry call this again.
   * @param immediate Poll on the next tick rather than after the interval.
   */
  _schedulePoll(immediate = false) {
    this._stopPolling();
    if (this._browserRunner.running())
      return;
    if (this._isTerminalStatus(this.batch()?.status))
      return;
    const delay = immediate ? 0 : this.isProcessing() ? PROGRESS_POLL_INTERVAL_MS : IDLE_POLL_INTERVAL_MS;
    this._pollTimer = setTimeout(() => {
      this._pollTimer = null;
      this._pollProgress();
    }, delay);
  }
  _stopPolling() {
    if (this._pollTimer == null)
      return;
    clearTimeout(this._pollTimer);
    this._pollTimer = null;
  }
  _pollProgress() {
    const id = this.batchId();
    if (!id)
      return;
    this._smartBatchService.getBatchProgress(id).subscribe({
      next: (res) => {
        const previousStatus = this.batch()?.status;
        this.progressDetail.set(res.data);
        this._applyProgressToBatch(res.data);
        if (this._progressChangedRows(res.data) || previousStatus !== res.data.status) {
          this._refreshRows();
        }
        if (previousStatus === "processing" && res.data.status !== "processing") {
          this.loadEstimate();
          this._maybeRedirectToReport();
        }
        this._schedulePoll();
      },
      error: () => {
        this._schedulePoll();
      }
    });
  }
  /** Cheap counter patch so the header updates without refetching every row. */
  _applyProgressToBatch(progress) {
    this.batch.update((current) => current ? __spreadProps(__spreadValues({}, current), {
      status: progress.status,
      totalRows: progress.totalRows,
      completedRows: progress.completedRows,
      failedRows: progress.failedRows,
      partialRows: progress.partialRows,
      creditsSpent: progress.creditsSpent,
      startedAt: progress.startedAt ?? current.startedAt,
      completedAt: progress.completedAt ?? current.completedAt
    }) : current);
  }
  _progressChangedRows(progress) {
    const b = this.batch();
    if (!b?.rows?.length)
      return true;
    const localCompleted = b.rows.filter((r) => r.status === "completed").length;
    const localFailed = b.rows.filter((r) => r.status === "failed").length;
    const localPartial = b.rows.filter((r) => r.status === "partial").length;
    return localCompleted !== progress.completedRows || localFailed !== progress.failedRows || localPartial !== progress.partialRows;
  }
  _refreshRows() {
    this._loadBatchRowsOnly();
  }
  _loadBatchRowsOnly() {
    const id = this.batchId();
    if (!id)
      return;
    this._smartBatchService.getSmartBatch(id).subscribe({
      next: (res) => this.batch.set(res.data)
    });
  }
  _maybeRedirectToReport() {
    if (!this._reportOnComplete || this._reportRedirectDone)
      return;
    this._reportRedirectDone = true;
    const configId = this.configId();
    const batchId = this.batchId();
    if (!configId || !batchId)
      return;
    this._router.navigate(["/smart-batch", configId, "batch", batchId, "report"], {
      queryParams: this._reportRowIndex != null ? { rowIndex: this._reportRowIndex } : {}
    });
  }
  // -------------------------------------------------------------------------
  // Dialogs & notifications
  // -------------------------------------------------------------------------
  _warnRunMode() {
    const sync = this.isBrowserSync();
    this._confirm.open({
      title: this._transloco.translate(sync ? "createBatchConfig.runModeSyncWarningTitle" : "createBatchConfig.runModeAsyncWarningTitle"),
      message: this._transloco.translate(sync ? "createBatchConfig.runModeSyncWarningBody" : "createBatchConfig.runModeAsyncWarningBody"),
      icon: {
        show: true,
        name: sync ? "heroicons_outline:exclamation-triangle" : "heroicons_outline:information-circle",
        color: sync ? "warning" : "info"
      },
      actions: {
        confirm: { show: true, label: this._transloco.translate("createBatchConfig.runModeWarningOk") },
        cancel: { show: false }
      },
      dismissible: true
    });
  }
  _askConfirmation(options) {
    return __async(this, null, function* () {
      const result = yield firstValueFrom(this._confirm.open({
        title: this._transloco.translate(options.titleKey),
        message: this._transloco.translate(options.messageKey, options.messageParams),
        actions: {
          confirm: { label: this._transloco.translate(options.confirmKey) },
          cancel: { label: this._transloco.translate("batchProcessing.dialogCancel") }
        }
      }).afterClosed());
      return result === "confirmed";
    });
  }
  _notify(key, params) {
    this._snack.open(this._transloco.translate(key, params), this._transloco.translate("batchProcessing.failedExportDismiss"), { duration: 3e3 });
  }
  rowErrorMessage(error) {
    const codes = endpointsNotInAccountCodes(error.message || "");
    if (codes || error.code === "endpoints_not_in_account") {
      return this._transloco.translate("batchProcessing.endpointsNotInAccount", { codes: codes || "" });
    }
    return error.message || "";
  }
  _reportFailure(key, error) {
    console.error(key, error);
    const missingEndpoints = endpointsNotInAccountCodes(error);
    if (missingEndpoints) {
      this._snack.open(this._transloco.translate("batchProcessing.endpointsNotInAccount", { codes: missingEndpoints }), this._transloco.translate("batchProcessing.failedExportDismiss"), { duration: 7e3 });
      return;
    }
    const body = error?.error;
    const detail = body?.message || body?.code;
    this._snack.open(detail ? `${this._transloco.translate(key)} \u2014 ${detail}` : this._transloco.translate(key), this._transloco.translate("batchProcessing.failedExportDismiss"), { duration: 5e3 });
  }
  // -------------------------------------------------------------------------
  // Exports
  // -------------------------------------------------------------------------
  /**
   * Builds column order and one plain object per row (input fields only) for CSV / Excel / JSON export.
   */
  _buildInputsExportTable() {
    const config = this.configuration();
    const batchRows = this.rowsForInputsCsvExport();
    if (!config || batchRows.length === 0)
      return null;
    const baseHeaders = getBatchInputCsvHeaders(config);
    const extraKeys = /* @__PURE__ */ new Set();
    for (const row of batchRows) {
      const raw = row.inputData;
      if (raw != null && typeof raw === "object" && !Array.isArray(raw)) {
        Object.keys(raw).forEach((k) => {
          if (!baseHeaders.includes(k))
            extraKeys.add(k);
        });
      }
    }
    const extrasSorted = [...extraKeys].sort((a, b) => a.localeCompare(b));
    const columns = baseHeaders.length > 0 ? [...baseHeaders, ...extrasSorted.filter((k) => !baseHeaders.includes(k))] : batchRows[0]?.inputData != null && typeof batchRows[0].inputData === "object" ? [
      ...Object.keys(batchRows[0].inputData).sort((a, b) => a.localeCompare(b))
    ] : [];
    if (columns.length === 0)
      return null;
    const objects = batchRows.map((row) => {
      const data = row.inputData != null && typeof row.inputData === "object" && !Array.isArray(row.inputData) ? row.inputData : {};
      const o = {};
      for (const key of columns) {
        o[key] = Object.prototype.hasOwnProperty.call(data, key) ? data[key] ?? "" : "";
      }
      return o;
    });
    return { columns, objects };
  }
  downloadInputsExport(format) {
    const b = this.batch();
    const table = this._buildInputsExportTable();
    if (!table || !b) {
      this._snack.open(this._transloco.translate("batchProcessing.inputExportNoRows"), this._transloco.translate("batchProcessing.failedExportDismiss"), { duration: 3e3 });
      return;
    }
    const { columns, objects } = table;
    const rowCount = objects.length;
    const filterSlug = this._inputsExportFilterSlug();
    const sanitizedName = (b.name || "batch").replace(/[^a-zA-Z0-9_.-]+/g, "_");
    const idPart = this.batchId() || "export";
    const baseName = `batch-inputs_${filterSlug}_${sanitizedName}_${idPart}`.replace(/[/\\]/g, "_");
    if (format === "csv") {
      const csvRows = [escapeCsvRow(columns)];
      for (const o of objects) {
        const cells = columns.map((key) => inputDataValueForCsvCell(Object.prototype.hasOwnProperty.call(o, key) ? o[key] : ""));
        csvRows.push(escapeCsvRow(cells));
      }
      const blob = new Blob([`\uFEFF${csvRows.join("\n")}`], {
        type: "text/csv;charset=utf-8;"
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${baseName}.csv`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 2e3);
    } else if (format === "json") {
      const blob = new Blob([JSON.stringify(objects, null, 2)], {
        type: "application/json;charset=utf-8;"
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${baseName}.json`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 2e3);
    } else {
      const wb = utils.book_new();
      const ws = utils.json_to_sheet(objects, { header: columns });
      utils.book_append_sheet(wb, ws, "Inputs");
      const xlsxName = `${baseName}.xlsx`.replace(/[/\\]/g, "_");
      writeFileSync(wb, xlsxName);
    }
    const formatLabel = this._transloco.translate(`batchProcessing.exportFormatLabel_${format}`);
    this._snack.open(this._transloco.translate("batchProcessing.inputExportDoneWithFormat", {
      count: rowCount,
      format: formatLabel
    }), this._transloco.translate("batchProcessing.failedExportDismiss"), { duration: 2500 });
  }
  _inputsExportFilterSlug() {
    switch (this.recordFilter()) {
      case "pending":
        return "pending";
      case "completed":
        return "completed";
      case "failed":
        return "failed";
      case "partial":
        return "partial";
      default:
        return "all";
    }
  }
  // -------------------------------------------------------------------------
  // Navigation
  // -------------------------------------------------------------------------
  generateReport() {
    const configId = this.configId();
    const batchId = this.batchId();
    if (configId && batchId) {
      this._router.navigate(["/smart-batch", configId, "batch", batchId, "report"]);
    }
  }
  editInputs() {
    const configId = this.configId();
    const batchId = this.batchId();
    const batch = this.batch();
    if (!configId || !batchId || batch?.status === "processing") {
      return;
    }
    const title = batch?.name ?? this.configuration()?.name ?? "";
    const category = inferBatchCategory(title || this.configuration()?.name);
    this._inputModeService.openModeDialog({
      context: "addInputs",
      title,
      category
    }).subscribe((mode) => {
      if (!mode) {
        return;
      }
      if (mode === "single") {
        this._router.navigate([
          "/smart-batch",
          configId,
          "batch",
          batchId,
          "quick-validate"
        ]);
        return;
      }
      this._router.navigate(["/smart-batch", configId, "batch", batchId, "inputs"]);
    });
  }
  generateRowReport(row) {
    const configId = this.configId();
    const batchId = this.batchId();
    if (configId && batchId) {
      this._router.navigate(["/smart-batch", configId, "batch", batchId, "report"], {
        queryParams: { rowIndex: row.rowIndex }
      });
    }
  }
  goBack() {
    const configId = this.configId();
    if (configId) {
      this._router.navigate(["/smart-batch", configId]);
    }
  }
  // -------------------------------------------------------------------------
  // Row list & detail panel
  // -------------------------------------------------------------------------
  updateSearchQuery(query) {
    this.searchQuery.set(query);
  }
  _matchesSearch(row, query) {
    if (row.inputData && JSON.stringify(row.inputData).toLowerCase().includes(query)) {
      return true;
    }
    if (row.results) {
      return JSON.stringify(row.results).toLowerCase().includes(query);
    }
    return false;
  }
  selectRow(row) {
    const canonical = this.batch()?.rows?.find((r) => r.rowIndex === row.rowIndex);
    this.selectedRow.set(canonical ?? row);
    this.ruesCategoryEditing.set(false);
    this.ruesCategoryDraft.set("");
    this.isLoadingDetail.set(true);
    setTimeout(() => {
      this.isLoadingDetail.set(false);
      setTimeout(() => {
        this.rowDetailPanel?.nativeElement?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 50);
    }, 150);
  }
  /** Set record filter from tab clicks */
  setRecordFilter(filter) {
    this.recordFilter.set(filter);
  }
  trackByVirtualRow(_index, item) {
    return item.row.rowIndex;
  }
  getStatusColor(status) {
    switch (status) {
      case "completed":
        return "text-emerald-600 dark:text-emerald-400";
      case "failed":
        return "text-rose-600 dark:text-rose-400";
      case "partial":
        return "text-indigo-600 dark:text-indigo-400";
      case "processing":
        return "text-blue-600 dark:text-blue-400";
      default:
        return "text-zinc-400 dark:text-zinc-500";
    }
  }
  getStatusIcon(status) {
    switch (status) {
      case "completed":
        return "check_circle";
      case "failed":
        return "error";
      case "partial":
        return "warning";
      case "processing":
        return "sync";
      default:
        return "pending";
    }
  }
  getStepName(step) {
    const feature = step.appFeature;
    return feature?.name || feature?.code || `Step ${step.sequence}`;
  }
  getStepUrl(step) {
    const feature = step.appFeature;
    return feature?.url || feature?.endpoint || "";
  }
  getStepPrice(step) {
    const feature = step.appFeature;
    return feature?.price ?? feature?.smartCheckPrice ?? 0;
  }
  _labelFromApiKey(key) {
    return key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase()).trim();
  }
  _isPdfBase64PropertyKey(key) {
    return key.toLowerCase() === "pdfbase64";
  }
  _isPdfApplicationDataUrl(value) {
    return value.trim().toLowerCase().startsWith("data:application/pdf;base64,");
  }
  /**
   * True when API key is pdfBase64, or the value is explicitly a PDF data URL.
   */
  _shouldTreatAsEmbeddedPdf(key, raw) {
    return typeof raw === "string" && raw.length > 0 && (this._isPdfBase64PropertyKey(key) || this._isPdfApplicationDataUrl(raw));
  }
  _normalizePdfDataUrl(raw) {
    const t = raw.trim();
    return t.startsWith("data:") ? t : `data:application/pdf;base64,${t}`;
  }
  _pdfBase64Payload(dataUrlOrBase64) {
    const t = dataUrlOrBase64.trim();
    const ix = t.indexOf("base64,");
    if (ix !== -1)
      return t.slice(ix + 7);
    return t;
  }
  sanitizePdfIframeSrc(dataUrl) {
    const trimmed = String(dataUrl || "").trim();
    if (!isSafePdfDataUrl(trimmed)) {
      return this._sanitizer.bypassSecurityTrustResourceUrl("about:blank");
    }
    return this._sanitizer.bypassSecurityTrustResourceUrl(trimmed);
  }
  openPdfInNewTab(dataUrl) {
    const url = this._normalizePdfDataUrl(dataUrl);
    if (!isSafePdfDataUrl(url))
      return;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  /** Download anchor using a blob URL (more reliable across browsers than data URLs). */
  downloadPdf(dataUrl, filename) {
    const normalized = this._normalizePdfDataUrl(dataUrl);
    let blobUrl;
    try {
      const b64 = this._pdfBase64Payload(normalized);
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: "application/pdf" });
      blobUrl = URL.createObjectURL(blob);
    } catch {
      return;
    }
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = filename || "document.pdf";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2e3);
  }
  getStepPdfFilename(rowIndex, stepSequence) {
    return `batch-row-${rowIndex + 1}-step-${stepSequence}.pdf`;
  }
  /** `AppFeature.code` when `appFeature` is expanded (matches report viewer). */
  getStepFeatureCode(step) {
    const feature = step.appFeature;
    return typeof feature === "object" && feature != null && "code" in feature ? feature.code : void 0;
  }
  /**
   * Flatten a step result object into label/value rows for document-style display.
   * Nested objects/arrays are summarized briefly (input data only; use getStepResultDisplayFields for PDF steps).
   */
  getStepResultFields(data) {
    if (data == null || typeof data !== "object") {
      return [{ label: "Result", value: data != null ? String(data) : "\u2014" }];
    }
    const entries = [];
    for (const key of Object.keys(data)) {
      const label = this._labelFromApiKey(key);
      const raw = data[key];
      let value;
      if (raw == null) {
        value = "\u2014";
      } else if (Array.isArray(raw)) {
        value = raw.length === 0 ? "\u2014" : `[${raw.length} item${raw.length === 1 ? "" : "s"}]`;
      } else if (typeof raw === "object") {
        value = typeof raw === "object" && raw !== null && Object.keys(raw).length > 0 ? `{ ${Object.keys(raw).slice(0, 3).join(", ")}${Object.keys(raw).length > 3 ? "\u2026" : ""} }` : "\u2014";
      } else {
        value = String(raw);
      }
      entries.push({ label, value });
    }
    return entries;
  }
  /**
   * Step result rows for readable panel: recursive flatten + presenters (report viewer parity).
   * Top-level PDF fields are stripped for flattening (RUES needs one pass on the rest), then PDF iframes appended.
   */
  getStepResultDisplayFields(data, featureCode) {
    const ctx = { featureCode: featureCode ?? void 0 };
    if (data == null || typeof data !== "object" || Array.isArray(data)) {
      return getStepDisplayFields(ctx, data).map((r) => ({
        kind: "text",
        label: r.label,
        value: r.value
      }));
    }
    const o = data;
    const sanitized = __spreadValues({}, o);
    const pdfPanels = [];
    for (const key of Object.keys(o)) {
      const raw = o[key];
      if (this._shouldTreatAsEmbeddedPdf(key, raw)) {
        delete sanitized[key];
        pdfPanels.push({
          kind: "pdf",
          label: this._labelFromApiKey(key),
          dataUrl: this._normalizePdfDataUrl(raw)
        });
      }
    }
    const textRows = getStepDisplayFields(ctx, sanitized).map((r) => ({ kind: "text", label: r.label, value: r.value }));
    return [...textRows, ...pdfPanels];
  }
  /** Input data as label/value pairs for readable display; empty if not an object */
  getInputDataFields() {
    const input = this.selectedRow()?.inputData;
    if (input == null || typeof input !== "object")
      return [];
    const o = input;
    const excludeCategory = this.canEditRuesCategory();
    const trimmed = {};
    for (const k of Object.keys(o)) {
      if (excludeCategory && k === "category")
        continue;
      trimmed[k] = o[k];
    }
    return this.getStepResultFields(trimmed);
  }
  /** Steps the engine skipped for this row because its input was incompatible. */
  getSkippedSteps(row) {
    return getBatchSkippedStepsFromInput(row.inputData);
  }
  getSelectedRuesCategoryValue() {
    const raw = this.selectedRow()?.inputData?.category;
    if (raw === null || raw === void 0 || raw === "")
      return "";
    return String(raw);
  }
  beginRuesCategoryEdit() {
    this.ruesCategoryDraft.set(this.getSelectedRuesCategoryValue());
    this.ruesCategoryEditing.set(true);
  }
  cancelRuesCategoryEdit() {
    this.ruesCategoryEditing.set(false);
    this.ruesCategoryDraft.set("");
  }
  applyRuesCategoryEdit() {
    return __async(this, null, function* () {
      const v = this.ruesCategoryDraft();
      const current = this.getSelectedRuesCategoryValue();
      const clearing = v === "";
      if (!clearing && v === current) {
        this.ruesCategoryEditing.set(false);
        return;
      }
      if (clearing && current === "") {
        this.ruesCategoryEditing.set(false);
        return;
      }
      const ok = yield this.saveRowInputPatch(clearing ? { category: null } : { category: v });
      if (ok) {
        this.ruesCategoryEditing.set(false);
        this.ruesCategoryDraft.set("");
      }
    });
  }
  /**
   * Persist corrected input fields for the selected row before a retry.
   * Input-only patches are accepted on engine-managed batches while they are idle.
   */
  saveRowInputPatch(patch) {
    return __async(this, null, function* () {
      const bid = this.batchId();
      const row = this.selectedRow();
      if (!bid || row == null)
        return false;
      if (this.isProcessing()) {
        this._notify("batchProcessing.editInputsBlockedWhileProcessing");
        return false;
      }
      this.savingRuesCategory.set(true);
      try {
        const res = yield firstValueFrom(this._smartBatchService.updateBatchRow(bid, row.rowIndex, { inputData: patch }));
        this.batch.set(res.data);
        const updated = res.data.rows.find((r) => r.rowIndex === row.rowIndex);
        if (updated) {
          this.selectedRow.set(updated);
        }
        this._notify("batchProcessing.ruesCategorySaved");
        return true;
      } catch (err) {
        this._reportFailure("batchProcessing.ruesCategorySaveFailed", err);
        return false;
      } finally {
        this.savingRuesCategory.set(false);
      }
    });
  }
  /** Format object as pretty-printed JSON for display */
  formatJson(obj) {
    if (obj == null)
      return "\u2014";
    try {
      return JSON.stringify(obj, null, 2);
    } catch {
      return String(obj);
    }
  }
  /** Step-result JSON in detail panel; replaces PDF payloads with a short placeholder. */
  formatStepResultJsonForDetail(stepResult) {
    if (stepResult == null)
      return "\u2014";
    if (typeof stepResult !== "object") {
      try {
        return JSON.stringify(stepResult, null, 2);
      } catch {
        return String(stepResult);
      }
    }
    const placeholder = this._transloco.translate("batchProcessing.pdfOmittedForJsonView");
    const copy = {};
    const src = stepResult;
    for (const key of Object.keys(src)) {
      const raw = src[key];
      copy[key] = this._shouldTreatAsEmbeddedPdf(key, raw) ? placeholder : raw;
    }
    try {
      return JSON.stringify(copy, null, 2);
    } catch {
      return this.formatJson(stepResult);
    }
  }
  _clearBatchJsonCopyTimer() {
    if (this._batchJsonCopyClearTimer != null) {
      clearTimeout(this._batchJsonCopyClearTimer);
      this._batchJsonCopyClearTimer = null;
    }
  }
  batchJsonCopyShowsCopied(rowIndex, sequence) {
    return this.batchJsonCopyFeedbackKey() === `${rowIndex}_${sequence}`;
  }
  copyBatchStepJsonToClipboard(rowIndex, sequence) {
    const row = this.selectedRow();
    if (!row || row.rowIndex !== rowIndex)
      return;
    const text = this.formatStepResultJsonForDetail(row.results?.[sequence]);
    const key = `${rowIndex}_${sequence}`;
    void navigator.clipboard.writeText(text).then(() => {
      this._clearBatchJsonCopyTimer();
      this.batchJsonCopyFeedbackKey.set(key);
      this._batchJsonCopyClearTimer = setTimeout(() => {
        this.batchJsonCopyFeedbackKey.update((c) => c === key ? null : c);
        this._batchJsonCopyClearTimer = null;
      }, 2400);
    }, () => {
      this._snack.open(this._transloco.translate("smartReport.failedToCopy"), this._transloco.translate("batchProcessing.failedExportDismiss"), { duration: 3e3 });
    });
  }
  getRowStepStatus(row, stepSequence) {
    if (!row.results || typeof row.results !== "object") {
      const stepError = row.errors?.find((e) => e.step === stepSequence);
      if (stepError)
        return "failed";
      return "pending";
    }
    if (!this._hasStepResult(row.results, stepSequence)) {
      const stepError = row.errors?.find((e) => e.step === stepSequence);
      if (stepError)
        return "failed";
      return "pending";
    }
    return "completed";
  }
  getStepError(row, stepSequence) {
    return row.errors?.find((error) => error.step === stepSequence);
  }
  hasPendingSteps(row) {
    return this.getPendingStepCount(row) > 0;
  }
  getPendingStepCount(row) {
    return this.configSteps().filter((step) => !this._hasStepResult(row.results, step.sequence) && !(row.errors || []).some((error) => error.step === step.sequence)).length;
  }
  _hasStepResult(results, stepSequence) {
    return results?.[stepSequence] !== void 0 && results?.[stepSequence] !== null;
  }
  static {
    this.\u0275fac = function BatchProcessingComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BatchProcessingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BatchProcessingComponent, selectors: [["batch-processing"]], viewQuery: function BatchProcessingComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rowDetailPanel = _t.first);
      }
    }, decls: 42, vars: 43, consts: [["attemptBadge", ""], ["inputsExportMenu", "matMenu"], ["rowDetailPanel", ""], [1, "min-h-screen", "w-full", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "sticky", "top-0", "z-10", "border-b", "border-zinc-200/80", "bg-white/95", "backdrop-blur-sm", "dark:border-zinc-800", "dark:bg-zinc-950/95"], [1, "px-5", "py-3.5", "md:px-8"], [1, "flex", "flex-col", "gap-4", "xl:flex-row", "xl:items-center", "xl:justify-between"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["type", "button", 1, "sb-back-btn", 3, "click", "matTooltip"], [1, "min-w-0"], [1, "flex", "flex-wrap", "items-center", "gap-2.5"], [1, "text-xl", "font-bold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "text-xs", "font-semibold", "px-2.5", "py-1", "rounded-full", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2.5", "py-1", "text-xs", "font-semibold", 3, "ngClass", "matTooltip"], [1, "icon-size-3.5"], [1, "mt-0.5", "text-sm", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], [1, "flex", "flex-wrap", "items-center", "gap-x-3", "gap-y-2.5", "sm:justify-end", "xl:shrink-0"], ["hintKey", "batchDashboard.executorHint", 3, "executor", "saving", "showBadge", "compact"], ["mat-stroked-button", "", 1, "!m-0", "!rounded-xl", "whitespace-nowrap"], ["mat-flat-button", "", "color", "primary", 1, "!m-0", "!rounded-xl", "whitespace-nowrap", 3, "disabled"], ["mat-stroked-button", "", 1, "!m-0", "!rounded-xl", "whitespace-nowrap", "!border-indigo-300", "!text-indigo-700", "dark:!border-indigo-700", "dark:!text-indigo-300", 3, "disabled", "matTooltip"], ["type", "button", 1, "inline-flex", "min-h-10", "items-center", "justify-center", "gap-2", "whitespace-nowrap", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100"], [1, "mt-4", "flex", "items-start", "gap-3", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-3", "text-sm", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "mt-4"], [1, "max-w-7xl", "mx-auto", "px-4", "sm:px-6", "lg:px-8", "py-4"], [1, "max-w-7xl", "mx-auto", "px-4", "sm:px-6", "lg:px-8", "py-6"], [1, "flex", "items-center", "justify-center", "h-64"], ["hintKey", "batchDashboard.executorHint", 3, "executorChange", "executor", "saving", "showBadge", "compact"], ["mat-stroked-button", "", 1, "!m-0", "!rounded-xl", "whitespace-nowrap", 3, "click"], [1, "inline-flex", "items-center", "gap-2"], ["mat-flat-button", "", "color", "primary", 1, "!m-0", "!rounded-xl", "whitespace-nowrap", 3, "click", "disabled"], [1, "animate-spin"], ["mat-stroked-button", "", 1, "!m-0", "!rounded-xl", "whitespace-nowrap", 3, "click", "disabled"], ["mat-stroked-button", "", 1, "!m-0", "!rounded-xl", "whitespace-nowrap", "!border-red-400", "!text-red-700", "dark:!text-red-300", 3, "click", "disabled"], ["mat-stroked-button", "", 1, "!m-0", "!rounded-xl", "whitespace-nowrap", "!border-indigo-300", "!text-indigo-700", "dark:!border-indigo-700", "dark:!text-indigo-300", 3, "click", "disabled", "matTooltip"], ["type", "button", 1, "inline-flex", "min-h-10", "items-center", "justify-center", "gap-2", "whitespace-nowrap", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100", 3, "click"], [1, "!h-4", "!w-4", "!text-[18px]", "!text-white", "dark:!text-zinc-900"], [1, "mt-0.5", "shrink-0", "text-indigo-600", "dark:text-indigo-400"], [1, "font-semibold"], [1, "mt-1", "text-indigo-900/85", "dark:text-indigo-200/90"], [1, "mb-1", "flex", "justify-between", "text-sm", "text-stone-600", "dark:text-stone-400"], [1, "!rounded-full", 3, "mode", "value"], [1, "mt-2", "text-xs", "text-stone-600", "dark:text-stone-400"], [1, "ml-1", "font-mono"], [1, "mt-4", "flex", "flex-wrap", "items-center", "gap-x-5", "gap-y-1", "rounded-xl", "border", "px-4", "py-2.5", "text-sm", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-2", "font-semibold"], [1, "icon-size-4"], [1, "rounded-xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/70"], [1, "mb-3", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-400", "dark:text-stone-500"], [1, "flex", "items-stretch", "gap-2", "flex-wrap"], [1, "mt-4", "border-t", "border-stone-100", "pt-4", "dark:border-gray-800"], [1, "flex", "min-w-0", "max-w-[320px]", "items-center", "gap-2.5", "rounded-lg", "border", "border-stone-200", "border-l-[3px]", "border-l-indigo-400", "bg-stone-50", "px-3", "py-2.5", "dark:border-gray-700", "dark:bg-gray-950/50", "sm:max-w-[360px]"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-indigo-100", "text-xs", "font-bold", "text-indigo-600", "dark:bg-indigo-950/40", "dark:text-indigo-300"], [1, "min-w-0", "flex-1", "flex", "flex-col", "gap-0.5"], [1, "truncate", "text-sm", "font-medium", "text-stone-950", "dark:text-white", 3, "matTooltip"], ["matTooltipPosition", "below", 1, "truncate", "font-mono", "text-xs", "text-stone-400", "dark:text-stone-500", 3, "matTooltip"], [1, "mt-0.5", "text-xs", "font-medium", "text-indigo-600", "dark:text-indigo-300"], ["aria-hidden", "true", 1, "!text-base", "shrink-0", "self-center", "text-stone-300", "dark:text-stone-600"], [1, "grid", "grid-cols-2", "lg:grid-cols-4", "gap-3"], [1, "flex", "items-center", "gap-3", "rounded-lg", "bg-indigo-50", "px-4", "py-3", "dark:bg-indigo-950/30"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-indigo-100", "dark:bg-indigo-950/40"], [1, "!text-xl", "text-indigo-600", "dark:text-indigo-300"], [1, "text-xs", "font-medium", "text-indigo-500", "dark:text-indigo-300"], [1, "text-lg", "font-bold", "leading-tight", "text-indigo-700", "dark:text-indigo-200"], [1, "text-xs", "font-medium"], [1, "flex", "cursor-pointer", "items-center", "gap-3", "rounded-lg", "bg-emerald-50", "px-4", "py-3", "transition-all", "hover:shadow-md", "dark:bg-emerald-950/30", 3, "click"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-emerald-100", "dark:bg-emerald-950/40"], [1, "!text-xl", "text-emerald-600", "dark:text-emerald-300"], [1, "text-xs", "font-medium", "text-emerald-500", "dark:text-emerald-300"], [1, "text-lg", "font-bold", "leading-tight", "text-emerald-700", "dark:text-emerald-200"], [1, "text-xs", "font-normal", "text-emerald-500", "dark:text-emerald-400"], [1, "flex", "cursor-pointer", "items-center", "gap-3", "rounded-xl", "border", "border-indigo-200/80", "bg-indigo-50/70", "px-4", "py-3", "transition-all", "hover:shadow-sm", "dark:border-indigo-900/50", "dark:bg-indigo-950/30", 3, "ring-2", "ring-indigo-400"], [1, "flex", "cursor-pointer", "items-center", "gap-3", "rounded-lg", "bg-red-50", "px-4", "py-3", "transition-all", "hover:shadow-md", "dark:bg-red-950/30", 3, "ring-2", "ring-red-400"], [1, "flex", "cursor-pointer", "items-center", "gap-3", "rounded-xl", "border", "border-indigo-200/80", "bg-indigo-50/70", "px-4", "py-3", "transition-all", "hover:shadow-sm", "dark:border-indigo-900/50", "dark:bg-indigo-950/30", 3, "click"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-indigo-100", "dark:bg-indigo-950/60"], [1, "text-xs", "font-medium", "text-indigo-600", "dark:text-indigo-300"], [1, "text-lg", "font-bold", "leading-tight", "tabular-nums", "text-indigo-800", "dark:text-indigo-200"], [1, "text-xs", "font-normal", "text-indigo-600", "dark:text-indigo-400"], [1, "flex", "cursor-pointer", "items-center", "gap-3", "rounded-lg", "bg-red-50", "px-4", "py-3", "transition-all", "hover:shadow-md", "dark:bg-red-950/30", 3, "click"], [1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-red-100", "dark:bg-red-950/40"], [1, "!text-xl", "text-red-600", "dark:text-red-300"], [1, "text-xs", "font-medium", "text-red-500", "dark:text-red-300"], [1, "text-lg", "font-bold", "leading-tight", "text-red-700", "dark:text-red-200"], [1, "text-xs", "font-normal", "text-red-500", "dark:text-red-400"], ["diameter", "48"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "mx-5", "mt-5", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "px-4", "py-3", "text-sm", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "flex", "gap-3"], [1, "!text-xl", "shrink-0", "text-indigo-600", "dark:text-indigo-400"], [1, "mt-0.5", "text-indigo-900/80", "dark:text-indigo-200/90"], [1, "px-5", "pt-4", "pb-0", "overflow-x-auto"], [1, "flex", "min-w-0", "flex-col", "gap-3", "lg:flex-row", "lg:items-start", "lg:justify-between", "lg:gap-4"], [1, "flex", "min-w-0", "flex-wrap", "items-center", "gap-1", "rounded-lg", "bg-stone-100", "p-0.5", "dark:bg-gray-800"], [1, "rounded-md", "px-3", "py-1.5", "text-sm", "font-medium", "transition-all", 3, "click", "ngClass"], [1, "ml-1", "text-xs", "text-stone-400", "dark:text-stone-500"], [1, "rounded-md", "px-3", "py-1.5", "text-sm", "font-medium", "transition-all", 3, "ngClass"], [1, "inline-flex", "items-center", "gap-1"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-emerald-500"], [1, "text-xs", "text-stone-400", "dark:text-stone-500"], [1, "flex", "min-w-0", "w-full", "shrink-0", "flex-col", "gap-2", "lg:max-w-[min(100%,42rem)]", "lg:items-end"], [1, "flex", "w-full", "min-w-0", "flex-wrap", "items-center", "justify-end", "gap-2"], ["mat-stroked-button", "", "type", "button", "color", "warn", 1, "!rounded-xl", "!border-2", "!border-red-400", "!text-red-800", 3, "disabled", "matTooltip"], [1, "relative", "w-full", "min-h-9", "min-w-[12rem]"], [1, "pointer-events-none", "absolute", "left-2.5", "top-1/2", "z-[1]", "-translate-y-1/2", "!text-lg", "text-stone-400", "dark:text-stone-500"], [1, "box-border", "h-9", "w-full", "min-w-0", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "pl-9", "pr-8", "text-sm", "outline-none", "transition-all", "placeholder:text-stone-400", "focus:border-indigo-400", "focus:bg-white", "focus:ring-1", "focus:ring-indigo-400", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:placeholder:text-stone-500", "dark:focus:border-indigo-500", "dark:focus:bg-gray-950", "dark:focus:ring-indigo-500", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", 1, "absolute", "right-2", "top-1/2", "z-[1]", "-translate-y-1/2", "text-stone-400", "hover:text-stone-600", "dark:text-stone-500", "dark:hover:text-stone-300"], [1, "mt-2", "grid", "grid-cols-[1fr_auto]", "items-center", "border-b", "border-stone-100", "px-5", "py-2.5", "dark:border-gray-800"], [1, "text-xs", "font-medium", "uppercase", "tracking-wider", "text-stone-400", "dark:text-stone-500"], ["itemSize", "72", 1, "block", "h-[560px]"], [1, "py-16", "text-center"], [1, "mt-6", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900/70"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-blue-500"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-indigo-500"], [1, "text-xs", "tabular-nums", "text-zinc-400", "dark:text-zinc-500"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-red-500"], ["mat-stroked-button", "", "type", "button", "color", "warn", 1, "!rounded-xl", "!border-2", "!border-red-400", "!text-red-800", 3, "click", "disabled", "matTooltip"], [1, "!h-5", "!w-5", "text-red-600"], [1, "ml-1", "whitespace-nowrap"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-xl", "!border-2", 3, "matMenuTriggerFor", "ngClass", "matTooltip"], [1, "inline-flex", "max-w-[min(100vw-4rem,22rem)]", "items-center", "gap-1.5"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "shrink-0", "rounded-full", 3, "ngClass"], [1, "!h-5", "!w-5", "shrink-0", 3, "ngClass"], [1, "truncate"], [1, "!h-5", "!w-5", "shrink-0", "opacity-70"], ["mat-menu-item", "", "type", "button", 3, "click"], [1, "align-middle"], ["type", "button", 1, "absolute", "right-2", "top-1/2", "z-[1]", "-translate-y-1/2", "text-stone-400", "hover:text-stone-600", "dark:text-stone-500", "dark:hover:text-stone-300", 3, "click"], [1, "!text-base", "!w-4", "!h-4"], [1, "inline-flex", "items-center", "rounded-full", "bg-indigo-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-indigo-700", "dark:bg-indigo-950/40", "dark:text-indigo-300"], [4, "cdkVirtualFor", "cdkVirtualForOf", "cdkVirtualForTrackBy"], [1, "group", "grid", "h-[72px]", "cursor-pointer", "grid-cols-[1fr_auto]", "items-center", "border-b", "border-stone-100", "px-5", "py-3", "transition-colors", "hover:bg-stone-50", "dark:border-gray-800", "dark:hover:bg-gray-800/50", 3, "ngClass"], [1, "group", "grid", "h-[72px]", "cursor-pointer", "grid-cols-[1fr_auto]", "items-center", "border-b", "border-zinc-100", "px-5", "py-3", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-800", "dark:hover:bg-zinc-800/50", 3, "ngClass"], [1, "group", "grid", "h-[72px]", "cursor-pointer", "grid-cols-[1fr_auto]", "items-center", "border-b", "border-stone-100", "px-5", "py-3", "transition-colors", "hover:bg-stone-50", "dark:border-gray-800", "dark:hover:bg-gray-800/50", 3, "click", "ngClass"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-md", "bg-stone-100", "font-mono", "text-xs", "text-stone-500", "dark:bg-gray-800", "dark:text-stone-400"], [1, "truncate", "text-sm", "font-medium", "text-stone-950", "dark:text-white"], [1, "flex", "items-center", "gap-1.5"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-stone-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], [1, "h-1.5", "w-1.5", "animate-pulse", "rounded-full", "bg-stone-400", "dark:bg-stone-500"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-md", "bg-emerald-50", "font-mono", "text-xs", "text-emerald-600", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "flex", "items-center", "gap-2"], [1, "mr-1", "hidden", "items-center", "gap-0.5", "sm:flex"], [1, "flex", "h-4", "w-4", "items-center", "justify-center", "rounded-full", "bg-emerald-100", "dark:bg-emerald-950/40", 3, "matTooltip"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-emerald-50", "px-2", "py-0.5", "text-xs", "font-medium", "text-emerald-700", "dark:bg-emerald-950/40", "dark:text-emerald-300"], [1, "!text-base", "text-stone-300", "opacity-0", "transition-opacity", "group-hover:opacity-100", "dark:text-stone-600"], [1, "text-emerald-600", "!h-2.5", "!w-2.5", "!text-[10px]", "dark:text-emerald-300"], [1, "group", "grid", "h-[72px]", "cursor-pointer", "grid-cols-[1fr_auto]", "items-center", "border-b", "border-zinc-100", "px-5", "py-3", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-800", "dark:hover:bg-zinc-800/50", 3, "click", "ngClass"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-md", "bg-indigo-50", "font-mono", "text-xs", "tabular-nums", "text-indigo-700", "dark:bg-indigo-950/50", "dark:text-indigo-300"], [1, "truncate", "text-xs", "text-stone-400", "dark:text-stone-500"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-indigo-50", "px-2", "py-0.5", "text-xs", "font-medium", "text-indigo-700", "dark:bg-indigo-950/50", "dark:text-indigo-300"], [1, "flex", "h-4", "w-4", "items-center", "justify-center", "rounded-full", "bg-red-100", "dark:bg-red-950/40", 3, "matTooltip"], [1, "flex", "h-4", "w-4", "items-center", "justify-center", "rounded-full", "bg-stone-100", "dark:bg-gray-800", 3, "matTooltip"], [1, "text-red-600", "!h-2.5", "!w-2.5", "!text-[10px]", "dark:text-red-300"], [1, "text-stone-400", "!h-2.5", "!w-2.5", "!text-[10px]", "dark:text-stone-500"], [1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-md", "bg-red-50", "font-mono", "text-xs", "text-red-600", "dark:bg-red-950/40", "dark:text-red-300"], ["mat-icon-button", "", "type", "button", 1, "!w-8", "!h-8", "shrink-0", "text-red-600", 3, "click", "disabled", "matTooltip"], ["diameter", "20"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-red-50", "px-2", "py-0.5", "text-xs", "font-medium", "text-red-700", "dark:bg-red-950/40", "dark:text-red-300"], [1, "!mb-3", "!h-12", "!w-12", "!text-5xl", "text-stone-300", "dark:text-stone-600"], [1, "text-sm", "text-stone-400", "dark:text-stone-500"], [1, "animate-pulse", "space-y-4"], [1, "flex", "items-center", "justify-between"], [1, "h-5", "w-40", "rounded", "bg-stone-200", "dark:bg-gray-800"], [1, "h-8", "w-48", "rounded", "bg-stone-200", "dark:bg-gray-800"], [1, "space-y-3", "pt-2"], [1, "h-4", "w-24", "rounded", "bg-stone-100", "dark:bg-gray-800"], [1, "space-y-2", "rounded-lg", "border", "border-stone-100", "p-4", "dark:border-gray-800"], [1, "h-3", "w-full", "rounded", "bg-stone-100", "dark:bg-gray-700"], [1, "h-3", "w-3/4", "rounded", "bg-stone-100", "dark:bg-gray-700"], [1, "h-3", "w-1/2", "rounded", "bg-stone-100", "dark:bg-gray-700"], [1, "mb-4", "flex", "items-center", "justify-between"], [1, "font-semibold", "text-stone-950", "dark:text-white"], [1, "flex", "items-center", "gap-3"], ["role", "group", 1, "inline-flex", "rounded-full", "bg-stone-100", "p-0.5", "dark:bg-gray-800"], ["type", "button", 1, "rounded-full", "px-3", "py-1", "text-xs", "font-semibold", "transition", 3, "click"], ["mat-stroked-button", "", 1, "!rounded-lg", "!border-indigo-300", "!text-indigo-700", 3, "disabled", "matTooltip"], ["mat-flat-button", "", "color", "primary", 1, "!rounded-lg"], ["mat-icon-button", "", 3, "click"], [1, "mb-6"], [1, "mb-3", "text-sm", "font-medium", "text-stone-500", "dark:text-stone-400"], [1, "overflow-hidden", "rounded-lg", "border", "border-stone-200", "bg-white", "dark:border-gray-800", "dark:bg-gray-950/50"], [1, "px-4", "py-3"], [1, "m-0", "max-h-64", "overflow-auto", "rounded-lg", "bg-stone-50", "p-4", "font-mono", "text-sm", "text-stone-800", "dark:bg-gray-950", "dark:text-stone-200"], ["mat-stroked-button", "", 1, "!rounded-lg", "!border-indigo-300", "!text-indigo-700", 3, "click", "disabled", "matTooltip"], [1, "animate-spin", "icon-size-4"], ["mat-flat-button", "", "color", "primary", 1, "!rounded-lg", 3, "click"], [1, "mr-2", "icon-size-4"], [1, "mb-2", "flex", "flex-col", "gap-2", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "px-3", "py-2.5", "text-sm", "dark:border-gray-800", "dark:bg-gray-950/50", "sm:flex-row", "sm:items-center"], [1, "space-y-0"], [1, "py-2", "text-sm", "text-stone-400", "dark:text-stone-500"], [1, "flex", "min-w-0", "flex-1", "flex-col", "gap-2", "sm:flex-row", "sm:items-center"], [1, "min-w-0", "flex-1"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.18em]", "text-stone-400", "dark:text-stone-500"], [1, "!h-4", "!w-4", "!text-sm", "text-stone-400", 3, "matTooltip"], [1, "mt-0.5", "font-medium", "text-stone-950", "dark:text-stone-100"], [1, "font-normal", "text-stone-400", "dark:text-stone-500"], [1, "flex", "shrink-0", "items-center", "gap-1.5", "sm:justify-end"], ["mat-icon-button", "", "type", "button", 1, "!h-9", "!w-9", 3, "click", "matTooltip", "disabled"], [1, "!text-lg"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!h-9", "!min-h-9", "rounded-xl", "px-4", 3, "disabled"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!h-9", "!min-h-9", "rounded-xl", "px-4", 3, "click", "disabled"], [1, "inline-flex", "items-center", "gap-1.5"], [1, "animate-spin", "!text-base"], [1, "!text-base"], [1, "mb-1", "block", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.18em]", "text-stone-400", "dark:text-stone-500"], [1, "h-9", "w-full", "rounded-lg", "border", "border-stone-200", "bg-white", "px-3", "text-sm", "font-medium", "text-stone-900", "outline-none", "transition", "focus:border-indigo-400", "focus:ring-2", "focus:ring-indigo-100", "disabled:opacity-60", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-white", "dark:focus:border-indigo-500", "dark:focus:ring-indigo-900", 3, "ngModelChange", "ngModel", "disabled"], ["value", ""], [3, "value"], [1, "flex", "shrink-0", "items-center", "gap-2"], ["mat-button", "", "type", "button", 1, "!h-9", "!min-h-9", "rounded-xl", "px-3", 3, "click", "disabled"], [1, "flex", "gap-4", "border-b", "border-stone-100", "py-2", "text-sm", "last:border-0", "dark:border-gray-800"], [1, "min-w-[140px]", "shrink-0", "text-stone-500", "dark:text-stone-400"], [1, "break-words", "font-medium", "text-stone-950", "dark:text-stone-100"], [1, "space-y-2"], [1, "flex", "flex-wrap", "items-baseline", "gap-x-3", "gap-y-1", "rounded-lg", "border", "border-stone-200", "px-3", "py-2", "text-sm", "dark:border-gray-800"], [1, "font-medium", "text-stone-950", "dark:text-white"], [1, "text-xs", "font-medium", "text-stone-600", "dark:text-stone-300"], [1, "text-xs", "text-stone-400"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "min-w-0", "break-words", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "space-y-3"], [1, "overflow-hidden", "rounded-lg", "border", "border-stone-200", "dark:border-gray-800"], [1, "flex", "items-center", "justify-between", "bg-stone-50", "px-4", "py-3", "dark:bg-gray-950/50"], [1, "w-6", "h-6", "rounded-full", "flex", "items-center", "justify-center", "text-xs", "font-bold"], [1, "font-medium", "text-stone-700", "dark:text-stone-200"], [1, "text-xs", "font-medium", "px-2", "py-1", "rounded-full"], ["mat-stroked-button", "", 1, "!h-8", "!rounded-lg", "!border-indigo-300", "!text-indigo-700", "dark:!border-indigo-700", "dark:!text-indigo-300", 3, "disabled", "matTooltip"], ["mat-stroked-button", "", 1, "!h-8", "!rounded-lg", "!border-indigo-300", "!text-indigo-700", "dark:!border-indigo-700", "dark:!text-indigo-300", 3, "click", "disabled", "matTooltip"], [1, "border-t", "border-stone-100", "bg-white", "px-4", "py-3", "dark:border-gray-800", "dark:bg-gray-950/30"], [1, "flex", "flex-col", "gap-3", "border-b", "border-stone-100", "py-4", "text-sm", "last:border-0", "dark:border-gray-800"], [1, "text-stone-500", "dark:text-stone-400"], ["sandbox", "allow-downloads", 1, "min-h-[420px]", "w-full", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "dark:border-gray-700", "dark:bg-gray-950", 3, "title", "src"], [1, "flex", "flex-wrap", "gap-2"], ["mat-stroked-button", "", "type", "button", 1, "!rounded-lg", 3, "click"], [1, "relative"], ["type", "button", "mat-icon-button", "", 1, "!absolute", "top-1.5", "right-1.5", "z-10", "!h-9", "!min-h-9", "!w-auto", "!min-w-9", "!rounded-lg", "!border", "border-stone-200/90", "!bg-white/95", "px-1.5", "shadow-sm", "hover:!border-stone-300", "hover:bg-white", "dark:!border-gray-700", "dark:!bg-gray-900/95", "dark:hover:!border-gray-600", "dark:hover:!bg-gray-800", 3, "matTooltip"], [1, "m-0", "max-h-64", "overflow-auto", "rounded-lg", "border", "border-stone-100", "bg-stone-50", "p-3", "pr-14", "font-mono", "text-xs", "text-stone-800", "dark:border-gray-800", "dark:bg-gray-950", "dark:text-stone-200"], ["type", "button", "mat-icon-button", "", 1, "!absolute", "top-1.5", "right-1.5", "z-10", "!h-9", "!min-h-9", "!w-auto", "!min-w-9", "!rounded-lg", "!border", "border-stone-200/90", "!bg-white/95", "px-1.5", "shadow-sm", "hover:!border-stone-300", "hover:bg-white", "dark:!border-gray-700", "dark:!bg-gray-900/95", "dark:hover:!border-gray-600", "dark:hover:!bg-gray-800", 3, "click", "matTooltip"], [1, "text-xs", "font-medium", "text-emerald-700", "whitespace-nowrap", "px-1"], [1, "!text-[18px]", "text-stone-600", "dark:text-stone-300"], [1, "text-sm", "font-medium", "text-red-500", "mb-3"], [1, "rounded-lg", "border", "border-red-200", "bg-red-50", "p-3", "dark:border-red-900/60", "dark:bg-red-950/30"], [1, "text-sm", "font-medium", "text-red-700", "dark:text-red-300"], [1, "text-sm", "text-red-600", "dark:text-red-400"]], template: function BatchProcessingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "div", 6)(4, "div", 7)(5, "button", 8);
        \u0275\u0275pipe(6, "transloco");
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275listener("click", function BatchProcessingComponent_Template_button_click_5_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementStart(8, "mat-icon");
        \u0275\u0275text(9, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 9)(11, "div", 10)(12, "h1", 11);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span", 12);
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "span", 13);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementStart(20, "mat-icon", 14);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd();
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "p", 15);
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(27, "div", 16);
        \u0275\u0275template(28, BatchProcessingComponent_Conditional_28_Template, 1, 4, "batch-executor-control", 17)(29, BatchProcessingComponent_Conditional_29_Template, 6, 3, "button", 18)(30, BatchProcessingComponent_Conditional_30_Template, 4, 2, "button", 19)(31, BatchProcessingComponent_Conditional_31_Template, 8, 4)(32, BatchProcessingComponent_Conditional_32_Template, 4, 2, "button", 19)(33, BatchProcessingComponent_Conditional_33_Template, 5, 5, "button", 20)(34, BatchProcessingComponent_Conditional_34_Template, 5, 3, "button", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(35, BatchProcessingComponent_Conditional_35_Template, 10, 7, "div", 22)(36, BatchProcessingComponent_Conditional_36_Template, 12, 15, "div", 23)(37, BatchProcessingComponent_Conditional_37_Template, 1, 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(38, BatchProcessingComponent_Conditional_38_Template, 9, 4, "div", 24);
        \u0275\u0275elementStart(39, "div", 25);
        \u0275\u0275template(40, BatchProcessingComponent_Conditional_40_Template, 2, 0, "div", 26)(41, BatchProcessingComponent_Conditional_41_Template, 52, 34);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_2_0;
        let tmp_3_0;
        let tmp_4_0;
        let tmp_9_0;
        let tmp_12_0;
        let tmp_16_0;
        let tmp_19_0;
        \u0275\u0275advance(5);
        \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(6, 23, "batchProcessing.backToDashboard"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(7, 25, "batchProcessing.backToDashboard"));
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", ((tmp_2_0 = ctx.batch()) == null ? null : tmp_2_0.name) || \u0275\u0275pipeBind1(14, 27, "batchProcessing.batchProcessing"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", \u0275\u0275pureFunction5(37, _c1, ((tmp_3_0 = ctx.batch()) == null ? null : tmp_3_0.status) === "completed", ((tmp_3_0 = ctx.batch()) == null ? null : tmp_3_0.status) === "pending" || ((tmp_3_0 = ctx.batch()) == null ? null : tmp_3_0.status) === "draft" || ((tmp_3_0 = ctx.batch()) == null ? null : tmp_3_0.status) === "cancelled", ((tmp_3_0 = ctx.batch()) == null ? null : tmp_3_0.status) === "processing", ((tmp_3_0 = ctx.batch()) == null ? null : tmp_3_0.status) === "failed", ((tmp_3_0 = ctx.batch()) == null ? null : tmp_3_0.status) === "paused"));
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 29, "batchProcessing." + (((tmp_4_0 = ctx.batch()) == null ? null : tmp_4_0.status) || "pending")), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.runModeBadgeClass())("matTooltip", \u0275\u0275pipeBind1(19, 31, ctx.runModeHintKey()));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.runModeIcon());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 33, ctx.runModeLabelKey()), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", ((tmp_9_0 = ctx.batch()) == null ? null : tmp_9_0.totalRows) || 0, " ", \u0275\u0275pipeBind1(26, 35, "batchProcessing.records"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.canEditExecutor() ? 28 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.batch() && !ctx.isProcessing() ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(((tmp_12_0 = ctx.batch()) == null ? null : tmp_12_0.status) === "draft" || ((tmp_12_0 = ctx.batch()) == null ? null : tmp_12_0.status) === "pending" || ((tmp_12_0 = ctx.batch()) == null ? null : tmp_12_0.status) === "failed" || ((tmp_12_0 = ctx.batch()) == null ? null : tmp_12_0.status) === "cancelled" ? 30 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isProcessing() ? 31 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isPaused() ? 32 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canOperateRetryFailed() ? 33 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(((tmp_16_0 = ctx.batch()) == null ? null : tmp_16_0.status) === "completed" || ctx.isProcessing() || ctx.hasBatchRunProgress() ? 34 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isProcessing() || ctx.isStarting() || ctx.isResuming() || ctx.isPaused() ? 35 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isProcessing() || ctx.isPaused() ? 36 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_19_0 = ctx.estimate()) ? 37 : -1, tmp_19_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.configSteps().length > 0 ? 38 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isLoading() ? 40 : 41);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgTemplateOutlet,
      DecimalPipe,
      DatePipe,
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgModel,
      RouterModule,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatFormFieldModule,
      BatchExecutorControlComponent,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatProgressBarModule,
      MatProgressBar,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatSnackBarModule,
      MatTooltipModule,
      MatTooltip,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      MatSelectModule,
      ScrollingModule,
      CdkFixedSizeVirtualScroll,
      CdkVirtualForOf,
      CdkVirtualScrollViewport,
      TranslocoModule,
      TranslocoPipe
    ], encapsulation: 2, data: { animation: [fuseAnimations] } });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BatchProcessingComponent, [{
    type: Component,
    args: [{ selector: "batch-processing", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule,
      MatButtonModule,
      MatFormFieldModule,
      BatchExecutorControlComponent,
      MatIconModule,
      MatInputModule,
      MatProgressBarModule,
      MatProgressSpinnerModule,
      MatSnackBarModule,
      MatTooltipModule,
      MatMenuModule,
      MatSelectModule,
      ScrollingModule,
      TranslocoModule
    ], animations: [fuseAnimations], template: `<div class="min-h-screen w-full bg-[#FAFAFA] dark:bg-zinc-950">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95">
        <div class="px-5 py-3.5 md:px-8">
            <div class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div class="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        (click)="goBack()"
                        class="sb-back-btn"
                        [matTooltip]="'batchProcessing.backToDashboard' | transloco"
                        [attr.aria-label]="'batchProcessing.backToDashboard' | transloco"
                    >
                        <mat-icon>arrow_back</mat-icon>
                    </button>
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                                {{
                                    batch()?.name || ('batchProcessing.batchProcessing' | transloco)
                                }}
                            </h1>
                            <span
                                class="text-xs font-semibold px-2.5 py-1 rounded-full"
                                [ngClass]="{
                                    'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60':
                                        batch()?.status === 'completed',
                                    'bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700':
                                        batch()?.status === 'pending' ||
                                        batch()?.status === 'draft' ||
                                        batch()?.status === 'cancelled',
                                    'bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60':
                                        batch()?.status === 'processing',
                                    'bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60':
                                        batch()?.status === 'failed',
                                    'bg-indigo-50 text-indigo-700 border border-indigo-200/80 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800/60':
                                        batch()?.status === 'paused',
                                }"
                            >
                                {{
                                    'batchProcessing.' + (batch()?.status || 'pending') | transloco
                                }}
                            </span>
                            <span
                                class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
                                [ngClass]="runModeBadgeClass()"
                                [matTooltip]="runModeHintKey() | transloco"
                            >
                                <mat-icon class="icon-size-3.5">{{ runModeIcon() }}</mat-icon>
                                {{ runModeLabelKey() | transloco }}
                            </span>
                        </div>
                        <p class="mt-0.5 text-sm tabular-nums text-zinc-500 dark:text-zinc-400">
                            {{ batch()?.totalRows || 0 }}
                            {{ 'batchProcessing.records' | transloco }}
                        </p>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap items-center gap-x-3 gap-y-2.5 sm:justify-end xl:shrink-0">
                    @if (canEditExecutor()) {
                        <batch-executor-control
                            [executor]="liveExecutor()"
                            [saving]="savingExecutor()"
                            [showBadge]="false"
                            [compact]="true"
                            hintKey="batchDashboard.executorHint"
                            (executorChange)="setExecutor($event)"
                        />
                    }
                    @if (batch() && !isProcessing()) {
                        <button mat-stroked-button (click)="editInputs()" class="!m-0 !rounded-xl whitespace-nowrap">
                            <span class="inline-flex items-center gap-2">
                                <mat-icon>playlist_add</mat-icon>
                                {{ 'batchProcessing.addInputs' | transloco }}
                            </span>
                        </button>
                    }
                    @if (
                        batch()?.status === 'draft' ||
                        batch()?.status === 'pending' ||
                        batch()?.status === 'failed' ||
                        batch()?.status === 'cancelled'
                    ) {
                        <button
                            mat-flat-button
                            color="primary"
                            (click)="startProcessing()"
                            [disabled]="isStarting()"
                            class="!m-0 !rounded-xl whitespace-nowrap"
                        >
                            <span class="inline-flex items-center gap-2">
                                @if (isStarting()) {
                                    <mat-icon class="animate-spin">refresh</mat-icon>
                                    {{ 'batchProcessing.starting' | transloco }}
                                } @else {
                                    <mat-icon>play_arrow</mat-icon>
                                    {{
                                        (hasBatchRunProgress()
                                            ? 'batchProcessing.resume'
                                            : 'batchProcessing.startProcessing'
                                        ) | transloco
                                    }}
                                }
                            </span>
                        </button>
                    }
                    @if (isProcessing()) {
                        <button
                            mat-stroked-button
                            (click)="pauseProcessing()"
                            [disabled]="isPausing()"
                            class="!m-0 !rounded-xl whitespace-nowrap"
                        >
                            <span class="inline-flex items-center gap-2">
                                @if (isPausing()) {
                                    <mat-icon class="animate-spin">refresh</mat-icon>
                                    {{ 'batchProcessing.pausing' | transloco }}
                                } @else {
                                    <mat-icon>pause</mat-icon>
                                    {{ 'batchProcessing.pause' | transloco }}
                                }
                            </span>
                        </button>
                        <button
                            mat-stroked-button
                            (click)="cancelProcessing()"
                            [disabled]="isCancelling()"
                            class="!m-0 !rounded-xl whitespace-nowrap !border-red-400 !text-red-700 dark:!text-red-300"
                        >
                            <span class="inline-flex items-center gap-2">
                                @if (isCancelling()) {
                                    <mat-icon class="animate-spin">refresh</mat-icon>
                                    {{ 'batchProcessing.cancelling' | transloco }}
                                } @else {
                                    <mat-icon>stop_circle</mat-icon>
                                    {{ 'batchProcessing.cancel' | transloco }}
                                }
                            </span>
                        </button>
                    }
                    @if (isPaused()) {
                        <button
                            mat-flat-button
                            color="primary"
                            (click)="resumeProcessing()"
                            [disabled]="isResuming()"
                            class="!m-0 !rounded-xl whitespace-nowrap"
                        >
                            <span class="inline-flex items-center gap-2">
                                @if (isResuming()) {
                                    <mat-icon class="animate-spin">refresh</mat-icon>
                                    {{ 'batchProcessing.resuming' | transloco }}
                                } @else {
                                    <mat-icon>play_arrow</mat-icon>
                                    {{ 'batchProcessing.resume' | transloco }}
                                }
                            </span>
                        </button>
                    }
                    @if (canOperateRetryFailed()) {
                        <button
                            mat-stroked-button
                            (click)="retryAllFailedRows($event)"
                            [disabled]="isRetryingFailed()"
                            class="!m-0 !rounded-xl whitespace-nowrap !border-indigo-300 !text-indigo-700 dark:!border-indigo-700 dark:!text-indigo-300"
                            [matTooltip]="'batchProcessing.retryFailedTooltip' | transloco"
                        >
                            <span class="inline-flex items-center gap-2">
                                @if (isRetryingFailed()) {
                                    <mat-icon class="animate-spin">refresh</mat-icon>
                                    {{ 'batchProcessing.retrying' | transloco }}
                                } @else {
                                    <mat-icon>replay</mat-icon>
                                    {{
                                        'batchProcessing.retryFailedRows'
                                            | transloco: { count: retryableRowCount() }
                                    }}
                                }
                            </span>
                        </button>
                    }
                    @if (
                        batch()?.status === 'completed' ||
                        isProcessing() ||
                        hasBatchRunProgress()
                    ) {
                        <button
                            type="button"
                            (click)="generateReport()"
                            class="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100"
                        >
                            <mat-icon class="!h-4 !w-4 !text-[18px] !text-white dark:!text-zinc-900">description</mat-icon>
                            {{ 'batchProcessing.generateReport' | transloco }}
                        </button>
                    }
                </div>
            </div>

            @if (isProcessing() || isStarting() || isResuming() || isPaused()) {
                <div
                    class="mt-4 flex items-start gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-sm text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"
                >
                    <mat-icon class="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400">{{ runModeIcon() }}</mat-icon>
                    <div>
                        <p class="font-semibold">
                            {{
                                (isBrowserSync()
                                    ? 'createBatchConfig.runModeSyncWarningTitle'
                                    : 'createBatchConfig.runModeAsyncWarningTitle'
                                ) | transloco
                            }}
                        </p>
                        <p class="mt-1 text-indigo-900/85 dark:text-indigo-200/90">
                            {{
                                (isBrowserSync()
                                    ? 'createBatchConfig.runModeSyncWarningBody'
                                    : 'createBatchConfig.runModeAsyncWarningBody'
                                ) | transloco
                            }}
                        </p>
                    </div>
                </div>
            }

            <!-- Progress Bar -->
            @if (isProcessing() || isPaused()) {
                <div class="mt-4">
                    <div class="mb-1 flex justify-between text-sm text-stone-600 dark:text-stone-400">
                        <span>{{
                            (isPaused() ? 'batchProcessing.paused' : 'batchProcessing.processing')
                                | transloco
                        }}</span>
                        <span>{{ progress() }}%</span>
                    </div>
                    <mat-progress-bar
                        [mode]="isPaused() ? 'determinate' : 'buffer'"
                        [value]="progress()"
                        class="!rounded-full"
                    ></mat-progress-bar>
                    <p class="mt-2 text-xs text-stone-600 dark:text-stone-400">
                        {{
                            'batchProcessing.serverProgressHint'
                                | transloco
                                    : {
                                          completed: batch()?.completedRows || 0,
                                          failed: batch()?.failedRows || 0,
                                          total: batch()?.totalRows || 0,
                                      }
                        }}
                        @if (runConcurrencyLabel()) {
                            <span class="ml-1 font-mono">\xB7 {{ runConcurrencyLabel() }}</span>
                        }
                    </p>
                </div>
            }

            <!-- Pre-flight credit estimate -->
            @if (estimate(); as est) {
                @if (est.pendingRows > 0 && !isProcessing()) {
                    <div
                        class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 rounded-xl border px-4 py-2.5 text-sm"
                        [ngClass]="
                            est.sufficientCredits
                                ? 'border-stone-200 bg-stone-50 text-stone-700 dark:border-gray-800 dark:bg-gray-900/60 dark:text-stone-300'
                                : 'border-red-300 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300'
                        "
                    >
                        <span class="inline-flex items-center gap-2 font-semibold">
                            <mat-icon class="icon-size-4">calculate</mat-icon>
                            {{
                                'batchProcessing.estimateCost'
                                    | transloco
                                        : { credits: est.totalCredits, rows: est.pendingRows }
                            }}
                        </span>
                        <span>{{
                            'batchProcessing.estimatePerRecord'
                                | transloco: { credits: est.creditsPerItem }
                        }}</span>
                        <span>{{
                            'batchProcessing.estimateAvailable'
                                | transloco: { credits: est.availableCredits }
                        }}</span>
                        @if (!est.sufficientCredits) {
                            <span class="font-semibold">{{
                                'batchProcessing.estimateShortfall'
                                    | transloco: { credits: est.shortfall }
                            }}</span>
                        }
                    </div>
                }
            }
        </div>
    </div>

    <!-- Steps & Summary -->
    @if (configSteps().length > 0) {
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div class="rounded-xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900/70">
                <!-- Steps Pipeline -->
                <h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    {{ 'batchProcessing.processingSteps' | transloco }}
                </h3>
                <div class="flex items-stretch gap-2 flex-wrap">
                    @for (step of configSteps(); track step.sequence; let idx = $index) {
                        <div
                            class="flex min-w-0 max-w-[320px] items-center gap-2.5 rounded-lg border border-stone-200 border-l-[3px] border-l-indigo-400 bg-stone-50 px-3 py-2.5 dark:border-gray-700 dark:bg-gray-950/50 sm:max-w-[360px]"
                        >
                            <div
                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300"
                            >
                                {{ step.sequence }}
                            </div>
                            <div class="min-w-0 flex-1 flex flex-col gap-0.5">
                                <span
                                    class="truncate text-sm font-medium text-stone-950 dark:text-white"
                                    [matTooltip]="getStepName(step)"
                                >
                                    {{ getStepName(step) }}
                                </span>
                                @if (getStepUrl(step)) {
                                    <span
                                        class="truncate font-mono text-xs text-stone-400 dark:text-stone-500"
                                        [matTooltip]="getStepUrl(step)"
                                        matTooltipPosition="below"
                                    >
                                        {{ getStepUrl(step) }}
                                    </span>
                                }
                                @if (getStepPrice(step) > 0) {
                                    <span class="mt-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-300">
                                        {{ getStepPrice(step) | number: '1.2-2' }}
                                        {{ 'batchProcessing.credits' | transloco }}
                                    </span>
                                }
                            </div>
                        </div>
                        @if (idx < configSteps().length - 1) {
                            <mat-icon
                                class="!text-base shrink-0 self-center text-stone-300 dark:text-stone-600"
                                aria-hidden="true"
                                >arrow_forward</mat-icon
                            >
                        }
                    }
                </div>

                <!-- Summary Stats -->
                @if (completedRows().length > 0 || partialRows().length > 0 || failedRows().length > 0) {
                    <div class="mt-4 border-t border-stone-100 pt-4 dark:border-gray-800">
                        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            <!-- Total Cost -->
                            <div class="flex items-center gap-3 rounded-lg bg-indigo-50 px-4 py-3 dark:bg-indigo-950/30">
                                <div
                                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950/40"
                                >
                                    <mat-icon class="!text-xl text-indigo-600 dark:text-indigo-300">payments</mat-icon>
                                </div>
                                <div class="min-w-0">
                                    <p class="text-xs font-medium text-indigo-500 dark:text-indigo-300">
                                        {{ 'batchProcessing.totalCost' | transloco }}
                                    </p>
                                    <p class="text-lg font-bold leading-tight text-indigo-700 dark:text-indigo-200">
                                        {{ totalCreditsCost() | number: '1.2-2' }}
                                        <span class="text-xs font-medium">{{
                                            'batchProcessing.credits' | transloco
                                        }}</span>
                                    </p>
                                </div>
                            </div>

                            <!-- Successful -->
                            <div
                                class="flex cursor-pointer items-center gap-3 rounded-lg bg-emerald-50 px-4 py-3 transition-all hover:shadow-md dark:bg-emerald-950/30"
                                [class.ring-2]="recordFilter() === 'completed'"
                                [class.ring-emerald-400]="recordFilter() === 'completed'"
                                (click)="setRecordFilter('completed')"
                            >
                                <div
                                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-950/40"
                                >
                                    <mat-icon class="!text-xl text-emerald-600 dark:text-emerald-300"
                                        >check_circle</mat-icon
                                    >
                                </div>
                                <div class="min-w-0">
                                    <p class="text-xs font-medium text-emerald-500 dark:text-emerald-300">
                                        {{ 'batchProcessing.successful' | transloco }}
                                    </p>
                                    <p class="text-lg font-bold leading-tight text-emerald-700 dark:text-emerald-200">
                                        {{ completedRows().length }}
                                        <span class="text-xs font-normal text-emerald-500 dark:text-emerald-400">{{
                                            'batchProcessing.requestsSuccessful' | transloco
                                        }}</span>
                                    </p>
                                </div>
                            </div>

                            <!-- Partial -->
                            @if (partialRows().length > 0) {
                                <div
                                    class="flex cursor-pointer items-center gap-3 rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-4 py-3 transition-all hover:shadow-sm dark:border-indigo-900/50 dark:bg-indigo-950/30"
                                    [class.ring-2]="recordFilter() === 'partial'"
                                    [class.ring-indigo-400]="recordFilter() === 'partial'"
                                    (click)="setRecordFilter('partial')"
                                >
                                    <div
                                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950/60"
                                    >
                                        <mat-icon class="!text-xl text-indigo-600 dark:text-indigo-300">info</mat-icon>
                                    </div>
                                    <div class="min-w-0">
                                        <p class="text-xs font-medium text-indigo-600 dark:text-indigo-300">
                                            {{ 'batchProcessing.partial' | transloco }}
                                        </p>
                                        <p class="text-lg font-bold leading-tight tabular-nums text-indigo-800 dark:text-indigo-200">
                                            {{ partialRows().length }}
                                            <span class="text-xs font-normal text-indigo-600 dark:text-indigo-400">{{
                                                'batchProcessing.requestsPartial' | transloco
                                            }}</span>
                                        </p>
                                    </div>
                                </div>
                            }

                            <!-- Failed (only when there are failures) -->
                            @if (failedRowsIgnoringSearch().length > 0) {
                                <div
                                    class="flex cursor-pointer items-center gap-3 rounded-lg bg-red-50 px-4 py-3 transition-all hover:shadow-md dark:bg-red-950/30"
                                    [class.ring-2]="recordFilter() === 'failed'"
                                    [class.ring-red-400]="recordFilter() === 'failed'"
                                    (click)="setRecordFilter('failed')"
                                >
                                    <div
                                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/40"
                                    >
                                        <mat-icon class="!text-xl text-red-600 dark:text-red-300">error</mat-icon>
                                    </div>
                                    <div class="min-w-0">
                                        <p class="text-xs font-medium text-red-500 dark:text-red-300">
                                            {{ 'batchProcessing.failed' | transloco }}
                                        </p>
                                        <p class="text-lg font-bold leading-tight text-red-700 dark:text-red-200">
                                            {{ failedRowsIgnoringSearch().length }}
                                            <span class="text-xs font-normal text-red-500 dark:text-red-400">{{
                                                'batchProcessing.requestsFailed' | transloco
                                            }}</span>
                                        </p>
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                }
            </div>
        </div>
    }

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        @if (isLoading()) {
            <div class="flex items-center justify-center h-64">
                <mat-spinner diameter="48"></mat-spinner>
            </div>
        } @else {
            <!-- Records Table Card -->
            <div class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                <div
                    class="mx-5 mt-5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-4 py-3 text-sm text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"
                >
                    <div class="flex gap-3">
                        <mat-icon class="!text-xl shrink-0 text-indigo-600 dark:text-indigo-400">info</mat-icon>
                        <div>
                            <p class="font-semibold">
                                {{ 'batchProcessing.continueOnFailureTitle' | transloco }}
                            </p>
                            <p class="mt-0.5 text-indigo-900/80 dark:text-indigo-200/90">
                                {{ 'batchProcessing.continueOnFailureBody' | transloco }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Table Header: Tabs + Search -->
                <div class="px-5 pt-4 pb-0 overflow-x-auto">
                    <div
                        class="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-4"
                    >
                        <!-- Filter Tabs -->
                        <div
                            class="flex min-w-0 flex-wrap items-center gap-1 rounded-lg bg-stone-100 p-0.5 dark:bg-gray-800"
                        >
                            <button
                                class="rounded-md px-3 py-1.5 text-sm font-medium transition-all"
                                [ngClass]="
                                    recordFilter() === 'all'
                                        ? 'bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white'
                                        : 'text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200'
                                "
                                (click)="setRecordFilter('all')"
                            >
                                {{ 'batchProcessing.all' | transloco }}
                                <span class="ml-1 text-xs text-stone-400 dark:text-stone-500">{{
                                    batch()?.totalRows || 0
                                }}</span>
                            </button>
                            @if (pendingRowsIgnoringSearch().length > 0) {
                                <button
                                    class="rounded-md px-3 py-1.5 text-sm font-medium transition-all"
                                    [ngClass]="
                                        recordFilter() === 'pending'
                                            ? 'bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white'
                                            : 'text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200'
                                    "
                                    (click)="setRecordFilter('pending')"
                                >
                                    <span class="inline-flex items-center gap-1">
                                        <span class="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                                        {{ 'batchProcessing.pending' | transloco }}
                                        <span class="text-xs text-stone-400 dark:text-stone-500">{{
                                            pendingRowsIgnoringSearch().length
                                        }}</span>
                                    </span>
                                </button>
                            }
                            <button
                                class="rounded-md px-3 py-1.5 text-sm font-medium transition-all"
                                [ngClass]="
                                    recordFilter() === 'completed'
                                        ? 'bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white'
                                        : 'text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200'
                                "
                                (click)="setRecordFilter('completed')"
                            >
                                <span class="inline-flex items-center gap-1">
                                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                    {{ 'batchProcessing.successful' | transloco }}
                                    <span class="text-xs text-stone-400 dark:text-stone-500">{{
                                        completedRows().length
                                    }}</span>
                                </span>
                            </button>
                            @if (partialRows().length > 0) {
                                <button
                                    class="rounded-md px-3 py-1.5 text-sm font-medium transition-all"
                                    [ngClass]="
                                        recordFilter() === 'partial'
                                            ? 'bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white'
                                            : 'text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200'
                                    "
                                    (click)="setRecordFilter('partial')"
                                >
                                    <span class="inline-flex items-center gap-1">
                                        <span class="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
                                        {{ 'batchProcessing.partial' | transloco }}
                                        <span class="text-xs tabular-nums text-zinc-400 dark:text-zinc-500">{{
                                            partialRows().length
                                        }}</span>
                                    </span>
                                </button>
                            }
                            @if (failedRowsIgnoringSearch().length > 0) {
                                <button
                                    class="rounded-md px-3 py-1.5 text-sm font-medium transition-all"
                                    [ngClass]="
                                        recordFilter() === 'failed'
                                            ? 'bg-white text-stone-950 shadow-sm dark:bg-gray-900 dark:text-white'
                                            : 'text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200'
                                    "
                                    (click)="setRecordFilter('failed')"
                                >
                                    <span class="inline-flex items-center gap-1">
                                        <span class="h-1.5 w-1.5 rounded-full bg-red-500"></span>
                                        {{ 'batchProcessing.failed' | transloco }}
                                        <span class="text-xs text-stone-400 dark:text-stone-500">{{
                                            failedRowsIgnoringSearch().length
                                        }}</span>
                                    </span>
                                </button>
                            }
                        </div>

                        <div
                            class="flex min-w-0 w-full shrink-0 flex-col gap-2 lg:max-w-[min(100%,42rem)] lg:items-end"
                        >
                            <div
                                class="flex w-full min-w-0 flex-wrap items-center justify-end gap-2"
                            >
                                @if (failedRowsIgnoringSearch().length > 0) {
                                    <button
                                        mat-stroked-button
                                        type="button"
                                        color="warn"
                                        class="!rounded-xl !border-2 !border-red-400 !text-red-800"
                                        [disabled]="!canOperateRetryFailed()"
                                        [matTooltip]="'batchProcessing.retryAllFailedTooltip' | transloco"
                                        (click)="retryAllFailedRows()"
                                    >
                                        <mat-icon class="!h-5 !w-5 text-red-600">replay</mat-icon>
                                        <span class="ml-1 whitespace-nowrap">{{
                                            'batchProcessing.retryAllFailed'
                                                | transloco
                                                    : { count: failedRowsIgnoringSearch().length }
                                        }}</span>
                                    </button>
                                }
                                @if (canDownloadInputs()) {
                                    @let exportUi = inputsExportButtonUi();
                                    <button
                                        mat-stroked-button
                                        type="button"
                                        [matMenuTriggerFor]="inputsExportMenu"
                                        class="!rounded-xl !border-2"
                                        [ngClass]="exportUi.accentClass"
                                        [matTooltip]="exportUi.tooltipKey | transloco"
                                    >
                                        <span class="inline-flex max-w-[min(100vw-4rem,22rem)] items-center gap-1.5">
                                            <span
                                                class="h-1.5 w-1.5 shrink-0 rounded-full"
                                                [ngClass]="exportUi.dotClass"
                                                aria-hidden="true"
                                            ></span>
                                            <mat-icon
                                                class="!h-5 !w-5 shrink-0"
                                                [ngClass]="exportUi.iconClass"
                                                >download</mat-icon
                                            >
                                            <span class="truncate">{{ exportUi.labelKey | transloco }}</span>
                                            <mat-icon class="!h-5 !w-5 shrink-0 opacity-70"
                                                >arrow_drop_down</mat-icon
                                            >
                                        </span>
                                    </button>
                                    <mat-menu #inputsExportMenu="matMenu">
                                        <button
                                            mat-menu-item
                                            type="button"
                                            (click)="downloadInputsExport('xlsx')"
                                        >
                                            <mat-icon class="align-middle">table_chart</mat-icon>
                                            <span>{{
                                                'batchProcessing.exportAsExcel' | transloco
                                            }}</span>
                                        </button>
                                        <button
                                            mat-menu-item
                                            type="button"
                                            (click)="downloadInputsExport('csv')"
                                        >
                                            <mat-icon class="align-middle">description</mat-icon>
                                            <span>{{
                                                'batchProcessing.exportAsCsv' | transloco
                                            }}</span>
                                        </button>
                                        <button
                                            mat-menu-item
                                            type="button"
                                            (click)="downloadInputsExport('json')"
                                        >
                                            <mat-icon class="align-middle">data_object</mat-icon>
                                            <span>{{
                                                'batchProcessing.exportAsJson' | transloco
                                            }}</span>
                                        </button>
                                    </mat-menu>
                                }
                            </div>

                            <!-- Search: full width in column so it is never clipped -->
                            <div class="relative w-full min-h-9 min-w-[12rem]">
                                <mat-icon
                                    class="pointer-events-none absolute left-2.5 top-1/2 z-[1] -translate-y-1/2 !text-lg text-stone-400 dark:text-stone-500"
                                    >search</mat-icon
                                >
                                <input
                                    class="box-border h-9 w-full min-w-0 rounded-lg border border-stone-200 bg-stone-50 pl-9 pr-8 text-sm outline-none transition-all placeholder:text-stone-400 focus:border-indigo-400 focus:bg-white focus:ring-1 focus:ring-indigo-400 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder:text-stone-500 dark:focus:border-indigo-500 dark:focus:bg-gray-950 dark:focus:ring-indigo-500"
                                    [ngModel]="searchQuery()"
                                    (ngModelChange)="updateSearchQuery($event)"
                                    [placeholder]="'smartReport.searchRecords' | transloco"
                                />
                                @if (searchQuery()) {
                                    <button
                                        type="button"
                                        class="absolute right-2 top-1/2 z-[1] -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:text-stone-500 dark:hover:text-stone-300"
                                        (click)="updateSearchQuery('')"
                                    >
                                        <mat-icon class="!text-base !w-4 !h-4">close</mat-icon>
                                    </button>
                                }
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Table Column Headers -->
                <div
                    class="mt-2 grid grid-cols-[1fr_auto] items-center border-b border-stone-100 px-5 py-2.5 dark:border-gray-800"
                >
                    <span class="text-xs font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">{{
                        'batchProcessing.records' | transloco
                    }}</span>
                    <span class="text-xs font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">{{
                        'batchProcessing.status' | transloco
                    }}</span>
                </div>

                <ng-template #attemptBadge let-row>
                    @if (row.attemptCount) {
                        <span
                            class="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300"
                        >
                            {{ 'batchProcessing.attempts' | transloco: { count: row.attemptCount } }}
                        </span>
                    }
                </ng-template>

                <!-- Table Body -->
                @if (virtualTableItems().length > 0) {
                    <cdk-virtual-scroll-viewport itemSize="72" class="block h-[560px]">
                        <ng-container
                            *cdkVirtualFor="
                                let item of virtualTableItems();
                                trackBy: trackByVirtualRow
                            "
                        >
                            @switch (item.kind) {
                                @case ('pending') {
                                    <div
                                        class="group grid h-[72px] cursor-pointer grid-cols-[1fr_auto] items-center border-b border-stone-100 px-5 py-3 transition-colors hover:bg-stone-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                                        (click)="selectRow(item.row)"
                                        [ngClass]="{
                                            'bg-indigo-50 dark:bg-indigo-950/30':
                                                selectedRow()?.rowIndex === item.row.rowIndex,
                                        }"
                                    >
                                        <div class="flex min-w-0 items-center gap-3">
                                            <span
                                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-stone-100 font-mono text-xs text-stone-500 dark:bg-gray-800 dark:text-stone-400"
                                            >
                                                {{ item.row.rowIndex + 1 }}
                                            </span>
                                            <div class="min-w-0">
                                                <p
                                                    class="truncate text-sm font-medium text-stone-950 dark:text-white"
                                                >
                                                    {{
                                                        item.row.inputData?.documentNumber ||
                                                            item.row.inputData?.name ||
                                                            ('batchProcessing.rowNumber'
                                                                | transloco
                                                                    : {
                                                                          index:
                                                                              item.row.rowIndex +
                                                                              1,
                                                                      })
                                                    }}
                                                </p>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-1.5">
                                            <span
                                                class="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600 dark:bg-gray-800 dark:text-stone-300"
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 animate-pulse rounded-full bg-stone-400 dark:bg-stone-500"
                                                ></span>
                                                {{ 'batchProcessing.' + item.row.status | transloco }}
                                            </span>
                                            <ng-container
                                                *ngTemplateOutlet="attemptBadge; context: { $implicit: item.row }"
                                            />
                                        </div>
                                    </div>
                                }
                                @case ('completed') {
                                    <div
                                        class="group grid h-[72px] cursor-pointer grid-cols-[1fr_auto] items-center border-b border-stone-100 px-5 py-3 transition-colors hover:bg-stone-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                                        (click)="selectRow(item.row)"
                                        [ngClass]="{
                                            'bg-indigo-50 dark:bg-indigo-950/30':
                                                selectedRow()?.rowIndex === item.row.rowIndex,
                                        }"
                                    >
                                        <div class="flex min-w-0 items-center gap-3">
                                            <span
                                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-emerald-50 font-mono text-xs text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300"
                                            >
                                                {{ item.row.rowIndex + 1 }}
                                            </span>
                                            <div class="min-w-0">
                                                <p
                                                    class="truncate text-sm font-medium text-stone-950 dark:text-white"
                                                >
                                                    {{
                                                        item.row.inputData?.documentNumber ||
                                                            item.row.inputData?.name ||
                                                            ('batchProcessing.rowNumber'
                                                                | transloco
                                                                    : {
                                                                          index:
                                                                              item.row.rowIndex +
                                                                              1,
                                                                      })
                                                    }}
                                                </p>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <!-- Step dots -->
                                            <div class="mr-1 hidden items-center gap-0.5 sm:flex">
                                                @for (step of configSteps(); track step.sequence) {
                                                    <div
                                                        class="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/40"
                                                        [matTooltip]="getStepName(step)"
                                                    >
                                                        <mat-icon
                                                            class="text-emerald-600 !h-2.5 !w-2.5 !text-[10px] dark:text-emerald-300"
                                                            >check</mat-icon
                                                        >
                                                    </div>
                                                }
                                            </div>
                                            <span
                                                class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full bg-emerald-500"
                                                ></span>
                                                {{ 'batchProcessing.verified' | transloco }}
                                            </span>
                                            <ng-container
                                                *ngTemplateOutlet="attemptBadge; context: { $implicit: item.row }"
                                            />
                                            <mat-icon
                                                class="!text-base text-stone-300 opacity-0 transition-opacity group-hover:opacity-100 dark:text-stone-600"
                                                >chevron_right</mat-icon
                                            >
                                        </div>
                                    </div>
                                }
                                @case ('partial') {
                                    <div
                                        class="group grid h-[72px] cursor-pointer grid-cols-[1fr_auto] items-center border-b border-zinc-100 px-5 py-3 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
                                        (click)="selectRow(item.row)"
                                        [ngClass]="{
                                            'bg-indigo-50/70 dark:bg-indigo-950/30':
                                                selectedRow()?.rowIndex === item.row.rowIndex,
                                        }"
                                    >
                                        <div class="flex min-w-0 items-center gap-3">
                                            <span
                                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-indigo-50 font-mono text-xs tabular-nums text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                                            >
                                                {{ item.row.rowIndex + 1 }}
                                            </span>
                                            <div class="min-w-0">
                                                <p
                                                    class="truncate text-sm font-medium text-stone-950 dark:text-white"
                                                >
                                                    {{
                                                        item.row.inputData?.documentNumber ||
                                                            item.row.inputData?.name ||
                                                            ('batchProcessing.rowNumber'
                                                                | transloco
                                                                    : {
                                                                          index:
                                                                              item.row.rowIndex +
                                                                              1,
                                                                      })
                                                    }}
                                                </p>
                                                <p class="truncate text-xs text-stone-400 dark:text-stone-500">
                                                    {{
                                                        item.row.errors?.[0]?.message ||
                                                            ('batchProcessing.partial' | transloco)
                                                    }}
                                                </p>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <div class="mr-1 hidden items-center gap-0.5 sm:flex">
                                                @for (step of configSteps(); track step.sequence) {
                                                    @switch (
                                                        getRowStepStatus(item.row, step.sequence)
                                                    ) {
                                                        @case ('completed') {
                                                            <div
                                                                class="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/40"
                                                                [matTooltip]="
                                                                    'batchProcessing.stepStatusCompleted'
                                                                        | transloco
                                                                            : {
                                                                                  step: getStepName(
                                                                                      step
                                                                                  ),
                                                                              }
                                                                "
                                                            >
                                                                <mat-icon
                                                                    class="text-emerald-600 !h-2.5 !w-2.5 !text-[10px] dark:text-emerald-300"
                                                                    >check</mat-icon
                                                                >
                                                            </div>
                                                        }
                                                        @case ('failed') {
                                                            <div
                                                                class="flex h-4 w-4 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/40"
                                                                [matTooltip]="
                                                                    'batchProcessing.stepStatusFailed'
                                                                        | transloco
                                                                            : {
                                                                                  step: getStepName(
                                                                                      step
                                                                                  ),
                                                                              }
                                                                "
                                                            >
                                                                <mat-icon
                                                                    class="text-red-600 !h-2.5 !w-2.5 !text-[10px] dark:text-red-300"
                                                                    >close</mat-icon
                                                                >
                                                            </div>
                                                        }
                                                        @default {
                                                            <div
                                                                class="flex h-4 w-4 items-center justify-center rounded-full bg-stone-100 dark:bg-gray-800"
                                                                [matTooltip]="
                                                                    'batchProcessing.stepStatusSkipped'
                                                                        | transloco
                                                                            : {
                                                                                  step: getStepName(
                                                                                      step
                                                                                  ),
                                                                              }
                                                                "
                                                            >
                                                                <mat-icon
                                                                    class="text-stone-400 !h-2.5 !w-2.5 !text-[10px] dark:text-stone-500"
                                                                    >remove</mat-icon
                                                                >
                                                            </div>
                                                        }
                                                    }
                                                }
                                            </div>
                                            <span
                                                class="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full bg-indigo-500"
                                                ></span>
                                                {{ 'batchProcessing.partial' | transloco }}
                                            </span>
                                            <ng-container
                                                *ngTemplateOutlet="attemptBadge; context: { $implicit: item.row }"
                                            />
                                            <mat-icon
                                                class="!text-base text-stone-300 opacity-0 transition-opacity group-hover:opacity-100 dark:text-stone-600"
                                                >chevron_right</mat-icon
                                            >
                                        </div>
                                    </div>
                                }
                                @case ('failed') {
                                    <div
                                        class="group grid h-[72px] cursor-pointer grid-cols-[1fr_auto] items-center border-b border-stone-100 px-5 py-3 transition-colors hover:bg-stone-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                                        (click)="selectRow(item.row)"
                                        [ngClass]="{
                                            'bg-red-50 dark:bg-red-950/30':
                                                selectedRow()?.rowIndex === item.row.rowIndex,
                                        }"
                                    >
                                        <div class="flex min-w-0 items-center gap-3">
                                            <span
                                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-red-50 font-mono text-xs text-red-600 dark:bg-red-950/40 dark:text-red-300"
                                            >
                                                {{ item.row.rowIndex + 1 }}
                                            </span>
                                            <div class="min-w-0">
                                                <p
                                                    class="truncate text-sm font-medium text-stone-950 dark:text-white"
                                                >
                                                    {{
                                                        item.row.inputData?.documentNumber ||
                                                            item.row.inputData?.name ||
                                                            ('batchProcessing.rowNumber'
                                                                | transloco
                                                                    : {
                                                                          index:
                                                                              item.row.rowIndex +
                                                                              1,
                                                                      })
                                                    }}
                                                </p>
                                                <p class="truncate text-xs text-stone-400 dark:text-stone-500">
                                                    {{
                                                        item.row.errors?.[0]?.message ||
                                                            ('batchProcessing.failed' | transloco)
                                                    }}
                                                </p>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <button
                                                mat-icon-button
                                                type="button"
                                                class="!w-8 !h-8 shrink-0 text-red-600"
                                                [disabled]="!canOperateRetryFailed() || isRetryingRow(item.row)"
                                                [matTooltip]="'batchProcessing.retryThisFailedRow' | transloco"
                                                (click)="retrySingleFailedRow(item.row, $event)"
                                            >
                                                @if (isRetryingRow(item.row)) {
                                                    <mat-spinner diameter="20"></mat-spinner>
                                                } @else {
                                                    <mat-icon>replay</mat-icon>
                                                }
                                            </button>
                                            <!-- Step dots -->
                                            <div class="mr-1 hidden items-center gap-0.5 sm:flex">
                                                @for (step of configSteps(); track step.sequence) {
                                                    @switch (
                                                        getRowStepStatus(item.row, step.sequence)
                                                    ) {
                                                        @case ('completed') {
                                                            <div
                                                                class="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/40"
                                                                [matTooltip]="
                                                                    'batchProcessing.stepStatusCompleted'
                                                                        | transloco
                                                                            : {
                                                                                  step: getStepName(
                                                                                      step
                                                                                  ),
                                                                              }
                                                                "
                                                            >
                                                                <mat-icon
                                                                    class="text-emerald-600 !h-2.5 !w-2.5 !text-[10px] dark:text-emerald-300"
                                                                    >check</mat-icon
                                                                >
                                                            </div>
                                                        }
                                                        @case ('failed') {
                                                            <div
                                                                class="flex h-4 w-4 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/40"
                                                                [matTooltip]="
                                                                    'batchProcessing.stepStatusFailed'
                                                                        | transloco
                                                                            : {
                                                                                  step: getStepName(
                                                                                      step
                                                                                  ),
                                                                              }
                                                                "
                                                            >
                                                                <mat-icon
                                                                    class="text-red-600 !h-2.5 !w-2.5 !text-[10px] dark:text-red-300"
                                                                    >close</mat-icon
                                                                >
                                                            </div>
                                                        }
                                                        @default {
                                                            <div
                                                                class="flex h-4 w-4 items-center justify-center rounded-full bg-stone-100 dark:bg-gray-800"
                                                                [matTooltip]="
                                                                    'batchProcessing.stepStatusSkipped'
                                                                        | transloco
                                                                            : {
                                                                                  step: getStepName(
                                                                                      step
                                                                                  ),
                                                                              }
                                                                "
                                                            >
                                                                <mat-icon
                                                                    class="text-stone-400 !h-2.5 !w-2.5 !text-[10px] dark:text-stone-500"
                                                                    >remove</mat-icon
                                                                >
                                                            </div>
                                                        }
                                                    }
                                                }
                                            </div>
                                            <span
                                                class="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
                                            >
                                                <span
                                                    class="h-1.5 w-1.5 rounded-full bg-red-500"
                                                ></span>
                                                {{ 'batchProcessing.failed' | transloco }}
                                            </span>
                                            <ng-container
                                                *ngTemplateOutlet="attemptBadge; context: { $implicit: item.row }"
                                            />
                                            <mat-icon
                                                class="!text-base text-stone-300 opacity-0 transition-opacity group-hover:opacity-100 dark:text-stone-600"
                                                >chevron_right</mat-icon
                                            >
                                        </div>
                                    </div>
                                }
                            }
                        </ng-container>
                    </cdk-virtual-scroll-viewport>
                } @else {
                    <!-- Empty State -->
                    <div class="py-16 text-center">
                        <mat-icon class="!mb-3 !h-12 !w-12 !text-5xl text-stone-300 dark:text-stone-600">{{
                            searchQuery() ? 'search_off' : 'hourglass_empty'
                        }}</mat-icon>
                        <p class="text-sm text-stone-400 dark:text-stone-500">
                            @if (searchQuery()) {
                                {{ 'batchProcessing.noResultsFound' | transloco }}
                            } @else {
                                {{ 'batchProcessing.noCompletedRecordsYet' | transloco }}
                            }
                        </p>
                    </div>
                }
            </div>

            <!-- Row Detail Panel -->
            @if (selectedRow()) {
                <div #rowDetailPanel class="mt-6 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900/70">
                    @if (isLoadingDetail()) {
                        <!-- Skeleton loading state -->
                        <div class="animate-pulse space-y-4">
                            <div class="flex items-center justify-between">
                                <div class="h-5 w-40 rounded bg-stone-200 dark:bg-gray-800"></div>
                                <div class="h-8 w-48 rounded bg-stone-200 dark:bg-gray-800"></div>
                            </div>
                            <div class="space-y-3 pt-2">
                                <div class="h-4 w-24 rounded bg-stone-100 dark:bg-gray-800"></div>
                                <div class="space-y-2 rounded-lg border border-stone-100 p-4 dark:border-gray-800">
                                    <div class="h-3 w-full rounded bg-stone-100 dark:bg-gray-700"></div>
                                    <div class="h-3 w-3/4 rounded bg-stone-100 dark:bg-gray-700"></div>
                                    <div class="h-3 w-1/2 rounded bg-stone-100 dark:bg-gray-700"></div>
                                </div>
                            </div>
                        </div>
                    } @else {
                        <div class="mb-4 flex items-center justify-between">
                            <h3 class="font-semibold text-stone-950 dark:text-white">
                                {{
                                    'batchProcessing.rowDetails'
                                        | transloco: { index: (selectedRow()?.rowIndex ?? 0) + 1 }
                                }}
                            </h3>
                            <div class="flex items-center gap-3">
                                <div
                                    class="inline-flex rounded-full bg-stone-100 p-0.5 dark:bg-gray-800"
                                    role="group"
                                    [attr.aria-label]="'batchProcessing.readable' | transloco"
                                >
                                    <button
                                        type="button"
                                        class="rounded-full px-3 py-1 text-xs font-semibold transition"
                                        [class.bg-white]="detailsViewMode() === 'readable'"
                                        [class.text-stone-900]="detailsViewMode() === 'readable'"
                                        [class.shadow-sm]="detailsViewMode() === 'readable'"
                                        [class.text-stone-500]="detailsViewMode() !== 'readable'"
                                        [class.dark:bg-gray-950]="detailsViewMode() === 'readable'"
                                        [class.dark:text-white]="detailsViewMode() === 'readable'"
                                        [class.dark:text-stone-400]="detailsViewMode() !== 'readable'"
                                        (click)="detailsViewMode.set('readable')"
                                    >
                                        {{ 'batchProcessing.readable' | transloco }}
                                    </button>
                                    <button
                                        type="button"
                                        class="rounded-full px-3 py-1 text-xs font-semibold transition"
                                        [class.bg-white]="detailsViewMode() === 'json'"
                                        [class.text-stone-900]="detailsViewMode() === 'json'"
                                        [class.shadow-sm]="detailsViewMode() === 'json'"
                                        [class.text-stone-500]="detailsViewMode() !== 'json'"
                                        [class.dark:bg-gray-950]="detailsViewMode() === 'json'"
                                        [class.dark:text-white]="detailsViewMode() === 'json'"
                                        [class.dark:text-stone-400]="detailsViewMode() !== 'json'"
                                        (click)="detailsViewMode.set('json')"
                                    >
                                        {{ 'batchProcessing.json' | transloco }}
                                    </button>
                                </div>
                                @if (
                                    selectedRow() &&
                                    hasPendingSteps(selectedRow()!) &&
                                    canOperateRetryFailed()
                                ) {
                                    <button
                                        mat-stroked-button
                                        class="!rounded-lg !border-indigo-300 !text-indigo-700"
                                        (click)="retrySingleFailedRow(selectedRow()!)"
                                        [disabled]="isRetryingRow(selectedRow()!)"
                                        [matTooltip]="
                                            'batchProcessing.continuePendingStepsHint'
                                                | transloco
                                                    : {
                                                          count: getPendingStepCount(selectedRow()!),
                                                      }
                                        "
                                    >
                                        <span class="inline-flex items-center gap-2">
                                            @if (isRetryingRow(selectedRow()!)) {
                                                <mat-icon class="animate-spin icon-size-4"
                                                    >refresh</mat-icon
                                                >
                                                {{ 'batchProcessing.continuing' | transloco }}
                                            } @else {
                                                <mat-icon class="icon-size-4">play_arrow</mat-icon>
                                                {{
                                                    'batchProcessing.continuePendingSteps'
                                                        | transloco
                                                            : {
                                                                  count: getPendingStepCount(
                                                                      selectedRow()!
                                                                  ),
                                                              }
                                                }}
                                            }
                                        </span>
                                    </button>
                                }
                                @if (selectedRow()?.status === 'completed') {
                                    <button
                                        mat-flat-button
                                        color="primary"
                                        (click)="generateRowReport(selectedRow()!)"
                                        class="!rounded-lg"
                                    >
                                        <mat-icon class="mr-2 icon-size-4">picture_as_pdf</mat-icon>
                                        {{ 'batchProcessing.generatePdfReport' | transloco }}
                                    </button>
                                }
                                <button mat-icon-button (click)="selectedRow.set(null)">
                                    <mat-icon>close</mat-icon>
                                </button>
                            </div>
                        </div>

                        <!-- Input Data (first) -->
                        <div class="mb-6">
                            <h4 class="mb-3 text-sm font-medium text-stone-500 dark:text-stone-400">
                                {{ 'batchProcessing.inputData' | transloco }}
                            </h4>
                            <div class="overflow-hidden rounded-lg border border-stone-200 bg-white dark:border-gray-800 dark:bg-gray-950/50">
                                @if (detailsViewMode() === 'readable') {
                                    <div class="px-4 py-3">
                                        @if (canEditRuesCategory()) {
                                            <div
                                                class="mb-2 flex flex-col gap-2 rounded-xl border border-stone-200/80 bg-stone-50/70 px-3 py-2.5 text-sm dark:border-gray-800 dark:bg-gray-950/50 sm:flex-row sm:items-center"
                                            >
                                                @if (!ruesCategoryEditing()) {
                                                    <div class="min-w-0 flex-1">
                                                        <div class="flex items-center gap-1.5">
                                                            <p
                                                                class="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500"
                                                            >
                                                                {{
                                                                    'batchProcessing.ruesCategory'
                                                                        | transloco
                                                                }}
                                                            </p>
                                                            <mat-icon
                                                                class="!h-4 !w-4 !text-sm text-stone-400"
                                                                [matTooltip]="
                                                                    'batchProcessing.ruesCategoryHint'
                                                                        | transloco
                                                                "
                                                                >info_outline</mat-icon
                                                            >
                                                        </div>
                                                        <p
                                                            class="mt-0.5 font-medium text-stone-950 dark:text-stone-100"
                                                        >
                                                            @if (getSelectedRuesCategoryValue()) {
                                                                {{ getSelectedRuesCategoryValue() }}
                                                            } @else {
                                                                <span class="font-normal text-stone-400 dark:text-stone-500">{{
                                                                    'batchProcessing.ruesCategoryNone'
                                                                        | transloco
                                                                }}</span>
                                                            }
                                                        </p>
                                                    </div>
                                                    <div
                                                        class="flex shrink-0 items-center gap-1.5 sm:justify-end"
                                                    >
                                                        <button
                                                            mat-icon-button
                                                            type="button"
                                                            class="!h-9 !w-9"
                                                            [matTooltip]="
                                                                'batchProcessing.ruesCategoryEdit'
                                                                    | transloco
                                                            "
                                                            [attr.aria-label]="
                                                                'batchProcessing.ruesCategoryEdit'
                                                                    | transloco
                                                            "
                                                            (click)="beginRuesCategoryEdit()"
                                                            [disabled]="savingRuesCategory()"
                                                        >
                                                            <mat-icon class="!text-lg">edit</mat-icon>
                                                        </button>
                                                        @if (canOperateRetryFailed()) {
                                                            <button
                                                                mat-flat-button
                                                                color="primary"
                                                                type="button"
                                                                class="!h-9 !min-h-9 rounded-xl px-4"
                                                                (click)="
                                                                    retrySingleFailedRow(selectedRow()!)
                                                                "
                                                                [disabled]="
                                                                    savingRuesCategory() ||
                                                                    isRetryingRow(selectedRow()!)
                                                                "
                                                            >
                                                                <span
                                                                    class="inline-flex items-center gap-1.5"
                                                                >
                                                                    @if (isRetryingRow(selectedRow()!)) {
                                                                        <mat-icon
                                                                            class="animate-spin !text-base"
                                                                            >refresh</mat-icon
                                                                        >
                                                                        {{
                                                                            'batchProcessing.retrying'
                                                                                | transloco
                                                                        }}
                                                                    } @else {
                                                                        <mat-icon class="!text-base"
                                                                            >restart_alt</mat-icon
                                                                        >
                                                                        {{
                                                                            'batchProcessing.retryRow'
                                                                                | transloco
                                                                        }}
                                                                    }
                                                                </span>
                                                            </button>
                                                        }
                                                    </div>
                                                } @else {
                                                    <div
                                                        class="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center"
                                                    >
                                                        <label class="min-w-0 flex-1">
                                                            <span
                                                                class="mb-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500"
                                                                >{{
                                                                    'batchProcessing.ruesCategory'
                                                                        | transloco
                                                                }}</span
                                                            >
                                                            <select
                                                                class="h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:focus:border-indigo-500 dark:focus:ring-indigo-900"
                                                                [ngModel]="ruesCategoryDraft()"
                                                                (ngModelChange)="
                                                                    ruesCategoryDraft.set($event)
                                                                "
                                                                [disabled]="savingRuesCategory()"
                                                            >
                                                                <option value="">
                                                                    {{
                                                                        'batchProcessing.ruesCategoryNone'
                                                                            | transloco
                                                                    }}
                                                                </option>
                                                                @for (
                                                                    opt of ruesCategorySelectOptionsResolved();
                                                                    track opt
                                                                ) {
                                                                    <option [value]="opt">
                                                                        {{ opt }}
                                                                    </option>
                                                                }
                                                            </select>
                                                        </label>
                                                        <div class="flex shrink-0 items-center gap-2">
                                                            <button
                                                                mat-button
                                                                type="button"
                                                                class="!h-9 !min-h-9 rounded-xl px-3"
                                                                (click)="cancelRuesCategoryEdit()"
                                                                [disabled]="savingRuesCategory()"
                                                            >
                                                                {{
                                                                    'batchProcessing.ruesCategoryCancel'
                                                                        | transloco
                                                                }}
                                                            </button>
                                                            <button
                                                                mat-flat-button
                                                                color="primary"
                                                                type="button"
                                                                class="!h-9 !min-h-9 rounded-xl px-4"
                                                                (click)="applyRuesCategoryEdit()"
                                                                [disabled]="savingRuesCategory()"
                                                            >
                                                                {{
                                                                    'batchProcessing.ruesCategoryApply'
                                                                        | transloco
                                                                }}
                                                            </button>
                                                        </div>
                                                    </div>
                                                }
                                            </div>
                                        }
                                        @if (getInputDataFields().length > 0) {
                                            <div class="space-y-0">
                                                @for (
                                                    field of getInputDataFields();
                                                    track field.label
                                                ) {
                                                    <div
                                                        class="flex gap-4 border-b border-stone-100 py-2 text-sm last:border-0 dark:border-gray-800"
                                                    >
                                                        <span
                                                            class="min-w-[140px] shrink-0 text-stone-500 dark:text-stone-400"
                                                            >{{ field.label }}</span
                                                        >
                                                        <span
                                                            class="break-words font-medium text-stone-950 dark:text-stone-100"
                                                            >{{ field.value }}</span
                                                        >
                                                    </div>
                                                }
                                            </div>
                                        } @else if (!canEditRuesCategory()) {
                                            <p class="py-2 text-sm text-stone-400 dark:text-stone-500">\u2014</p>
                                        }
                                    </div>
                                } @else {
                                    <pre
                                        class="m-0 max-h-64 overflow-auto rounded-lg bg-stone-50 p-4 font-mono text-sm text-stone-800 dark:bg-gray-950 dark:text-stone-200"
                                        >{{ formatJson(selectedRow()?.inputData) }}</pre
                                    >
                                }
                            </div>
                        </div>

                        @if (selectedRow()?.attempts?.length) {
                            <div class="mb-6">
                                <h4 class="mb-3 text-sm font-medium text-stone-500 dark:text-stone-400">
                                    {{ 'batchProcessing.attemptTimeline' | transloco }}
                                </h4>
                                <div class="space-y-2">
                                    @for (item of selectedRow()!.attempts; track item.attempt) {
                                        <div
                                            class="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-stone-200 px-3 py-2 text-sm dark:border-gray-800"
                                        >
                                            <span class="font-medium text-stone-950 dark:text-white">
                                                {{
                                                    'batchProcessing.attemptLabel'
                                                        | transloco: { attempt: item.attempt }
                                                }}
                                            </span>
                                            @if (item.at) {
                                                <span class="text-xs text-stone-400 dark:text-stone-500">{{
                                                    item.at | date: 'short'
                                                }}</span>
                                            }
                                            <span class="text-xs font-medium text-stone-600 dark:text-stone-300">{{
                                                item.status
                                            }}</span>
                                            @if (item.statusCode) {
                                                <span class="text-xs text-stone-400">{{ item.statusCode }}</span>
                                            }
                                            @if (item.code) {
                                                <span class="text-xs text-stone-500 dark:text-stone-400">{{
                                                    item.code
                                                }}</span>
                                            }
                                            @if (item.message) {
                                                <span class="min-w-0 break-words text-xs text-stone-500 dark:text-stone-400">{{
                                                    item.message
                                                }}</span>
                                            }
                                        </div>
                                    }
                                </div>
                            </div>
                        }

                        <!-- Step Results (second) -->
                        @if (configSteps().length > 0 && selectedRow()) {
                            <div class="mb-6">
                                <h4 class="mb-3 text-sm font-medium text-stone-500 dark:text-stone-400">
                                    {{ 'batchProcessing.stepResults' | transloco }}
                                </h4>
                                <div class="space-y-3">
                                    @for (step of configSteps(); track step.sequence) {
                                        <div
                                            class="overflow-hidden rounded-lg border border-stone-200 dark:border-gray-800"
                                        >
                                            <div
                                                class="flex items-center justify-between bg-stone-50 px-4 py-3 dark:bg-gray-950/50"
                                            >
                                                <div class="flex items-center gap-2">
                                                    <div
                                                        class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                                                        [class]="
                                                            getRowStepStatus(
                                                                selectedRow()!,
                                                                step.sequence
                                                            ) === 'completed'
                                                                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                                : getRowStepStatus(
                                                                        selectedRow()!,
                                                                        step.sequence
                                                                    ) === 'failed'
                                                                  ? 'bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-300'
                                                                  : 'bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400'
                                                        "
                                                    >
                                                        {{ step.sequence }}
                                                    </div>
                                                    <span class="font-medium text-stone-700 dark:text-stone-200">{{
                                                        getStepName(step)
                                                    }}</span>
                                                </div>
                                                <div class="flex items-center gap-2">
                                                    <span
                                                        class="text-xs font-medium px-2 py-1 rounded-full"
                                                        [class]="
                                                            getRowStepStatus(
                                                                selectedRow()!,
                                                                step.sequence
                                                            ) === 'completed'
                                                                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                                : getRowStepStatus(
                                                                        selectedRow()!,
                                                                        step.sequence
                                                                    ) === 'failed'
                                                                  ? 'bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-300'
                                                                  : 'bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400'
                                                        "
                                                    >
                                                        {{
                                                            'batchProcessing.' +
                                                                getRowStepStatus(
                                                                    selectedRow()!,
                                                                    step.sequence
                                                                ) | transloco
                                                        }}
                                                    </span>
                                                    @if (
                                                        !canEditRuesCategory() &&
                                                        canOperateRetryFailed() &&
                                                        getRowStepStatus(
                                                            selectedRow()!,
                                                            step.sequence
                                                        ) === 'failed'
                                                    ) {
                                                        <button
                                                            mat-stroked-button
                                                            class="!h-8 !rounded-lg !border-indigo-300 !text-indigo-700 dark:!border-indigo-700 dark:!text-indigo-300"
                                                            (click)="
                                                                retrySingleFailedRow(selectedRow()!)
                                                            "
                                                            [disabled]="isRetryingRow(selectedRow()!)"
                                                            [matTooltip]="
                                                                'batchProcessing.retryRowTooltip'
                                                                    | transloco
                                                            "
                                                        >
                                                            <span
                                                                class="inline-flex items-center gap-1.5"
                                                            >
                                                                @if (isRetryingRow(selectedRow()!)) {
                                                                    <mat-icon
                                                                        class="animate-spin !text-base"
                                                                        >refresh</mat-icon
                                                                    >
                                                                    {{
                                                                        'batchProcessing.retrying'
                                                                            | transloco
                                                                    }}
                                                                } @else {
                                                                    <mat-icon class="!text-base"
                                                                        >restart_alt</mat-icon
                                                                    >
                                                                    {{
                                                                        'batchProcessing.retryRow'
                                                                            | transloco
                                                                    }}
                                                                }
                                                            </span>
                                                        </button>
                                                    }
                                                </div>
                                            </div>
                                            @if (selectedRow()?.results?.[step.sequence]) {
                                                @if (detailsViewMode() === 'readable') {
                                                    <div
                                                        class="border-t border-stone-100 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-950/30"
                                                    >
                                                        <div class="space-y-0">
                                                            @for (
                                                                field of getStepResultDisplayFields(
                                                                    selectedRow()?.results?.[
                                                                        step.sequence
                                                                    ],
                                                                    getStepFeatureCode(step)
                                                                );
                                                                track $index
                                                            ) {
                                                                @if (field.kind === 'pdf') {
                                                                    <div
                                                                        class="flex flex-col gap-3 border-b border-stone-100 py-4 text-sm last:border-0 dark:border-gray-800"
                                                                    >
                                                                        <span class="text-stone-500 dark:text-stone-400">{{
                                                                            field.label
                                                                        }}</span>
                                                                        <iframe
                                                                            [title]="
                                                                                'batchProcessing.pdfPreview'
                                                                                    | transloco
                                                                            "
                                                                            sandbox="allow-downloads"
                                                                            class="min-h-[420px] w-full rounded-lg border border-stone-200 bg-stone-50 dark:border-gray-700 dark:bg-gray-950"
                                                                            [src]="
                                                                                sanitizePdfIframeSrc(
                                                                                    field.dataUrl
                                                                                )
                                                                            "
                                                                        ></iframe>
                                                                        <div class="flex flex-wrap gap-2">
                                                                            <button
                                                                                mat-stroked-button
                                                                                type="button"
                                                                                class="!rounded-lg"
                                                                                (click)="
                                                                                    openPdfInNewTab(
                                                                                        field.dataUrl
                                                                                    )
                                                                                "
                                                                            >
                                                                                <span
                                                                                    class="inline-flex items-center gap-2"
                                                                                >
                                                                                    <mat-icon
                                                                                        class="!text-lg"
                                                                                        >open_in_new</mat-icon
                                                                                    >
                                                                                    {{
                                                                                        'batchProcessing.openPdfInNewTab'
                                                                                            | transloco
                                                                                    }}
                                                                                </span>
                                                                            </button>
                                                                            <button
                                                                                mat-stroked-button
                                                                                type="button"
                                                                                class="!rounded-lg"
                                                                                (click)="
                                                                                    downloadPdf(
                                                                                        field.dataUrl,
                                                                                        getStepPdfFilename(
                                                                                            selectedRow()!
                                                                                                .rowIndex,
                                                                                            step.sequence
                                                                                        )
                                                                                    )
                                                                                "
                                                                            >
                                                                                <span
                                                                                    class="inline-flex items-center gap-2"
                                                                                >
                                                                                    <mat-icon
                                                                                        class="!text-lg"
                                                                                        >download</mat-icon
                                                                                    >
                                                                                    {{
                                                                                        'batchProcessing.downloadPdf'
                                                                                            | transloco
                                                                                    }}
                                                                                </span>
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                } @else {
                                                                    <div
                                                                        class="flex gap-4 border-b border-stone-100 py-2 text-sm last:border-0 dark:border-gray-800"
                                                                    >
                                                                        <span
                                                                            class="min-w-[140px] shrink-0 text-stone-500 dark:text-stone-400"
                                                                            >{{ field.label }}</span
                                                                        >
                                                                        <span
                                                                            class="break-words font-medium text-stone-950 dark:text-stone-100"
                                                                            >{{ field.value }}</span
                                                                        >
                                                                    </div>
                                                                }
                                                            }
                                                        </div>
                                                    </div>
                                                } @else {
                                                    <div
                                                        class="border-t border-stone-100 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-950/30"
                                                    >
                                                        <div class="relative">
                                                            @if (
                                                                selectedRow()?.results?.[
                                                                    step.sequence
                                                                ] != null
                                                            ) {
                                                                <button
                                                                    type="button"
                                                                    mat-icon-button
                                                                    class="!absolute top-1.5 right-1.5 z-10 !h-9 !min-h-9 !w-auto !min-w-9 !rounded-lg !border border-stone-200/90 !bg-white/95 px-1.5 shadow-sm hover:!border-stone-300 hover:bg-white dark:!border-gray-700 dark:!bg-gray-900/95 dark:hover:!border-gray-600 dark:hover:!bg-gray-800"
                                                                    [matTooltip]="
                                                                        'smartReport.copyJson'
                                                                            | transloco
                                                                    "
                                                                    [attr.aria-label]="
                                                                        'smartReport.copyJson'
                                                                            | transloco
                                                                    "
                                                                    (click)="
                                                                        copyBatchStepJsonToClipboard(
                                                                            selectedRow()!
                                                                                .rowIndex,
                                                                            step.sequence
                                                                        )
                                                                    "
                                                                >
                                                                    @if (
                                                                        batchJsonCopyShowsCopied(
                                                                            selectedRow()!
                                                                                .rowIndex,
                                                                            step.sequence
                                                                        )
                                                                    ) {
                                                                        <span
                                                                            class="text-xs font-medium text-emerald-700 whitespace-nowrap px-1"
                                                                            >{{
                                                                                'smartReport.copied'
                                                                                    | transloco
                                                                            }}</span
                                                                        >
                                                                    } @else {
                                                                        <mat-icon class="!text-[18px] text-stone-600 dark:text-stone-300"
                                                                            >content_copy</mat-icon
                                                                        >
                                                                    }
                                                                </button>
                                                            }
                                                            <pre
                                                                class="m-0 max-h-64 overflow-auto rounded-lg border border-stone-100 bg-stone-50 p-3 pr-14 font-mono text-xs text-stone-800 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-200"
                                                                >{{
                                                                    formatStepResultJsonForDetail(
                                                                        selectedRow()?.results?.[
                                                                            step.sequence
                                                                        ]
                                                                    )
                                                                }}</pre
                                                            >
                                                        </div>
                                                    </div>
                                                }
                                            }
                                        </div>
                                    }
                                </div>
                            </div>
                        }

                        <!-- Errors (if any) -->
                        @if (selectedRow()?.errors && selectedRow()!.errors.length > 0) {
                            <div>
                                <h4 class="text-sm font-medium text-red-500 mb-3">
                                    {{ 'batchProcessing.errors' | transloco }}
                                </h4>
                                <div class="space-y-2">
                                    @for (error of selectedRow()!.errors; track error.step) {
                                        <div class="rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900/60 dark:bg-red-950/30">
                                            <p class="text-sm font-medium text-red-700 dark:text-red-300">
                                                {{
                                                    'batchProcessing.stepError'
                                                        | transloco
                                                            : { step: error.step, code: error.code }
                                                }}
                                            </p>
                                            <p class="text-sm text-red-600 dark:text-red-400">
                                                {{ rowErrorMessage(error) }}
                                            </p>
                                        </div>
                                    }
                                </div>
                            </div>
                        }
                    }
                </div>
            }
        }
    </div>
</div>
` }]
  }], null, { rowDetailPanel: [{
    type: ViewChild,
    args: ["rowDetailPanel"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BatchProcessingComponent, { className: "BatchProcessingComponent", filePath: "src/app/modules/smart-batch/dashboard/batch-processing/batch-processing.component.ts", lineNumber: 121 });
})();
export {
  BatchProcessingComponent
};
//# sourceMappingURL=chunk-PRYPNH5Q.js.map
