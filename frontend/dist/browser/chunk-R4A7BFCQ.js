import {
  sanitizeMatrix,
  sanitizePapaObjectRows
} from "./chunk-CHYYKREU.js";
import {
  getBatchInputCsvHeaders
} from "./chunk-L6CGGJKY.js";
import {
  MatTableModule
} from "./chunk-HAW4IJKS.js";
import {
  readSync,
  utils
} from "./chunk-Y6TEY4ZA.js";
import {
  SmartBatchService
} from "./chunk-HGMRFP5S.js";
import {
  autoFilledFieldsForStep,
  dependenciesAskedOfTheUser,
  extractRequiredFieldsFromConfig,
  getUnionEnumValuesForField,
  stripInlineMarkdown
} from "./chunk-7E6UL4CI.js";
import {
  stripClientHiddenRowFields
} from "./chunk-G5UUZJ6Q.js";
import {
  MatProgressBarModule
} from "./chunk-IP76AHJR.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import {
  MatInput,
  MatInputModule
} from "./chunk-BMRKNOZU.js";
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
  FormControlDirective,
  FormsModule,
  NgControlStatus,
  ReactiveFormsModule,
  Validators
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
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  toSignal
} from "./chunk-6OLU52GS.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import {
  MatDialog,
  MatDialogModule,
  MatDialogRef
} from "./chunk-72TCHCHO.js";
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
  NgClass,
  NgForOf,
  NgIf,
  NgTemplateOutlet,
  ViewEncapsulation,
  computed,
  distinctUntilChanged,
  inject,
  map,
  setClassMetadata,
  signal,
  startWith,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction4,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/core/utils/csv-parse.util.ts
var CSV_DELIMITER_CANDIDATES = [",", ";", "	"];
var stripBom = (text) => text.charCodeAt(0) === 65279 ? text.slice(1) : text;
var parseCSVLine = (line, delimiter) => {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === delimiter && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
};
var delimiterPreferenceOrder = (d) => d === "," ? 0 : d === ";" ? 1 : 2;
var scoreCsvDelimiter = (lines, delimiter) => {
  if (!lines.length)
    return -1;
  const header = parseCSVLine(lines[0], delimiter);
  if (!header.some((cell) => cell.trim()))
    return -1;
  const headerLen = header.length;
  let matches = 0;
  for (let i = 1; i < lines.length; i++) {
    if (parseCSVLine(lines[i], delimiter).length === headerLen) {
      matches++;
    }
  }
  if (headerLen === 1) {
    return matches;
  }
  return matches * 1e4 + headerLen;
};
var detectBestCsvDelimiter = (lines) => {
  let best = {
    delimiter: ",",
    headerColumns: parseCSVLine(lines[0], ",").length
  };
  let bestScore = -1;
  for (const d of CSV_DELIMITER_CANDIDATES) {
    const score = scoreCsvDelimiter(lines, d);
    if (score > bestScore) {
      bestScore = score;
      best = {
        delimiter: d,
        headerColumns: parseCSVLine(lines[0], d).length
      };
    } else if (score === bestScore && score >= 0) {
      const currentRank = delimiterPreferenceOrder(best.delimiter);
      const candidateRank = delimiterPreferenceOrder(d);
      if (candidateRank < currentRank) {
        best = {
          delimiter: d,
          headerColumns: parseCSVLine(lines[0], d).length
        };
      }
    }
  }
  return best;
};
var getDelimiterMismatchHintKind = (headerLine, parsedColumnCount) => {
  if (parsedColumnCount !== 1)
    return null;
  const semiCount = parseCSVLine(headerLine, ";").length;
  const tabCount = parseCSVLine(headerLine, "	").length;
  if (semiCount >= 2)
    return "semicolon";
  if (tabCount >= 2)
    return "tab";
  return null;
};

// src/app/modules/smart-batch/dashboard/create-batch/tutorial-modal/tutorial-modal.component.ts
var _c0 = (a0, a1) => ({ current: a0, total: a1 });
function TutorialModalComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "mat-icon", 21);
    \u0275\u0275text(2, "lightbulb");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 22);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r0.currentStepData().tipKey));
  }
}
function TutorialModalComponent_span_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 23);
  }
  if (rf & 2) {
    const i_r2 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bg-zinc-900", i_r2 === ctx_r0.currentStep())("dark:bg-zinc-100", i_r2 === ctx_r0.currentStep())("bg-zinc-300", i_r2 !== ctx_r0.currentStep())("dark:bg-zinc-700", i_r2 !== ctx_r0.currentStep());
  }
}
function TutorialModalComponent_button_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function TutorialModalComponent_button_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.nextStep());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "mat-icon", 25);
    \u0275\u0275text(4, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "batchTutorial.next"), " ");
  }
}
function TutorialModalComponent_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function TutorialModalComponent_button_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.close());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementStart(3, "mat-icon", 25);
    \u0275\u0275text(4, "rocket_launch");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "batchTutorial.getStarted"), " ");
  }
}
var TutorialModalComponent = class _TutorialModalComponent {
  constructor() {
    this._dialogRef = inject(MatDialogRef);
    this.currentStep = signal(0);
    this.steps = [
      {
        icon: "waving_hand",
        titleKey: "batchTutorial.welcomeTitle",
        descriptionKey: "batchTutorial.welcomeDesc",
        tipKey: "batchTutorial.welcomeTip"
      },
      {
        icon: "edit",
        titleKey: "batchTutorial.step1Title",
        descriptionKey: "batchTutorial.step1Desc"
      },
      {
        icon: "download",
        titleKey: "batchTutorial.step2Title",
        descriptionKey: "batchTutorial.step2Desc",
        tipKey: "batchTutorial.step2Tip"
      },
      {
        icon: "table_chart",
        titleKey: "batchTutorial.step3Title",
        descriptionKey: "batchTutorial.step3Desc",
        tipKey: "batchTutorial.step3Tip"
      },
      {
        icon: "cloud_upload",
        titleKey: "batchTutorial.step4Title",
        descriptionKey: "batchTutorial.step4Desc"
      },
      {
        icon: "visibility",
        titleKey: "batchTutorial.step5Title",
        descriptionKey: "batchTutorial.step5Desc",
        tipKey: "batchTutorial.step5Tip"
      }
    ];
    this.currentStepData = () => this.steps[this.currentStep()];
    this.progressPercent = () => (this.currentStep() + 1) / this.steps.length * 100;
  }
  nextStep() {
    if (this.currentStep() < this.steps.length - 1) {
      this.currentStep.update((v) => v + 1);
    }
  }
  prevStep() {
    if (this.currentStep() > 0) {
      this.currentStep.update((v) => v - 1);
    }
  }
  close() {
    this._dialogRef.close();
  }
  static {
    this.\u0275fac = function TutorialModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TutorialModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TutorialModalComponent, selectors: [["batch-tutorial-modal"]], decls: 33, vars: 24, consts: [[1, "flex", "flex-col", "w-full", "max-w-lg", "bg-white", "dark:bg-zinc-900"], [1, "relative", "px-6", "pt-6", "pb-4"], [1, "absolute", "top-0", "left-0", "right-0", "h-1", "bg-zinc-200", "dark:bg-zinc-800"], [1, "h-full", "bg-zinc-900", "dark:bg-zinc-100", "transition-all", "duration-300"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-semibold", "tabular-nums", "text-zinc-500", "dark:text-zinc-400"], ["mat-icon-button", "", 1, "!-mr-2", "text-zinc-500", "dark:text-zinc-400", 3, "click"], [1, "px-6", "pb-6"], [1, "flex", "flex-col", "items-center", "text-center", "py-8"], [1, "w-16", "h-16", "rounded-2xl", "bg-zinc-900", "dark:bg-zinc-100", "flex", "items-center", "justify-center", "mb-6", "shadow-sm"], [1, "!w-8", "!h-8", "!text-[32px]", "!text-white", "dark:!text-zinc-900"], [1, "text-xl", "font-bold", "tracking-tight", "text-zinc-900", "dark:text-white", "mb-3"], [1, "text-zinc-600", "dark:text-zinc-400", "text-sm", "leading-relaxed", "max-w-md"], ["class", "mt-4 flex items-start gap-2.5 p-3.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 text-left", 4, "ngIf"], [1, "flex", "items-center", "justify-between", "pt-4", "border-t", "border-zinc-200/85", "dark:border-zinc-800"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "px-3", "py-2", "text-sm", "font-medium", "text-zinc-600", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "disabled:opacity-40", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click", "disabled"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "flex", "gap-1.5"], ["class", "w-2 h-2 rounded-full transition-all duration-300", 3, "bg-zinc-900", "dark:bg-zinc-100", "bg-zinc-300", "dark:bg-zinc-700", 4, "ngFor", "ngForOf"], ["type", "button", "class", "inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white", 3, "click", 4, "ngIf"], [1, "mt-4", "flex", "items-start", "gap-2.5", "p-3.5", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "text-left"], [1, "text-indigo-600", "dark:text-indigo-400", "!w-5", "!h-5", "shrink-0", "icon-size-5"], [1, "text-xs", "leading-relaxed", "text-indigo-950", "dark:text-indigo-100"], [1, "w-2", "h-2", "rounded-full", "transition-all", "duration-300"], ["type", "button", 1, "inline-flex", "min-h-9", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-4", "text-sm", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "!text-white", "dark:!text-zinc-900"]], template: function TutorialModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275element(3, "div", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 4)(5, "span", 5);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "button", 6);
        \u0275\u0275listener("click", function TutorialModalComponent_Template_button_click_8_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(9, "mat-icon");
        \u0275\u0275text(10, "close");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "div", 9)(14, "mat-icon", 10);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "h2", 11);
        \u0275\u0275text(17);
        \u0275\u0275pipe(18, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "p", 12);
        \u0275\u0275text(20);
        \u0275\u0275pipe(21, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(22, TutorialModalComponent_div_22_Template, 6, 3, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 14)(24, "button", 15);
        \u0275\u0275listener("click", function TutorialModalComponent_Template_button_click_24_listener() {
          return ctx.prevStep();
        });
        \u0275\u0275elementStart(25, "mat-icon", 16);
        \u0275\u0275text(26, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "div", 17);
        \u0275\u0275template(30, TutorialModalComponent_span_30_Template, 1, 8, "span", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275template(31, TutorialModalComponent_button_31_Template, 5, 3, "button", 19)(32, TutorialModalComponent_button_32_Template, 5, 3, "button", 19);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275styleProp("width", ctx.progressPercent(), "%");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 12, "batchTutorial.stepOf", \u0275\u0275pureFunction2(21, _c0, ctx.currentStep() + 1, ctx.steps.length)), " ");
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.currentStepData().icon);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 15, ctx.currentStepData().titleKey), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 17, ctx.currentStepData().descriptionKey), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.currentStepData().tipKey);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.currentStep() === 0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 19, "batchTutorial.back"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", ctx.steps);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.currentStep() < ctx.steps.length - 1);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.currentStep() === ctx.steps.length - 1);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, MatDialogModule, MatButtonModule, MatIconButton, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=tutorial-modal.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TutorialModalComponent, [{
    type: Component,
    args: [{ selector: "batch-tutorial-modal", standalone: true, imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule], template: `
        <div class="flex flex-col w-full max-w-lg bg-white dark:bg-zinc-900">
            <!-- Header with progress -->
            <div class="relative px-6 pt-6 pb-4">
                <div class="absolute top-0 left-0 right-0 h-1 bg-zinc-200 dark:bg-zinc-800">
                    <div
                        class="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-300"
                        [style.width.%]="progressPercent()"
                    ></div>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-xs font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
                        {{ 'batchTutorial.stepOf' | transloco: { current: currentStep() + 1, total: steps.length } }}
                    </span>
                    <button mat-icon-button (click)="close()" class="!-mr-2 text-zinc-500 dark:text-zinc-400">
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
            </div>

            <!-- Content -->
            <div class="px-6 pb-6">
                <div class="flex flex-col items-center text-center py-8">
                    <!-- Obsidian Icon -->
                    <div
                        class="w-16 h-16 rounded-2xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center mb-6 shadow-sm"
                    >
                        <mat-icon class="!w-8 !h-8 !text-[32px] !text-white dark:!text-zinc-900">{{
                            currentStepData().icon
                        }}</mat-icon>
                    </div>

                    <!-- Title -->
                    <h2 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
                        {{ currentStepData().titleKey | transloco }}
                    </h2>

                    <!-- Description -->
                    <p class="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-md">
                        {{ currentStepData().descriptionKey | transloco }}
                    </p>

                    <!-- Tip -->
                    <div
                        *ngIf="currentStepData().tipKey"
                        class="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 text-left"
                    >
                        <mat-icon class="text-indigo-600 dark:text-indigo-400 !w-5 !h-5 shrink-0 icon-size-5"
                            >lightbulb</mat-icon
                        >
                        <span class="text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">{{
                            currentStepData().tipKey | transloco
                        }}</span>
                    </div>
                </div>

                <!-- Navigation -->
                <div
                    class="flex items-center justify-between pt-4 border-t border-zinc-200/85 dark:border-zinc-800"
                >
                    <button
                        type="button"
                        (click)="prevStep()"
                        [disabled]="currentStep() === 0"
                        class="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]">arrow_back</mat-icon>
                        {{ 'batchTutorial.back' | transloco }}
                    </button>

                    <div class="flex gap-1.5">
                        <span
                            *ngFor="let step of steps; let i = index"
                            class="w-2 h-2 rounded-full transition-all duration-300"
                            [class.bg-zinc-900]="i === currentStep()"
                            [class.dark:bg-zinc-100]="i === currentStep()"
                            [class.bg-zinc-300]="i !== currentStep()"
                            [class.dark:bg-zinc-700]="i !== currentStep()"
                        ></span>
                    </div>

                    <button
                        *ngIf="currentStep() < steps.length - 1"
                        type="button"
                        (click)="nextStep()"
                        class="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        {{ 'batchTutorial.next' | transloco }}
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">arrow_forward</mat-icon>
                    </button>
                    <button
                        *ngIf="currentStep() === steps.length - 1"
                        type="button"
                        (click)="close()"
                        class="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        {{ 'batchTutorial.getStarted' | transloco }}
                        <mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">rocket_launch</mat-icon>
                    </button>
                </div>
            </div>
        </div>
    `, styles: ["/* angular:styles/component:scss;aca37b045377af9e61ae87ec9ceba230614f528def48741d3190431076d12a3b;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-batch/dashboard/create-batch/tutorial-modal/tutorial-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=tutorial-modal.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TutorialModalComponent, { className: "TutorialModalComponent", filePath: "src/app/modules/smart-batch/dashboard/create-batch/tutorial-modal/tutorial-modal.component.ts", lineNumber: 130 });
})();

