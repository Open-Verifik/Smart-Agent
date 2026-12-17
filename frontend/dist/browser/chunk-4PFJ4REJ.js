import {
  SafeHtmlDirective,
  SupportRagService,
  formatSupportMarkdown
} from "./chunk-HYZYFQTO.js";
import {
  QuickChatService
} from "./chunk-V37WPL2Y.js";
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
  takeUntilDestroyed
} from "./chunk-6OLU52GS.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-7WWERYGF.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import "./chunk-YO7LGWMX.js";
import {
  Component,
  DestroyRef,
  ElementRef,
  HttpClient,
  HttpHeaders,
  HttpParams,
  NgClass,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵtemplate,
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

// src/app/modules/support-tickets/support-guide-detail-page/support-guide-detail-page.component.ts
var _c0 = () => ["curl", "javascript", "python"];
var _forTrack0 = ($index, $item) => $item.route;
var _forTrack1 = ($index, $item) => $item.code;
var _forTrack2 = ($index, $item) => $item.title;
var _forTrack3 = ($index, $item) => $item.id;
var _forTrack4 = ($index, $item) => $item.name;
function SupportGuideDetailPageComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.categoryLabel());
  }
}
function SupportGuideDetailPageComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "mat-progress-spinner", 16);
    \u0275\u0275elementEnd();
  }
}
function SupportGuideDetailPageComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 18);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_22_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.backToGuides());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "supportHub.guideDetail.notFoundTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "supportHub.guideDetail.backToGuides"), " ");
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const guide_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(guide_r3.difficulty);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_18_For_2_Template_button_click_0_listener() {
      const action_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.navigateToRoute(action_r5.route));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "mat-icon", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const action_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(action_r5.label);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275repeaterCreate(1, SupportGuideDetailPageComponent_Conditional_23_Conditional_18_For_2_Template, 4, 1, "button", 40, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const guide_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275repeater(guide_r3.quickActions);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r7);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 56);
    \u0275\u0275repeaterCreate(1, SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Conditional_11_For_2_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(plan_r8.highlights);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(plan_r8.description || "\u2014");
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "th", 50)(2, "div", 51);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 52);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 53);
    \u0275\u0275text(7);
    \u0275\u0275elementStart(8, "span", 54);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 55);
    \u0275\u0275template(11, SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Conditional_11_Template, 3, 0, "ul", 56)(12, SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Conditional_12_Template, 2, 1, "span", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 58)(14, "button", 59);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Template_button_click_14_listener() {
      const plan_r8 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.navigateToRoute(plan_r8.route));
    });
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "View plan");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "mat-icon", 60);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const plan_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(plan_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(plan_r8.productLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatUsd(plan_r8.priceUsd), "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", plan_r8.intervalLabel, "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(plan_r8.highlights.length > 0 ? 11 : 12);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 29)(1, "div", 43)(2, "h2", 44);
    \u0275\u0275text(3, " Active Plans & Live Pricing ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 45);
    \u0275\u0275text(5, " Loaded directly from Verifik's active database catalog. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 46)(7, "table", 47)(8, "thead")(9, "tr")(10, "th", 48);
    \u0275\u0275text(11, "Plan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 48);
    \u0275\u0275text(13, "Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 48);
    \u0275\u0275text(15, "Included Quotas & Rates");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 49);
    \u0275\u0275text(17, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275repeaterCreate(19, SupportGuideDetailPageComponent_Conditional_23_Conditional_19_For_20_Template, 18, 5, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r0.livePlans());
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(col_r9);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r10);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r10 = \u0275\u0275nextContext();
    const cell_r10 = ctx_r10.$implicit;
    const \u0275$index_199_r12 = ctx_r10.$index;
    const table_r13 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("data-label", table_r13.columns[\u0275$index_199_r12]);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r10);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_For_2_Conditional_0_Template, 2, 1, "th", 50)(1, SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_For_2_Conditional_1_Template, 2, 2, "td");
  }
  if (rf & 2) {
    const \u0275$index_199_r12 = ctx.$index;
    \u0275\u0275conditional(\u0275$index_199_r12 === 0 ? 0 : 1);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r14);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 30)(1, "h2", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 62)(4, "table", 47)(5, "thead")(6, "tr");
    \u0275\u0275repeaterCreate(7, SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_8_Template, 2, 1, "th", 48, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "tbody");
    \u0275\u0275repeaterCreate(10, SupportGuideDetailPageComponent_Conditional_23_Conditional_20_For_11_Template, 3, 0, "tr", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const table_r13 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", table_r13.caption, " ");
    \u0275\u0275advance(5);
    \u0275\u0275repeater(table_r13.columns);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(table_r13.rows);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_21_For_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_21_For_6_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const step_r16 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.navigateToRoute(step_r16.actionRoute));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "mat-icon", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(step_r16.actionLabel);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_21_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 65)(1, "span", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 67);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 68);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SupportGuideDetailPageComponent_Conditional_23_Conditional_21_For_6_Conditional_7_Template, 4, 1, "button", 69);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r16 = ctx.$implicit;
    const \u0275$index_217_r17 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275$index_217_r17 + 1, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", step_r16.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", step_r16.detail, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(step_r16.actionRoute ? 7 : -1);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 31)(1, "h2", 63);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ol", 64);
    \u0275\u0275repeaterCreate(5, SupportGuideDetailPageComponent_Conditional_23_Conditional_21_For_6_Template, 8, 4, "li", 65, _forTrack2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const guide_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "supportHub.guideDetail.stepByStep"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(guide_r3.steps);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_22_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "th", 50);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 73)(4, "span", 74);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 75);
    \u0275\u0275text(9);
    \u0275\u0275elementStart(10, "span", 76);
    \u0275\u0275text(11, "USD");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 58)(13, "button", 59);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_22_For_22_Template_button_click_13_listener() {
      const ep_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openInPostman(ep_r19.code));
    });
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "mat-icon", 60);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ep_r19 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ep_r19.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ep_r19.method);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ep_r19.url || ep_r19.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" $", ep_r19.priceUsd.toFixed(2), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 5, "supportHub.guideDetail.tryInSmartCheck"));
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 32)(1, "div", 43)(2, "h2", 71);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 45);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 72)(9, "table", 47)(10, "thead")(11, "tr")(12, "th", 48);
    \u0275\u0275text(13, "Endpoint");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 48);
    \u0275\u0275text(15, "Path");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 48);
    \u0275\u0275text(17, "Live Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 49);
    \u0275\u0275text(19, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275repeaterCreate(21, SupportGuideDetailPageComponent_Conditional_23_Conditional_22_For_22_Template, 18, 7, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "supportHub.guideDetail.liveEndpointsTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "supportHub.guideDetail.liveEndpointsSubtitle"), " ");
    \u0275\u0275advance(15);
    \u0275\u0275repeater(ctx_r0.liveEndpoints());
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_23_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tip_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tip_r20);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 33)(1, "div", 77)(2, "h2", 78);
    \u0275\u0275element(3, "mat-icon", 79);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "ul", 80);
    \u0275\u0275repeaterCreate(8, SupportGuideDetailPageComponent_Conditional_23_Conditional_23_For_9_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const guide_r3 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 1, "supportHub.guideDetail.proTips"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(guide_r3.proTips);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_26_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 84);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_26_For_5_Template_a_click_0_listener($event) {
      const sec_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.scrollToSection(sec_r22.id, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sec_r22 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("target-current", ctx_r0.activeSectionId() === sec_r22.id);
    \u0275\u0275property("href", "#" + sec_r22.id, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("aria-current", ctx_r0.activeSectionId() === sec_r22.id ? "true" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sec_r22.labelKey ? \u0275\u0275pipeBind1(2, 5, sec_r22.labelKey) : sec_r22.fallbackLabel, " ");
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 36)(1, "div", 81);
    \u0275\u0275text(2, " On this page ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 82);
    \u0275\u0275repeaterCreate(4, SupportGuideDetailPageComponent_Conditional_23_Conditional_26_For_5_Template, 3, 7, "a", 83, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.tocSections());
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r26 = ctx.$implicit;
    \u0275\u0275property("value", opt_r26);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r26);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 111);
    \u0275\u0275listener("ngModelChange", function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_7_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const param_r25 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.updateParam(param_r25.name, $event));
    });
    \u0275\u0275repeaterCreate(1, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_7_For_2_Template, 2, 2, "option", 112, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r25 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r0.paramValues()[param_r25.name] || "");
    \u0275\u0275advance();
    \u0275\u0275repeater(param_r25.options);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 113);
    \u0275\u0275listener("ngModelChange", function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_8_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r27);
      const param_r25 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.updateParam(param_r25.name, $event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r25 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r0.paramValues()[param_r25.name] || "")("placeholder", param_r25.placeholder || "");
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "label", 106)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "code", 107);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_6_Template, 2, 0, "span", 108);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_7_Template, 3, 1, "select", 109)(8, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Conditional_8_Template, 1, 2, "input", 110);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const param_r25 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", param_r25.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(param_r25.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(param_r25.required ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(param_r25.options && param_r25.options.length > 0 ? 7 : 8);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275repeaterCreate(1, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_For_2_Template, 9, 4, "div", null, _forTrack4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const api_r28 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(api_r28.params);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 114);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_For_17_Template_button_click_0_listener() {
      const lang_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.snippetLang.set(lang_r30));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lang_r30 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("aria-selected", ctx_r0.snippetLang() === lang_r30);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lang_r30 === "curl" ? "cURL" : lang_r30, " ");
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_27_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-spinner", 116);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_27_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 117);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 115);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.runInteractiveCall());
    });
    \u0275\u0275template(1, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_27_Conditional_1_Template, 1, 0, "mat-progress-spinner", 116)(2, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_27_Conditional_2_Template, 1, 0, "mat-icon", 117);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r0.runningCall());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.runningCall() ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, "supportHub.guideDetail.runTestCall"));
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 104)(1, "div", 118)(2, "span", 119);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 120)(6, "span", 121);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 122);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "pre", 123)(11, "code");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const res_r32 = ctx;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "supportHub.guideDetail.liveResponse"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", res_r32.ok ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" HTTP ", res_r32.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", res_r32.durationMs, " ms");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(res_r32.bodyPretty);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 105)(1, "div", 118)(2, "span", 119);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 124);
    \u0275\u0275text(6, "200 OK");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "pre", 125)(8, "code");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "supportHub.guideDetail.sampleResponse"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.sampleResponsePretty());
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 37)(1, "div", 85)(2, "div", 86)(3, "span", 87);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "code", 88);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "h2", 89);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 90);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 91);
    \u0275\u0275template(12, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_12_Template, 3, 0, "div", 92);
    \u0275\u0275elementStart(13, "div", 93)(14, "div", 94)(15, "div", 95);
    \u0275\u0275repeaterCreate(16, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_For_17_Template, 2, 2, "button", 96, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 97);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copySnippet());
    });
    \u0275\u0275element(19, "mat-icon", 98);
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "pre", 99)(24, "code");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 100);
    \u0275\u0275template(27, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_27_Template, 6, 5, "button", 101);
    \u0275\u0275elementStart(28, "button", 102);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openInPostman());
    });
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(32, "mat-icon", 103);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(33, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_33_Template, 13, 7, "div", 104)(34, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Conditional_34_Template, 10, 4, "div", 105);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_14_0;
    const api_r28 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(api_r28.method);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(api_r28.path);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", api_r28.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", api_r28.description, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(api_r28.params && api_r28.params.length > 0 ? 12 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(14, _c0));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 10, ctx_r0.copiedSnippet() ? "supportHub.help.copied" : "supportHub.guideDetail.copyCode"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.generatedSnippet());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(api_r28.canExecuteLive ? 27 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 12, "supportHub.guideDetail.openPostman"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_14_0 = ctx_r0.liveResult()) ? 33 : ctx_r0.sampleResponsePretty() ? 34 : -1, tmp_14_0);
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_28_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 128);
    \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Conditional_23_Conditional_28_For_6_Template_button_click_1_listener() {
      const rel_r34 = \u0275\u0275restoreView(_r33).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openRelatedArticle(rel_r34.id));
    });
    \u0275\u0275elementStart(2, "div", 129)(3, "div", 130);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 131);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "mat-icon", 132);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const rel_r34 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", rel_r34.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", rel_r34.summary, " ");
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 38)(1, "h3", 126);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 127);
    \u0275\u0275repeaterCreate(5, SupportGuideDetailPageComponent_Conditional_23_Conditional_28_For_6_Template, 8, 2, "li", null, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "supportHub.guideDetail.relatedGuides"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.relatedArticles());
  }
}
function SupportGuideDetailPageComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 13)(2, "article", 19)(3, "header", 20)(4, "div", 21)(5, "span", 22);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 23);
    \u0275\u0275text(8, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 24);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, SupportGuideDetailPageComponent_Conditional_23_Conditional_12_Template, 4, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "h1", 25);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 26);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "div", 27);
    \u0275\u0275template(18, SupportGuideDetailPageComponent_Conditional_23_Conditional_18_Template, 3, 0, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, SupportGuideDetailPageComponent_Conditional_23_Conditional_19_Template, 21, 0, "section", 29)(20, SupportGuideDetailPageComponent_Conditional_23_Conditional_20_Template, 12, 1, "section", 30)(21, SupportGuideDetailPageComponent_Conditional_23_Conditional_21_Template, 7, 3, "section", 31)(22, SupportGuideDetailPageComponent_Conditional_23_Conditional_22_Template, 23, 6, "section", 32)(23, SupportGuideDetailPageComponent_Conditional_23_Conditional_23_Template, 10, 3, "section", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "aside", 34)(25, "div", 35);
    \u0275\u0275template(26, SupportGuideDetailPageComponent_Conditional_23_Conditional_26_Template, 6, 0, "nav", 36)(27, SupportGuideDetailPageComponent_Conditional_23_Conditional_27_Template, 35, 15, "section", 37)(28, SupportGuideDetailPageComponent_Conditional_23_Conditional_28_Template, 7, 3, "section", 38);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_17_0;
    const ctx_r0 = \u0275\u0275nextContext();
    const guide_r35 = \u0275\u0275storeLet(ctx_r0.article());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", guide_r35.interactiveApi ? "lg:col-span-7" : "lg:col-span-9");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.categoryLabel());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", guide_r35.readTimeMinutes || 2, " ", \u0275\u0275pipeBind1(11, 19, "supportHub.guideDetail.minRead"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(guide_r35.difficulty ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", guide_r35.title, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", guide_r35.summary, " ");
    \u0275\u0275advance();
    \u0275\u0275property("appSafeHtml", ctx_r0.formattedBodyHtml());
    \u0275\u0275advance();
    \u0275\u0275conditional(guide_r35.quickActions && guide_r35.quickActions.length > 0 ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.livePlans().length > 0 ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = guide_r35.comparisonTable) ? 20 : -1, tmp_11_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(guide_r35.steps && guide_r35.steps.length > 0 ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.liveEndpoints().length > 0 ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(guide_r35.proTips && guide_r35.proTips.length > 0 ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", guide_r35.interactiveApi ? "lg:col-span-5" : "lg:col-span-3");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.tocSections().length > 1 ? 26 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_17_0 = guide_r35.interactiveApi) ? 27 : -1, tmp_17_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.relatedArticles().length > 0 ? 28 : -1);
  }
}
function buildGuideCodeSnippet(lang, api, values, baseUrl = "https://api.verifik.co") {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const method = (api.method || "GET").toUpperCase();
  const queryEntries = [];
  const bodyObj = {};
  for (const param of api.params || []) {
    const val = (values[param.name] ?? param.defaultValue ?? "").trim();
    if (!val)
      continue;
    if (param.in === "body") {
      bodyObj[param.name] = val;
    } else {
      queryEntries.push([param.name, val]);
    }
  }
  const qs = queryEntries.length > 0 ? "?" + queryEntries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&") : "";
  const fullUrl = `${cleanBase}${api.path}${qs}`;
  const hasBody = method !== "GET" && Object.keys(bodyObj).length > 0;
  if (lang === "curl") {
    const lines = [
      `curl -X ${method} "${fullUrl}" \\`,
      `  -H "Authorization: Bearer <YOUR_VERIFIK_TOKEN>" \\`,
      `  -H "Accept: application/json"`
    ];
    if (hasBody) {
      lines[lines.length - 1] += " \\";
      lines.push(`  -H "Content-Type: application/json" \\`);
      lines.push(`  -d '${JSON.stringify(bodyObj)}'`);
    }
    return lines.join("\n");
  }
  if (lang === "javascript") {
    const opts = [
      `  method: '${method}',`,
      `  headers: {`,
      `    Authorization: 'Bearer ' + process.env.VERIFIK_TOKEN,`,
      `    Accept: 'application/json',`,
      ...hasBody ? [`    'Content-Type': 'application/json',`] : [],
      `  },`,
      ...hasBody ? [`  body: JSON.stringify(${JSON.stringify(bodyObj, null, 2)}),`] : []
    ];
    return [
      `const response = await fetch('${fullUrl}', {`,
      ...opts,
      `});`,
      `const data = await response.json();`,
      `console.log(response.status, data);`
    ].join("\n");
  }
  const pyLines = [
    `import os, requests`,
    ``,
    `response = requests.request(`,
    `    "${method}",`,
    `    "${cleanBase}${api.path}",`,
    `    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},`
  ];
  if (queryEntries.length > 0) {
    const dictPairs = queryEntries.map(([k, v]) => `"${k}": "${v}"`).join(", ");
    pyLines.push(`    params={${dictPairs}},`);
  }
  if (hasBody) {
    pyLines.push(`    json=${JSON.stringify(bodyObj)},`);
  }
  pyLines.push(`    timeout=30,`);
  pyLines.push(`)`);
  pyLines.push(`print(response.status_code, response.json())`);
  return pyLines.join("\n");
}
var SupportGuideDetailPageComponent = class _SupportGuideDetailPageComponent {
  constructor() {
    this._destroyRef = inject(DestroyRef);
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._transloco = inject(TranslocoService);
    this._ragApi = inject(SupportRagService);
    this._quickChat = inject(QuickChatService);
    this._http = inject(HttpClient);
    this._host = inject(ElementRef);
    this._scrollSpyCleanup = null;
    this.loading = signal(true);
    this.notFound = signal(false);
    this.article = signal(null);
    this.categoryLabel = signal("");
    this.liveEndpoints = signal([]);
    this.livePlans = signal([]);
    this.relatedArticles = signal([]);
    this.activeSectionId = signal("overview");
    this.tocSections = computed(() => {
      const g = this.article();
      if (!g)
        return [];
      const list = [{ id: "overview", fallbackLabel: "Overview" }];
      if (this.livePlans().length > 0) {
        list.push({ id: "live-plans", fallbackLabel: "Active Plans & Live Pricing" });
      }
      if (g.comparisonTable?.rows?.length) {
        list.push({ id: "comparison", fallbackLabel: g.comparisonTable.caption || "Comparison" });
      }
      if (g.steps?.length) {
        list.push({ id: "steps", labelKey: "supportHub.guideDetail.stepByStep", fallbackLabel: "Step-by-step" });
      }
      if (this.liveEndpoints().length > 0) {
        list.push({ id: "endpoints", labelKey: "supportHub.guideDetail.liveEndpointsTitle", fallbackLabel: "Live Endpoints" });
      }
      if (g.proTips?.length) {
        list.push({ id: "notes", labelKey: "supportHub.guideDetail.proTips", fallbackLabel: "Key Notes" });
      }
      return list;
    });
    this.paramValues = signal({});
    this.snippetLang = signal("curl");
    this.copiedSnippet = signal(false);
    this.runningCall = signal(false);
    this.liveResult = signal(null);
    this.showingSample = signal(true);
    this.formattedBodyHtml = computed(() => formatSupportMarkdown(this.article()?.body || ""));
    this.generatedSnippet = computed(() => {
      const api = this.article()?.interactiveApi;
      if (!api)
        return "";
      return buildGuideCodeSnippet(this.snippetLang(), api, this.paramValues());
    });
    this.sampleResponsePretty = computed(() => {
      const sample = this.article()?.interactiveApi?.sampleResponse;
      if (!sample)
        return "";
      try {
        return JSON.stringify(sample, null, 2);
      } catch {
        return "";
      }
    });
  }
  ngOnInit() {
    this._route.paramMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
      const articleId = params.get("articleId");
      if (articleId) {
        this._loadArticle(articleId);
      }
    });
  }
  ngOnDestroy() {
    this._scrollSpyCleanup?.();
    this._scrollSpyCleanup = null;
  }
  scrollToSection(sectionId, event) {
    event?.preventDefault();
    this.activeSectionId.set(sectionId);
    const target = this._host.nativeElement.querySelector(`#${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.focus({ preventScroll: true });
    }
  }
  formatUsd(amount) {
    const n = Number(amount ?? 0);
    if (!Number.isFinite(n))
      return "$0";
    return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
  }
  backToGuides() {
    this._router.navigate(["/support"], { queryParams: { section: "kb" } });
  }
  openRelatedArticle(id) {
    this._router.navigate(["/support/guides", id]);
  }
  navigateToRoute(route) {
    if (!route || !route.startsWith("/") || route.startsWith("//"))
      return;
    this._router.navigateByUrl(route);
  }
  openInPostman(featureCode) {
    if (featureCode) {
      this._router.navigate(["/postman"], { queryParams: { code: featureCode } });
    } else {
      this._router.navigate(["/postman"]);
    }
  }
  updateParam(name, value) {
    this.paramValues.update((prev) => __spreadProps(__spreadValues({}, prev), { [name]: value }));
  }
  copySnippet() {
    return __async(this, null, function* () {
      const code = this.generatedSnippet();
      if (!code)
        return;
      try {
        yield navigator.clipboard.writeText(code);
        this.copiedSnippet.set(true);
        setTimeout(() => this.copiedSnippet.set(false), 2e3);
      } catch {
      }
    });
  }
  runInteractiveCall() {
    const api = this.article()?.interactiveApi;
    if (!api || !api.canExecuteLive || this.runningCall())
      return;
    if (!api.path || !api.path.startsWith("/") || api.path.startsWith("//"))
      return;
    const token = localStorage.getItem("accessToken");
    let headers = new HttpHeaders({ Accept: "application/json" });
    if (token)
      headers = headers.set("Authorization", `Bearer ${token}`);
    let httpParams = new HttpParams();
    const body = {};
    const values = this.paramValues();
    for (const p of api.params || []) {
      const val = (values[p.name] ?? p.defaultValue ?? "").trim();
      if (!val)
        continue;
      if (p.in === "body")
        body[p.name] = val;
      else
        httpParams = httpParams.set(p.name, val);
    }
    const url = `${environment.apiUrl.replace(/\/+$/, "")}${api.path}`;
    const startedAt = performance.now();
    this.runningCall.set(true);
    this.showingSample.set(false);
    const req$ = api.method === "POST" ? this._http.post(url, body, { headers, params: httpParams, observe: "response" }) : this._http.get(url, { headers, params: httpParams, observe: "response" });
    req$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        const durationMs = Math.round(performance.now() - startedAt);
        this.liveResult.set({
          status: res.status,
          ok: res.status >= 200 && res.status < 300,
          durationMs,
          bodyPretty: JSON.stringify(res.body, null, 2)
        });
        this.runningCall.set(false);
      },
      error: (err) => {
        const durationMs = Math.round(performance.now() - startedAt);
        this.liveResult.set({
          status: err.status || 0,
          ok: false,
          durationMs,
          bodyPretty: JSON.stringify(err.error || { message: err.message || "Request failed" }, null, 2)
        });
        this.runningCall.set(false);
      }
    });
  }
  askAiAboutGuide() {
    const current = this.article();
    this._router.navigate(["/support"], {
      queryParams: {
        section: "ask",
        q: current ? current.title : ""
      }
    });
  }
  openTicketFromGuide() {
    const current = this.article();
    this._quickChat.requestOpenPanel({
      tab: "tickets",
      startNewTicket: true,
      category: current?.ticketCategory || "other"
    });
    this._router.navigate(["/support"], {
      queryParams: {
        section: "tickets",
        new: "1",
        category: current?.ticketCategory || "other",
        title: current?.title || ""
      }
    });
  }
  _loadArticle(articleId) {
    this.loading.set(true);
    this.notFound.set(false);
    this.liveResult.set(null);
    this.showingSample.set(true);
    this._ragApi.getKnowledgeBaseArticle(articleId, this._transloco.getActiveLang() || "en").pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (res) => {
        this.article.set(res.article);
        this.categoryLabel.set(res.categoryLabel || res.article.category);
        this.liveEndpoints.set(res.liveEndpoints || []);
        this.livePlans.set(res.livePlans || []);
        this.relatedArticles.set(res.relatedArticles || []);
        this.activeSectionId.set("overview");
        const defaults = {};
        for (const p of res.article.interactiveApi?.params || []) {
          defaults[p.name] = p.defaultValue || "";
        }
        this.paramValues.set(defaults);
        this.loading.set(false);
        setTimeout(() => this._bindScrollSpy(), 0);
      },
      error: () => {
        this.notFound.set(true);
        this.loading.set(false);
      }
    });
  }
  _bindScrollSpy() {
    this._scrollSpyCleanup?.();
    this._scrollSpyCleanup = null;
    const root = this._host.nativeElement;
    const sections = Array.from(root.querySelectorAll("article section[id], article header[id]"));
    if (!sections.length || typeof IntersectionObserver === "undefined")
      return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((e) => e.isIntersecting);
      if (visible?.target?.id) {
        this.activeSectionId.set(visible.target.id);
      }
    }, { rootMargin: "-18% 0px -65% 0px", threshold: 0 });
    for (const section of sections)
      observer.observe(section);
    this._scrollSpyCleanup = () => observer.disconnect();
  }
  static {
    this.\u0275fac = function SupportGuideDetailPageComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupportGuideDetailPageComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SupportGuideDetailPageComponent, selectors: [["app-support-guide-detail-page"]], decls: 24, vars: 11, consts: [[1, "min-h-full", "w-full", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "border-b", "border-zinc-200/80", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "mx-auto", "flex", "w-full", "max-w-6xl", "flex-wrap", "items-center", "justify-between", "gap-3", "px-4", "py-4", "sm:px-6", "lg:px-8"], ["aria-label", "Breadcrumb", 1, "flex", "items-center", "gap-2", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", "data-testid", "guide-back-btn", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "font-medium", "text-zinc-600", "transition", "hover:text-zinc-900", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:text-zinc-300", "dark:hover:text-white", "dark:focus-visible:ring-zinc-100/30", 3, "click"], ["svgIcon", "heroicons_outline:arrow-left", 1, "icon-size-3.5"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-zinc-700", "shadow-sm", "transition", "hover:border-zinc-300", "hover:bg-zinc-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100/30", 3, "click"], ["svgIcon", "heroicons_outline:chat-bubble-oval-left-ellipsis", 1, "icon-size-3.5", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/40", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100/40", 3, "click"], [1, "mx-auto", "w-full", "max-w-6xl", "px-4", "py-6", "sm:px-6", "lg:px-8"], [1, "flex", "items-center", "justify-center", "py-24"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "py-16", "text-center", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "grid", "grid-cols-1", "gap-10", "lg:grid-cols-12"], ["aria-hidden", "true", 1, "text-zinc-300", "dark:text-zinc-700"], [1, "font-medium", "text-zinc-900", "dark:text-zinc-100"], ["diameter", "28", "mode", "indeterminate"], [1, "text-base", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], ["type", "button", 1, "mt-4", "rounded-xl", "bg-zinc-900", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click"], [1, "min-w-0", "divide-y", "divide-zinc-200/80", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "px-5", "py-6", "shadow-sm", "sm:px-8", "sm:py-8", "dark:divide-zinc-800", "dark:border-zinc-800", "dark:bg-zinc-900/90", 3, "ngClass"], ["id", "overview", "tabindex", "-1", 1, "pb-8", "focus:outline-none"], [1, "flex", "flex-wrap", "items-center", "gap-x-2", "gap-y-1", "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "text-indigo-600", "dark:text-indigo-400"], ["aria-hidden", "true"], [1, "tabular-nums"], [1, "mt-2.5", "text-2xl", "font-bold", "tracking-tight", "text-zinc-900", "sm:text-3xl", "dark:text-zinc-50"], [1, "mt-3", "text-sm", "leading-relaxed", "text-zinc-600", "sm:text-[15px]", "dark:text-zinc-300"], [1, "prose", "prose-sm", "mt-6", "max-w-none", "text-zinc-700", "prose-headings:font-semibold", "prose-strong:text-zinc-900", "dark:prose-invert", "dark:text-zinc-300", "dark:prose-strong:text-zinc-100", 3, "appSafeHtml"], [1, "mt-6", "flex", "flex-wrap", "items-center", "gap-2"], ["id", "live-plans", "tabindex", "-1", "data-testid", "guide-live-plans-section", 1, "py-8", "focus:outline-none"], ["id", "comparison", "tabindex", "-1", 1, "py-8", "focus:outline-none"], ["id", "steps", "tabindex", "-1", 1, "py-8", "focus:outline-none"], ["id", "endpoints", "tabindex", "-1", 1, "py-8", "focus:outline-none"], ["id", "notes", "tabindex", "-1", 1, "pt-8", "focus:outline-none"], [1, "space-y-8", 3, "ngClass"], [1, "sticky", "top-6", "space-y-6"], ["aria-label", "On this page", 1, "guide-toc-nav", "hidden", "lg:block"], ["data-testid", "guide-interactive-helper", 1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "p-4", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "capitalize"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-800", "transition", "hover:border-zinc-300", "hover:bg-zinc-100", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-100", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100/30"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-1.5", "text-xs", "font-semibold", "text-zinc-800", "transition", "hover:border-zinc-300", "hover:bg-zinc-100", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:border-zinc-700", "dark:bg-zinc-800/80", "dark:text-zinc-100", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100/30", 3, "click"], ["svgIcon", "heroicons_outline:arrow-right", 1, "icon-size-3.5", "text-zinc-400"], [1, "mb-4"], ["id", "live-plans-caption", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["tabindex", "0", "role", "region", "aria-labelledby", "live-plans-caption", 1, "guide-table-wrapper"], [1, "guide-table"], ["scope", "col"], ["scope", "col", 1, "text-right"], ["scope", "row"], [1, "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-[11px]", "font-normal", "text-zinc-500", "dark:text-zinc-400"], ["data-label", "Price", 1, "whitespace-nowrap", "font-mono", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], [1, "text-xs", "font-normal", "text-zinc-500"], ["data-label", "Included"], [1, "space-y-0.5", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "text-xs", "text-zinc-500"], ["data-label", "Action", 1, "whitespace-nowrap", "text-right"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "text-xs", "font-semibold", "text-indigo-600", "hover:text-indigo-700", "dark:text-indigo-400", "dark:hover:text-indigo-300", 3, "click"], ["svgIcon", "heroicons_outline:arrow-right", 1, "icon-size-3.5"], ["id", "comparison-caption", 1, "mb-4", "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100"], ["tabindex", "0", "role", "region", "aria-labelledby", "comparison-caption", 1, "guide-table-wrapper"], [1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-5", "space-y-6", "border-l", "border-zinc-200", "pl-6", "dark:border-zinc-800"], [1, "relative"], [1, "absolute", "-left-[33px]", "top-0.5", "flex", "h-5", "w-5", "items-center", "justify-center", "rounded-full", "border", "border-zinc-300", "bg-white", "font-mono", "text-[10px]", "font-semibold", "tabular-nums", "text-zinc-700", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-300"], [1, "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-1", "text-xs", "leading-relaxed", "text-zinc-600", "sm:text-[13px]", "dark:text-zinc-300"], ["type", "button", 1, "mt-2", "inline-flex", "items-center", "gap-1", "text-xs", "font-semibold", "text-indigo-600", "transition", "hover:text-indigo-700", "dark:text-indigo-400", "dark:hover:text-indigo-300"], ["type", "button", 1, "mt-2", "inline-flex", "items-center", "gap-1", "text-xs", "font-semibold", "text-indigo-600", "transition", "hover:text-indigo-700", "dark:text-indigo-400", "dark:hover:text-indigo-300", 3, "click"], ["id", "live-endpoints-caption", 1, "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-zinc-100"], ["tabindex", "0", "role", "region", "aria-labelledby", "live-endpoints-caption", 1, "guide-table-wrapper"], ["data-label", "Path", 1, "font-mono", "text-xs", "text-zinc-600", "dark:text-zinc-300"], [1, "mr-1.5", "font-semibold", "text-indigo-600", "dark:text-indigo-400"], ["data-label", "Live Price", 1, "whitespace-nowrap", "font-mono", "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-zinc-100"], [1, "text-[11px]", "font-normal", "text-zinc-500"], [1, "rounded-xl", "border", "border-indigo-200/90", "bg-gradient-to-r", "from-indigo-50/90", "via-blue-50/75", "to-white", "p-4", "shadow-sm", "dark:border-indigo-900/60", "dark:from-indigo-950/50", "dark:via-slate-900", "dark:to-zinc-900"], [1, "flex", "items-center", "gap-1.5", "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-indigo-800", "dark:text-indigo-300"], ["svgIcon", "heroicons_outline:light-bulb", 1, "icon-size-4", "text-indigo-600", "dark:text-indigo-400"], [1, "mt-2.5", "space-y-1.5", "text-xs", "leading-relaxed", "text-zinc-700", "dark:text-zinc-200"], [1, "mb-2", "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "border-l", "border-zinc-200", "dark:border-zinc-800"], [1, "guide-toc-link", "-ml-px", 3, "href", "target-current"], [1, "guide-toc-link", "-ml-px", 3, "click", "href"], [1, "border-b", "border-zinc-200/80", "px-4", "py-3.5", "dark:border-zinc-800"], [1, "flex", "items-center", "gap-2", "font-mono", "text-xs"], [1, "rounded", "bg-indigo-50", "px-1.5", "py-0.5", "font-bold", "text-indigo-700", "dark:bg-indigo-950/60", "dark:text-indigo-300"], [1, "truncate", "text-zinc-800", "dark:text-zinc-200"], [1, "mt-2", "text-sm", "font-semibold", "text-zinc-900", "dark:text-zinc-100"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "space-y-4", "p-4"], [1, "space-y-2.5"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-800", "bg-zinc-950"], [1, "flex", "items-center", "justify-between", "px-2"], ["role", "tablist", "aria-label", "Code language", 1, "guide-code-tablist", "border-b-0"], ["type", "button", "role", "tab", 1, "guide-code-tab", "capitalize"], ["type", "button", "data-testid", "guide-copy-snippet-btn", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "px-2", "py-1", "text-[11px]", "font-medium", "text-zinc-300", "transition", "hover:bg-zinc-800", "hover:text-white", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-100/40", 3, "click"], ["svgIcon", "heroicons_outline:clipboard-document", 1, "icon-size-3.5"], [1, "max-h-56", "overflow-x-auto", "border-t", "border-zinc-800", "p-3.5", "font-mono", "text-[11px]", "leading-relaxed", "text-zinc-100"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["type", "button", "data-testid", "guide-run-call-btn", 1, "inline-flex", "flex-1", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/40", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100/40", 3, "disabled"], ["type", "button", 1, "inline-flex", "items-center", "justify-center", "gap-1.5", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-xs", "font-semibold", "text-zinc-700", "shadow-sm", "transition", "hover:bg-zinc-50", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", "dark:focus-visible:ring-zinc-100/30", 3, "click"], ["svgIcon", "heroicons_outline:arrow-top-right-on-square", 1, "icon-size-3.5"], ["data-testid", "guide-live-response", 1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "dark:border-zinc-800"], [1, "overflow-hidden", "rounded-xl", "border", "border-zinc-200/85", "dark:border-zinc-800"], [1, "mb-1", "flex", "items-center", "justify-between", "text-xs", "font-medium", "text-zinc-700", "dark:text-zinc-300"], [1, "ml-1", "font-mono", "text-[10px]", "text-zinc-400", "dark:text-zinc-500"], [1, "text-[10px]", "text-rose-500"], [1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-2", "text-xs", "text-zinc-900", "transition", "focus:border-zinc-400", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:focus:border-zinc-500", "dark:focus:bg-zinc-900", 3, "ngModel"], ["type", "text", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-2", "text-xs", "text-zinc-900", "transition", "focus:border-zinc-400", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:focus:border-zinc-500", "dark:focus:bg-zinc-900", 3, "ngModel", "placeholder"], [1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-2", "text-xs", "text-zinc-900", "transition", "focus:border-zinc-400", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:focus:border-zinc-500", "dark:focus:bg-zinc-900", 3, "ngModelChange", "ngModel"], [3, "value"], ["type", "text", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "px-3", "py-2", "text-xs", "text-zinc-900", "transition", "focus:border-zinc-400", "focus:bg-white", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-zinc-100", "dark:focus:border-zinc-500", "dark:focus:bg-zinc-900", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", "role", "tab", 1, "guide-code-tab", "capitalize", 3, "click"], ["type", "button", "data-testid", "guide-run-call-btn", 1, "inline-flex", "flex-1", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-3.5", "py-2", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition", "hover:bg-zinc-800", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/40", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", "dark:focus-visible:ring-zinc-100/40", 3, "click", "disabled"], ["diameter", "14", "mode", "indeterminate"], ["svgIcon", "heroicons_outline:play", 1, "icon-size-3.5", "!text-white", "dark:!text-zinc-900"], [1, "flex", "items-center", "justify-between", "bg-zinc-50", "px-3", "py-1.5", "text-[11px]", "dark:bg-zinc-950"], [1, "font-semibold", "text-zinc-600", "dark:text-zinc-300"], [1, "flex", "items-center", "gap-2", "font-mono", "tabular-nums"], [1, "font-semibold", 3, "ngClass"], [1, "text-zinc-400"], [1, "max-h-56", "overflow-auto", "bg-zinc-950", "p-3", "font-mono", "text-[11px]", "leading-relaxed", "text-emerald-300"], [1, "font-mono", "tabular-nums", "text-zinc-400"], [1, "max-h-48", "overflow-auto", "bg-zinc-950", "p-3", "font-mono", "text-[11px]", "leading-relaxed", "text-zinc-300"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2.5", "divide-y", "divide-zinc-100", "dark:divide-zinc-800/80"], ["type", "button", 1, "group", "flex", "w-full", "items-start", "justify-between", "gap-2", "py-2.5", "text-left", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-zinc-900/30", "dark:focus-visible:ring-zinc-100/30", 3, "click"], [1, "min-w-0"], [1, "text-xs", "font-semibold", "text-zinc-800", "transition", "group-hover:text-indigo-600", "dark:text-zinc-200", "dark:group-hover:text-indigo-400"], [1, "mt-0.5", "line-clamp-1", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], ["svgIcon", "heroicons_outline:chevron-right", 1, "icon-size-3.5", "shrink-0", "text-zinc-400", "transition-transform", "group-hover:translate-x-0.5", "group-hover:text-zinc-900", "dark:group-hover:text-zinc-100"]], template: function SupportGuideDetailPageComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "nav", 3)(4, "button", 4);
        \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Template_button_click_4_listener() {
          return ctx.backToGuides();
        });
        \u0275\u0275element(5, "mat-icon", 5);
        \u0275\u0275elementStart(6, "span");
        \u0275\u0275text(7);
        \u0275\u0275pipe(8, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, SupportGuideDetailPageComponent_Conditional_9_Template, 4, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 6)(11, "button", 7);
        \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Template_button_click_11_listener() {
          return ctx.askAiAboutGuide();
        });
        \u0275\u0275element(12, "mat-icon", 8);
        \u0275\u0275elementStart(13, "span");
        \u0275\u0275text(14);
        \u0275\u0275pipe(15, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "button", 9);
        \u0275\u0275listener("click", function SupportGuideDetailPageComponent_Template_button_click_16_listener() {
          return ctx.openTicketFromGuide();
        });
        \u0275\u0275elementStart(17, "span");
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(20, "div", 10);
        \u0275\u0275template(21, SupportGuideDetailPageComponent_Conditional_21_Template, 2, 0, "div", 11)(22, SupportGuideDetailPageComponent_Conditional_22_Template, 7, 6, "div", 12)(23, SupportGuideDetailPageComponent_Conditional_23_Template, 29, 21, "div", 13);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 5, "supportHub.guideDetail.backToGuides"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.categoryLabel() ? 9 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 7, "supportHub.guideDetail.askAiAboutThis"));
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 9, "supportHub.guideDetail.needHumanHelp"));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 21 : ctx.notFound() || !ctx.article() ? 22 : 23);
      }
    }, dependencies: [
      FormsModule,
      NgSelectOption,
      \u0275NgSelectMultipleOption,
      DefaultValueAccessor,
      SelectControlValueAccessor,
      NgControlStatus,
      NgModel,
      NgClass,
      MatIconModule,
      MatIcon,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      TranslocoModule,
      TranslocoPipe,
      SafeHtmlDirective
    ], styles: ['@charset "UTF-8";\n\n\n\n.guide-toc-nav[_ngcontent-%COMP%] {\n  scroll-target-group: auto;\n}\n.guide-toc-link[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  padding: 0.375rem 0 0.375rem 0.75rem;\n  border-inline-start: 2px solid transparent;\n  font-size: 0.75rem;\n  line-height: 1.35;\n  color: #71717a;\n  transition: color 150ms ease, border-color 150ms ease;\n}\n.guide-toc-link[_ngcontent-%COMP%]:hover {\n  color: #18181b;\n}\n.guide-toc-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n  border-radius: 0.25rem;\n}\n.guide-toc-link[_ngcontent-%COMP%]:is(:target-current, .target-current) {\n  color: #18181b;\n  border-inline-start-color: #18181b;\n  font-weight: 600;\n}\n.dark[_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n}\n.dark[_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%]:hover {\n  color: #fafafa;\n}\n.dark[_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #f4f4f5;\n}\n.dark[_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%]:is(:target-current, .target-current), .dark   [_nghost-%COMP%]   .guide-toc-link[_ngcontent-%COMP%]:is(:target-current, .target-current) {\n  color: #fafafa;\n  border-inline-start-color: #fafafa;\n}\n.guide-code-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.25rem;\n  overflow-x: auto;\n  border-block-end: 1px solid rgba(161, 161, 170, 0.2);\n}\n.guide-code-tab[_ngcontent-%COMP%] {\n  position: relative;\n  flex: none;\n  padding: 0.5rem 0.75rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: #a1a1aa;\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.guide-code-tab[_ngcontent-%COMP%]:hover {\n  color: #fafafa;\n}\n.guide-code-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #f4f4f5;\n  outline-offset: -2px;\n  border-radius: 0.25rem;\n}\n.guide-code-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.guide-code-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0 0;\n  border-block-end: 2px solid #f4f4f5;\n}\n.guide-table-wrapper[_ngcontent-%COMP%] {\n  overflow: auto;\n  max-inline-size: 100%;\n  container-type: inline-size;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.75rem;\n  background: #ffffff;\n  --scrollbar-thumb: #a1a1aa;\n  --scrollbar-track: transparent;\n  scrollbar-width: thin;\n  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);\n}\n.guide-table-wrapper[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n.dark[_nghost-%COMP%]   .guide-table-wrapper[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .guide-table-wrapper[_ngcontent-%COMP%] {\n  border-color: #27272a;\n  background: #18181b;\n  --scrollbar-thumb: #52525b;\n}\n.dark[_nghost-%COMP%]   .guide-table-wrapper[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .guide-table-wrapper[_ngcontent-%COMP%]:focus-visible {\n  outline-color: #f4f4f5;\n}\n@supports not (scrollbar-color: auto) {\n  .guide-table-wrapper[_ngcontent-%COMP%] {\n    scrollbar-width: auto;\n  }\n  .guide-table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n    width: 8px;\n    height: 8px;\n  }\n  .guide-table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n    background: var(--scrollbar-thumb);\n    border-radius: 9999px;\n  }\n  .guide-table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n    background: var(--scrollbar-track);\n  }\n}\n.guide-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n  font-size: 0.8125rem;\n  text-align: left;\n}\n.guide-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n  padding: 0.625rem 0.875rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: #71717a;\n  background: #fafafa;\n  border-block-end: 1px solid #e4e4e7;\n  white-space: nowrap;\n}\n.guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem 0.875rem;\n  vertical-align: top;\n  border-block-end: 1px solid #f4f4f5;\n  color: #3f3f46;\n}\n.guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #18181b;\n}\n.guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   th[_ngcontent-%COMP%], \n.guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-block-end: 0;\n}\n.dark[_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n  background: #09090b;\n  border-block-end-color: #27272a;\n}\n.dark[_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.dark[_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-block-end-color: #27272a;\n  color: #d4d4d8;\n}\n.dark[_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #fafafa;\n}\n@container (width < 560px) {\n  .guide-table[_ngcontent-%COMP%], \n   .guide-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%], \n   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%], \n   .guide-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], \n   .guide-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   .guide-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .guide-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    padding: 0.75rem 0.875rem;\n    border-block-end: 1px solid #e4e4e7;\n  }\n  .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n    border-block-end: 0;\n  }\n  .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    padding: 0.25rem 0;\n    border-block-end: 0;\n  }\n  .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%]::before {\n    content: attr(data-label) ": ";\n    font-weight: 600;\n    color: #71717a;\n  }\n}\n@container (width < 560px) {\n  .dark[_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    border-block-end-color: #27272a;\n  }\n  .dark[_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%]::before, .dark   [_nghost-%COMP%]   .guide-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[data-label][_ngcontent-%COMP%]::before {\n    color: #a1a1aa;\n  }\n}\n/*# sourceMappingURL=support-guide-detail-page.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupportGuideDetailPageComponent, [{
    type: Component,
    args: [{ selector: "app-support-guide-detail-page", standalone: true, imports: [
      FormsModule,
      NgClass,
      MatIconModule,
      MatProgressSpinnerModule,
      TranslocoModule,
      SafeHtmlDirective
    ], template: `<div class="min-h-full w-full bg-[#FAFAFA] dark:bg-zinc-950">
    <!-- Full-Bleed Monochrome Breadcrumb Header -->
    <header class="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-lg font-medium text-zinc-600 transition hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:text-zinc-300 dark:hover:text-white dark:focus-visible:ring-zinc-100/30"
                    (click)="backToGuides()"
                    data-testid="guide-back-btn"
                >
                    <mat-icon class="icon-size-3.5" svgIcon="heroicons_outline:arrow-left"></mat-icon>
                    <span>{{ 'supportHub.guideDetail.backToGuides' | transloco }}</span>
                </button>
                @if (categoryLabel()) {
                    <span aria-hidden="true" class="text-zinc-300 dark:text-zinc-700">/</span>
                    <span class="font-medium text-zinc-900 dark:text-zinc-100">{{ categoryLabel() }}</span>
                }
            </nav>

            <div class="flex items-center gap-2">
                <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100/30"
                    (click)="askAiAboutGuide()"
                >
                    <mat-icon class="icon-size-3.5 text-zinc-500 dark:text-zinc-400" svgIcon="heroicons_outline:chat-bubble-oval-left-ellipsis"></mat-icon>
                    <span>{{ 'supportHub.guideDetail.askAiAboutThis' | transloco }}</span>
                </button>
                <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100/40"
                    (click)="openTicketFromGuide()"
                >
                    <span>{{ 'supportHub.guideDetail.needHumanHelp' | transloco }}</span>
                </button>
            </div>
        </div>
    </header>

    <div class="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        @if (loading()) {
            <div class="flex items-center justify-center py-24">
                <mat-progress-spinner diameter="28" mode="indeterminate"></mat-progress-spinner>
            </div>
        } @else if (notFound() || !article()) {
            <div class="rounded-2xl border border-zinc-200/85 bg-white py-16 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
                <p class="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {{ 'supportHub.guideDetail.notFoundTitle' | transloco }}
                </p>
                <button
                    type="button"
                    class="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    (click)="backToGuides()"
                >
                    {{ 'supportHub.guideDetail.backToGuides' | transloco }}
                </button>
            </div>
        } @else {
            @let guide = article()!;

            <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <!-- MAIN EDITORIAL COLUMN -->
                <article
                    class="min-w-0 divide-y divide-zinc-200/80 rounded-2xl border border-zinc-200/85 bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90"
                    [ngClass]="guide.interactiveApi ? 'lg:col-span-7' : 'lg:col-span-9'"
                >
                    <!-- Document Header & Overview -->
                    <header id="overview" tabindex="-1" class="pb-8 focus:outline-none">
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            <span class="font-semibold text-indigo-600 dark:text-indigo-400">{{ categoryLabel() }}</span>
                            <span aria-hidden="true">\xB7</span>
                            <span class="tabular-nums">{{ guide.readTimeMinutes || 2 }} {{ 'supportHub.guideDetail.minRead' | transloco }}</span>
                            @if (guide.difficulty) {
                                <span aria-hidden="true">\xB7</span>
                                <span class="capitalize">{{ guide.difficulty }}</span>
                            }
                        </div>

                        <h1 class="mt-2.5 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                            {{ guide.title }}
                        </h1>
                        <p class="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-300">
                            {{ guide.summary }}
                        </p>

                        <div
                            class="prose prose-sm mt-6 max-w-none text-zinc-700 prose-headings:font-semibold prose-strong:text-zinc-900 dark:prose-invert dark:text-zinc-300 dark:prose-strong:text-zinc-100"
                            [appSafeHtml]="formattedBodyHtml()"
                        ></div>

                        @if (guide.quickActions && guide.quickActions.length > 0) {
                            <div class="mt-6 flex flex-wrap items-center gap-2">
                                @for (action of guide.quickActions; track action.route) {
                                    <button
                                        type="button"
                                        class="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100/30"
                                        (click)="navigateToRoute(action.route)"
                                    >
                                        <span>{{ action.label }}</span>
                                        <mat-icon class="icon-size-3.5 text-zinc-400" svgIcon="heroicons_outline:arrow-right"></mat-icon>
                                    </button>
                                }
                            </div>
                        }
                    </header>

                    <!-- Live Plans & Pricing Table (Synced Directly from Active Database) -->
                    @if (livePlans().length > 0) {
                        <section id="live-plans" tabindex="-1" class="py-8 focus:outline-none" data-testid="guide-live-plans-section">
                            <div class="mb-4">
                                <h2 id="live-plans-caption" class="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                                    Active Plans &amp; Live Pricing
                                </h2>
                                <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                    Loaded directly from Verifik's active database catalog.
                                </p>
                            </div>

                            <div tabindex="0" role="region" aria-labelledby="live-plans-caption" class="guide-table-wrapper">
                                <table class="guide-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">Plan</th>
                                            <th scope="col">Price</th>
                                            <th scope="col">Included Quotas &amp; Rates</th>
                                            <th scope="col" class="text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @for (plan of livePlans(); track plan.code) {
                                            <tr>
                                                <th scope="row">
                                                    <div class="font-semibold text-zinc-900 dark:text-zinc-100">{{ plan.name }}</div>
                                                    <div class="mt-0.5 text-[11px] font-normal text-zinc-500 dark:text-zinc-400">{{ plan.productLabel }}</div>
                                                </th>
                                                <td data-label="Price" class="whitespace-nowrap font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                                                    {{ formatUsd(plan.priceUsd) }}<span class="text-xs font-normal text-zinc-500">/{{ plan.intervalLabel }}</span>
                                                </td>
                                                <td data-label="Included">
                                                    @if (plan.highlights.length > 0) {
                                                        <ul class="space-y-0.5 text-xs text-zinc-600 dark:text-zinc-300">
                                                            @for (item of plan.highlights; track item) {
                                                                <li>{{ item }}</li>
                                                            }
                                                        </ul>
                                                    } @else {
                                                        <span class="text-xs text-zinc-500">{{ plan.description || '\u2014' }}</span>
                                                    }
                                                </td>
                                                <td data-label="Action" class="whitespace-nowrap text-right">
                                                    <button
                                                        type="button"
                                                        class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                                                        (click)="navigateToRoute(plan.route)"
                                                    >
                                                        <span>View plan</span>
                                                        <mat-icon class="icon-size-3.5" svgIcon="heroicons_outline:arrow-right"></mat-icon>
                                                    </button>
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    }

                    <!-- Structured Comparison Table -->
                    @if (guide.comparisonTable; as table) {
                        <section id="comparison" tabindex="-1" class="py-8 focus:outline-none">
                            <h2 id="comparison-caption" class="mb-4 text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                                {{ table.caption }}
                            </h2>
                            <div tabindex="0" role="region" aria-labelledby="comparison-caption" class="guide-table-wrapper">
                                <table class="guide-table">
                                    <thead>
                                        <tr>
                                            @for (col of table.columns; track col) {
                                                <th scope="col">{{ col }}</th>
                                            }
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @for (row of table.rows; track $index) {
                                            <tr>
                                                @for (cell of row; track $index; let colIdx = $index) {
                                                    @if (colIdx === 0) {
                                                        <th scope="row">{{ cell }}</th>
                                                    } @else {
                                                        <td [attr.data-label]="table.columns[colIdx]">{{ cell }}</td>
                                                    }
                                                }
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    }

                    <!-- Clean Vertical Step-by-Step Timeline -->
                    @if (guide.steps && guide.steps.length > 0) {
                        <section id="steps" tabindex="-1" class="py-8 focus:outline-none">
                            <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                                {{ 'supportHub.guideDetail.stepByStep' | transloco }}
                            </h2>
                            <ol class="mt-5 space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-800">
                                @for (step of guide.steps; track step.title; let idx = $index) {
                                    <li class="relative">
                                        <span class="absolute -left-[33px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-zinc-300 bg-white font-mono text-[10px] font-semibold tabular-nums text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                                            {{ idx + 1 }}
                                        </span>
                                        <h3 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                            {{ step.title }}
                                        </h3>
                                        <p class="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-300">
                                            {{ step.detail }}
                                        </p>
                                        @if (step.actionRoute) {
                                            <button
                                                type="button"
                                                class="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                                                (click)="navigateToRoute(step.actionRoute)"
                                            >
                                                <span>{{ step.actionLabel }}</span>
                                                <mat-icon class="icon-size-3.5" svgIcon="heroicons_outline:arrow-right"></mat-icon>
                                            </button>
                                        }
                                    </li>
                                }
                            </ol>
                        </section>
                    }

                    <!-- Live Endpoints Table from MongoDB -->
                    @if (liveEndpoints().length > 0) {
                        <section id="endpoints" tabindex="-1" class="py-8 focus:outline-none">
                            <div class="mb-4">
                                <h2 id="live-endpoints-caption" class="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                                    {{ 'supportHub.guideDetail.liveEndpointsTitle' | transloco }}
                                </h2>
                                <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                    {{ 'supportHub.guideDetail.liveEndpointsSubtitle' | transloco }}
                                </p>
                            </div>

                            <div tabindex="0" role="region" aria-labelledby="live-endpoints-caption" class="guide-table-wrapper">
                                <table class="guide-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">Endpoint</th>
                                            <th scope="col">Path</th>
                                            <th scope="col">Live Price</th>
                                            <th scope="col" class="text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @for (ep of liveEndpoints(); track ep.code) {
                                            <tr>
                                                <th scope="row">{{ ep.name }}</th>
                                                <td data-label="Path" class="font-mono text-xs text-zinc-600 dark:text-zinc-300">
                                                    <span class="mr-1.5 font-semibold text-indigo-600 dark:text-indigo-400">{{ ep.method }}</span>
                                                    <span>{{ ep.url || ep.code }}</span>
                                                </td>
                                                <td data-label="Live Price" class="whitespace-nowrap font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                                                    \${{ ep.priceUsd.toFixed(2) }} <span class="text-[11px] font-normal text-zinc-500">USD</span>
                                                </td>
                                                <td data-label="Action" class="whitespace-nowrap text-right">
                                                    <button
                                                        type="button"
                                                        class="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                                                        (click)="openInPostman(ep.code)"
                                                    >
                                                        <span>{{ 'supportHub.guideDetail.tryInSmartCheck' | transloco }}</span>
                                                        <mat-icon class="icon-size-3.5" svgIcon="heroicons_outline:arrow-right"></mat-icon>
                                                    </button>
                                                </td>
                                            </tr>
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    }

                    <!-- Editorial Notes Callout (Crisp Verifik Indigo/Blue Gradient Alert) -->
                    @if (guide.proTips && guide.proTips.length > 0) {
                        <section id="notes" tabindex="-1" class="pt-8 focus:outline-none">
                            <div class="rounded-xl border border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white p-4 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900">
                                <h2 class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                                    <mat-icon class="icon-size-4 text-indigo-600 dark:text-indigo-400" svgIcon="heroicons_outline:light-bulb"></mat-icon>
                                    <span>{{ 'supportHub.guideDetail.proTips' | transloco }}</span>
                                </h2>
                                <ul class="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-200">
                                    @for (tip of guide.proTips; track tip) {
                                        <li>{{ tip }}</li>
                                    }
                                </ul>
                            </div>
                        </section>
                    }
                </article>

                <!-- RIGHT STICKY RAIL: TOC + Interactive Playground + Related Guides -->
                <aside class="space-y-8" [ngClass]="guide.interactiveApi ? 'lg:col-span-5' : 'lg:col-span-3'">
                    <div class="sticky top-6 space-y-6">
                        <!-- On-Page Table of Contents (Scrollspy) -->
                        @if (tocSections().length > 1) {
                            <nav aria-label="On this page" class="guide-toc-nav hidden lg:block">
                                <div class="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    On this page
                                </div>
                                <div class="border-l border-zinc-200 dark:border-zinc-800">
                                    @for (sec of tocSections(); track sec.id) {
                                        <a
                                            [href]="'#' + sec.id"
                                            class="guide-toc-link -ml-px"
                                            [class.target-current]="activeSectionId() === sec.id"
                                            [attr.aria-current]="activeSectionId() === sec.id ? 'true' : null"
                                            (click)="scrollToSection(sec.id, $event)"
                                        >
                                            {{ sec.labelKey ? (sec.labelKey | transloco) : sec.fallbackLabel }}
                                        </a>
                                    }
                                </div>
                            </nav>
                        }

                        <!-- Interactive API Playground (Clean Monochrome Code Frame) -->
                        @if (guide.interactiveApi; as api) {
                            <section
                                class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90"
                                data-testid="guide-interactive-helper"
                            >
                                <div class="border-b border-zinc-200/80 px-4 py-3.5 dark:border-zinc-800">
                                    <div class="flex items-center gap-2 font-mono text-xs">
                                        <span class="rounded bg-indigo-50 px-1.5 py-0.5 font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">{{ api.method }}</span>
                                        <code class="truncate text-zinc-800 dark:text-zinc-200">{{ api.path }}</code>
                                    </div>
                                    <h2 class="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        {{ api.title }}
                                    </h2>
                                    <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                                        {{ api.description }}
                                    </p>
                                </div>

                                <div class="space-y-4 p-4">
                                    @if (api.params && api.params.length > 0) {
                                        <div class="space-y-2.5">
                                            @for (param of api.params; track param.name) {
                                                <div>
                                                    <label class="mb-1 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300">
                                                        <span>
                                                            {{ param.label }}
                                                            <code class="ml-1 font-mono text-[10px] text-zinc-400 dark:text-zinc-500">{{ param.name }}</code>
                                                        </span>
                                                        @if (param.required) {
                                                            <span class="text-[10px] text-rose-500">*</span>
                                                        }
                                                    </label>

                                                    @if (param.options && param.options.length > 0) {
                                                        <select
                                                            class="w-full rounded-xl border border-zinc-200/90 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 transition focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500 dark:focus:bg-zinc-900"
                                                            [ngModel]="paramValues()[param.name] || ''"
                                                            (ngModelChange)="updateParam(param.name, $event)"
                                                        >
                                                            @for (opt of param.options; track opt) {
                                                                <option [value]="opt">{{ opt }}</option>
                                                            }
                                                        </select>
                                                    } @else {
                                                        <input
                                                            type="text"
                                                            class="w-full rounded-xl border border-zinc-200/90 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 transition focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500 dark:focus:bg-zinc-900"
                                                            [ngModel]="paramValues()[param.name] || ''"
                                                            (ngModelChange)="updateParam(param.name, $event)"
                                                            [placeholder]="param.placeholder || ''"
                                                        />
                                                    }
                                                </div>
                                            }
                                        </div>
                                    }

                                    <!-- Dark Code Frame with Accessible Tablist -->
                                    <div class="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                                        <div class="flex items-center justify-between px-2">
                                            <div role="tablist" aria-label="Code language" class="guide-code-tablist border-b-0">
                                                @for (lang of ['curl', 'javascript', 'python']; track lang) {
                                                    <button
                                                        type="button"
                                                        role="tab"
                                                        class="guide-code-tab capitalize"
                                                        [attr.aria-selected]="snippetLang() === lang"
                                                        (click)="snippetLang.set($any(lang))"
                                                    >
                                                        {{ lang === 'curl' ? 'cURL' : lang }}
                                                    </button>
                                                }
                                            </div>

                                            <button
                                                type="button"
                                                class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-100/40"
                                                (click)="copySnippet()"
                                                data-testid="guide-copy-snippet-btn"
                                            >
                                                <mat-icon class="icon-size-3.5" svgIcon="heroicons_outline:clipboard-document"></mat-icon>
                                                <span>
                                                    {{ (copiedSnippet() ? 'supportHub.help.copied' : 'supportHub.guideDetail.copyCode') | transloco }}
                                                </span>
                                            </button>
                                        </div>
                                        <pre class="max-h-56 overflow-x-auto border-t border-zinc-800 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100"><code>{{ generatedSnippet() }}</code></pre>
                                    </div>

                                    <div class="flex flex-wrap items-center gap-2">
                                        @if (api.canExecuteLive) {
                                            <button
                                                type="button"
                                                class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:focus-visible:ring-zinc-100/40"
                                                [disabled]="runningCall()"
                                                (click)="runInteractiveCall()"
                                                data-testid="guide-run-call-btn"
                                            >
                                                @if (runningCall()) {
                                                    <mat-progress-spinner diameter="14" mode="indeterminate"></mat-progress-spinner>
                                                } @else {
                                                    <mat-icon
                                                        class="icon-size-3.5 !text-white dark:!text-zinc-900"
                                                        svgIcon="heroicons_outline:play"
                                                    ></mat-icon>
                                                }
                                                <span>{{ 'supportHub.guideDetail.runTestCall' | transloco }}</span>
                                            </button>
                                        }
                                        <button
                                            type="button"
                                            class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 shadow-sm transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100/30"
                                            (click)="openInPostman()"
                                        >
                                            <span>{{ 'supportHub.guideDetail.openPostman' | transloco }}</span>
                                            <mat-icon class="icon-size-3.5" svgIcon="heroicons_outline:arrow-top-right-on-square"></mat-icon>
                                        </button>
                                    </div>

                                    @if (liveResult(); as res) {
                                        <div class="overflow-hidden rounded-xl border border-zinc-200/85 dark:border-zinc-800" data-testid="guide-live-response">
                                            <div class="flex items-center justify-between bg-zinc-50 px-3 py-1.5 text-[11px] dark:bg-zinc-950">
                                                <span class="font-semibold text-zinc-600 dark:text-zinc-300">
                                                    {{ 'supportHub.guideDetail.liveResponse' | transloco }}
                                                </span>
                                                <div class="flex items-center gap-2 font-mono tabular-nums">
                                                    <span [ngClass]="res.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'" class="font-semibold">
                                                        HTTP {{ res.status }}
                                                    </span>
                                                    <span class="text-zinc-400">{{ res.durationMs }} ms</span>
                                                </div>
                                            </div>
                                            <pre class="max-h-56 overflow-auto bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-emerald-300"><code>{{ res.bodyPretty }}</code></pre>
                                        </div>
                                    } @else if (sampleResponsePretty()) {
                                        <div class="overflow-hidden rounded-xl border border-zinc-200/85 dark:border-zinc-800">
                                            <div class="flex items-center justify-between bg-zinc-50 px-3 py-1.5 text-[11px] dark:bg-zinc-950">
                                                <span class="font-semibold text-zinc-600 dark:text-zinc-300">
                                                    {{ 'supportHub.guideDetail.sampleResponse' | transloco }}
                                                </span>
                                                <span class="font-mono tabular-nums text-zinc-400">200 OK</span>
                                            </div>
                                            <pre class="max-h-48 overflow-auto bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-zinc-300"><code>{{ sampleResponsePretty() }}</code></pre>
                                        </div>
                                    }
                                </div>
                            </section>
                        }

                        <!-- Related Guides (Clean Monochrome Card) -->
                        @if (relatedArticles().length > 0) {
                            <section class="rounded-2xl border border-zinc-200/85 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90">
                                <h3 class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                    {{ 'supportHub.guideDetail.relatedGuides' | transloco }}
                                </h3>
                                <ul class="mt-2.5 divide-y divide-zinc-100 dark:divide-zinc-800/80">
                                    @for (rel of relatedArticles(); track rel.id) {
                                        <li>
                                            <button
                                                type="button"
                                                class="group flex w-full items-start justify-between gap-2 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-zinc-100/30"
                                                (click)="openRelatedArticle(rel.id)"
                                            >
                                                <div class="min-w-0">
                                                    <div class="text-xs font-semibold text-zinc-800 transition group-hover:text-indigo-600 dark:text-zinc-200 dark:group-hover:text-indigo-400">
                                                        {{ rel.title }}
                                                    </div>
                                                    <div class="mt-0.5 line-clamp-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                                                        {{ rel.summary }}
                                                    </div>
                                                </div>
                                                <mat-icon class="icon-size-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100" svgIcon="heroicons_outline:chevron-right"></mat-icon>
                                            </button>
                                        </li>
                                    }
                                </ul>
                            </section>
                        }
                    </div>
                </aside>
            </div>
        }
    </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/support-tickets/support-guide-detail-page/support-guide-detail-page.component.scss */\n.guide-toc-nav {\n  scroll-target-group: auto;\n}\n.guide-toc-link {\n  position: relative;\n  display: block;\n  padding: 0.375rem 0 0.375rem 0.75rem;\n  border-inline-start: 2px solid transparent;\n  font-size: 0.75rem;\n  line-height: 1.35;\n  color: #71717a;\n  transition: color 150ms ease, border-color 150ms ease;\n}\n.guide-toc-link:hover {\n  color: #18181b;\n}\n.guide-toc-link:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n  border-radius: 0.25rem;\n}\n.guide-toc-link:is(:target-current, .target-current) {\n  color: #18181b;\n  border-inline-start-color: #18181b;\n  font-weight: 600;\n}\n:host-context(.dark) .guide-toc-link {\n  color: #a1a1aa;\n}\n:host-context(.dark) .guide-toc-link:hover {\n  color: #fafafa;\n}\n:host-context(.dark) .guide-toc-link:focus-visible {\n  outline-color: #f4f4f5;\n}\n:host-context(.dark) .guide-toc-link:is(:target-current, .target-current) {\n  color: #fafafa;\n  border-inline-start-color: #fafafa;\n}\n.guide-code-tablist {\n  display: flex;\n  gap: 0.25rem;\n  overflow-x: auto;\n  border-block-end: 1px solid rgba(161, 161, 170, 0.2);\n}\n.guide-code-tab {\n  position: relative;\n  flex: none;\n  padding: 0.5rem 0.75rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: #a1a1aa;\n  background: transparent;\n  border: 0;\n  cursor: pointer;\n  transition: color 150ms ease;\n}\n.guide-code-tab:hover {\n  color: #fafafa;\n}\n.guide-code-tab:focus-visible {\n  outline: 2px solid #f4f4f5;\n  outline-offset: -2px;\n  border-radius: 0.25rem;\n}\n.guide-code-tab[aria-selected=true] {\n  color: #ffffff;\n}\n.guide-code-tab[aria-selected=true]::after {\n  content: "";\n  position: absolute;\n  inset: auto 0 0;\n  border-block-end: 2px solid #f4f4f5;\n}\n.guide-table-wrapper {\n  overflow: auto;\n  max-inline-size: 100%;\n  container-type: inline-size;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.75rem;\n  background: #ffffff;\n  --scrollbar-thumb: #a1a1aa;\n  --scrollbar-track: transparent;\n  scrollbar-width: thin;\n  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);\n}\n.guide-table-wrapper:focus-visible {\n  outline: 2px solid #18181b;\n  outline-offset: 2px;\n}\n:host-context(.dark) .guide-table-wrapper {\n  border-color: #27272a;\n  background: #18181b;\n  --scrollbar-thumb: #52525b;\n}\n:host-context(.dark) .guide-table-wrapper:focus-visible {\n  outline-color: #f4f4f5;\n}\n@supports not (scrollbar-color: auto) {\n  .guide-table-wrapper {\n    scrollbar-width: auto;\n  }\n  .guide-table-wrapper::-webkit-scrollbar {\n    width: 8px;\n    height: 8px;\n  }\n  .guide-table-wrapper::-webkit-scrollbar-thumb {\n    background: var(--scrollbar-thumb);\n    border-radius: 9999px;\n  }\n  .guide-table-wrapper::-webkit-scrollbar-track {\n    background: var(--scrollbar-track);\n  }\n}\n.guide-table {\n  width: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n  font-size: 0.8125rem;\n  text-align: left;\n}\n.guide-table thead th {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n  padding: 0.625rem 0.875rem;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: #71717a;\n  background: #fafafa;\n  border-block-end: 1px solid #e4e4e7;\n  white-space: nowrap;\n}\n.guide-table tbody th,\n.guide-table tbody td {\n  padding: 0.75rem 0.875rem;\n  vertical-align: top;\n  border-block-end: 1px solid #f4f4f5;\n  color: #3f3f46;\n}\n.guide-table tbody th {\n  font-weight: 600;\n  color: #18181b;\n}\n.guide-table tbody tr:last-child th,\n.guide-table tbody tr:last-child td {\n  border-block-end: 0;\n}\n:host-context(.dark) .guide-table thead th {\n  color: #a1a1aa;\n  background: #09090b;\n  border-block-end-color: #27272a;\n}\n:host-context(.dark) .guide-table tbody th,\n:host-context(.dark) .guide-table tbody td {\n  border-block-end-color: #27272a;\n  color: #d4d4d8;\n}\n:host-context(.dark) .guide-table tbody th {\n  color: #fafafa;\n}\n@container (width < 560px) {\n  .guide-table,\n  .guide-table thead,\n  .guide-table tbody,\n  .guide-table tr,\n  .guide-table th,\n  .guide-table td {\n    display: block;\n  }\n  .guide-table thead {\n    display: none;\n  }\n  .guide-table tbody tr {\n    padding: 0.75rem 0.875rem;\n    border-block-end: 1px solid #e4e4e7;\n  }\n  .guide-table tbody tr:last-child {\n    border-block-end: 0;\n  }\n  .guide-table tbody th,\n  .guide-table tbody td {\n    padding: 0.25rem 0;\n    border-block-end: 0;\n  }\n  .guide-table tbody td[data-label]::before {\n    content: attr(data-label) ": ";\n    font-weight: 600;\n    color: #71717a;\n  }\n}\n@container (width < 560px) {\n  :host-context(.dark) .guide-table tbody tr {\n    border-block-end-color: #27272a;\n  }\n  :host-context(.dark) .guide-table tbody td[data-label]::before {\n    color: #a1a1aa;\n  }\n}\n/*# sourceMappingURL=support-guide-detail-page.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SupportGuideDetailPageComponent, { className: "SupportGuideDetailPageComponent", filePath: "src/app/modules/support-tickets/support-guide-detail-page/support-guide-detail-page.component.ts", lineNumber: 154 });
})();
export {
  SupportGuideDetailPageComponent,
  buildGuideCodeSnippet
};
//# sourceMappingURL=chunk-4PFJ4REJ.js.map