// src/app/modules/smart-batch/dashboard/create-batch/create-batch.component.ts
var _c02 = (a0) => ["/smart-batch", a0];
var _c1 = (a0) => ({ name: a0 });
var _c2 = (a0, a1) => ({ required: a0, optional: a1 });
var _c3 = () => [];
var _c4 = (a0, a1) => ({ whenField: a0, values: a1 });
var _c5 = (a0) => ({ sequence: a0 });
var _c6 = (a0) => ({ field: a0 });
var _c7 = (a0) => ({ values: a0 });
var _c8 = (a0) => ({ count: a0 });
var _c9 = (a0) => ({ "border-stone-500 bg-stone-50 ring-1 ring-stone-400 dark:bg-gray-800/80": a0 });
var _c10 = (a0) => ({ formats: a0 });
var _c11 = (a0, a1) => ({ count: a0, rows: a1 });
var _c12 = (a0, a1, a2, a3) => ({ "border-l-4 border-l-blue-500 bg-blue-50/80 dark:bg-blue-950/25": a0, "border-l-4 border-l-rose-500 bg-rose-50 dark:bg-rose-950/25": a1, "text-zinc-800 dark:text-zinc-200": a2, "font-medium text-rose-900 dark:text-rose-200": a3 });
function CreateBatchComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "mat-icon", 8);
    \u0275\u0275elementStart(2, "a", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c02, ctx_r0.configId()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_2_0 = ctx_r0.configuration()) == null ? null : tmp_2_0.name) || ctx_r0.configId(), " ");
  }
}
function CreateBatchComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "createBatch.appendDataWith", \u0275\u0275pureFunction1(4, _c1, ((tmp_1_0 = ctx_r0.existingBatch()) == null ? null : tmp_1_0.name) || "")), " ");
  }
}
function CreateBatchComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, "createBatch.uploadDataWith", \u0275\u0275pureFunction1(4, _c1, ((tmp_1_0 = ctx_r0.configuration()) == null ? null : tmp_1_0.name) || "")), " ");
  }
}
function CreateBatchComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "mat-spinner", 25);
    \u0275\u0275elementStart(2, "p", 26);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "createBatch.loadingConfiguration"), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_mat_icon_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 77);
    \u0275\u0275text(1, "priority_high");
    \u0275\u0275elementEnd();
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_mat_icon_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 77);
    \u0275\u0275text(1, "rule_folder");
    \u0275\u0275elementEnd();
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_mat_icon_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 77);
    \u0275\u0275text(1, "remove");
    \u0275\u0275elementEnd();
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "createBatch.required"));
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 79);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "createBatch.fieldConditional"));
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 80);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "createBatch.optional"));
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 81);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2022 ", \u0275\u0275pipeBind1(2, 1, "createBatch.options"), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r4 = \u0275\u0275nextContext().field;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r4.description, " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 83);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const field_r4 = \u0275\u0275nextContext().field;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "createBatch.fieldConditionalDetail", \u0275\u0275pureFunction2(5, _c4, (tmp_6_0 = field_r4.requiredWhen == null ? null : field_r4.requiredWhen.field) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : "", ((field_r4.requiredWhen == null ? null : field_r4.requiredWhen.in) || \u0275\u0275pureFunction0(4, _c3)).join(", "))), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_div_15_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const val_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", val_r5, " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84);
    \u0275\u0275template(1, CreateBatchComponent_ng_container_36_div_16_ng_template_17_div_15_span_1_Template, 2, 1, "span", 85);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r4 = \u0275\u0275nextContext().field;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", field_r4.enumValues);
  }
}
function CreateBatchComponent_ng_container_36_div_16_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "div", 65);
    \u0275\u0275template(2, CreateBatchComponent_ng_container_36_div_16_ng_template_17_mat_icon_2_Template, 2, 0, "mat-icon", 66)(3, CreateBatchComponent_ng_container_36_div_16_ng_template_17_mat_icon_3_Template, 2, 0, "mat-icon", 66)(4, CreateBatchComponent_ng_container_36_div_16_ng_template_17_mat_icon_4_Template, 2, 0, "mat-icon", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 67)(6, "div", 68)(7, "code", 69);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_9_Template, 3, 3, "span", 70)(10, CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_10_Template, 3, 3, "span", 71)(11, CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_11_Template, 3, 3, "span", 72)(12, CreateBatchComponent_ng_container_36_div_16_ng_template_17_span_12_Template, 3, 3, "span", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, CreateBatchComponent_ng_container_36_div_16_ng_template_17_p_13_Template, 2, 1, "p", 74)(14, CreateBatchComponent_ng_container_36_div_16_ng_template_17_p_14_Template, 3, 8, "p", 75)(15, CreateBatchComponent_ng_container_36_div_16_ng_template_17_div_15_Template, 2, 1, "div", 76);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r4 = ctx.field;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", field_r4.required ? "border-rose-200/90 dark:border-rose-900/60" : ctx_r0.fieldHasConditionalRule(field_r4) ? "border-blue-200/90 dark:border-blue-900/60" : "border-zinc-200 dark:border-zinc-800");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", field_r4.required ? "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400" : ctx_r0.fieldHasConditionalRule(field_r4) ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r4.required);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r4.required && ctx_r0.fieldHasConditionalRule(field_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r4.required && !ctx_r0.fieldHasConditionalRule(field_r4));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(field_r4.field);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r4.required);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r4.required && ctx_r0.fieldHasConditionalRule(field_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !field_r4.required && !ctx_r0.fieldHasConditionalRule(field_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r4.enumValues == null ? null : field_r4.enumValues.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r4.description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fieldHasConditionalRule(field_r4) && !field_r4.required);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", field_r4.enumValues == null ? null : field_r4.enumValues.length);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_code_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "code", 97);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const view_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(view_r6.code);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_13_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_13_ng_container_1_Template, 1, 0, "ng-container", 107);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r7 = ctx.$implicit;
    \u0275\u0275nextContext(4);
    const expectedFieldCard_r8 = \u0275\u0275reference(18);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r7));
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_p_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const values_r9 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "createBatch.dateOfBirthConditionalHint", \u0275\u0275pureFunction1(4, _c7, values_r9)), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_20_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_20_ng_container_1_Template, 1, 0, "ng-container", 107);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r10 = ctx.$implicit;
    \u0275\u0275nextContext(4);
    const expectedFieldCard_r8 = \u0275\u0275reference(18);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r10));
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 98)(2, "mat-icon", 99);
    \u0275\u0275text(3, "alt_route");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 100);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 101)(8, "div", 102)(9, "h6", 103);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 104);
    \u0275\u0275template(13, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_13_Template, 2, 4, "ng-container", 105);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 102)(15, "h6", 103);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_p_18_Template, 3, 6, "p", 106);
    \u0275\u0275elementStart(19, "div", 104);
    \u0275\u0275template(20, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_ng_container_20_Template, 2, 4, "ng-container", 105);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const xor_r11 = ctx.ngIf;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "createBatch.endpointXorRule"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 8, "createBatch.searchModeOptionFullName"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", xor_r11.nameFields);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 10, "createBatch.searchModeOptionDocument"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", xor_r11.dobWhenValues);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", xor_r11.documentFields);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 109);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "createBatch.endpointNoFieldsRequired"), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 113)(1, "mat-icon", 114);
    \u0275\u0275text(2, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 67)(4, "code", 115);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 116);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const af_r12 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(8);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(af_r12.field);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.autoFilledBadgeText(af_r12), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 110);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 111);
    \u0275\u0275template(4, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_1_div_4_Template, 8, 2, "div", 112);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r6 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.autoFilledLabel(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", view_r6.autoFilledFields);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_2_ng_container_5_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_2_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_2_ng_container_5_ng_container_1_Template, 1, 0, "ng-container", 107);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r13 = ctx.$implicit;
    \u0275\u0275nextContext(6);
    const expectedFieldCard_r8 = \u0275\u0275reference(18);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r13));
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 117);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 111);
    \u0275\u0275template(5, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_2_ng_container_5_Template, 2, 4, "ng-container", 105);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r6 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "createBatch.endpointRequiredFieldsLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", view_r6.requiredFields);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_3_ng_container_5_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_3_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_3_ng_container_5_ng_container_1_Template, 1, 0, "ng-container", 107);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r14 = ctx.$implicit;
    \u0275\u0275nextContext(6);
    const expectedFieldCard_r8 = \u0275\u0275reference(18);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r14));
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 117);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 111);
    \u0275\u0275template(5, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_3_ng_container_5_Template, 2, 4, "ng-container", 105);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r6 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "createBatch.endpointConditionalFieldsLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", view_r6.conditionalFields);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_4_ng_container_5_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_4_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_4_ng_container_5_ng_container_1_Template, 1, 0, "ng-container", 107);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const field_r15 = ctx.$implicit;
    \u0275\u0275nextContext(6);
    const expectedFieldCard_r8 = \u0275\u0275reference(18);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", expectedFieldCard_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c6, field_r15));
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h6", 117);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 111);
    \u0275\u0275template(5, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_4_ng_container_5_Template, 2, 4, "ng-container", 105);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const view_r6 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "createBatch.endpointOptionalFieldsLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", view_r6.optionalFields);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275template(1, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_1_Template, 5, 2, "div", 10)(2, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_2_Template, 6, 4, "div", 10)(3, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_3_Template, 6, 4, "div", 10)(4, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_div_4_Template, 6, 4, "div", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const view_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r6.autoFilledFields.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r6.requiredFields.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r6.conditionalFields.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r6.optionalFields.length > 0);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_container_0_Template, 4, 3, "ng-container", 96)(1, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_ng_template_1_Template, 5, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const nonEmptyFlat_r16 = \u0275\u0275reference(2);
    const view_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngIf", view_r6.requiredFields.length === 0 && view_r6.conditionalFields.length === 0 && view_r6.optionalFields.length === 0 && view_r6.autoFilledFields.length === 0)("ngIfElse", nonEmptyFlat_r16);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "div", 92)(2, "span", 93);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h5", 94);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_code_7_Template, 2, 1, "code", 95);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_container_8_Template, 21, 12, "ng-container", 96)(9, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_ng_template_9_Template, 3, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const view_r6 = ctx.$implicit;
    const flatLayout_r17 = \u0275\u0275reference(10);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 5, "createBatch.endpointStepLabel", \u0275\u0275pureFunction1(8, _c5, view_r6.sequence)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", view_r6.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r6.code);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", view_r6.xor)("ngIfElse", flatLayout_r17);
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h4", 87);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 88);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 89);
    \u0275\u0275template(8, CreateBatchComponent_ng_container_36_div_16_div_19_div_8_Template, 11, 10, "div", 90);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "createBatch.expectedFieldsHeading"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 5, "createBatch.perEndpointIntro"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.endpointFieldsViews());
  }
}
function CreateBatchComponent_ng_container_36_div_16_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118)(1, "mat-icon", 119);
    \u0275\u0275text(2, "table_chart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "createBatch.noFieldsRequired"));
  }
}
function CreateBatchComponent_ng_container_36_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "div", 52)(2, "div", 53)(3, "mat-icon", 54);
    \u0275\u0275text(4, "rocket_launch");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 55)(6, "h4", 56);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 57);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 58);
    \u0275\u0275listener("click", function CreateBatchComponent_ng_container_36_div_16_Template_button_click_12_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.downloadTemplate();
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(13, "mat-icon", 59);
    \u0275\u0275text(14, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(17, CreateBatchComponent_ng_container_36_div_16_ng_template_17_Template, 16, 13, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(19, CreateBatchComponent_ng_container_36_div_16_div_19_Template, 9, 7, "div", 10)(20, CreateBatchComponent_ng_container_36_div_16_div_20_Template, 6, 3, "div", 60);
    \u0275\u0275elementStart(21, "div", 61)(22, "mat-icon", 62);
    \u0275\u0275text(23, "lightbulb");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 63);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 6, "createBatch.quickStart"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 8, "createBatch.quickStartDesc"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 10, "createBatch.downloadCsvTemplate"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.endpointFieldsViews().length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.endpointFieldsViews().length === 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(26, 12, "createBatch.proTip"), " ");
  }
}
function CreateBatchComponent_ng_container_36_Conditional_17_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 124);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "createBatch.appendBlockedProcessing"), " ");
  }
}
function CreateBatchComponent_ng_container_36_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 120)(2, "mat-icon", 121);
    \u0275\u0275text(3, "playlist_add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 16)(5, "h2", 122);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 123);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, CreateBatchComponent_ng_container_36_Conditional_17_Conditional_10_Template, 3, 3, "p", 124);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (tmp_2_0 = ctx_r0.existingBatch()) == null ? null : tmp_2_0.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 3, "createBatch.existingBatchRowCount", \u0275\u0275pureFunction1(6, _c8, ((tmp_3_0 = ctx_r0.existingBatch()) == null ? null : tmp_3_0.totalRows) || 0)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isAppendBlocked() ? 10 : -1);
  }
}
function CreateBatchComponent_ng_container_36_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "h2", 125);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-form-field", 126)(5, "mat-label");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "input", 127);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementStart(10, "mat-hint");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 5, "createBatch.batchDetails"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 7, "createBatch.batchName"));
    \u0275\u0275advance(2);
    \u0275\u0275property("formControl", ctx_r0.batchForm.get("name"))("placeholder", \u0275\u0275pipeBind1(9, 9, "createBatch.batchNamePlaceholder"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 11, "createBatch.batchNameHint"));
  }
}
function CreateBatchComponent_ng_container_36_button_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 128);
    \u0275\u0275listener("click", function CreateBatchComponent_ng_container_36_button_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.downloadTemplate());
    });
    \u0275\u0275elementStart(1, "mat-icon", 129);
    \u0275\u0275text(2, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "createBatch.template"), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 130);
    \u0275\u0275listener("dragover", function CreateBatchComponent_ng_container_36_div_25_Template_div_dragover_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onDragOver($event));
    })("dragleave", function CreateBatchComponent_ng_container_36_div_25_Template_div_dragleave_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onDragLeave($event));
    })("drop", function CreateBatchComponent_ng_container_36_div_25_Template_div_drop_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onDrop($event));
    });
    \u0275\u0275elementStart(1, "input", 131);
    \u0275\u0275listener("change", function CreateBatchComponent_ng_container_36_div_25_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 132)(3, "div", 133)(4, "mat-icon", 134);
    \u0275\u0275text(5, "cloud_upload");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 135);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 33);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(9, _c9, ctx_r0.isDragging()));
    \u0275\u0275advance();
    \u0275\u0275property("accept", ctx_r0.acceptedFormats());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "createBatch.dropOrClickMultiple"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(11, 6, "createBatch.acceptsFiles", \u0275\u0275pureFunction1(11, _c10, ((tmp_5_0 = ctx_r0.configuration()) == null ? null : tmp_5_0.inputFormat == null ? null : tmp_5_0.inputFormat.toUpperCase()) || "CSV, XLSX, JSONL")), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_26_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 145)(1, "span", 146);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const file_r21 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(file_r21.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatFileSize(file_r21.size));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 3, "createBatch.fileRowsCount", \u0275\u0275pureFunction1(6, _c8, file_r21.rowCount)));
  }
}
function CreateBatchComponent_ng_container_36_div_26_ng_container_16_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 152);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r23 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", banner_r23.text, " ");
  }
}
function CreateBatchComponent_ng_container_36_div_26_ng_container_16_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 152);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const banner_r23 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, banner_r23.key, banner_r23.params), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_26_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 147)(2, "mat-icon", 148);
    \u0275\u0275text(3, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275template(5, CreateBatchComponent_ng_container_36_div_26_ng_container_16_p_5_Template, 2, 1, "p", 149)(6, CreateBatchComponent_ng_container_36_div_26_ng_container_16_p_6_Template, 3, 4, "p", 149);
    \u0275\u0275elementStart(7, "button", 150);
    \u0275\u0275listener("click", function CreateBatchComponent_ng_container_36_div_26_ng_container_16_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.downloadTemplate());
    });
    \u0275\u0275elementStart(8, "mat-icon", 151);
    \u0275\u0275text(9, "download");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const banner_r23 = ctx.ngIf;
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", banner_r23.mode === "raw");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", banner_r23.mode === "i18n");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 3, "createBatch.downloadCsvTemplate"), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_26_div_17_li_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const notice_r24 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, notice_r24.key, notice_r24.params), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_26_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "mat-icon", 62);
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 153);
    \u0275\u0275template(4, CreateBatchComponent_ng_container_36_div_26_div_17_li_4_Template, 3, 4, "li", 105);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r0.csvParseWarnings());
  }
}
function CreateBatchComponent_ng_container_36_div_26_div_18_li_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const notice_r25 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, notice_r25.key, notice_r25.params), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_26_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "mat-icon", 62);
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "p", 154);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ul", 155);
    \u0275\u0275template(8, CreateBatchComponent_ng_container_36_div_26_div_18_li_8_Template, 3, 4, "li", 105);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "createBatch.stepIncompatibleTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.validationWarningsList());
  }
}
function CreateBatchComponent_ng_container_36_div_26_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 156)(1, "mat-icon", 157);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "p", 158);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 159);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 2, "createBatch.rowsParsedSuccess", \u0275\u0275pureFunction1(8, _c8, ctx_r0.parsedRows().length)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 5, "createBatch.columnsDetected", \u0275\u0275pureFunction1(10, _c8, ctx_r0.previewColumns().length)), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 89)(1, "div", 136)(2, "div", 137)(3, "div", 138)(4, "mat-icon", 31);
    \u0275\u0275text(5, "description");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 67)(7, "p", 139);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 140);
    \u0275\u0275template(11, CreateBatchComponent_ng_container_36_div_26_div_11_Template, 10, 8, "div", 141);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 142);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275listener("click", function CreateBatchComponent_ng_container_36_div_26_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeFile());
    });
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15, "close");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(16, CreateBatchComponent_ng_container_36_div_26_ng_container_16_Template, 12, 5, "ng-container", 10)(17, CreateBatchComponent_ng_container_36_div_26_div_17_Template, 5, 1, "div", 143)(18, CreateBatchComponent_ng_container_36_div_26_div_18_Template, 9, 4, "div", 143)(19, CreateBatchComponent_ng_container_36_div_26_div_19_Template, 10, 12, "div", 144);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(9, 7, "createBatch.filesMergedSummary", \u0275\u0275pureFunction2(12, _c11, ctx_r0.selectedFiles().length, ctx_r0.parsedRows().length)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.selectedFiles());
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(13, 10, "createBatch.removeFile"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.fileCardIssueBanner());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.csvParseWarnings().length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.validationWarningsList().length > 0 && !ctx_r0.hasBlockingFileIssues());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.parsedRows().length > 0 && !ctx_r0.hasBlockingFileIssues());
  }
}
function CreateBatchComponent_ng_container_36_div_27_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 170)(1, "mat-icon", 171);
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 1, "createBatch.issuesCount", \u0275\u0275pureFunction1(4, _c8, ((tmp_3_0 = ctx_r0.errorSummary()) == null ? null : tmp_3_0.totalErrors) || 0)), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_27_div_9_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 177);
    \u0275\u0275element(1, "span", 178);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "createBatch.missingValues", \u0275\u0275pureFunction1(4, _c8, ((tmp_4_0 = ctx_r0.errorSummary()) == null ? null : tmp_4_0.missingCount) || 0)), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_27_div_9_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 177);
    \u0275\u0275element(1, "span", 179);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "createBatch.invalidValues", \u0275\u0275pureFunction1(4, _c8, ((tmp_4_0 = ctx_r0.errorSummary()) == null ? null : tmp_4_0.invalidEnumCount) || 0)), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_27_div_9_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 177);
    \u0275\u0275element(1, "span", 180);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "createBatch.dependencyRuleIssues", \u0275\u0275pureFunction1(4, _c8, ((tmp_4_0 = ctx_r0.errorSummary()) == null ? null : tmp_4_0.dependencyRuleCount) || 0)), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_27_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 172)(1, "span", 173)(2, "mat-icon", 174);
    \u0275\u0275text(3, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 175);
    \u0275\u0275template(7, CreateBatchComponent_ng_container_36_div_27_div_9_span_7_Template, 4, 6, "span", 176)(8, CreateBatchComponent_ng_container_36_div_27_div_9_span_8_Template, 4, 6, "span", 176)(9, CreateBatchComponent_ng_container_36_div_27_div_9_span_9_Template, 4, 6, "span", 176);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "createBatch.fixHighlightedCells"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r0.errorSummary()) == null ? null : tmp_4_0.missingCount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r0.errorSummary()) == null ? null : tmp_5_0.invalidEnumCount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r0.errorSummary()) == null ? null : tmp_6_0.dependencyRuleCount);
  }
}
function CreateBatchComponent_ng_container_36_div_27_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 181);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r26 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", col_r26, " ");
  }
}
function CreateBatchComponent_ng_container_36_div_27_tr_19_mat_icon_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 187);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275text(2, " error_outline ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r27 = \u0275\u0275nextContext().index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind2(1, 1, "createBatch.errorsInRow", \u0275\u0275pureFunction1(4, _c8, ctx_r0.getRowErrors(i_r27).length)));
  }
}
function CreateBatchComponent_ng_container_36_div_27_tr_19_td_5_mat_icon_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 190);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    const col_r28 = \u0275\u0275nextContext().$implicit;
    const i_r27 = \u0275\u0275nextContext().index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ((tmp_8_0 = ctx_r0.getCellError(i_r27, col_r28)) == null ? null : tmp_8_0.type) === "missing" ? "text-blue-600 dark:text-blue-400" : "text-rose-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ((tmp_9_0 = ctx_r0.getCellError(i_r27, col_r28)) == null ? null : tmp_9_0.type) === "missing" ? "info" : "error", " ");
  }
}
function CreateBatchComponent_ng_container_36_div_27_tr_19_td_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 188)(1, "span", 184)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, CreateBatchComponent_ng_container_36_div_27_tr_19_td_5_mat_icon_4_Template, 2, 2, "mat-icon", 189);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_8_0;
    let tmp_10_0;
    const col_r28 = ctx.$implicit;
    const ctx_r28 = \u0275\u0275nextContext();
    const row_r30 = ctx_r28.$implicit;
    const i_r27 = ctx_r28.index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(5, _c12, ((tmp_7_0 = ctx_r0.getCellError(i_r27, col_r28)) == null ? null : tmp_7_0.type) === "missing", ((tmp_7_0 = ctx_r0.getCellError(i_r27, col_r28)) == null ? null : tmp_7_0.type) === "invalid_enum", !ctx_r0.getCellError(i_r27, col_r28), ctx_r0.getCellError(i_r27, col_r28)))("matTooltip", ((tmp_8_0 = ctx_r0.getCellError(i_r27, col_r28)) == null ? null : tmp_8_0.message) || "")("matTooltipDisabled", !ctx_r0.getCellError(i_r27, col_r28));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r30[col_r28] || (((tmp_10_0 = ctx_r0.getCellError(i_r27, col_r28)) == null ? null : tmp_10_0.type) === "missing" ? "(empty)" : "-"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.getCellError(i_r27, col_r28));
  }
}
function CreateBatchComponent_ng_container_36_div_27_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 182)(1, "td", 183)(2, "span", 184);
    \u0275\u0275text(3);
    \u0275\u0275template(4, CreateBatchComponent_ng_container_36_div_27_tr_19_mat_icon_4_Template, 3, 6, "mat-icon", 185);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, CreateBatchComponent_ng_container_36_div_27_tr_19_td_5_Template, 5, 10, "td", 186);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r27 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r0.rowHasErrors(i_r27) ? "bg-rose-50/50 dark:bg-rose-950/15" : "bg-white dark:bg-zinc-900/50");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", i_r27 + 1, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.rowHasErrors(i_r27));
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.previewColumns());
  }
}
function CreateBatchComponent_ng_container_36_div_27_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 191)(1, "mat-icon", 192);
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 1, "createBatch.moreRowsHaveErrors", \u0275\u0275pureFunction1(4, _c8, ctx_r0.errorSummary().rowsWithErrors - 10)), " ");
  }
}
function CreateBatchComponent_ng_container_36_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160)(1, "div", 39)(2, "div", 29)(3, "h2", 32);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, CreateBatchComponent_ng_container_36_div_27_span_6_Template, 5, 6, "span", 161);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 33);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, CreateBatchComponent_ng_container_36_div_27_div_9_Template, 10, 6, "div", 162);
    \u0275\u0275elementStart(10, "div", 163);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementStart(12, "table", 164)(13, "thead")(14, "tr", 165)(15, "th", 166);
    \u0275\u0275text(16, " # ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, CreateBatchComponent_ng_container_36_div_27_th_17_Template, 2, 1, "th", 167);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, CreateBatchComponent_ng_container_36_div_27_tr_19_Template, 6, 4, "tr", 168);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(20, CreateBatchComponent_ng_container_36_div_27_div_20_Template, 5, 6, "div", 169);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r0.hasBlockingFileIssues() ? "border-red-300 dark:border-red-900/50" : "border-stone-200/90 dark:border-gray-800");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 10, "createBatch.dataPreview"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.errorSummary());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" Showing first ", ctx_r0.parsedRows().length > 10 ? 10 : ctx_r0.parsedRows().length, " of ", ctx_r0.parsedRows().length, " rows ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.errorSummary());
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(11, 12, "createBatch.dataPreview"));
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r0.previewColumns());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.parsedRows().slice(0, 10));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.errorSummary() && ctx_r0.errorSummary().rowsWithErrors > 10);
  }
}
function CreateBatchComponent_ng_container_36_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 193)(1, "div", 194)(2, "div")(3, "p", 195);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 196);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 197)(9, "p", 195);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 198);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "createBatch.estimatedCost"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" $", ctx_r0.estimatedCost().toFixed(2), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r0.parsedRows().length, " ", \u0275\u0275pipeBind1(11, 8, "createBatch.rows"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" \xD7 ", ((tmp_5_0 = ctx_r0.configuration()) == null ? null : tmp_5_0.steps == null ? null : tmp_5_0.steps.length) || 0, " ", \u0275\u0275pipeBind1(14, 10, "createBatch.steps"), " ");
  }
}
function CreateBatchComponent_ng_container_36_mat_spinner_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 199);
  }
}
function CreateBatchComponent_ng_container_36_mat_icon_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 151);
    \u0275\u0275text(1, "rocket_launch");
    \u0275\u0275elementEnd();
  }
}
function CreateBatchComponent_ng_container_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 27)(2, "div", 28);
    \u0275\u0275listener("click", function CreateBatchComponent_ng_container_36_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleRequiredFieldsPanel());
    });
    \u0275\u0275elementStart(3, "div", 29)(4, "div", 30)(5, "mat-icon", 31);
    \u0275\u0275text(6, "info");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div")(8, "h2", 32);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 33);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "mat-icon", 34);
    \u0275\u0275text(15, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, CreateBatchComponent_ng_container_36_div_16_Template, 27, 14, "div", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, CreateBatchComponent_ng_container_36_Conditional_17_Template, 11, 8, "div", 36)(18, CreateBatchComponent_ng_container_36_div_18_Template, 13, 13, "div", 37);
    \u0275\u0275elementStart(19, "div", 38)(20, "div", 39)(21, "h2", 32);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, CreateBatchComponent_ng_container_36_button_24_Template, 5, 3, "button", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, CreateBatchComponent_ng_container_36_div_25_Template, 12, 13, "div", 41)(26, CreateBatchComponent_ng_container_36_div_26_Template, 20, 15, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275template(27, CreateBatchComponent_ng_container_36_div_27_Template, 21, 14, "div", 43)(28, CreateBatchComponent_ng_container_36_div_28_Template, 15, 12, "div", 44);
    \u0275\u0275elementStart(29, "div", 45)(30, "button", 46);
    \u0275\u0275listener("click", function CreateBatchComponent_ng_container_36_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goBack());
    });
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 47)(34, "button", 48);
    \u0275\u0275listener("click", function CreateBatchComponent_ng_container_36_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.submit());
    });
    \u0275\u0275template(35, CreateBatchComponent_ng_container_36_mat_spinner_35_Template, 1, 0, "mat-spinner", 49)(36, CreateBatchComponent_ng_container_36_mat_icon_36_Template, 2, 0, "mat-icon", 50);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 19, "createBatch.csvFileRequirements"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 21, "createBatch.fieldCountsSummary", \u0275\u0275pureFunction2(30, _c2, ctx_r0.requiredFieldCount(), ctx_r0.optionalFieldCount())), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("rotate-180", ctx_r0.showRequiredFieldsPanel());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.showRequiredFieldsPanel());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isAppendMode() && ctx_r0.existingBatch() ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isAppendMode());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 24, "createBatch.uploadData"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.selectedFiles().length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isAppendBlocked());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.selectedFiles().length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.parsedRows().length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.parsedRows().length > 0 && !ctx_r0.hasBlockingFileIssues());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 26, "createBatch.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", (!ctx_r0.hasValidData() || ctx_r0.hasBlockingFileIssues()) && ctx_r0.createBatchDisabledReason() ? ctx_r0.createBatchDisabledReason() : "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.hasValidData() || ctx_r0.isSubmitting() || ctx_r0.isParsingFiles() || ctx_r0.hasBlockingFileIssues());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isSubmitting() || ctx_r0.isParsingFiles());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isSubmitting() && !ctx_r0.isParsingFiles());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 28, ctx_r0.isSubmitting() ? ctx_r0.isAppendMode() ? "createBatch.appending" : "createBatch.creating" : ctx_r0.isParsingFiles() ? "createBatch.parsing" : ctx_r0.isAppendMode() ? "createBatch.appendInputs" : "createBatch.createBatch"), " ");
  }
}
var CreateBatchComponent = class _CreateBatchComponent {
  constructor() {
    this._smartBatchService = inject(SmartBatchService);
    this._router = inject(Router);
    this._route = inject(ActivatedRoute);
    this._formBuilder = inject(FormBuilder);
    this._dialog = inject(MatDialog);
    this._transloco = inject(TranslocoService);
    this._translocoLang = toSignal(this._transloco.langChanges$.pipe(startWith(this._transloco.getActiveLang()), map(() => this._transloco.getActiveLang()), distinctUntilChanged()), { initialValue: this._transloco.getActiveLang() });
    this.TUTORIAL_STORAGE_KEY = "smart-batch-tutorial-shown";
    this.configId = signal(null);
    this.batchId = signal(null);
    this.configuration = signal(null);
    this.existingBatch = signal(null);
    this.isLoading = signal(true);
    this.isSubmitting = signal(false);
    this.isParsingFiles = signal(false);
    this.showRequiredFieldsPanel = signal(true);
    this.batchForm = this._formBuilder.group({
      name: ["", [Validators.required, Validators.maxLength(150)]]
    });
    this.batchFormValid = signal(false);
    this.selectedFile = signal(null);
    this.selectedFiles = signal([]);
    this.isDragging = signal(false);
    this.parseError = signal(null);
    this.missingRequiredColumnsFields = signal(null);
    this.parsedRows = signal([]);
    this.previewColumns = signal([]);
    this.csvParseWarnings = signal([]);
    this.requiredFields = computed(() => extractRequiredFieldsFromConfig(this.configuration()).map((field) => ({
      field: field.field,
      required: field.required,
      stepName: "",
      stepSequence: 0,
      enumValues: field.enumValues,
      type: field.type,
      description: field.description
    })));
    this.templateFields = computed(() => {
      return this.requiredFields().filter((f) => f.required);
    });
    this.requiredFieldCount = computed(() => this.requiredFields().filter((f) => f.required).length);
    this.optionalFieldCount = computed(() => this.requiredFields().filter((f) => !f.required).length);
    this.isAppendMode = computed(() => !!this.batchId());
    this.isAppendBlocked = computed(() => this.existingBatch()?.status === "processing");
    this.allFields = computed(() => {
      return this.requiredFields();
    });
    this.endpointFieldsViews = computed(() => {
      const config = this.configuration();
      if (!config?.steps)
        return [];
      return [...config.steps].sort((a, b) => a.sequence - b.sequence).map((step) => this.buildEndpointFieldsView(step)).filter((view) => view.xor !== null || view.requiredFields.length > 0 || view.conditionalFields.length > 0 || view.optionalFields.length > 0);
    });
    this.validationResult = signal(null);
    this.cellErrors = computed(() => {
      const result = this.validationResult();
      if (!result)
        return /* @__PURE__ */ new Map();
      const cellMap = /* @__PURE__ */ new Map();
      result.errors.forEach((error) => {
        const key = `${error.rowIndex}-${error.column}`;
        cellMap.set(key, error);
      });
      return cellMap;
    });
    this.cellValidationIssueBanner = computed(() => {
      this._translocoLang();
      const result = this.validationResult();
      if (!result || result.isValid || result.errors.length === 0)
        return null;
      const missingCount = result.errors.filter((e) => e.type === "missing").length;
      const invalidEnumCount = result.errors.filter((e) => e.type === "invalid_enum" || e.type === "invalid_type").length;
      const ruleCount = result.errors.filter((e) => e.type === "dependency_rule").length;
      const rowsAffected = new Set(result.errors.map((e) => e.rowIndex)).size;
      const parts = [];
      if (missingCount > 0) {
        parts.push(this._transloco.translate("createBatch.missingValues", { count: missingCount }));
      }
      if (invalidEnumCount > 0) {
        parts.push(this._transloco.translate("createBatch.invalidValues", { count: invalidEnumCount }));
      }
      if (ruleCount > 0) {
        parts.push(this._transloco.translate("createBatch.dependencyRuleIssues", { count: ruleCount }));
      }
      const breakdown = parts.join(this._transloco.translate("createBatch.validationIssuesListSeparator"));
      return this._transloco.translate("createBatch.validationIssuesBanner", {
        issueCount: result.errors.length,
        rowCount: rowsAffected,
        breakdown
      });
    });
    this.fileCardIssueBanner = computed(() => {
      const raw = this.parseError();
      if (raw)
        return { mode: "raw", text: raw };
      const missing = this.missingRequiredColumnsFields();
      if (missing) {
        return {
          mode: "i18n",
          key: "createBatch.missingRequiredColumns",
          params: { fields: missing }
        };
      }
      const cell = this.cellValidationIssueBanner();
      if (cell)
        return { mode: "raw", text: cell };
      return null;
    });
    this.hasBlockingFileIssues = computed(() => this.fileCardIssueBanner() !== null);
    this.validationWarningsList = computed(() => {
      this._translocoLang();
      const result = this.validationResult();
      if (!result?.warnings.length)
        return [];
      const byKey = /* @__PURE__ */ new Map();
      for (const warning of result.warnings) {
        const dedupeKey = `${warning.rowIndex}:${warning.stepName}:${warning.column}:${warning.message}`;
        if (byKey.has(dedupeKey))
          continue;
        byKey.set(dedupeKey, {
          key: "createBatch.stepIncompatibleWarning",
          params: {
            row: warning.rowIndex + 1,
            step: warning.stepName,
            field: warning.column,
            message: warning.message
          }
        });
      }
      return Array.from(byKey.values());
    });
    this.errorSummary = computed(() => {
      const result = this.validationResult();
      if (!result || result.isValid || result.errors.length === 0)
        return null;
      const missingCount = result.errors.filter((e) => e.type === "missing").length;
      const invalidEnumCount = result.errors.filter((e) => e.type === "invalid_enum" || e.type === "invalid_type").length;
      const dependencyRuleCount = result.errors.filter((e) => e.type === "dependency_rule").length;
      const rowsWithErrors = new Set(result.errors.map((e) => e.rowIndex)).size;
      return {
        totalErrors: result.errors.length,
        missingCount,
        invalidEnumCount,
        dependencyRuleCount,
        rowsWithErrors
      };
    });
    this.hasValidData = computed(() => {
      this.batchFormValid();
      const validation = this.validationResult();
      const nameValid = this.isAppendMode() || this.batchForm.valid;
      const basicValid = nameValid && this.parsedRows().length > 0 && !this.isAppendBlocked();
      return basicValid && (!validation || validation.isValid);
    });
    this.createBatchDisabledReason = computed(() => {
      this.batchFormValid();
      this._translocoLang();
      if (this.isSubmitting()) {
        return this._transloco.translate(this.isAppendMode() ? "createBatch.disabledAppending" : "createBatch.disabledCreating");
      }
      if (this.isParsingFiles())
        return this._transloco.translate("createBatch.disabledParsing");
      if (this.isAppendBlocked())
        return this._transloco.translate("createBatch.disabledProcessing");
      const banner = this.fileCardIssueBanner();
      if (banner?.mode === "raw")
        return banner.text;
      if (banner?.mode === "i18n") {
        return this._transloco.translate(banner.key, banner.params);
      }
      if (this.parsedRows().length === 0) {
        return this._transloco.translate("createBatch.disabledNoFile");
      }
      if (!this.isAppendMode() && !this.batchForm.get("name")?.value?.trim()) {
        return this._transloco.translate("createBatch.disabledNoBatchName");
      }
      const validation = this.validationResult();
      if (validation && !validation.isValid) {
        return this._transloco.translate("createBatch.disabledFixDataErrors");
      }
      return null;
    });
    this.estimatedCost = computed(() => {
      const config = this.configuration();
      if (!config?.steps)
        return 0;
      const costPerRow = config.steps.reduce((sum, step) => {
        const feature = step.appFeature;
        return sum + (feature?.price || feature?.smartCheckPrice || 0);
      }, 0);
      return costPerRow * this.parsedRows().length;
    });
    this.acceptedFormats = computed(() => {
      const config = this.configuration();
      if (!config)
        return ".csv,.xlsx,.jsonl";
      switch (config.inputFormat) {
        case "csv":
          return ".csv";
        case "xlsx":
          return ".xlsx";
        case "jsonl":
          return ".jsonl";
        default:
          return ".csv,.xlsx,.jsonl";
      }
    });
  }
  ngOnInit() {
    this.batchFormValid.set(this.batchForm.valid);
    this.batchForm.statusChanges.subscribe(() => {
      this.batchFormValid.set(this.batchForm.valid);
    });
    const id = this._route.snapshot.paramMap.get("configId");
    const batchId = this._route.snapshot.paramMap.get("batchId");
    if (batchId) {
      this.batchId.set(batchId);
      this.loadExistingBatch(batchId);
    }
    if (id) {
      this.configId.set(id);
      this.loadConfiguration(id);
    } else {
      this._router.navigate(["/smart-batch/workspace"]);
    }
    this.checkAndShowTutorial();
  }
  loadExistingBatch(batchId) {
    this._smartBatchService.getSmartBatch(batchId).subscribe({
      next: (res) => {
        this.existingBatch.set(res.data);
        this.batchForm.patchValue({ name: res.data.name });
        this.batchForm.disable({ emitEvent: false });
        this.batchFormValid.set(true);
      },
      error: () => {
        this._router.navigate(["/smart-batch", this.configId()]);
      }
    });
  }
  checkAndShowTutorial() {
    const tutorialShown = localStorage.getItem(this.TUTORIAL_STORAGE_KEY);
    if (!tutorialShown) {
      setTimeout(() => {
        this.openTutorial();
        localStorage.setItem(this.TUTORIAL_STORAGE_KEY, "true");
      }, 500);
    }
  }
  openTutorial() {
    this._dialog.open(TutorialModalComponent, {
      panelClass: "tutorial-dialog",
      maxWidth: "500px",
      width: "95vw",
      disableClose: false,
      autoFocus: false
    });
  }
  loadConfiguration(configId) {
    this.isLoading.set(true);
    this._smartBatchService.getConfiguration(configId).subscribe({
      next: (res) => {
        this.configuration.set(res.data);
        this.isLoading.set(false);
      },
      error: () => {
        this._router.navigate(["/smart-batch/workspace"]);
      }
    });
  }
  /** Download a CSV template with all required field headers */
  downloadTemplate() {
    const config = this.configuration();
    if (!config)
      return;
    const headers = getBatchInputCsvHeaders(config);
    if (headers.length === 0) {
      headers.push("id");
    }
    const csvContent = [
      headers.join(","),
      headers.map(() => "").join(",")
      // Empty row as placeholder
    ].join("\n");
    const blob = new Blob([`\uFEFF${csvContent}`], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    const fileName = `${config.name.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_template.csv`;
    link.setAttribute("href", url);
    link.setAttribute("download", fileName);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
  toggleRequiredFieldsPanel() {
    this.showRequiredFieldsPanel.update((v) => !v);
  }
  // Drag & Drop handlers
  onDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(true);
  }
  onDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
  }
  onDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      void this.handleFiles(Array.from(files));
    }
  }
  onFileSelected(event) {
    const input = event.target;
    if (input.files && input.files.length > 0) {
      void this.handleFiles(Array.from(input.files));
      input.value = "";
    }
  }
  handleFiles(files) {
    return __async(this, null, function* () {
      if (files.length === 0 || this.isAppendBlocked())
        return;
      this.parseError.set(null);
      this.missingRequiredColumnsFields.set(null);
      this.csvParseWarnings.set([]);
      this.isParsingFiles.set(true);
      try {
        const summaries = [...this.selectedFiles()];
        const mergedRows = [...this.parsedRows()];
        const mergedColumns = [...this.previewColumns()];
        const warnings = [...this.csvParseWarnings()];
        for (const file of files) {
          const parsed = yield this.parseFileForMerge(file);
          for (const col of parsed.fieldOrder) {
            if (!mergedColumns.some((existing) => existing.toLowerCase() === col.toLowerCase())) {
              mergedColumns.push(col);
            }
          }
          mergedRows.push(...parsed.rows);
          warnings.push(...parsed.warnings);
          summaries.push({ name: file.name, size: file.size, rowCount: parsed.rows.length });
        }
        this.selectedFile.set(files[0] ?? null);
        this.selectedFiles.set(summaries);
        this.previewColumns.set(mergedColumns);
        this.parsedRows.set(mergedRows);
        this.csvParseWarnings.set(warnings);
        this.validateAllData(mergedColumns, mergedRows);
      } catch (err) {
        this.parseError.set(err instanceof Error ? err.message : "Failed to parse file.");
      } finally {
        this.isParsingFiles.set(false);
      }
    });
  }
  handleFile(file) {
    void this.handleFiles([file]);
  }
  readFileAsText(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(String(e.target?.result ?? ""));
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsText(file);
    });
  }
  readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (result instanceof ArrayBuffer)
          resolve(result);
        else
          reject(new Error("Failed to read Excel file."));
      };
      reader.onerror = () => reject(new Error("Failed to read Excel file."));
      reader.readAsArrayBuffer(file);
    });
  }
  parseFileForMerge(file) {
    return __async(this, null, function* () {
      const extension = file.name.split(".").pop()?.toLowerCase();
      if (extension === "csv")
        return this.parseCsvFileForMerge(file);
      if (extension === "jsonl")
        return this.parseJsonlFileForMerge(file);
      if (extension === "xlsx" || extension === "xls")
        return this.parseXlsxFileForMerge(file);
      throw new Error(`Unsupported file format: .${extension}`);
    });
  }
  parseCsvFileForMerge(file) {
    return __async(this, null, function* () {
      const text = stripBom(yield this.readFileAsText(file));
      const lines = text.split("\n").map((line) => line.replace(/\r$/, "")).filter((line) => line.trim());
      if (lines.length < 2)
        throw new Error("CSV must have a header row and at least one data row.");
      const { delimiter } = detectBestCsvDelimiter(lines);
      const headers = parseCSVLine(lines[0], delimiter);
      if (!headers.some((h) => h.trim()))
        throw new Error("CSV header row is empty or invalid.");
      const rows = [];
      let skippedRowCount = 0;
      const dataLineCount = lines.length - 1;
      for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i], delimiter);
        if (values.length === headers.length) {
          const row = {};
          headers.forEach((header, idx) => {
            row[header] = values[idx];
          });
          rows.push(row);
        } else {
          skippedRowCount += 1;
        }
      }
      const warnings = this.buildCsvParseWarnings(skippedRowCount, dataLineCount, lines[0], headers.length);
      return this.sanitizeAndRestrictFileRows(headers, rows, warnings, "CSV");
    });
  }
  parseXlsxFileForMerge(file) {
    return __async(this, null, function* () {
      const result = yield this.readFileAsArrayBuffer(file);
      const workbook = readSync(result, { type: "array" });
      const firstSheet = workbook.SheetNames[0];
      if (!firstSheet)
        throw new Error("The workbook has no sheets.");
      const sheet = workbook.Sheets[firstSheet];
      const matrix = utils.sheet_to_json(sheet, {
        header: 1,
        defval: ""
      });
      const { rows: grid } = sanitizeMatrix(matrix);
      if (grid.length < 2)
        throw new Error("Excel must have a header row and at least one data row.");
      const headerRow = grid[0].map((c) => String(c ?? "").trim());
      if (!headerRow.some((h) => h))
        throw new Error("Excel header row is empty or invalid.");
      const objects = grid.slice(1).map((cells) => {
        const row = {};
        headerRow.forEach((field, index) => {
          if (field)
            row[field] = cells[index] ?? "";
        });
        return row;
      });
      return this.sanitizeAndRestrictFileRows(headerRow, objects, [], "Excel");
    });
  }
  parseJsonlFileForMerge(file) {
    return __async(this, null, function* () {
      const text = yield this.readFileAsText(file);
      const lines = text.split("\n").filter((line) => line.trim());
      if (lines.length === 0)
        throw new Error("JSONL file is empty.");
      const rows = [];
      const allKeys = /* @__PURE__ */ new Set();
      for (const line of lines) {
        const obj = JSON.parse(line);
        rows.push(obj);
        Object.keys(obj).forEach((key) => allKeys.add(key));
      }
      return this.sanitizeAndRestrictFileRows(Array.from(allKeys), rows, [], "JSONL");
    });
  }
  sanitizeAndRestrictFileRows(fieldOrder, rows, parseWarnings, label) {
    const { fieldOrder: sanitizedOrder, rows: sanitized } = sanitizePapaObjectRows(rows, fieldOrder);
    if (sanitized.length === 0)
      throw new Error(`${label} has no data rows.`);
    const restricted = this.restrictRowsToConfiguredFields(sanitizedOrder, sanitized);
    if (restricted.ok === false)
      throw new Error(restricted.errorMessage);
    let warnings = [...parseWarnings];
    if (restricted.droppedHeaders.length > 0) {
      warnings = [
        ...warnings,
        {
          key: "createBatch.strippedUnknownColumnsNotice",
          params: {
            count: restricted.droppedHeaders.length,
            columns: this.formatDroppedColumnList(restricted.droppedHeaders)
          }
        }
      ];
    }
    const resanitized = sanitizePapaObjectRows(restricted.rows, restricted.fieldOrder);
    if (resanitized.rows.length === 0) {
      throw new Error(this._transloco.translate("createBatch.noDataRowsAfterColumnFilter"));
    }
    return {
      fieldOrder: resanitized.fieldOrder,
      rows: resanitized.rows,
      warnings
    };
  }
  parseCSV(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = stripBom(String(e.target?.result ?? ""));
        const lines = text.split("\n").map((line) => line.replace(/\r$/, "")).filter((line) => line.trim());
        if (lines.length < 2) {
          this.parseError.set("CSV must have a header row and at least one data row.");
          return;
        }
        const { delimiter } = detectBestCsvDelimiter(lines);
        const headers = parseCSVLine(lines[0], delimiter);
        if (!headers.some((h) => h.trim())) {
          this.parseError.set("CSV header row is empty or invalid.");
          return;
        }
        const rows = [];
        let skippedRowCount = 0;
        const dataLineCount = lines.length - 1;
        for (let i = 1; i < lines.length; i++) {
          const values = parseCSVLine(lines[i], delimiter);
          if (values.length === headers.length) {
            const row = {};
            headers.forEach((header, idx) => {
              row[header] = values[idx];
            });
            rows.push(row);
          } else {
            skippedRowCount += 1;
          }
        }
        const { fieldOrder, rows: sanitized } = sanitizePapaObjectRows(rows, headers);
        if (sanitized.length === 0) {
          this.parseError.set("CSV has no data rows. Remove leading or trailing empty rows, or fill in at least one row.");
          this.previewColumns.set(fieldOrder);
          this.parsedRows.set([]);
          this.validationResult.set(null);
          this.csvParseWarnings.set(this.buildCsvParseWarnings(skippedRowCount, dataLineCount, lines[0], fieldOrder.length));
          return;
        }
        const csvWarnings = this.buildCsvParseWarnings(skippedRowCount, dataLineCount, lines[0], fieldOrder.length);
        this.applyConfiguredFieldFilterAndContinue(fieldOrder, sanitized, csvWarnings);
      } catch (err) {
        this.parseError.set("Failed to parse CSV file.");
      }
    };
    reader.readAsText(file);
  }
  buildCsvParseWarnings(skippedRowCount, dataLineCount, headerLine, parsedColumnCount) {
    const messages = [];
    if (skippedRowCount > 0) {
      messages.push({
        key: "createBatch.skippedRowsNotice",
        params: { skipped: skippedRowCount, total: dataLineCount }
      });
    }
    const hint = getDelimiterMismatchHintKind(headerLine, parsedColumnCount);
    if (hint === "semicolon") {
      messages.push({ key: "createBatch.delimiterHintSemicolon" });
    } else if (hint === "tab") {
      messages.push({ key: "createBatch.delimiterHintTab" });
    }
    return messages;
  }
  /**
   * Keeps only columns that match batch configuration (required + optional). When the
   * configuration defines no fields, the parsed table is left unchanged.
   */
  restrictRowsToConfiguredFields(parsedFieldOrder, rows) {
    const defs = this.requiredFields();
    if (!defs.length) {
      return {
        ok: true,
        fieldOrder: parsedFieldOrder,
        rows: rows.map((r) => __spreadValues({}, r)),
        droppedHeaders: []
      };
    }
    const allowedLower = new Set(defs.map((d) => d.field.toLowerCase()));
    const droppedHeaders = parsedFieldOrder.filter((h) => h.trim().length > 0 && !allowedLower.has(h.trim().toLowerCase()));
    const configFieldOrder = defs.map((d) => d.field);
    const matchedFields = configFieldOrder.filter((f) => parsedFieldOrder.some((h) => h.trim().toLowerCase() === f.toLowerCase()));
    if (matchedFields.length === 0) {
      return {
        ok: false,
        errorMessage: this._transloco.translate("createBatch.noMatchingColumns", {
          fields: configFieldOrder.join(", ")
        })
      };
    }
    const strippedRows = rows.map((row) => {
      const out = {};
      matchedFields.forEach((field) => {
        const fk = this.findColumnKey(row, field);
        if (fk) {
          out[field] = row[fk];
        }
      });
      return out;
    });
    return {
      ok: true,
      fieldOrder: matchedFields,
      rows: strippedRows,
      droppedHeaders
    };
  }
  formatDroppedColumnList(headers) {
    const max = 20;
    const slice = headers.slice(0, max);
    const suffix = headers.length > max ? "\u2026" : "";
    return `${slice.join(", ")}${suffix}`;
  }
  /**
   * Drops columns not in the batch configuration, re-sanitizes rows, updates UI state, runs validation.
   */
  applyConfiguredFieldFilterAndContinue(fieldOrder, rows, parseWarnings) {
    const restricted = this.restrictRowsToConfiguredFields(fieldOrder, rows);
    if (restricted.ok === false) {
      this.missingRequiredColumnsFields.set(null);
      this.parseError.set(restricted.errorMessage);
      this.previewColumns.set([]);
      this.parsedRows.set([]);
      this.validationResult.set(null);
      this.csvParseWarnings.set(parseWarnings);
      return;
    }
    let warnings = [...parseWarnings];
    if (restricted.droppedHeaders.length > 0) {
      warnings = [
        ...warnings,
        {
          key: "createBatch.strippedUnknownColumnsNotice",
          params: {
            count: restricted.droppedHeaders.length,
            columns: this.formatDroppedColumnList(restricted.droppedHeaders)
          }
        }
      ];
    }
    const { fieldOrder: fo, rows: sanitized } = sanitizePapaObjectRows(restricted.rows, restricted.fieldOrder);
    if (sanitized.length === 0) {
      this.parseError.set(this._transloco.translate("createBatch.noDataRowsAfterColumnFilter"));
      this.previewColumns.set(fo);
      this.parsedRows.set([]);
      this.validationResult.set(null);
      this.csvParseWarnings.set(warnings);
      return;
    }
    this.previewColumns.set(fo);
    this.parsedRows.set(sanitized);
    this.csvParseWarnings.set(warnings);
    this.validateAllData(fo, sanitized);
  }
  /**
   * Parse first worksheet from Excel; trimming empty leading/trailing rows and columns
   * and fully empty data rows is handled by shared spreadsheet sanitizers.
   */
  parseXLSX(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result;
        if (!result || !(result instanceof ArrayBuffer)) {
          this.parseError.set("Failed to read Excel file.");
          return;
        }
        const workbook = readSync(result, { type: "array" });
        const firstSheet = workbook.SheetNames[0];
        if (!firstSheet) {
          this.parseError.set("The workbook has no sheets.");
          return;
        }
        const sheet = workbook.Sheets[firstSheet];
        const matrix = utils.sheet_to_json(sheet, {
          header: 1,
          defval: ""
        });
        const { rows: grid } = sanitizeMatrix(matrix);
        if (grid.length < 2) {
          this.parseError.set("Excel must have a header row and at least one data row.");
          this.previewColumns.set([]);
          this.parsedRows.set([]);
          this.validationResult.set(null);
          return;
        }
        const headerRow = grid[0].map((c) => String(c ?? "").trim());
        if (!headerRow.some((h) => h)) {
          this.parseError.set("Excel header row is empty or invalid.");
          this.previewColumns.set([]);
          this.parsedRows.set([]);
          this.validationResult.set(null);
          return;
        }
        const dataRows = grid.slice(1);
        const objects = dataRows.map((cells) => {
          const row = {};
          headerRow.forEach((field, index) => {
            if (field)
              row[field] = cells[index] ?? "";
          });
          return row;
        });
        const { fieldOrder, rows: sanitized } = sanitizePapaObjectRows(objects, headerRow);
        if (sanitized.length === 0) {
          this.parseError.set("Excel has no data rows. Remove empty rows or fill in at least one data row.");
          this.previewColumns.set(fieldOrder);
          this.parsedRows.set([]);
          this.validationResult.set(null);
          return;
        }
        this.applyConfiguredFieldFilterAndContinue(fieldOrder, sanitized, []);
      } catch {
        this.parseError.set("Failed to parse Excel file.");
      }
    };
    reader.readAsArrayBuffer(file);
  }
  parseJSONL(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        const lines = text.split("\n").filter((line) => line.trim());
        if (lines.length === 0) {
          this.parseError.set("JSONL file is empty.");
          return;
        }
        const rows = [];
        const allKeys = /* @__PURE__ */ new Set();
        for (const line of lines) {
          const obj = JSON.parse(line);
          rows.push(obj);
          Object.keys(obj).forEach((key) => allKeys.add(key));
        }
        const keyOrder = Array.from(allKeys);
        const { fieldOrder, rows: sanitized } = sanitizePapaObjectRows(rows, keyOrder);
        if (sanitized.length === 0) {
          this.parseError.set("JSONL has no data rows. Remove empty lines or provide at least one object with at least one value.");
          this.previewColumns.set(fieldOrder);
          this.parsedRows.set([]);
          this.validationResult.set(null);
          return;
        }
        this.applyConfiguredFieldFilterAndContinue(fieldOrder, sanitized, []);
      } catch (err) {
        this.parseError.set("Failed to parse JSONL file. Ensure each line is valid JSON.");
      }
    };
    reader.readAsText(file);
  }
  /** Comprehensive validation of all rows and cells */
  validateAllData(uploadedHeaders, rows) {
    const config = this.configuration();
    const requiredFieldDefs = this.requiredFields();
    const errors = [];
    const warnings = [];
    const missingColumns = requiredFieldDefs.filter((f) => f.required).filter((f) => !uploadedHeaders.some((h) => h.toLowerCase() === f.field.toLowerCase()));
    if (missingColumns.length > 0) {
      const fieldNames = missingColumns.map((f) => f.field).join(", ");
      this.parseError.set(null);
      this.missingRequiredColumnsFields.set(fieldNames);
      this.validationResult.set({
        isValid: false,
        errors: [],
        warnings: [],
        errorsByRow: /* @__PURE__ */ new Map(),
        errorsByColumn: /* @__PURE__ */ new Map()
      });
      return;
    }
    this.missingRequiredColumnsFields.set(null);
    if (!config?.steps?.length) {
      this.finalizeValidation(errors, warnings);
      return;
    }
    const sortedSteps = [...config.steps].sort((a, b) => a.sequence - b.sequence);
    rows.forEach((row, rowIndex) => {
      const r = row;
      sortedSteps.forEach((step) => {
        const feature = step.appFeature;
        const deps = dependenciesAskedOfTheUser(step, config);
        if (!deps.length)
          return;
        const stepLabel = feature?.name || "Unknown Step";
        this.appendStepDependencyValidationErrors(r, rowIndex, deps, stepLabel, errors, warnings);
      });
    });
    this.finalizeValidation(errors, warnings);
  }
  finalizeValidation(errors, warnings = []) {
    const errorsByRow = /* @__PURE__ */ new Map();
    const errorsByColumn = /* @__PURE__ */ new Map();
    errors.forEach((error) => {
      if (!errorsByRow.has(error.rowIndex)) {
        errorsByRow.set(error.rowIndex, []);
      }
      errorsByRow.get(error.rowIndex).push(error);
      if (!errorsByColumn.has(error.column)) {
        errorsByColumn.set(error.column, []);
      }
      errorsByColumn.get(error.column).push(error);
    });
    const validationResult = {
      isValid: errors.length === 0,
      errors,
      warnings,
      errorsByRow,
      errorsByColumn
    };
    this.validationResult.set(validationResult);
    this.parseError.set(null);
    if (errors.length === 0) {
      this.missingRequiredColumnsFields.set(null);
    }
  }
  appendStepDependencyValidationErrors(row, rowIndex, deps, stepName, errors, warnings) {
    const xorMeta = this.buildXorGroupMetadata(deps);
    if (!xorMeta) {
      this.appendLegacyStepValidation(row, rowIndex, deps, stepName, errors, warnings);
      return;
    }
    const { docGroupIds, nameGroupIds } = xorMeta;
    const mode1Active = this.isDocumentSearchModeActive(row, deps, docGroupIds);
    const mode2Active = this.isFullNameModeActive(row, deps, nameGroupIds);
    if (mode1Active && mode2Active) {
      errors.push({
        rowIndex,
        column: "fullName",
        type: "dependency_rule",
        message: this._transloco.translate("createBatch.validationXorBothModes", {
          step: stepName
        })
      });
      return;
    }
    if (!mode1Active && !mode2Active) {
      errors.push({
        rowIndex,
        column: "fullName",
        type: "dependency_rule",
        message: this._transloco.translate("createBatch.validationXorNeitherMode", {
          step: stepName
        })
      });
      return;
    }
    if (mode2Active) {
      for (const d of deps) {
        const g = this.normalizeDependencyGroup(d);
        if (g === null || !docGroupIds.has(g))
          continue;
        if (!this.isEffectivelyEmptyForMode(this.getRowCellRaw(row, d.field))) {
          errors.push({
            rowIndex,
            column: d.field,
            type: "dependency_rule",
            message: this._transloco.translate("createBatch.validationLeakDocumentWhenFullName", {
              step: stepName,
              field: d.field
            })
          });
        }
      }
    }
    if (mode1Active) {
      for (const d of deps) {
        const g = this.normalizeDependencyGroup(d);
        if (g === null || !nameGroupIds.has(g))
          continue;
        if (!this.isEffectivelyEmptyForMode(this.getRowCellRaw(row, d.field))) {
          errors.push({
            rowIndex,
            column: d.field,
            type: "dependency_rule",
            message: this._transloco.translate("createBatch.validationLeakFullNameWhenDocument", {
              step: stepName,
              field: d.field
            })
          });
        }
      }
      this.appendDocumentTypeNumberPairErrorsForDeps(row, rowIndex, deps, docGroupIds, errors);
      for (const d of deps) {
        const g = this.normalizeDependencyGroup(d);
        if (g === null || !docGroupIds.has(g))
          continue;
        if (!d.requiredWhen)
          continue;
        if (!this.requiredWhenPredicateMatches(row, d.requiredWhen))
          continue;
        if (this.isEffectivelyEmptyForMode(this.getRowCellRaw(row, d.field))) {
          const when = d.requiredWhen;
          errors.push({
            rowIndex,
            column: d.field,
            type: "missing",
            message: this._transloco.translate("createBatch.validationConditionalRequired", {
              step: stepName,
              field: d.field,
              whenField: when.field,
              values: (when.in || []).join(", ")
            })
          });
        }
      }
    }
    for (const d of deps) {
      const g = this.normalizeDependencyGroup(d);
      const isGrouped = g !== null;
      let applies = true;
      if (isGrouped) {
        applies = mode1Active && docGroupIds.has(g) || mode2Active && nameGroupIds.has(g);
      }
      if (!applies)
        continue;
      const raw = this.getRowCellRaw(row, d.field);
      if (d.required && this.isEmptyValue(raw)) {
        errors.push({
          rowIndex,
          column: d.field,
          type: "missing",
          message: `"${d.field}" is required but empty`
        });
      }
      this.appendEnumErrorIfAny(rowIndex, d, raw, stepName, errors, warnings);
      this.appendDateFormatErrorIfAny(rowIndex, d, raw, errors);
    }
  }
  appendDateFormatErrorIfAny(rowIndex, d, raw, errors) {
    if (!d.dateFormat || this.isEmptyValue(raw))
      return;
    if (this.valueMatchesDependencyDateFormat(raw, d.dateFormat))
      return;
    errors.push({
      rowIndex,
      column: d.field,
      type: "invalid_type",
      message: this._transloco.translate("createBatch.invalidDateFormat", {
        field: d.field,
        format: d.dateFormat
      })
    });
  }
  /**
   * Supports declared `dateFormat` from AppFeature dependencies (e.g. dd/MM/yyyy for Colombia / global checks).
   */
  valueMatchesDependencyDateFormat(raw, format) {
    const s = String(raw ?? "").trim();
    if (!s)
      return true;
    const norm = format.replace(/\s+/g, "").toLowerCase();
    if (norm === "dd/mm/yyyy") {
      return this.isCalendarDdMmYyyy(s);
    }
    return true;
  }
  isCalendarDdMmYyyy(value) {
    const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
    if (!m)
      return false;
    const d = parseInt(m[1], 10);
    const mo = parseInt(m[2], 10);
    const y = parseInt(m[3], 10);
    if (mo < 1 || mo > 12 || d < 1 || d > 31)
      return false;
    const dt = new Date(y, mo - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
  }
  appendLegacyStepValidation(row, rowIndex, deps, stepName, errors, warnings) {
    for (const d of deps) {
      const raw = this.getRowCellRaw(row, d.field);
      if (d.required && this.isEmptyValue(raw)) {
        errors.push({
          rowIndex,
          column: d.field,
          type: "missing",
          message: `"${d.field}" is required but empty`
        });
      }
      this.appendEnumErrorIfAny(rowIndex, d, raw, stepName, errors, warnings);
      this.appendDateFormatErrorIfAny(rowIndex, d, raw, errors);
    }
    const hasType = deps.some((d) => d.field === "documentType");
    const hasNum = deps.some((d) => d.field === "documentNumber");
    if (hasType && hasNum) {
      this.appendDocumentTypeNumberPairErrorsForDeps(row, rowIndex, deps, null, errors);
    }
  }
  appendEnumErrorIfAny(rowIndex, d, raw, stepName, errors, warnings) {
    const stepEnums = d.enum;
    if (!stepEnums || !Array.isArray(stepEnums) || stepEnums.length === 0)
      return;
    if (this.isEmptyValue(raw))
      return;
    const config = this.configuration();
    const unionEnums = getUnionEnumValuesForField(config, d.field) ?? stepEnums;
    const normalizedValue = String(raw).trim().toLowerCase();
    const unionTokens = unionEnums.map((v) => String(v).toLowerCase());
    if (!unionTokens.includes(normalizedValue)) {
      errors.push({
        rowIndex,
        column: d.field,
        type: "invalid_enum",
        message: `"${raw}" is not a valid value. Expected: ${unionEnums.join(", ")}`,
        expectedValues: unionEnums
      });
      return;
    }
    const stepTokens = stepEnums.map((v) => String(v).toLowerCase());
    if (!stepTokens.includes(normalizedValue)) {
      warnings.push({
        rowIndex,
        column: d.field,
        type: "step_incompatible",
        stepName,
        message: this._transloco.translate("createBatch.stepIncompatibleDetail", {
          value: String(raw).trim(),
          field: d.field,
          step: stepName,
          allowed: stepEnums.join(", ")
        })
      });
    }
  }
  normalizeDependencyGroup(d) {
    if (d.dependencyGroup == null)
      return null;
    const s = String(d.dependencyGroup).trim();
    return s.length ? s : null;
  }
  /**
   * Build a per-endpoint view model from a single batch step.
   * - Filters out client-hidden dependency fields (e.g. `force`).
   * - When the step's deps form an XOR (e.g. fullName vs documentType+documentNumber via
   *   `dependencyGroup`), returns the two-column XOR shape; otherwise partitions the fields
   *   into required / conditional (`requiredWhen` set) / optional buckets.
   */
  buildEndpointFieldsView(step) {
    const feature = step.appFeature;
    const fields = dependenciesAskedOfTheUser(step, this.configuration()).map((dep) => ({
      field: dep.field,
      required: Boolean(dep.required),
      stepName: feature?.name || "Unknown Step",
      stepSequence: step.sequence,
      enumValues: dep.enum || void 0,
      type: dep.type || "string",
      description: stripInlineMarkdown(dep.description),
      dependencyGroup: dep.dependencyGroup,
      requiredWhen: dep.requiredWhen,
      dateFormat: dep.dateFormat
    }));
    const xor = this.computeXorFieldGroups(fields);
    const autoFilledFields = autoFilledFieldsForStep(step, this.configuration());
    const baseView = {
      sequence: step.sequence,
      name: feature?.name || "Unknown Step",
      code: feature?.code || "",
      enabled: step.enabled !== false,
      autoFilledFields
    };
    if (xor) {
      return __spreadProps(__spreadValues({}, baseView), {
        xor,
        requiredFields: [],
        conditionalFields: [],
        optionalFields: []
      });
    }
    const requiredFields = fields.filter((f) => f.required).sort((a, b) => a.field.localeCompare(b.field));
    const conditionalFields = fields.filter((f) => !f.required && this.fieldHasConditionalRule(f)).sort((a, b) => a.field.localeCompare(b.field));
    const optionalFields = fields.filter((f) => !f.required && !this.fieldHasConditionalRule(f)).sort((a, b) => a.field.localeCompare(b.field));
    return __spreadProps(__spreadValues({}, baseView), {
      xor: null,
      requiredFields,
      conditionalFields,
      optionalFields
    });
  }
  autoFilledLabel() {
    return (this._transloco.getActiveLang() || "en").toLowerCase().startsWith("es") ? "Completado autom\xE1ticamente" : "Auto-filled automatically";
  }
  autoFilledBadgeText(item) {
    const isEs = (this._transloco.getActiveLang() || "en").toLowerCase().startsWith("es");
    if (item.source === "default") {
      return isEs ? `Predeterminado: ${item.defaultValue}` : `Default: ${item.defaultValue}`;
    }
    const steps = item.fromSteps ?? [];
    if (steps.length === 1) {
      return isEs ? `Autom\xE1tico desde Paso ${steps[0]}` : `Auto-filled from Step ${steps[0]}`;
    }
    if (steps.length > 1) {
      return isEs ? `Autom\xE1tico desde Paso ${steps[0]} (respaldo Paso ${steps.slice(1).join(", ")})` : `Auto-filled from Step ${steps[0]} (fallback Step ${steps.slice(1).join(", ")})`;
    }
    return isEs ? "Autom\xE1tico desde paso anterior" : "Auto-filled from prior step";
  }
  /**
   * Split a field list into XOR sections (e.g. fullName vs document fields) when the underlying
   * `dependencyGroup` annotations describe two distinct input modes. Returns `null` when the
   * fields don't match the XOR shape, so the caller can fall back to a flat layout.
   */
  computeXorFieldGroups(fields) {
    const minimal = fields.map((f) => ({
      field: f.field,
      dependencyGroup: f.dependencyGroup,
      requiredWhen: f.requiredWhen
    }));
    const xor = this.buildXorGroupMetadata(minimal);
    if (!xor)
      return null;
    const { docGroupIds, nameGroupIds } = xor;
    const nameFields = fields.filter((f) => {
      const g = this.normalizeDependencyGroup(f);
      return g !== null && nameGroupIds.has(g);
    }).sort((a, b) => a.field.localeCompare(b.field));
    const docOrder = ["documentType", "documentNumber", "dateOfBirth", "expirationDate"];
    const docFields = fields.filter((f) => {
      const g = this.normalizeDependencyGroup(f);
      return g !== null && docGroupIds.has(g);
    });
    const documentFields = [...docFields].sort((a, b) => {
      const ia = docOrder.indexOf(a.field);
      const ib = docOrder.indexOf(b.field);
      if (ia === -1 && ib === -1)
        return a.field.localeCompare(b.field);
      if (ia === -1)
        return 1;
      if (ib === -1)
        return -1;
      return ia - ib;
    });
    const dob = documentFields.find((d) => d.field === "dateOfBirth" && d.requiredWhen?.in?.length);
    const dobWhenValues = dob?.requiredWhen?.in?.join(", ") ?? null;
    if (nameFields.length === 0 || documentFields.length === 0)
      return null;
    return { nameFields, documentFields, dobWhenValues };
  }
  buildXorGroupMetadata(deps) {
    const grouped = /* @__PURE__ */ new Map();
    for (const d of deps) {
      const g = this.normalizeDependencyGroup(d);
      if (g === null)
        continue;
      if (!grouped.has(g))
        grouped.set(g, []);
      grouped.get(g).push(d);
    }
    if (grouped.size < 2)
      return null;
    const docGroupIds = /* @__PURE__ */ new Set();
    const nameGroupIds = /* @__PURE__ */ new Set();
    for (const [gid, list] of grouped) {
      if (list.some((x) => x.field === "documentType" || x.field === "documentNumber")) {
        docGroupIds.add(gid);
      }
      if (list.some((x) => x.field === "fullName")) {
        nameGroupIds.add(gid);
      }
    }
    if (docGroupIds.size === 0 || nameGroupIds.size === 0)
      return null;
    return { docGroupIds, nameGroupIds };
  }
  isDocumentSearchModeActive(row, deps, docGroupIds) {
    for (const d of deps) {
      const g = this.normalizeDependencyGroup(d);
      if (g === null || !docGroupIds.has(g))
        continue;
      if (d.field !== "documentType" && d.field !== "documentNumber")
        continue;
      if (!this.isEffectivelyEmptyForMode(this.getRowCellRaw(row, d.field)))
        return true;
    }
    return false;
  }
  isFullNameModeActive(row, deps, nameGroupIds) {
    for (const d of deps) {
      const g = this.normalizeDependencyGroup(d);
      if (g === null || !nameGroupIds.has(g))
        continue;
      if (d.field !== "fullName")
        continue;
      if (!this.isEffectivelyEmptyForMode(this.getRowCellRaw(row, d.field)))
        return true;
    }
    return false;
  }
  requiredWhenPredicateMatches(row, when) {
    if (!when?.field || !when.in?.length)
      return false;
    const v = this.getRowCellRaw(row, when.field);
    if (this.isEffectivelyEmptyForMode(v))
      return false;
    const norm = String(v).trim().toLowerCase();
    return when.in.some((x) => String(x).trim().toLowerCase() === norm);
  }
  getRowCellRaw(row, field) {
    const k = this.findColumnKey(row, field);
    return k ? row[k] : void 0;
  }
  appendDocumentTypeNumberPairErrorsForDeps(row, rowIndex, deps, docGroupIds, errors) {
    const inDocGroup = (d) => {
      const g = this.normalizeDependencyGroup(d);
      if (docGroupIds) {
        return g !== null && docGroupIds.has(g);
      }
      return true;
    };
    const hasType = deps.some((d) => d.field === "documentType" && inDocGroup(d));
    const hasNum = deps.some((d) => d.field === "documentNumber" && inDocGroup(d));
    if (!hasType || !hasNum)
      return;
    const numKey = this.findColumnKey(row, _CreateBatchComponent.DOCUMENT_NUMBER_FIELD);
    const typeKey = this.findColumnKey(row, _CreateBatchComponent.DOCUMENT_TYPE_FIELD);
    const numRaw = numKey ? row[numKey] : void 0;
    const typeRaw = typeKey ? row[typeKey] : void 0;
    const numEmpty = this.isEffectivelyEmptyForMode(numRaw);
    const typeEmpty = this.isEffectivelyEmptyForMode(typeRaw);
    if (numEmpty === typeEmpty)
      return;
    const hasMissingError = (column) => errors.some((e) => e.rowIndex === rowIndex && e.column === column && e.type === "missing");
    if (!numEmpty && typeEmpty) {
      if (!hasMissingError(_CreateBatchComponent.DOCUMENT_TYPE_FIELD)) {
        errors.push({
          rowIndex,
          column: _CreateBatchComponent.DOCUMENT_TYPE_FIELD,
          type: "missing",
          message: this._transloco.translate("createBatch.pairDocumentTypeRequiredWhenNumber")
        });
      }
    } else if (numEmpty && !typeEmpty) {
      if (!hasMissingError(_CreateBatchComponent.DOCUMENT_NUMBER_FIELD)) {
        errors.push({
          rowIndex,
          column: _CreateBatchComponent.DOCUMENT_NUMBER_FIELD,
          type: "missing",
          message: this._transloco.translate("createBatch.pairDocumentNumberRequiredWhenType")
        });
      }
    }
  }
  /** Find the actual key in the row object (case-insensitive match) */
  findColumnKey(row, fieldName) {
    const lowerField = fieldName.toLowerCase();
    const keys = Object.keys(row);
    const match = keys.find((k) => k.toLowerCase() === lowerField);
    return match || null;
  }
  /** Check if a value is empty */
  isEmptyValue(value) {
    if (value === null || value === void 0)
      return true;
    if (typeof value === "string" && value.trim() === "")
      return true;
    return false;
  }
  static {
    this.DOCUMENT_NUMBER_FIELD = "documentNumber";
  }
  static {
    this.DOCUMENT_TYPE_FIELD = "documentType";
  }
  static {
    this.PAIR_VALUE_PLACEHOLDERS = /* @__PURE__ */ new Set(["-", "n/a", "na"]);
  }
  /**
   * True when the value is empty or a common spreadsheet placeholder (-, n/a).
   * Used for dependency-group modes and paired documentNumber + documentType validation.
   */
  isEffectivelyEmptyForMode(value) {
    if (value === null || value === void 0)
      return true;
    const normalized = String(value).trim();
    if (!normalized)
      return true;
    return _CreateBatchComponent.PAIR_VALUE_PLACEHOLDERS.has(normalized.toLowerCase());
  }
  /** `requiredWhen` predicate present — show as conditional in expected-field cards (unless also globally required). */
  fieldHasConditionalRule(field) {
    const w = field.requiredWhen;
    return Boolean(w?.field && Array.isArray(w.in) && w.in.length > 0);
  }
  /** Get cell error for template binding */
  getCellError(rowIndex, column) {
    const key = `${rowIndex}-${column.toLowerCase()}`;
    let error = this.cellErrors().get(key);
    if (error)
      return error;
    const errors = this.cellErrors();
    for (const [k, v] of errors) {
      const [idx, col] = k.split("-");
      if (parseInt(idx) === rowIndex && col.toLowerCase() === column.toLowerCase()) {
        return v;
      }
    }
    return null;
  }
  /** Check if a row has any errors */
  rowHasErrors(rowIndex) {
    const result = this.validationResult();
    if (!result)
      return false;
    return result.errorsByRow.has(rowIndex);
  }
  /** Get all errors for a specific row */
  getRowErrors(rowIndex) {
    const result = this.validationResult();
    if (!result)
      return [];
    return result.errorsByRow.get(rowIndex) || [];
  }
  removeFile() {
    this.selectedFile.set(null);
    this.selectedFiles.set([]);
    this.parsedRows.set([]);
    this.previewColumns.set([]);
    this.parseError.set(null);
    this.csvParseWarnings.set([]);
    this.validationResult.set(null);
    this.missingRequiredColumnsFields.set(null);
  }
  submit() {
    if (!this.hasValidData() || !this.configId())
      return;
    this.isSubmitting.set(true);
    const rows = this.parsedRows().map((r) => stripClientHiddenRowFields(r));
    if (this.isAppendMode() && this.batchId()) {
      this._smartBatchService.appendSmartBatchRows(this.batchId(), rows).subscribe({
        next: () => {
          this._router.navigate(["/smart-batch", this.configId(), "batch", this.batchId()]);
        },
        error: (err) => {
          console.error("Failed to append batch rows:", err);
          this.isSubmitting.set(false);
        }
      });
      return;
    }
    const payload = {
      batchConfiguration: this.configId(),
      name: this.batchForm.value.name,
      rows
    };
    this._smartBatchService.createSmartBatch(payload).subscribe({
      next: (res) => {
        const batchId = res.data._id;
        if (batchId) {
          this._router.navigate(["/smart-batch", this.configId(), "batch", batchId]);
          return;
        }
        this._router.navigate(["/smart-batch", this.configId()]);
      },
      error: (err) => {
        console.error("Failed to create batch:", err);
        this.isSubmitting.set(false);
      }
    });
  }
  goBack() {
    if (this.isAppendMode() && this.batchId()) {
      this._router.navigate(["/smart-batch", this.configId(), "batch", this.batchId()]);
      return;
    }
    if (this._route.snapshot.queryParamMap.get("from") === "guide") {
      this._router.navigate(["/smart-batch"]);
      return;
    }
    this._router.navigate(["/smart-batch", this.configId()]);
  }
  formatFileSize(bytes) {
    if (bytes === 0)
      return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  }
  static {
    this.\u0275fac = function CreateBatchComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CreateBatchComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreateBatchComponent, selectors: [["create-batch"]], decls: 37, vars: 19, consts: [["expectedFieldCard", ""], ["flatLayout", ""], ["nonEmptyFlat", ""], [1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white/95", "px-5", "py-4", "backdrop-blur-sm", "dark:border-zinc-800", "dark:bg-zinc-950/95", "md:px-8"], [1, "flex", "w-full", "flex-col", "gap-4"], [1, "flex", "flex-wrap", "items-center", "text-xs", "font-medium", "leading-none", "text-stone-500", "dark:text-stone-400"], ["routerLink", "/chat", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], ["svgIcon", "heroicons_solid:chevron-right", 1, "icon-size-4", "mx-2", "text-stone-400"], ["routerLink", "/smart-batch/workspace", 1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300"], [4, "ngIf"], [1, "cursor-default", "text-stone-600", "dark:text-stone-300"], [1, "flex", "min-w-0", "flex-1", "flex-col", "gap-5"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-start", "gap-3"], ["type", "button", 1, "sb-back-btn", 3, "click"], [1, "min-w-0"], [1, "text-2xl", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white", "md:text-3xl"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], ["mat-icon-button", "", "type", "button", 1, "shrink-0", "!text-stone-600", "dark:!text-stone-300", 3, "click", "matTooltip"], [1, "flex", "flex-auto", "flex-col", "px-5", "py-8", "md:px-8", "md:py-10"], [1, "mx-auto", "w-full", "max-w-5xl", "flex", "min-h-0", "flex-1", "flex-col", "gap-6"], ["class", "flex flex-1 flex-col items-center justify-center py-20", 4, "ngIf"], [1, "cursor-pointer", "text-stone-700", "underline-offset-4", "hover:underline", "dark:text-stone-300", 3, "routerLink"], [1, "flex", "flex-1", "flex-col", "items-center", "justify-center", "py-20"], ["diameter", "40"], [1, "mt-4", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "cursor-pointer", "items-center", "justify-between", "border-b", "border-stone-200/90", "bg-stone-50/80", "px-6", "py-4", "dark:border-gray-800", "dark:bg-gray-800/40", 3, "click"], [1, "flex", "items-center", "gap-3"], [1, "flex", "h-10", "w-10", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-stone-100", "dark:bg-gray-800"], [1, "text-stone-600", "dark:text-stone-400"], [1, "text-lg", "font-semibold", "text-stone-900", "dark:text-white"], [1, "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "text-stone-400", "transition-transform"], ["class", "space-y-6 p-6", 4, "ngIf"], [1, "rounded-2xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-6", "shadow-xs", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], ["class", "rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900", 4, "ngIf"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-6", "shadow-sm", "dark:border-gray-800", "dark:bg-gray-900"], [1, "mb-4", "flex", "items-center", "justify-between"], ["mat-stroked-button", "", "color", "primary", "class", "!text-sm rounded-xl", 3, "click", 4, "ngIf"], ["class", "cursor-pointer rounded-xl border-2 border-dashed border-stone-300 p-12 text-center transition-all hover:border-stone-400 hover:bg-stone-50 dark:border-gray-600 dark:hover:bg-gray-800/50", 3, "ngClass", "dragover", "dragleave", "drop", 4, "ngIf"], ["class", "space-y-4", 4, "ngIf"], ["class", "rounded-2xl border bg-white p-6 shadow-sm dark:bg-gray-900", 3, "ngClass", 4, "ngIf"], ["class", "rounded-2xl border border-stone-200/90 bg-stone-900 px-6 py-6 text-white shadow-sm dark:border-gray-700 dark:bg-stone-950", 4, "ngIf"], [1, "flex", "items-center", "justify-between", "gap-3", "border-t", "border-stone-200", "pt-8", "dark:border-gray-800"], ["mat-stroked-button", "", "type", "button", 1, "rounded-xl", 3, "click"], [3, "matTooltip"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "min-w-32", "rounded-xl", 3, "click", "disabled"], ["diameter", "18", "class", "mr-2 inline-block", 4, "ngIf"], ["class", "mr-1 !h-4 !w-4", 4, "ngIf"], [1, "space-y-6", "p-6"], [1, "flex", "items-start", "gap-4", "rounded-xl", "border", "border-stone-200", "bg-stone-50/80", "p-4", "dark:border-gray-700", "dark:bg-gray-800/40"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-stone-200/80", "dark:bg-gray-700"], [1, "icon-size-5", "text-stone-600", "dark:text-stone-300"], [1, "flex-1"], [1, "mb-1", "font-medium", "text-stone-900", "dark:text-white"], [1, "mb-3", "text-sm", "text-stone-600", "dark:text-stone-400"], ["mat-flat-button", "", "color", "primary", 1, "rounded-xl", 3, "click"], [1, "mr-2", "!h-4", "!w-4"], ["class", "py-8 text-center text-stone-500 dark:text-stone-400", 4, "ngIf"], [1, "flex", "items-start", "gap-3", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-4", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "shrink-0", "text-indigo-600", "dark:text-indigo-400"], [1, "text-sm", "text-indigo-950", "dark:text-indigo-100"], [1, "flex", "items-start", "gap-3", "rounded-xl", "border", "bg-white", "p-3", "dark:bg-zinc-900/80", 3, "ngClass"], [1, "flex", "h-6", "w-6", "shrink-0", "items-center", "justify-center", "rounded-full", "text-xs", "font-bold", 3, "ngClass"], ["class", "icon-size-4", 4, "ngIf"], [1, "min-w-0", "flex-1"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded", "bg-zinc-100", "px-1.5", "py-0.5", "text-sm", "font-medium", "text-zinc-900", "dark:bg-zinc-800", "dark:text-white"], ["class", "text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400", 4, "ngIf"], ["class", "text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300", 4, "ngIf"], ["class", "text-[10px] font-medium uppercase text-zinc-400", 4, "ngIf"], ["class", "text-[10px] font-medium uppercase text-indigo-600 dark:text-indigo-400", 4, "ngIf"], ["class", "mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["class", "mt-1.5 text-xs leading-relaxed text-blue-800 dark:text-blue-200", 4, "ngIf"], ["class", "mt-2 flex flex-wrap gap-1", 4, "ngIf"], [1, "icon-size-4"], [1, "text-[10px]", "font-bold", "uppercase", "text-rose-600", "dark:text-rose-400"], [1, "text-[10px]", "font-bold", "uppercase", "text-blue-700", "dark:text-blue-300"], [1, "text-[10px]", "font-medium", "uppercase", "text-zinc-400"], [1, "text-[10px]", "font-medium", "uppercase", "text-indigo-600", "dark:text-indigo-400"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-1.5", "text-xs", "leading-relaxed", "text-blue-800", "dark:text-blue-200"], [1, "mt-2", "flex", "flex-wrap", "gap-1"], ["class", "rounded border border-indigo-200/80 bg-indigo-50/70 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-300", 4, "ngFor", "ngForOf"], [1, "rounded", "border", "border-indigo-200/80", "bg-indigo-50/70", "px-1.5", "py-0.5", "text-[10px]", "font-medium", "text-indigo-700", "dark:border-indigo-800/60", "dark:bg-indigo-950/40", "dark:text-indigo-300"], [1, "mb-3", "text-sm", "font-semibold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"], [1, "mb-4", "text-sm", "leading-relaxed", "text-stone-600", "dark:text-stone-400"], [1, "space-y-4"], ["class", "rounded-2xl border border-stone-200/90 bg-white p-4 dark:border-gray-700 dark:bg-gray-800/40", 4, "ngFor", "ngForOf"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-4", "dark:border-gray-700", "dark:bg-gray-800/40"], [1, "mb-4", "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded-md", "bg-stone-200", "px-2", "py-0.5", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-stone-700", "dark:bg-gray-700", "dark:text-stone-200"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], ["class", "rounded bg-stone-100 px-1.5 py-0.5 text-xs font-medium text-stone-600 dark:bg-gray-700 dark:text-stone-300", 4, "ngIf"], [4, "ngIf", "ngIfElse"], [1, "rounded", "bg-stone-100", "px-1.5", "py-0.5", "text-xs", "font-medium", "text-stone-600", "dark:bg-gray-700", "dark:text-stone-300"], [1, "mb-3", "flex", "items-start", "gap-2", "rounded-xl", "border", "border-indigo-200", "bg-indigo-50/80", "p-3", "dark:border-indigo-800/50", "dark:bg-indigo-950/30"], [1, "icon-size-4", "shrink-0", "text-indigo-600", "dark:text-indigo-300"], [1, "text-xs", "leading-relaxed", "text-indigo-900", "dark:text-indigo-100"], [1, "grid", "grid-cols-1", "gap-4", "lg:grid-cols-2"], [1, "rounded-xl", "border", "border-stone-200/90", "bg-stone-50/50", "p-4", "dark:border-gray-700", "dark:bg-gray-900/40"], [1, "mb-3", "text-xs", "font-bold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [4, "ngFor", "ngForOf"], ["class", "mb-3 text-xs leading-relaxed text-stone-600 dark:text-stone-400", 4, "ngIf"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "mb-3", "text-xs", "leading-relaxed", "text-stone-600", "dark:text-stone-400"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mb-2", "text-xs", "font-bold", "uppercase", "tracking-wider", "text-emerald-700", "dark:text-emerald-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2", "lg:grid-cols-3"], ["class", "flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/20", 4, "ngFor", "ngForOf"], [1, "flex", "items-start", "gap-2.5", "rounded-xl", "border", "border-emerald-200/80", "bg-emerald-50/70", "p-3", "dark:border-emerald-900/50", "dark:bg-emerald-950/20"], [1, "!h-4", "!w-4", "shrink-0", "text-emerald-600", "dark:text-emerald-400"], [1, "rounded", "bg-white/80", "px-1.5", "py-0.5", "text-xs", "font-medium", "text-emerald-950", "dark:bg-gray-900", "dark:text-emerald-200"], [1, "mt-1", "text-xs", "text-emerald-800", "dark:text-emerald-300"], [1, "mb-2", "text-xs", "font-bold", "uppercase", "tracking-wider", "text-stone-700", "dark:text-stone-300"], [1, "py-8", "text-center", "text-stone-500", "dark:text-stone-400"], [1, "icon-size-12", "mb-2", "opacity-50"], [1, "flex", "items-start", "gap-3"], [1, "mt-0.5", "text-indigo-600", "dark:text-indigo-300"], [1, "text-lg", "font-semibold", "text-indigo-950", "dark:text-indigo-100"], [1, "mt-1", "text-sm", "tabular-nums", "text-indigo-800", "dark:text-indigo-200/80"], [1, "mt-3", "rounded-xl", "border", "border-rose-200/90", "bg-rose-50/80", "px-3", "py-2", "text-sm", "text-rose-900", "dark:border-rose-900/60", "dark:bg-rose-950/30", "dark:text-rose-200"], [1, "mb-4", "text-lg", "font-semibold", "text-stone-900", "dark:text-white"], ["appearance", "outline", 1, "w-full"], ["matInput", "", 3, "formControl", "placeholder"], ["mat-stroked-button", "", "color", "primary", 1, "!text-sm", "rounded-xl", 3, "click"], [1, "mr-1", "icon-size-5"], [1, "cursor-pointer", "rounded-xl", "border-2", "border-dashed", "border-stone-300", "p-12", "text-center", "transition-all", "hover:border-stone-400", "hover:bg-stone-50", "dark:border-gray-600", "dark:hover:bg-gray-800/50", 3, "dragover", "dragleave", "drop", "ngClass"], ["type", "file", "id", "fileInput", "multiple", "", 1, "hidden", 3, "change", "accept"], ["for", "fileInput", 1, "cursor-pointer"], [1, "mx-auto", "mb-4", "flex", "h-16", "w-16", "items-center", "justify-center", "rounded-full", "bg-stone-100", "dark:bg-gray-800"], [1, "icon-size-8", "text-stone-400"], [1, "mb-1", "text-lg", "font-medium", "text-stone-900", "dark:text-white"], [1, "rounded-xl", "border", "border-stone-200/90", "bg-stone-50", "p-4", "dark:border-gray-700", "dark:bg-gray-800/50"], [1, "flex", "items-start", "gap-4"], [1, "flex", "h-12", "w-12", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-stone-100", "dark:bg-gray-800"], [1, "font-medium", "text-stone-900", "dark:text-white"], [1, "mt-2", "space-y-1"], ["class", "flex flex-wrap items-center gap-x-2 text-sm text-stone-500 dark:text-stone-400", 4, "ngFor", "ngForOf"], ["mat-icon-button", "", 1, "!text-stone-600", "dark:!text-stone-300", 3, "click", "matTooltip"], ["class", "flex items-start gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-4 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900", 4, "ngIf"], ["class", "flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/25", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-x-2", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "flex", "items-start", "gap-3", "rounded-xl", "border", "border-red-200", "bg-red-50/90", "p-4", "dark:border-red-900/50", "dark:bg-red-950/30"], [1, "shrink-0", "text-red-600", "dark:text-red-400"], ["class", "font-medium text-red-800 dark:text-red-200", 4, "ngIf"], ["mat-button", "", "color", "primary", 1, "!-ml-4", "!mt-2", "rounded-xl", 3, "click"], [1, "mr-1", "!h-4", "!w-4"], [1, "font-medium", "text-red-800", "dark:text-red-200"], [1, "list-disc", "space-y-1", "pl-4", "text-sm", "text-indigo-950", "dark:text-indigo-100"], [1, "text-sm", "font-medium", "text-indigo-950", "dark:text-indigo-100"], [1, "mt-2", "list-disc", "space-y-1", "pl-4", "text-sm", "text-indigo-900/90", "dark:text-indigo-200"], [1, "flex", "items-center", "gap-3", "rounded-xl", "border", "border-emerald-200", "bg-emerald-50/90", "p-4", "dark:border-emerald-900/40", "dark:bg-emerald-950/25"], [1, "text-emerald-600", "dark:text-emerald-400"], [1, "font-medium", "text-emerald-900", "dark:text-emerald-100"], [1, "text-sm", "text-emerald-700", "dark:text-emerald-300/90"], [1, "rounded-2xl", "border", "bg-white", "p-6", "shadow-sm", "dark:bg-gray-900", 3, "ngClass"], ["class", "inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-950/50 dark:text-red-300", 4, "ngIf"], ["class", "mb-4 flex flex-wrap items-center gap-4 rounded-xl border border-red-200/90 bg-red-50/80 p-3 dark:border-red-900/40 dark:bg-red-950/20", 4, "ngIf"], ["tabindex", "0", "role", "region", 1, "overflow-x-auto", "rounded-xl", "border", "border-zinc-200/90", "dark:border-zinc-800"], [1, "w-full", "text-sm"], [1, "bg-zinc-50", "dark:bg-zinc-800/70"], ["scope", "col", 1, "w-10", "px-2", "py-2", "text-left", "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["scope", "col", "class", "whitespace-nowrap px-4 py-2 text-left text-xs font-medium text-zinc-600 dark:text-zinc-300", 4, "ngFor", "ngForOf"], ["class", "border-t border-zinc-100 dark:border-zinc-800", 3, "ngClass", 4, "ngFor", "ngForOf"], ["class", "mt-4 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3 text-sm text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-red-100", "px-2", "py-0.5", "text-xs", "font-medium", "text-red-800", "dark:bg-red-950/50", "dark:text-red-300"], [1, "icon-size-3"], [1, "mb-4", "flex", "flex-wrap", "items-center", "gap-4", "rounded-xl", "border", "border-red-200/90", "bg-red-50/80", "p-3", "dark:border-red-900/40", "dark:bg-red-950/20"], [1, "text-sm", "font-medium", "text-red-800", "dark:text-red-200"], [1, "icon-size-4", "mr-1", "align-middle"], [1, "flex", "items-center", "gap-4", "text-xs"], ["class", "flex items-center gap-1.5 text-rose-800 dark:text-rose-200", 4, "ngIf"], [1, "flex", "items-center", "gap-1.5", "text-rose-800", "dark:text-rose-200"], [1, "h-3", "w-3", "rounded-sm", "bg-blue-500"], [1, "h-3", "w-3", "rounded-sm", "bg-rose-500"], [1, "h-3", "w-3", "rounded-sm", "bg-indigo-600"], ["scope", "col", 1, "whitespace-nowrap", "px-4", "py-2", "text-left", "text-xs", "font-medium", "text-zinc-600", "dark:text-zinc-300"], [1, "border-t", "border-zinc-100", "dark:border-zinc-800", 3, "ngClass"], [1, "px-2", "py-2", "font-mono", "text-xs", "tabular-nums", "text-zinc-400"], [1, "flex", "items-center", "gap-1"], ["class", "icon-size-4 text-rose-500", 3, "matTooltip", 4, "ngIf"], ["class", "max-w-xs truncate px-4 py-2 whitespace-nowrap", 3, "ngClass", "matTooltip", "matTooltipDisabled", 4, "ngFor", "ngForOf"], [1, "icon-size-4", "text-rose-500", 3, "matTooltip"], [1, "max-w-xs", "truncate", "px-4", "py-2", "whitespace-nowrap", 3, "ngClass", "matTooltip", "matTooltipDisabled"], ["class", "icon-size-4 shrink-0", 3, "ngClass", 4, "ngIf"], [1, "icon-size-4", "shrink-0", 3, "ngClass"], [1, "mt-4", "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-3", "text-sm", "text-indigo-950", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900", "dark:text-indigo-100"], [1, "icon-size-4", "mr-1", "align-middle", "text-indigo-600", "dark:text-indigo-400"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-stone-900", "px-6", "py-6", "text-white", "shadow-sm", "dark:border-gray-700", "dark:bg-stone-950"], [1, "flex", "items-center", "justify-between", "gap-4"], [1, "text-sm", "text-stone-400"], [1, "text-3xl", "font-bold", "tracking-tight"], [1, "text-right"], [1, "text-lg", "text-stone-200"], ["diameter", "18", 1, "mr-2", "inline-block"]], template: function CreateBatchComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "header", 4)(2, "div", 5)(3, "div", 6)(4, "a", 7);
        \u0275\u0275text(5, " Verifik ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(6, "mat-icon", 8);
        \u0275\u0275elementStart(7, "a", 9);
        \u0275\u0275text(8);
        \u0275\u0275pipe(9, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275template(10, CreateBatchComponent_ng_container_10_Template, 4, 4, "ng-container", 10);
        \u0275\u0275element(11, "mat-icon", 8);
        \u0275\u0275elementStart(12, "span", 11);
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 12)(16, "div", 13)(17, "div", 14)(18, "button", 15);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275listener("click", function CreateBatchComponent_Template_button_click_18_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementStart(20, "mat-icon");
        \u0275\u0275text(21, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 16)(23, "h1", 17);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "p", 18);
        \u0275\u0275template(27, CreateBatchComponent_Conditional_27_Template, 2, 6)(28, CreateBatchComponent_Conditional_28_Template, 2, 6);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(29, "button", 19);
        \u0275\u0275pipe(30, "transloco");
        \u0275\u0275listener("click", function CreateBatchComponent_Template_button_click_29_listener() {
          return ctx.openTutorial();
        });
        \u0275\u0275elementStart(31, "mat-icon");
        \u0275\u0275text(32, "help_outline");
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(33, "main", 20)(34, "div", 21);
        \u0275\u0275template(35, CreateBatchComponent_div_35_Template, 5, 3, "div", 22)(36, CreateBatchComponent_ng_container_36_Template, 39, 33, "ng-container", 10);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 9, "smartBatchLanding.title"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.configId());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 11, ctx.isAppendMode() ? "createBatch.addInputsToBatch" : "createBatch.createNewBatch"));
        \u0275\u0275advance(5);
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(19, 13, "createBatch.cancel"));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 15, ctx.isAppendMode() ? "createBatch.addInputsToBatch" : "createBatch.createNewBatch"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.isAppendMode() ? 27 : 28);
        \u0275\u0275advance(2);
        \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(30, 17, "createBatch.showTutorial"));
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", ctx.isLoading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isLoading());
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      NgForOf,
      NgIf,
      NgTemplateOutlet,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      ReactiveFormsModule,
      FormControlDirective,
      RouterModule,
      RouterLink,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatInputModule,
      MatInput,
      MatFormField,
      MatLabel,
      MatHint,
      MatFormFieldModule,
      MatProgressBarModule,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatTableModule,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoPipe
    ], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CreateBatchComponent, [{
    type: Component,
    args: [{ selector: "create-batch", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      RouterModule,
      MatButtonModule,
      MatDialogModule,
      MatIconModule,
      MatInputModule,
      MatFormFieldModule,
      MatProgressBarModule,
      MatProgressSpinnerModule,
      MatTableModule,
      MatTooltipModule,
      TranslocoModule
    ], encapsulation: ViewEncapsulation.None, template: `<div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">\r
    <header\r
        class="border-b border-zinc-200/80 bg-white/95 px-5 py-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95 md:px-8"\r
    >\r
        <div class="flex w-full flex-col gap-4">\r
            <div\r
                class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-500 dark:text-stone-400"\r
            >\r
                <a\r
                    routerLink="/chat"\r
                    class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"\r
                >\r
                    Verifik\r
                </a>\r
                <mat-icon\r
                    class="icon-size-4 mx-2 text-stone-400"\r
                    svgIcon="heroicons_solid:chevron-right"\r
                ></mat-icon>\r
                <a\r
                    routerLink="/smart-batch/workspace"\r
                    class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"\r
                >\r
                    {{ 'smartBatchLanding.title' | transloco }}\r
                </a>\r
                <ng-container *ngIf="configId()">\r
                    <mat-icon\r
                        class="icon-size-4 mx-2 text-stone-400"\r
                        svgIcon="heroicons_solid:chevron-right"\r
                    ></mat-icon>\r
                    <a\r
                        [routerLink]="['/smart-batch', configId()]"\r
                        class="cursor-pointer text-stone-700 underline-offset-4 hover:underline dark:text-stone-300"\r
                    >\r
                        {{ configuration()?.name || configId() }}\r
                    </a>\r
                </ng-container>\r
                <mat-icon\r
                    class="icon-size-4 mx-2 text-stone-400"\r
                    svgIcon="heroicons_solid:chevron-right"\r
                ></mat-icon>\r
                <span class="cursor-default text-stone-600 dark:text-stone-300">{{\r
                    (isAppendMode() ? 'createBatch.addInputsToBatch' : 'createBatch.createNewBatch')\r
                        | transloco\r
                }}</span>\r
            </div>\r
\r
            <div class="flex min-w-0 flex-1 flex-col gap-5">\r
            <div class="flex flex-wrap items-start justify-between gap-3">\r
                <div class="flex min-w-0 items-start gap-3">\r
                    <button\r
                        type="button"\r
                        (click)="goBack()"\r
                        class="sb-back-btn"\r
                        [attr.aria-label]="'createBatch.cancel' | transloco"\r
                    >\r
                        <mat-icon>arrow_back</mat-icon>\r
                    </button>\r
                    <div class="min-w-0">\r
                        <h1\r
                            class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-3xl"\r
                        >\r
                            {{\r
                                (isAppendMode()\r
                                    ? 'createBatch.addInputsToBatch'\r
                                    : 'createBatch.createNewBatch'\r
                                ) | transloco\r
                            }}\r
                        </h1>\r
                        <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">\r
                            @if (isAppendMode()) {\r
                                {{\r
                                    'createBatch.appendDataWith'\r
                                        | transloco: { name: existingBatch()?.name || '' }\r
                                }}\r
                            } @else {\r
                                {{\r
                                    'createBatch.uploadDataWith'\r
                                        | transloco: { name: configuration()?.name || '' }\r
                                }}\r
                            }\r
                        </p>\r
                    </div>\r
                </div>\r
                <button\r
                    mat-icon-button\r
                    type="button"\r
                    (click)="openTutorial()"\r
                    [matTooltip]="'createBatch.showTutorial' | transloco"\r
                    class="shrink-0 !text-stone-600 dark:!text-stone-300"\r
                >\r
                    <mat-icon>help_outline</mat-icon>\r
                </button>\r
            </div>\r
            </div>\r
        </div>\r
    </header>\r
\r
    <main class="flex flex-auto flex-col px-5 py-8 md:px-8 md:py-10">\r
        <div class="mx-auto w-full max-w-5xl flex min-h-0 flex-1 flex-col gap-6">\r
            <div *ngIf="isLoading()" class="flex flex-1 flex-col items-center justify-center py-20">\r
                <mat-spinner diameter="40"></mat-spinner>\r
                <p class="mt-4 text-sm text-stone-500 dark:text-stone-400">\r
                    {{ 'createBatch.loadingConfiguration' | transloco }}\r
                </p>\r
            </div>\r
\r
            <ng-container *ngIf="!isLoading()">\r
                <!-- Required Fields Instructions Panel -->\r
                <div\r
                    class="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"\r
                >\r
                    <div\r
                        class="flex cursor-pointer items-center justify-between border-b border-stone-200/90 bg-stone-50/80 px-6 py-4 dark:border-gray-800 dark:bg-gray-800/40"\r
                        (click)="toggleRequiredFieldsPanel()"\r
                    >\r
                        <div class="flex items-center gap-3">\r
                            <div\r
                                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 dark:bg-gray-800"\r
                            >\r
                                <mat-icon class="text-stone-600 dark:text-stone-400">info</mat-icon>\r
                            </div>\r
                            <div>\r
                                <h2 class="text-lg font-semibold text-stone-900 dark:text-white">\r
                                    {{ 'createBatch.csvFileRequirements' | transloco }}\r
                                </h2>\r
                                <p class="text-sm text-stone-500 dark:text-stone-400">\r
                                    {{\r
                                        'createBatch.fieldCountsSummary'\r
                                            | transloco\r
                                                : {\r
                                                      required: requiredFieldCount(),\r
                                                      optional: optionalFieldCount(),\r
                                                  }\r
                                    }}\r
                                </p>\r
                            </div>\r
                        </div>\r
                        <mat-icon\r
                            class="text-stone-400 transition-transform"\r
                            [class.rotate-180]="showRequiredFieldsPanel()"\r
                        >\r
                            expand_more\r
                        </mat-icon>\r
                    </div>\r
\r
                    <div *ngIf="showRequiredFieldsPanel()" class="space-y-6 p-6">\r
                        <div\r
                            class="flex items-start gap-4 rounded-xl border border-stone-200 bg-stone-50/80 p-4 dark:border-gray-700 dark:bg-gray-800/40"\r
                        >\r
                            <div\r
                                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-200/80 dark:bg-gray-700"\r
                            >\r
                                <mat-icon class="icon-size-5 text-stone-600 dark:text-stone-300"\r
                                    >rocket_launch</mat-icon\r
                                >\r
                            </div>\r
                            <div class="flex-1">\r
                                <h4 class="mb-1 font-medium text-stone-900 dark:text-white">\r
                                    {{ 'createBatch.quickStart' | transloco }}\r
                                </h4>\r
                                <p class="mb-3 text-sm text-stone-600 dark:text-stone-400">\r
                                    {{ 'createBatch.quickStartDesc' | transloco }}\r
                                </p>\r
                                <button\r
                                    mat-flat-button\r
                                    color="primary"\r
                                    (click)="downloadTemplate(); $event.stopPropagation()"\r
                                    class="rounded-xl"\r
                                >\r
                                    <mat-icon class="mr-2 !h-4 !w-4">download</mat-icon>\r
                                    {{ 'createBatch.downloadCsvTemplate' | transloco }}\r
                                </button>\r
                            </div>\r
                        </div>\r
\r
                        <!-- Expected field cards: shared template (flat grid or XOR grouped layout) -->\r
                        <ng-template #expectedFieldCard let-field="field">\r
                            <div\r
                                class="flex items-start gap-3 rounded-xl border bg-white p-3 dark:bg-zinc-900/80"\r
                                [ngClass]="\r
                                    field.required\r
                                        ? 'border-rose-200/90 dark:border-rose-900/60'\r
                                        : fieldHasConditionalRule(field)\r
                                          ? 'border-blue-200/90 dark:border-blue-900/60'\r
                                          : 'border-zinc-200 dark:border-zinc-800'\r
                                "\r
                            >\r
                                <div\r
                                    class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"\r
                                    [ngClass]="\r
                                        field.required\r
                                            ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400'\r
                                            : fieldHasConditionalRule(field)\r
                                              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'\r
                                              : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'\r
                                    "\r
                                >\r
                                    <mat-icon *ngIf="field.required" class="icon-size-4"\r
                                        >priority_high</mat-icon\r
                                    >\r
                                    <mat-icon\r
                                        *ngIf="!field.required && fieldHasConditionalRule(field)"\r
                                        class="icon-size-4"\r
                                        >rule_folder</mat-icon\r
                                    >\r
                                    <mat-icon\r
                                        *ngIf="!field.required && !fieldHasConditionalRule(field)"\r
                                        class="icon-size-4"\r
                                        >remove</mat-icon\r
                                    >\r
                                </div>\r
                                <div class="min-w-0 flex-1">\r
                                    <div class="flex flex-wrap items-center gap-2">\r
                                        <code\r
                                            class="rounded bg-zinc-100 px-1.5 py-0.5 text-sm font-medium text-zinc-900 dark:bg-zinc-800 dark:text-white"\r
                                            >{{ field.field }}</code\r
                                        >\r
                                        <span\r
                                            *ngIf="field.required"\r
                                            class="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400"\r
                                            >{{ 'createBatch.required' | transloco }}</span\r
                                        >\r
                                        <span\r
                                            *ngIf="\r
                                                !field.required && fieldHasConditionalRule(field)\r
                                            "\r
                                            class="text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300"\r
                                            >{{ 'createBatch.fieldConditional' | transloco }}</span\r
                                        >\r
                                        <span\r
                                            *ngIf="\r
                                                !field.required && !fieldHasConditionalRule(field)\r
                                            "\r
                                            class="text-[10px] font-medium uppercase text-zinc-400"\r
                                            >{{ 'createBatch.optional' | transloco }}</span\r
                                        >\r
                                        <span\r
                                            *ngIf="field.enumValues?.length"\r
                                            class="text-[10px] font-medium uppercase text-indigo-600 dark:text-indigo-400"\r
                                        >\r
                                            \u2022 {{ 'createBatch.options' | transloco }}\r
                                        </span>\r
                                    </div>\r
                                    <p\r
                                        *ngIf="field.description"\r
                                        class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400"\r
                                    >\r
                                        {{ field.description }}\r
                                    </p>\r
                                    <p\r
                                        *ngIf="\r
                                            fieldHasConditionalRule(field) && !field.required\r
                                        "\r
                                        class="mt-1.5 text-xs leading-relaxed text-blue-800 dark:text-blue-200"\r
                                    >\r
                                        {{\r
                                            'createBatch.fieldConditionalDetail'\r
                                                | transloco\r
                                                    : {\r
                                                          whenField:\r
                                                              field.requiredWhen?.field ?? '',\r
                                                          values:\r
                                                              (field.requiredWhen?.in || []).join(\r
                                                                  ', '\r
                                                              ),\r
                                                      }\r
                                        }}\r
                                    </p>\r
                                    <div\r
                                        *ngIf="field.enumValues?.length"\r
                                        class="mt-2 flex flex-wrap gap-1"\r
                                    >\r
                                        <span\r
                                            *ngFor="let val of field.enumValues"\r
                                            class="rounded border border-indigo-200/80 bg-indigo-50/70 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-300"\r
                                        >\r
                                            {{ val }}\r
                                        </span>\r
                                    </div>\r
                                </div>\r
                            </div>\r
                        </ng-template>\r
\r
                        <div *ngIf="endpointFieldsViews().length > 0">\r
                            <h4\r
                                class="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300"\r
                            >\r
                                {{ 'createBatch.expectedFieldsHeading' | transloco }}\r
                            </h4>\r
                            <p\r
                                class="mb-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400"\r
                            >\r
                                {{ 'createBatch.perEndpointIntro' | transloco }}\r
                            </p>\r
\r
                            <div class="space-y-4">\r
                                <div\r
                                    *ngFor="let view of endpointFieldsViews()"\r
                                    class="rounded-2xl border border-stone-200/90 bg-white p-4 dark:border-gray-700 dark:bg-gray-800/40"\r
                                >\r
                                    <div class="mb-4 flex flex-wrap items-center gap-2">\r
                                        <span\r
                                            class="rounded-md bg-stone-200 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-stone-700 dark:bg-gray-700 dark:text-stone-200"\r
                                        >\r
                                            {{\r
                                                'createBatch.endpointStepLabel'\r
                                                    | transloco: { sequence: view.sequence }\r
                                            }}\r
                                        </span>\r
                                        <h5 class="text-sm font-semibold text-stone-900 dark:text-white">\r
                                            {{ view.name }}\r
                                        </h5>\r
                                        <code\r
                                            *ngIf="view.code"\r
                                            class="rounded bg-stone-100 px-1.5 py-0.5 text-xs font-medium text-stone-600 dark:bg-gray-700 dark:text-stone-300"\r
                                            >{{ view.code }}</code\r
                                        >\r
                                    </div>\r
\r
                                    <ng-container *ngIf="view.xor as xor; else flatLayout">\r
                                        <div\r
                                            class="mb-3 flex items-start gap-2 rounded-xl border border-indigo-200 bg-indigo-50/80 p-3 dark:border-indigo-800/50 dark:bg-indigo-950/30"\r
                                        >\r
                                            <mat-icon\r
                                                class="icon-size-4 shrink-0 text-indigo-600 dark:text-indigo-300"\r
                                                >alt_route</mat-icon\r
                                            >\r
                                            <p class="text-xs leading-relaxed text-indigo-900 dark:text-indigo-100">\r
                                                {{ 'createBatch.endpointXorRule' | transloco }}\r
                                            </p>\r
                                        </div>\r
                                        <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">\r
                                            <div\r
                                                class="rounded-xl border border-stone-200/90 bg-stone-50/50 p-4 dark:border-gray-700 dark:bg-gray-900/40"\r
                                            >\r
                                                <h6\r
                                                    class="mb-3 text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"\r
                                                >\r
                                                    {{\r
                                                        'createBatch.searchModeOptionFullName'\r
                                                            | transloco\r
                                                    }}\r
                                                </h6>\r
                                                <div\r
                                                    class="grid grid-cols-1 gap-3 sm:grid-cols-2"\r
                                                >\r
                                                    <ng-container\r
                                                        *ngFor="let field of xor.nameFields"\r
                                                    >\r
                                                        <ng-container\r
                                                            *ngTemplateOutlet="\r
                                                                expectedFieldCard;\r
                                                                context: { field: field }\r
                                                            "\r
                                                        ></ng-container>\r
                                                    </ng-container>\r
                                                </div>\r
                                            </div>\r
                                            <div\r
                                                class="rounded-xl border border-stone-200/90 bg-stone-50/50 p-4 dark:border-gray-700 dark:bg-gray-900/40"\r
                                            >\r
                                                <h6\r
                                                    class="mb-3 text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"\r
                                                >\r
                                                    {{\r
                                                        'createBatch.searchModeOptionDocument'\r
                                                            | transloco\r
                                                    }}\r
                                                </h6>\r
                                                <p\r
                                                    *ngIf="xor.dobWhenValues as values"\r
                                                    class="mb-3 text-xs leading-relaxed text-stone-600 dark:text-stone-400"\r
                                                >\r
                                                    {{\r
                                                        'createBatch.dateOfBirthConditionalHint'\r
                                                            | transloco: { values: values }\r
                                                    }}\r
                                                </p>\r
                                                <div\r
                                                    class="grid grid-cols-1 gap-3 sm:grid-cols-2"\r
                                                >\r
                                                    <ng-container\r
                                                        *ngFor="let field of xor.documentFields"\r
                                                    >\r
                                                        <ng-container\r
                                                            *ngTemplateOutlet="\r
                                                                expectedFieldCard;\r
                                                                context: { field: field }\r
                                                            "\r
                                                        ></ng-container>\r
                                                    </ng-container>\r
                                                </div>\r
                                            </div>\r
                                        </div>\r
                                    </ng-container>\r
\r
                                    <ng-template #flatLayout>\r
                                        <ng-container\r
                                            *ngIf="\r
                                                view.requiredFields.length === 0 &&\r
                                                    view.conditionalFields.length === 0 &&\r
                                                    view.optionalFields.length === 0 &&\r
                                                    view.autoFilledFields.length === 0;\r
                                                else nonEmptyFlat\r
                                            "\r
                                        >\r
                                            <p class="text-xs text-stone-500 dark:text-stone-400">\r
                                                {{ 'createBatch.endpointNoFieldsRequired' | transloco }}\r
                                            </p>\r
                                        </ng-container>\r
                                        <ng-template #nonEmptyFlat>\r
                                            <div class="space-y-4">\r
                                                <div *ngIf="view.autoFilledFields.length > 0">\r
                                                    <h6\r
                                                        class="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400"\r
                                                    >\r
                                                        {{ autoFilledLabel() }}\r
                                                    </h6>\r
                                                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">\r
                                                        <div\r
                                                            *ngFor="let af of view.autoFilledFields"\r
                                                            class="flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/20"\r
                                                        >\r
                                                            <mat-icon class="!h-4 !w-4 shrink-0 text-emerald-600 dark:text-emerald-400">bolt</mat-icon>\r
                                                            <div class="min-w-0 flex-1">\r
                                                                <code class="rounded bg-white/80 px-1.5 py-0.5 text-xs font-medium text-emerald-950 dark:bg-gray-900 dark:text-emerald-200">{{ af.field }}</code>\r
                                                                <p class="mt-1 text-xs text-emerald-800 dark:text-emerald-300">\r
                                                                    {{ autoFilledBadgeText(af) }}\r
                                                                </p>\r
                                                            </div>\r
                                                        </div>\r
                                                    </div>\r
                                                </div>\r
                                                <div *ngIf="view.requiredFields.length > 0">\r
                                                    <h6\r
                                                        class="mb-2 text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"\r
                                                    >\r
                                                        {{\r
                                                            'createBatch.endpointRequiredFieldsLabel'\r
                                                                | transloco\r
                                                        }}\r
                                                    </h6>\r
                                                    <div\r
                                                        class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"\r
                                                    >\r
                                                        <ng-container\r
                                                            *ngFor="let field of view.requiredFields"\r
                                                        >\r
                                                            <ng-container\r
                                                                *ngTemplateOutlet="\r
                                                                    expectedFieldCard;\r
                                                                    context: { field: field }\r
                                                                "\r
                                                            ></ng-container>\r
                                                        </ng-container>\r
                                                    </div>\r
                                                </div>\r
                                                <div *ngIf="view.conditionalFields.length > 0">\r
                                                    <h6\r
                                                        class="mb-2 text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"\r
                                                    >\r
                                                        {{\r
                                                            'createBatch.endpointConditionalFieldsLabel'\r
                                                                | transloco\r
                                                        }}\r
                                                    </h6>\r
                                                    <div\r
                                                        class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"\r
                                                    >\r
                                                        <ng-container\r
                                                            *ngFor="\r
                                                                let field of view.conditionalFields\r
                                                            "\r
                                                        >\r
                                                            <ng-container\r
                                                                *ngTemplateOutlet="\r
                                                                    expectedFieldCard;\r
                                                                    context: { field: field }\r
                                                                "\r
                                                            ></ng-container>\r
                                                        </ng-container>\r
                                                    </div>\r
                                                </div>\r
                                                <div *ngIf="view.optionalFields.length > 0">\r
                                                    <h6\r
                                                        class="mb-2 text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300"\r
                                                    >\r
                                                        {{\r
                                                            'createBatch.endpointOptionalFieldsLabel'\r
                                                                | transloco\r
                                                        }}\r
                                                    </h6>\r
                                                    <div\r
                                                        class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"\r
                                                    >\r
                                                        <ng-container\r
                                                            *ngFor="let field of view.optionalFields"\r
                                                        >\r
                                                            <ng-container\r
                                                                *ngTemplateOutlet="\r
                                                                    expectedFieldCard;\r
                                                                    context: { field: field }\r
                                                                "\r
                                                            ></ng-container>\r
                                                        </ng-container>\r
                                                    </div>\r
                                                </div>\r
                                            </div>\r
                                        </ng-template>\r
                                    </ng-template>\r
                                </div>\r
                            </div>\r
                        </div>\r
\r
                        <div\r
                            *ngIf="endpointFieldsViews().length === 0"\r
                            class="py-8 text-center text-stone-500 dark:text-stone-400"\r
                        >\r
                            <mat-icon class="icon-size-12 mb-2 opacity-50">table_chart</mat-icon>\r
                            <p>{{ 'createBatch.noFieldsRequired' | transloco }}</p>\r
                        </div>\r
\r
                        <div\r
                            class="flex items-start gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-4 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"\r
                        >\r
                            <mat-icon class="shrink-0 text-indigo-600 dark:text-indigo-400"\r
                                >lightbulb</mat-icon\r
                            >\r
                            <div class="text-sm text-indigo-950 dark:text-indigo-100">\r
                                {{ 'createBatch.proTip' | transloco }}\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                @if (isAppendMode() && existingBatch()) {\r
                    <div\r
                        class="rounded-2xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-6 shadow-xs dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"\r
                    >\r
                        <div class="flex items-start gap-3">\r
                            <mat-icon class="mt-0.5 text-indigo-600 dark:text-indigo-300"\r
                                >playlist_add</mat-icon\r
                            >\r
                            <div class="min-w-0">\r
                                <h2 class="text-lg font-semibold text-indigo-950 dark:text-indigo-100">\r
                                    {{ existingBatch()?.name }}\r
                                </h2>\r
                                <p class="mt-1 text-sm tabular-nums text-indigo-800 dark:text-indigo-200/80">\r
                                    {{\r
                                        'createBatch.existingBatchRowCount'\r
                                            | transloco: { count: existingBatch()?.totalRows || 0 }\r
                                    }}\r
                                </p>\r
                                @if (isAppendBlocked()) {\r
                                    <p class="mt-3 rounded-xl border border-rose-200/90 bg-rose-50/80 px-3 py-2 text-sm text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">\r
                                        {{ 'createBatch.appendBlockedProcessing' | transloco }}\r
                                    </p>\r
                                }\r
                            </div>\r
                        </div>\r
                    </div>\r
                }\r
\r
                <!-- Batch Name -->\r
                <div\r
                    *ngIf="!isAppendMode()"\r
                    class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"\r
                >\r
                    <h2 class="mb-4 text-lg font-semibold text-stone-900 dark:text-white">\r
                        {{ 'createBatch.batchDetails' | transloco }}\r
                    </h2>\r
                    <mat-form-field class="w-full" appearance="outline">\r
                        <mat-label>{{ 'createBatch.batchName' | transloco }}</mat-label>\r
                        <input\r
                            matInput\r
                            [formControl]="$any(batchForm.get('name'))"\r
                            [placeholder]="'createBatch.batchNamePlaceholder' | transloco"\r
                        />\r
                        <mat-hint>{{ 'createBatch.batchNameHint' | transloco }}</mat-hint>\r
                    </mat-form-field>\r
                </div>\r
\r
                <!-- File Upload -->\r
                <div\r
                    class="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"\r
                >\r
                    <div class="mb-4 flex items-center justify-between">\r
                        <h2 class="text-lg font-semibold text-stone-900 dark:text-white">\r
                            {{ 'createBatch.uploadData' | transloco }}\r
                        </h2>\r
                        <button\r
                            *ngIf="selectedFiles().length === 0"\r
                            mat-stroked-button\r
                            color="primary"\r
                            (click)="downloadTemplate()"\r
                            class="!text-sm rounded-xl"\r
                        >\r
                            <mat-icon class="mr-1 icon-size-5">download</mat-icon>\r
                            {{ 'createBatch.template' | transloco }}\r
                        </button>\r
                    </div>\r
\r
                    <div\r
                        *ngIf="!isAppendBlocked()"\r
                        (dragover)="onDragOver($event)"\r
                        (dragleave)="onDragLeave($event)"\r
                        (drop)="onDrop($event)"\r
                        [ngClass]="{\r
                            'border-stone-500 bg-stone-50 ring-1 ring-stone-400 dark:bg-gray-800/80':\r
                                isDragging(),\r
                        }"\r
                        class="cursor-pointer rounded-xl border-2 border-dashed border-stone-300 p-12 text-center transition-all hover:border-stone-400 hover:bg-stone-50 dark:border-gray-600 dark:hover:bg-gray-800/50"\r
                    >\r
                        <input\r
                            type="file"\r
                            id="fileInput"\r
                            class="hidden"\r
                            [accept]="acceptedFormats()"\r
                            multiple\r
                            (change)="onFileSelected($event)"\r
                        />\r
                        <label for="fileInput" class="cursor-pointer">\r
                            <div\r
                                class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 dark:bg-gray-800"\r
                            >\r
                                <mat-icon class="icon-size-8 text-stone-400">cloud_upload</mat-icon>\r
                            </div>\r
                            <p class="mb-1 text-lg font-medium text-stone-900 dark:text-white">\r
                                {{ 'createBatch.dropOrClickMultiple' | transloco }}\r
                            </p>\r
                            <p class="text-sm text-stone-500 dark:text-stone-400">\r
                                {{\r
                                    'createBatch.acceptsFiles'\r
                                        | transloco\r
                                            : {\r
                                                  formats:\r
                                                      configuration()?.inputFormat?.toUpperCase() ||\r
                                                      'CSV, XLSX, JSONL',\r
                                              }\r
                                }}\r
                            </p>\r
                        </label>\r
                    </div>\r
\r
                    <div *ngIf="selectedFiles().length > 0" class="space-y-4">\r
                        <div\r
                            class="rounded-xl border border-stone-200/90 bg-stone-50 p-4 dark:border-gray-700 dark:bg-gray-800/50"\r
                        >\r
                            <div class="flex items-start gap-4">\r
                                <div\r
                                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-stone-100 dark:bg-gray-800"\r
                                >\r
                                    <mat-icon class="text-stone-600 dark:text-stone-400"\r
                                        >description</mat-icon\r
                                    >\r
                                </div>\r
                                <div class="min-w-0 flex-1">\r
                                    <p class="font-medium text-stone-900 dark:text-white">\r
                                        {{\r
                                            'createBatch.filesMergedSummary'\r
                                                | transloco\r
                                                    : {\r
                                                          count: selectedFiles().length,\r
                                                          rows: parsedRows().length,\r
                                                      }\r
                                        }}\r
                                    </p>\r
                                    <div class="mt-2 space-y-1">\r
                                        <div\r
                                            *ngFor="let file of selectedFiles()"\r
                                            class="flex flex-wrap items-center gap-x-2 text-sm text-stone-500 dark:text-stone-400"\r
                                        >\r
                                            <span class="font-medium text-stone-700 dark:text-stone-300">{{\r
                                                file.name\r
                                            }}</span>\r
                                            <span>{{ formatFileSize(file.size) }}</span>\r
                                            <span>\xB7</span>\r
                                            <span>{{\r
                                                'createBatch.fileRowsCount'\r
                                                    | transloco: { count: file.rowCount }\r
                                            }}</span>\r
                                        </div>\r
                                    </div>\r
                                </div>\r
                                <button\r
                                    mat-icon-button\r
                                    (click)="removeFile()"\r
                                    [matTooltip]="'createBatch.removeFile' | transloco"\r
                                    class="!text-stone-600 dark:!text-stone-300"\r
                                >\r
                                    <mat-icon>close</mat-icon>\r
                                </button>\r
                            </div>\r
                        </div>\r
\r
                        <ng-container *ngIf="fileCardIssueBanner() as banner">\r
                            <div\r
                                class="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50/90 p-4 dark:border-red-900/50 dark:bg-red-950/30"\r
                            >\r
                                <mat-icon class="shrink-0 text-red-600 dark:text-red-400"\r
                                    >error</mat-icon\r
                                >\r
                                <div>\r
                                    <p\r
                                        *ngIf="banner.mode === 'raw'"\r
                                        class="font-medium text-red-800 dark:text-red-200"\r
                                    >\r
                                        {{ banner.text }}\r
                                    </p>\r
                                    <p\r
                                        *ngIf="banner.mode === 'i18n'"\r
                                        class="font-medium text-red-800 dark:text-red-200"\r
                                    >\r
                                        {{ banner.key | transloco: banner.params }}\r
                                    </p>\r
                                    <button\r
                                        mat-button\r
                                        color="primary"\r
                                        class="!-ml-4 !mt-2 rounded-xl"\r
                                        (click)="downloadTemplate()"\r
                                    >\r
                                        <mat-icon class="mr-1 !h-4 !w-4">download</mat-icon>\r
                                        {{ 'createBatch.downloadCsvTemplate' | transloco }}\r
                                    </button>\r
                                </div>\r
                            </div>\r
                        </ng-container>\r
\r
                        <div\r
                            *ngIf="csvParseWarnings().length > 0"\r
                            class="flex items-start gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-4 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"\r
                        >\r
                            <mat-icon class="shrink-0 text-indigo-600 dark:text-indigo-400"\r
                                >info</mat-icon\r
                            >\r
                            <ul\r
                                class="list-disc space-y-1 pl-4 text-sm text-indigo-950 dark:text-indigo-100"\r
                            >\r
                                <li *ngFor="let notice of csvParseWarnings()">\r
                                    {{ notice.key | transloco: notice.params }}\r
                                </li>\r
                            </ul>\r
                        </div>\r
\r
                        <div\r
                            *ngIf="validationWarningsList().length > 0 && !hasBlockingFileIssues()"\r
                            class="flex items-start gap-3 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-4 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"\r
                        >\r
                            <mat-icon class="shrink-0 text-indigo-600 dark:text-indigo-400"\r
                                >info</mat-icon\r
                            >\r
                            <div>\r
                                <p class="text-sm font-medium text-indigo-950 dark:text-indigo-100">\r
                                    {{ 'createBatch.stepIncompatibleTitle' | transloco }}\r
                                </p>\r
                                <ul\r
                                    class="mt-2 list-disc space-y-1 pl-4 text-sm text-indigo-900/90 dark:text-indigo-200"\r
                                >\r
                                    <li *ngFor="let notice of validationWarningsList()">\r
                                        {{ notice.key | transloco: notice.params }}\r
                                    </li>\r
                                </ul>\r
                            </div>\r
                        </div>\r
\r
                        <div\r
                            *ngIf="parsedRows().length > 0 && !hasBlockingFileIssues()"\r
                            class="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/25"\r
                        >\r
                            <mat-icon class="text-emerald-600 dark:text-emerald-400"\r
                                >check_circle</mat-icon\r
                            >\r
                            <div>\r
                                <p class="font-medium text-emerald-900 dark:text-emerald-100">\r
                                    {{\r
                                        'createBatch.rowsParsedSuccess'\r
                                            | transloco: { count: parsedRows().length }\r
                                    }}\r
                                </p>\r
                                <p class="text-sm text-emerald-700 dark:text-emerald-300/90">\r
                                    {{\r
                                        'createBatch.columnsDetected'\r
                                            | transloco: { count: previewColumns().length }\r
                                    }}\r
                                </p>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Data Preview -->\r
                <div\r
                    *ngIf="parsedRows().length > 0"\r
                    class="rounded-2xl border bg-white p-6 shadow-sm dark:bg-gray-900"\r
                    [ngClass]="\r
                        hasBlockingFileIssues()\r
                            ? 'border-red-300 dark:border-red-900/50'\r
                            : 'border-stone-200/90 dark:border-gray-800'\r
                    "\r
                >\r
                    <div class="mb-4 flex items-center justify-between">\r
                        <div class="flex items-center gap-3">\r
                            <h2 class="text-lg font-semibold text-stone-900 dark:text-white">\r
                                {{ 'createBatch.dataPreview' | transloco }}\r
                            </h2>\r
                            <span\r
                                *ngIf="errorSummary()"\r
                                class="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-950/50 dark:text-red-300"\r
                            >\r
                                <mat-icon class="icon-size-3">error</mat-icon>\r
                                {{\r
                                    'createBatch.issuesCount'\r
                                        | transloco: { count: errorSummary()?.totalErrors || 0 }\r
                                }}\r
                            </span>\r
                        </div>\r
                        <span class="text-sm text-stone-500 dark:text-stone-400">\r
                            Showing first\r
                            {{ parsedRows().length > 10 ? 10 : parsedRows().length }} of\r
                            {{ parsedRows().length }} rows\r
                        </span>\r
                    </div>\r
\r
                    <div\r
                        *ngIf="errorSummary()"\r
                        class="mb-4 flex flex-wrap items-center gap-4 rounded-xl border border-red-200/90 bg-red-50/80 p-3 dark:border-red-900/40 dark:bg-red-950/20"\r
                    >\r
                        <span class="text-sm font-medium text-red-800 dark:text-red-200">\r
                            <mat-icon class="icon-size-4 mr-1 align-middle">warning</mat-icon>\r
                            {{ 'createBatch.fixHighlightedCells' | transloco }}\r
                        </span>\r
                        <div class="flex items-center gap-4 text-xs">\r
                            <span\r
                                *ngIf="errorSummary()?.missingCount"\r
                                class="flex items-center gap-1.5 text-rose-800 dark:text-rose-200"\r
                            >\r
                                <span class="h-3 w-3 rounded-sm bg-blue-500"></span>\r
                                {{\r
                                    'createBatch.missingValues'\r
                                        | transloco: { count: errorSummary()?.missingCount || 0 }\r
                                }}\r
                            </span>\r
                            <span\r
                                *ngIf="errorSummary()?.invalidEnumCount"\r
                                class="flex items-center gap-1.5 text-rose-800 dark:text-rose-200"\r
                            >\r
                                <span class="h-3 w-3 rounded-sm bg-rose-500"></span>\r
                                {{\r
                                    'createBatch.invalidValues'\r
                                        | transloco\r
                                            : { count: errorSummary()?.invalidEnumCount || 0 }\r
                                }}\r
                            </span>\r
                            <span\r
                                *ngIf="errorSummary()?.dependencyRuleCount"\r
                                class="flex items-center gap-1.5 text-rose-800 dark:text-rose-200"\r
                            >\r
                                <span class="h-3 w-3 rounded-sm bg-indigo-600"></span>\r
                                {{\r
                                    'createBatch.dependencyRuleIssues'\r
                                        | transloco\r
                                            : { count: errorSummary()?.dependencyRuleCount || 0 }\r
                                }}\r
                            </span>\r
                        </div>\r
                    </div>\r
\r
                    <div\r
                        tabindex="0"\r
                        role="region"\r
                        [attr.aria-label]="'createBatch.dataPreview' | transloco"\r
                        class="overflow-x-auto rounded-xl border border-zinc-200/90 dark:border-zinc-800"\r
                    >\r
                        <table class="w-full text-sm">\r
                            <thead>\r
                                <tr class="bg-zinc-50 dark:bg-zinc-800/70">\r
                                    <th\r
                                        scope="col"\r
                                        class="w-10 px-2 py-2 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400"\r
                                    >\r
                                        #\r
                                    </th>\r
                                    <th\r
                                        scope="col"\r
                                        *ngFor="let col of previewColumns()"\r
                                        class="whitespace-nowrap px-4 py-2 text-left text-xs font-medium text-zinc-600 dark:text-zinc-300"\r
                                    >\r
                                        {{ col }}\r
                                    </th>\r
                                </tr>\r
                            </thead>\r
                            <tbody>\r
                                <tr\r
                                    *ngFor="let row of parsedRows().slice(0, 10); let i = index"\r
                                    class="border-t border-zinc-100 dark:border-zinc-800"\r
                                    [ngClass]="\r
                                        rowHasErrors(i)\r
                                            ? 'bg-rose-50/50 dark:bg-rose-950/15'\r
                                            : 'bg-white dark:bg-zinc-900/50'\r
                                    "\r
                                >\r
                                    <td class="px-2 py-2 font-mono text-xs tabular-nums text-zinc-400">\r
                                        <span class="flex items-center gap-1">\r
                                            {{ i + 1 }}\r
                                            <mat-icon\r
                                                *ngIf="rowHasErrors(i)"\r
                                                class="icon-size-4 text-rose-500"\r
                                                [matTooltip]="\r
                                                    'createBatch.errorsInRow'\r
                                                        | transloco\r
                                                            : { count: getRowErrors(i).length }\r
                                                "\r
                                            >\r
                                                error_outline\r
                                            </mat-icon>\r
                                        </span>\r
                                    </td>\r
                                    <td\r
                                        *ngFor="let col of previewColumns()"\r
                                        class="max-w-xs truncate px-4 py-2 whitespace-nowrap"\r
                                        [ngClass]="{\r
                                            'border-l-4 border-l-blue-500 bg-blue-50/80 dark:bg-blue-950/25':\r
                                                getCellError(i, col)?.type === 'missing',\r
                                            'border-l-4 border-l-rose-500 bg-rose-50 dark:bg-rose-950/25':\r
                                                getCellError(i, col)?.type === 'invalid_enum',\r
                                            'text-zinc-800 dark:text-zinc-200': !getCellError(\r
                                                i,\r
                                                col\r
                                            ),\r
                                            'font-medium text-rose-900 dark:text-rose-200':\r
                                                getCellError(i, col),\r
                                        }"\r
                                        [matTooltip]="getCellError(i, col)?.message || ''"\r
                                        [matTooltipDisabled]="!getCellError(i, col)"\r
                                    >\r
                                        <span class="flex items-center gap-1">\r
                                            <span>{{\r
                                                row[col] ||\r
                                                    (getCellError(i, col)?.type === 'missing'\r
                                                        ? '(empty)'\r
                                                        : '-')\r
                                            }}</span>\r
                                            <mat-icon\r
                                                *ngIf="getCellError(i, col)"\r
                                                class="icon-size-4 shrink-0"\r
                                                [ngClass]="\r
                                                    getCellError(i, col)?.type === 'missing'\r
                                                        ? 'text-blue-600 dark:text-blue-400'\r
                                                        : 'text-rose-500'\r
                                                "\r
                                            >\r
                                                {{\r
                                                    getCellError(i, col)?.type === 'missing'\r
                                                        ? 'info'\r
                                                        : 'error'\r
                                                }}\r
                                            </mat-icon>\r
                                        </span>\r
                                    </td>\r
                                </tr>\r
                            </tbody>\r
                        </table>\r
                    </div>\r
\r
                    <div\r
                        *ngIf="errorSummary() && errorSummary()!.rowsWithErrors > 10"\r
                        class="mt-4 rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-3 text-sm text-indigo-950 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900 dark:text-indigo-100"\r
                    >\r
                        <mat-icon class="icon-size-4 mr-1 align-middle text-indigo-600 dark:text-indigo-400">info</mat-icon>\r
                        {{\r
                            'createBatch.moreRowsHaveErrors'\r
                                | transloco: { count: errorSummary()!.rowsWithErrors - 10 }\r
                        }}\r
                    </div>\r
                </div>\r
\r
                <!-- Cost Estimate -->\r
                <div\r
                    *ngIf="parsedRows().length > 0 && !hasBlockingFileIssues()"\r
                    class="rounded-2xl border border-stone-200/90 bg-stone-900 px-6 py-6 text-white shadow-sm dark:border-gray-700 dark:bg-stone-950"\r
                >\r
                    <div class="flex items-center justify-between gap-4">\r
                        <div>\r
                            <p class="text-sm text-stone-400">\r
                                {{ 'createBatch.estimatedCost' | transloco }}\r
                            </p>\r
                            <p class="text-3xl font-bold tracking-tight">\r
                                \${{ estimatedCost().toFixed(2) }}\r
                            </p>\r
                        </div>\r
                        <div class="text-right">\r
                            <p class="text-sm text-stone-400">\r
                                {{ parsedRows().length }} {{ 'createBatch.rows' | transloco }}\r
                            </p>\r
                            <p class="text-lg text-stone-200">\r
                                \xD7 {{ configuration()?.steps?.length || 0 }}\r
                                {{ 'createBatch.steps' | transloco }}\r
                            </p>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Actions -->\r
                <div\r
                    class="flex items-center justify-between gap-3 border-t border-stone-200 pt-8 dark:border-gray-800"\r
                >\r
                    <button mat-stroked-button type="button" (click)="goBack()" class="rounded-xl">\r
                        {{ 'createBatch.cancel' | transloco }}\r
                    </button>\r
                    <span\r
                        [matTooltip]="\r
                            (!hasValidData() || hasBlockingFileIssues()) && createBatchDisabledReason()\r
                                ? createBatchDisabledReason()\r
                                : ''\r
                        "\r
                    >\r
                        <button\r
                            mat-flat-button\r
                            color="primary"\r
                            type="button"\r
                            [disabled]="\r
                                !hasValidData() ||\r
                                isSubmitting() ||\r
                                isParsingFiles() ||\r
                                hasBlockingFileIssues()\r
                            "\r
                            (click)="submit()"\r
                            class="min-w-32 rounded-xl"\r
                        >\r
                            <mat-spinner\r
                                *ngIf="isSubmitting() || isParsingFiles()"\r
                                diameter="18"\r
                                class="mr-2 inline-block"\r
                            ></mat-spinner>\r
                            <mat-icon *ngIf="!isSubmitting() && !isParsingFiles()" class="mr-1 !h-4 !w-4"\r
                                >rocket_launch</mat-icon\r
                            >\r
                            {{\r
                                (isSubmitting()\r
                                    ? isAppendMode()\r
                                        ? 'createBatch.appending'\r
                                        : 'createBatch.creating'\r
                                    : isParsingFiles()\r
                                      ? 'createBatch.parsing'\r
                                      : isAppendMode()\r
                                        ? 'createBatch.appendInputs'\r
                                        : 'createBatch.createBatch'\r
                                ) | transloco\r
                            }}\r
                        </button>\r
                    </span>\r
                </div>\r
            </ng-container>\r
        </div>\r
    </main>\r
</div>\r
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreateBatchComponent, { className: "CreateBatchComponent", filePath: "src/app/modules/smart-batch/dashboard/create-batch/create-batch.component.ts", lineNumber: 161 });
})();
export {
  CreateBatchComponent
};
//# sourceMappingURL=chunk-R4A7BFCQ.js.map
