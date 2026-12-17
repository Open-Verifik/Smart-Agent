import {
  require_browser
} from "./chunk-NN4S4CSJ.js";
import {
  MatRadioButton,
  MatRadioGroup,
  MatRadioModule
} from "./chunk-57JVWJZL.js";
import {
  MarkdownPipe
} from "./chunk-VYYTDJUV.js";
import {
  POSTMAN_HISTORY_PREFILL_STORAGE_KEY
} from "./chunk-VSNTZOG6.js";
import {
  AgentWalletService
} from "./chunk-4Q7HN5DF.js";
import "./chunk-KEYNDOVH.js";
import "./chunk-PMNUIYE2.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-PZPRJNYO.js";
import "./chunk-MJT3HIGZ.js";
import {
  AuthModalComponent
} from "./chunk-KYSZ2X3I.js";
import "./chunk-CZGV5BIJ.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-EWT2CZE3.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-HJZ4SAGZ.js";
import "./chunk-3ID7RUMT.js";
import "./chunk-LQZIFUC2.js";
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
  TranslocoService
} from "./chunk-6OLU52GS.js";
import "./chunk-PGNMFAPX.js";
import "./chunk-26JZGUXI.js";
import "./chunk-P3KVGDMC.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  Router
} from "./chunk-7WWERYGF.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef
} from "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  DecimalPipe,
  HttpClient,
  Inject,
  Input,
  NgClass,
  NgIf,
  SlicePipe,
  ViewChild,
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
  ɵɵdirectiveInject,
  ɵɵelement,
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
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/chat/chat.component.ts
var QRCode = __toESM(require_browser());

// src/app/modules/chat/agent-erc8004/agent-erc8004.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function AgentErc8004Component_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "div", 2);
    \u0275\u0275elementEnd();
  }
}
function AgentErc8004Component_Conditional_2_For_42_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "a", 31)(2, "mat-icon", 23);
    \u0275\u0275text(3, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 32);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 33);
    \u0275\u0275text(8, "open_in_new");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const feedback_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.snowtraceUrl + "/tx/" + feedback_r1.paymentProof, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Tx: ", \u0275\u0275pipeBind3(6, 2, feedback_r1.paymentProof, 0, 8), "...");
  }
}
function AgentErc8004Component_Conditional_2_For_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 20)(2, "div", 21)(3, "div", 22)(4, "mat-icon", 23);
    \u0275\u0275text(5, "person");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 24);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 25);
    \u0275\u0275text(10, "\u2022");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 25);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 26)(15, "mat-icon", 27);
    \u0275\u0275text(16, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 28);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "p", 29);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, AgentErc8004Component_Conditional_2_For_42_Conditional_21_Template, 9, 6, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feedback_r1 = ctx.$implicit;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(8, 5, feedback_r1.client, 0, 6), "... ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 9, "chat.agentInfo.verifiedClient"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(feedback_r1.rating);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(' "', feedback_r1.comment, '" ');
    \u0275\u0275advance();
    \u0275\u0275conditional(feedback_r1.paymentProof ? 21 : -1);
  }
}
function AgentErc8004Component_Conditional_2_ForEmpty_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "chat.agentInfo.noReviews"), " ");
  }
}
function AgentErc8004Component_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4);
    \u0275\u0275text(2, " \u{1F916} ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "h3", 5);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 6);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 7)(9, "div", 8)(10, "div", 9);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 10);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 11)(16, "div", 9);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 10);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 11)(22, "div", 9);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 10);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 12);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "a", 13);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 14)(35, "h4", 15);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275elementStart(38, "span", 16);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 17);
    \u0275\u0275repeaterCreate(41, AgentErc8004Component_Conditional_2_For_42_Template, 22, 11, "div", 18, _forTrack0, false, AgentErc8004Component_Conditional_2_ForEmpty_43_Template, 3, 3, "div", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.agentInfo.identity.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.agentInfo.identity.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (ctx_r1.agentInfo.reputation.averageRating == null ? null : ctx_r1.agentInfo.reputation.averageRating.toFixed(1)) || "0.0", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 14, "chat.agentInfo.rating"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.agentInfo.reputation.totalFeedbacks || 0, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(20, 16, "chat.agentInfo.reviews"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.agentInfo.identity.active ? \u0275\u0275pipeBind1(24, 18, "chat.agentInfo.on") : \u0275\u0275pipeBind1(25, 20, "chat.agentInfo.off"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 22, "chat.agentInfo.status"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.agentInfo.identity.agentAddress, " ");
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.snowtraceUrl + "/token/0x7c6a168455C94092f8d51aBC515B73f4Ed9813a6?a=1", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(33, 24, "chat.agentInfo.viewSnowtrace"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 26, "chat.agentInfo.recentReviews"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.agentInfo.reputation.totalFeedbacks, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.sortedFeedbacks);
  }
}
var AgentErc8004Component = class _AgentErc8004Component {
  constructor() {
    this.agentInfo = null;
  }
  get sortedFeedbacks() {
    return this.agentInfo?.feedbacks ? [...this.agentInfo.feedbacks].reverse().slice(0, 10) : [];
  }
  /**
   * Get the appropriate Snowtrace URL based on environment
   */
  get snowtraceUrl() {
    if (environment.isTestnet !== void 0) {
      return environment.isTestnet ? "https://testnet.snowtrace.io" : "https://snowtrace.io";
    }
    if (environment.chainId) {
      return environment.chainId === 43113 ? "https://testnet.snowtrace.io" : "https://snowtrace.io";
    }
    const rpcUrl = environment.rpcUrl || "";
    const isTestnet = rpcUrl.includes("test") || rpcUrl.includes("fuji") || rpcUrl.includes("43113");
    return isTestnet ? "https://testnet.snowtrace.io" : "https://snowtrace.io";
  }
  static {
    this.\u0275fac = function AgentErc8004Component_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AgentErc8004Component)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AgentErc8004Component, selectors: [["app-agent-erc8004"]], inputs: { agentInfo: "agentInfo" }, decls: 3, vars: 1, consts: [[1, "space-y-4"], [1, "flex", "justify-center", "p-4"], [1, "w-6", "h-6", "border-2", "border-blue-500", "border-t-transparent", "rounded-full", "animate-spin"], [1, "flex", "items-start", "gap-4"], [1, "w-16", "h-16", "rounded-full", "bg-slate-100", "flex", "items-center", "justify-center", "text-2xl"], [1, "font-bold", "text-lg", "dark:text-white"], [1, "text-sm", "text-slate-500"], [1, "grid", "grid-cols-3", "gap-2", "bg-slate-50", "dark:bg-slate-800", "p-3", "rounded-lg"], [1, "text-center"], [1, "font-bold", "text-xl", "dark:text-white"], [1, "text-[10px]", "text-slate-500", "uppercase"], [1, "text-center", "border-l", "border-slate-200", "dark:border-slate-700"], [1, "p-3", "bg-slate-50", "dark:bg-slate-800", "rounded-lg", "text-xs", "font-mono", "break-all", "text-slate-600", "dark:text-slate-300"], ["target", "_blank", "rel", "noopener noreferrer", 1, "block", "text-center", "text-sm", "text-blue-600", "hover:underline", 3, "href"], [1, "pt-2", "border-t", "border-slate-100", "dark:border-slate-800", "mt-2"], [1, "text-sm", "font-semibold", "text-slate-900", "dark:text-white", "mb-4", "flex", "items-center", "gap-2"], [1, "px-2", "py-0.5", "rounded-full", "bg-slate-100", "dark:bg-slate-800", "text-xs", "text-slate-500", "font-normal", "border", "border-slate-200", "dark:border-slate-700"], [1, "flex", "flex-col", "gap-3"], [1, "group", "p-4", "bg-white", "dark:bg-slate-800/50", "border", "border-slate-200", "dark:border-slate-700", "hover:border-slate-300", "dark:hover:border-slate-600", "rounded-xl", "transition-all", "shadow-sm", "hover:shadow-md"], [1, "text-center", "py-6", "text-slate-400", "text-sm", "bg-slate-50", "dark:bg-slate-800/50", "rounded-xl", "border", "border-dashed", "border-slate-200", "dark:border-slate-700"], [1, "flex", "items-start", "justify-between", "mb-2"], [1, "flex", "items-center", "gap-2"], [1, "w-6", "h-6", "rounded-full", "bg-slate-100", "dark:bg-slate-700", "flex", "items-center", "justify-center", "text-[10px]", "font-bold", "text-slate-500", "dark:text-slate-400"], [1, "!w-3", "!h-3", "!text-[12px]"], [1, "text-xs", "font-semibold", "text-slate-700", "dark:text-slate-200", "font-mono"], [1, "text-[10px]", "text-slate-400"], [1, "flex", "items-center", "gap-1", "bg-yellow-50", "dark:bg-yellow-900/20", "px-2", "py-1", "rounded-md", "border", "border-yellow-100", "dark:border-yellow-900/30"], [1, "!w-3", "!h-3", "!text-[12px]", "text-yellow-600", "dark:text-yellow-500"], [1, "text-xs", "font-bold", "text-yellow-700", "dark:text-yellow-500"], [1, "text-sm", "text-slate-600", "dark:text-slate-300", "leading-relaxed", "mb-3", "pl-8"], [1, "pl-8", "flex", "items-center", "gap-2"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "items-center", "gap-1.5", "px-2.5", "py-1", "rounded-md", "bg-slate-50", "dark:bg-slate-900", "text-[10px]", "font-medium", "text-slate-500", "hover:text-blue-600", "hover:bg-blue-50", "dark:hover:bg-blue-900/20", "transition-colors", "border", "border-slate-100", "dark:border-slate-800", 3, "href"], [1, "font-mono"], [1, "!w-2.5", "!h-2.5", "!text-[10px]", "opacity-50"]], template: function AgentErc8004Component_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, AgentErc8004Component_Conditional_1_Template, 2, 0, "div", 1)(2, AgentErc8004Component_Conditional_2_Template, 44, 28);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.agentInfo ? 1 : 2);
      }
    }, dependencies: [CommonModule, SlicePipe, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AgentErc8004Component, [{
    type: Component,
    args: [{ selector: "app-agent-erc8004", standalone: true, imports: [CommonModule, MatIconModule, TranslocoModule], template: `<div class="space-y-4">
  @if (!agentInfo) {
    <div class="flex justify-center p-4">
      <div
        class="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"
      ></div>
    </div>
  } @else {
    <div class="flex items-start gap-4">
      <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl">
        \u{1F916}
      </div>
      <div>
        <h3 class="font-bold text-lg dark:text-white">
          {{ agentInfo.identity.name }}
        </h3>
        <p class="text-sm text-slate-500">{{ agentInfo.identity.description }}</p>
      </div>
    </div>
    <!-- Stats -->
    <div class="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg">
      <div class="text-center">
        <div class="font-bold text-xl dark:text-white">
          {{ agentInfo.reputation.averageRating?.toFixed(1) || '0.0' }}
        </div>
        <div class="text-[10px] text-slate-500 uppercase">
          {{ 'chat.agentInfo.rating' | transloco }}
        </div>
      </div>
      <div class="text-center border-l border-slate-200 dark:border-slate-700">
        <div class="font-bold text-xl dark:text-white">
          {{ agentInfo.reputation.totalFeedbacks || 0 }}
        </div>
        <div class="text-[10px] text-slate-500 uppercase">
          {{ 'chat.agentInfo.reviews' | transloco }}
        </div>
      </div>
      <div class="text-center border-l border-slate-200 dark:border-slate-700">
        <div class="font-bold text-xl dark:text-white">
          {{
            agentInfo.identity.active
              ? ('chat.agentInfo.on' | transloco)
              : ('chat.agentInfo.off' | transloco)
          }}
        </div>
        <div class="text-[10px] text-slate-500 uppercase">
          {{ 'chat.agentInfo.status' | transloco }}
        </div>
      </div>
    </div>
    <!-- Address -->
    <div
      class="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg text-xs font-mono break-all text-slate-600 dark:text-slate-300"
    >
      {{ agentInfo.identity.agentAddress }}
    </div>

    <!-- Link -->
    <a
      [href]="snowtraceUrl + '/token/0x7c6a168455C94092f8d51aBC515B73f4Ed9813a6?a=1'"
      target="_blank"
      rel="noopener noreferrer"
      class="block text-center text-sm text-blue-600 hover:underline"
    >
      {{ 'chat.agentInfo.viewSnowtrace' | transloco }}
    </a>

    <!-- Reviews -->
    <div class="pt-2 border-t border-slate-100 dark:border-slate-800 mt-2">
      <h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        {{ 'chat.agentInfo.recentReviews' | transloco }}
        <span
          class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs text-slate-500 font-normal border border-slate-200 dark:border-slate-700"
        >
          {{ agentInfo.reputation.totalFeedbacks }}
        </span>
      </h4>

      <div class="flex flex-col gap-3">
        @for (feedback of sortedFeedbacks; track feedback.id) {
          <div
            class="group p-4 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-xl transition-all shadow-sm hover:shadow-md"
          >
            <!-- Header: User & Rating -->
            <div class="flex items-start justify-between mb-2">
              <div class="flex items-center gap-2">
                <div
                  class="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-500 dark:text-slate-400"
                >
                  <mat-icon class="!w-3 !h-3 !text-[12px]">person</mat-icon>
                </div>
                <span class="text-xs font-semibold text-slate-700 dark:text-slate-200 font-mono">
                  {{ feedback.client | slice: 0 : 6 }}...
                </span>
                <span class="text-[10px] text-slate-400">\u2022</span>
                <span class="text-[10px] text-slate-400">{{
                  'chat.agentInfo.verifiedClient' | transloco
                }}</span>
              </div>

              <div
                class="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-md border border-yellow-100 dark:border-yellow-900/30"
              >
                <mat-icon class="!w-3 !h-3 !text-[12px] text-yellow-600 dark:text-yellow-500"
                  >star</mat-icon
                >
                <span class="text-xs font-bold text-yellow-700 dark:text-yellow-500">{{
                  feedback.rating
                }}</span>
              </div>
            </div>

            <!-- Comment -->
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3 pl-8">
              "{{ feedback.comment }}"
            </p>

            <!-- Metadata / Proof -->
            @if (feedback.paymentProof) {
              <div class="pl-8 flex items-center gap-2">
                <a
                  [href]="snowtraceUrl + '/tx/' + feedback.paymentProof"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-900 text-[10px] font-medium text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors border border-slate-100 dark:border-slate-800"
                >
                  <mat-icon class="!w-3 !h-3 !text-[12px]">receipt_long</mat-icon>
                  <span class="font-mono">Tx: {{ feedback.paymentProof | slice: 0 : 8 }}...</span>
                  <mat-icon class="!w-2.5 !h-2.5 !text-[10px] opacity-50">open_in_new</mat-icon>
                </a>
              </div>
            }
          </div>
        } @empty {
          <div
            class="text-center py-6 text-slate-400 text-sm bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700"
          >
            {{ 'chat.agentInfo.noReviews' | transloco }}
          </div>
        }
      </div>
    </div>
  }
</div>
` }]
  }], null, { agentInfo: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AgentErc8004Component, { className: "AgentErc8004Component", filePath: "src/app/modules/chat/agent-erc8004/agent-erc8004.component.ts", lineNumber: 37 });
})();

// src/app/modules/chat/agent-feedback/agent-feedback.component.ts
var _c0 = () => [1, 2, 3, 4, 5];
function AgentFeedbackComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function AgentFeedbackComponent_For_11_Template_button_click_0_listener() {
      const star_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setRating(star_r2));
    });
    \u0275\u0275elementStart(1, "mat-icon", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const star_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.rating() >= star_r2)("text-amber-500", ctx_r2.rating() >= star_r2)("dark:text-amber-400", ctx_r2.rating() >= star_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.rating() >= star_r2 ? "star" : "star_border");
  }
}
function AgentFeedbackComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function AgentFeedbackComponent_For_14_Template_button_click_0_listener() {
      const tag_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleTag(tag_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.selectedTags().includes(tag_r5))("bg-indigo-50", ctx_r2.selectedTags().includes(tag_r5))("text-indigo-600", ctx_r2.selectedTags().includes(tag_r5))("border-indigo-200", ctx_r2.selectedTags().includes(tag_r5))("bg-white", !ctx_r2.selectedTags().includes(tag_r5))("text-slate-600", !ctx_r2.selectedTags().includes(tag_r5))("border-slate-200", !ctx_r2.selectedTags().includes(tag_r5))("hover:border-indigo-300", !ctx_r2.selectedTags().includes(tag_r5));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tag_r5, " ");
  }
}
function AgentFeedbackComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 20)(2, "mat-icon", 21);
    \u0275\u0275text(3, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "code", 22);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 2, "chat.feedback.linkedTo"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.data.paymentTxHash, " ");
  }
}
function AgentFeedbackComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "mat-icon", 23);
    \u0275\u0275text(2, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "chat.feedback.submitting"));
  }
}
function AgentFeedbackComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "chat.feedback.submit"), " ");
  }
}
var AgentFeedbackComponent = class _AgentFeedbackComponent {
  constructor(_dialogRef, data, _walletService) {
    this._dialogRef = _dialogRef;
    this.data = data;
    this._walletService = _walletService;
    this.rating = signal(0);
    this.comment = signal("");
    this.availableTags = ["fast", "accurate", "helpful", "reliable", "easy-to-use"];
    this.selectedTags = signal([]);
    this.isSubmitting = signal(false);
  }
  setRating(star) {
    this.rating.set(star);
  }
  toggleTag(tag) {
    const current = this.selectedTags();
    if (current.includes(tag)) {
      this.selectedTags.set(current.filter((t) => t !== tag));
    } else {
      this.selectedTags.set([...current, tag]);
    }
  }
  submit() {
    return __async(this, null, function* () {
      if (this.rating() === 0)
        return;
      this.isSubmitting.set(true);
      try {
        const agentTokenId = this.data.agentTokenId || 1;
        const tx = yield this._walletService.submitFeedback(agentTokenId, this.rating(), this.selectedTags(), this.comment(), this.data.paymentTxHash || null);
        console.log("Feedback transaction sent:", tx.hash);
        this._dialogRef.close({ success: true, txHash: tx.hash, tx });
      } catch (error) {
        console.error("Feedback error:", error);
        this._dialogRef.close({ success: false, error });
      } finally {
        this.isSubmitting.set(false);
      }
    });
  }
  close() {
    this._dialogRef.close();
  }
  static {
    this.\u0275fac = function AgentFeedbackComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AgentFeedbackComponent)(\u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA), \u0275\u0275directiveInject(AgentWalletService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AgentFeedbackComponent, selectors: [["app-agent-feedback"]], decls: 29, vars: 19, consts: [[1, "relative", "overflow-hidden", "rounded-3xl", "border", "border-slate-200", "bg-white", "p-6", "text-slate-900", "dark:border-slate-800", "dark:bg-slate-900", "dark:text-white"], ["type", "button", "aria-label", "Close", 1, "close-button", "dark:text-slate-400", "dark:hover:bg-slate-800", "dark:hover:text-white", 3, "click"], [1, "modal-header"], [1, "dark:text-white"], [1, "modal-body"], [1, "rating-stars", "flex", "justify-center", "gap-2", "mb-6"], ["type", "button", 1, "star-button", "text-slate-200", "dark:text-slate-700", "transition-transform", "hover:scale-110", "focus:outline-none", 3, "active", "text-amber-500", "dark:text-amber-400"], [1, "feedback-tags", "flex", "flex-wrap", "justify-center", "gap-2", "mb-6"], [1, "tag", "px-3", "py-1.5", "rounded-full", "text-xs", "font-medium", "border", "transition-all", 3, "selected", "bg-indigo-50", "text-indigo-600", "border-indigo-200", "bg-white", "text-slate-600", "border-slate-200", "hover:border-indigo-300"], [1, "comment-section", "mb-4"], ["rows", "4", 1, "w-full", "p-4", "rounded-xl", "border", "border-slate-200", "dark:border-slate-700", "bg-slate-50", "dark:bg-slate-800", "text-slate-900", "dark:text-white", "placeholder:text-slate-400", "focus:ring-2", "focus:ring-indigo-500/20", "focus:border-indigo-500", "outline-none", "resize-none", "transition-all", 3, "ngModelChange", "ngModel", "placeholder", "disabled"], [1, "payment-link-info", "mb-6", "p-3", "bg-slate-50", "dark:bg-slate-800", "rounded-lg", "text-xs", "text-slate-500", "dark:text-slate-400", "border", "border-slate-100", "dark:border-slate-700"], [1, "feedback-actions", "flex", "gap-3"], ["mat-stroked-button", "", 1, "flex-1", "!h-11", "!rounded-xl", "border-slate-300", "dark:border-slate-600", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", 1, "flex-1", "!h-11", "!rounded-xl", "!bg-indigo-600", "hover:!bg-indigo-700", "text-white", 3, "click", "disabled"], [1, "flex", "items-center", "justify-center", "gap-2"], [1, "feedback-note", "mt-4", "text-center", "text-[10px]", "text-slate-400"], ["type", "button", 1, "star-button", "text-slate-200", "dark:text-slate-700", "transition-transform", "hover:scale-110", "focus:outline-none", 3, "click"], [1, "!w-10", "!h-10", "!text-[40px]"], [1, "tag", "px-3", "py-1.5", "rounded-full", "text-xs", "font-medium", "border", "transition-all", 3, "click"], [1, "flex", "items-center", "gap-2", "mb-1"], [1, "!w-4", "!h-4", "!text-[16px]"], [1, "block", "bg-slate-100", "dark:bg-slate-900", "p-2", "rounded", "border", "border-slate-200", "dark:border-slate-700", "font-mono", "break-all"], [1, "animate-spin", "!w-5", "!h-5", "!text-[20px]"]], template: function AgentFeedbackComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function AgentFeedbackComponent_Template_button_click_1_listener() {
          return ctx.close();
        });
        \u0275\u0275elementStart(2, "mat-icon");
        \u0275\u0275text(3, "close");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 2)(5, "h2", 3);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 4)(9, "div", 5);
        \u0275\u0275repeaterCreate(10, AgentFeedbackComponent_For_11_Template, 3, 7, "button", 6, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "div", 7);
        \u0275\u0275repeaterCreate(13, AgentFeedbackComponent_For_14_Template, 2, 17, "button", 8, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 9)(16, "textarea", 10);
        \u0275\u0275pipe(17, "transloco");
        \u0275\u0275twoWayListener("ngModelChange", function AgentFeedbackComponent_Template_textarea_ngModelChange_16_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.comment, $event) || (ctx.comment = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(18, AgentFeedbackComponent_Conditional_18_Template, 9, 4, "div", 11);
        \u0275\u0275elementStart(19, "div", 12)(20, "button", 13);
        \u0275\u0275listener("click", function AgentFeedbackComponent_Template_button_click_20_listener() {
          return ctx.close();
        });
        \u0275\u0275text(21);
        \u0275\u0275pipe(22, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "button", 14);
        \u0275\u0275listener("click", function AgentFeedbackComponent_Template_button_click_23_listener() {
          return ctx.submit();
        });
        \u0275\u0275template(24, AgentFeedbackComponent_Conditional_24_Template, 6, 3, "div", 15)(25, AgentFeedbackComponent_Conditional_25_Template, 2, 3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div", 16);
        \u0275\u0275text(27);
        \u0275\u0275pipe(28, "transloco");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 10, "chat.feedback.modalTitle"));
        \u0275\u0275advance(4);
        \u0275\u0275repeater(\u0275\u0275pureFunction0(18, _c0));
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.availableTags);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.comment);
        \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(17, 12, "chat.feedback.placeholder"))("disabled", ctx.isSubmitting());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.data.paymentTxHash ? 18 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.isSubmitting());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 14, "chat.feedback.cancel"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.isSubmitting() || ctx.rating() === 0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isSubmitting() ? 24 : 25);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" \u{1F4A1} ", \u0275\u0275pipeBind1(28, 16, "chat.feedback.note"), " ");
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      MatButtonModule,
      MatButton,
      MatIconModule,
      MatIcon,
      MatDialogModule,
      TranslocoModule,
      TranslocoPipe
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  max-width: 480px;\n  margin: 0 auto;\n  position: relative;\n}\n[_nghost-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 1.5rem;\n  padding-top: 0.5rem;\n}\n[_nghost-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.125rem;\n  font-weight: 600;\n  margin: 0;\n  letter-spacing: -0.01em;\n  line-height: 1.5;\n}\n[_nghost-%COMP%]   .close-button[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1.25rem;\n  right: 1.25rem;\n  color: #94a3b8;\n  background: transparent;\n  width: 32px;\n  height: 32px;\n  border: none;\n  cursor: pointer;\n  border-radius: 50%;\n  transition: background-color 0.2s, color 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 10;\n}\n[_nghost-%COMP%]   .close-button[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #475569;\n}\n[_nghost-%COMP%]   .close-button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.star-button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s;\n}\n.star-button.active[_ngcontent-%COMP%] {\n  filter: drop-shadow(0 0 4px rgba(245, 158, 11, 0.3));\n}\n.star-button[_ngcontent-%COMP%]:hover {\n  transform: scale(1.15);\n}\n.tag[_ngcontent-%COMP%] {\n  outline: none;\n}\n.tag.selected[_ngcontent-%COMP%] {\n  border-color: #818cf8;\n  box-shadow: 0 2px 4px rgba(99, 102, 241, 0.1);\n}\n.tag[_ngcontent-%COMP%]:hover:not(.selected) {\n  background-color: #f8fafc;\n}\ntextarea[_ngcontent-%COMP%] {\n  font-family: inherit;\n}\n/*# sourceMappingURL=agent-feedback.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AgentFeedbackComponent, [{
    type: Component,
    args: [{ selector: "app-agent-feedback", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      TranslocoModule
    ], template: `<div class="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white">
  <button
    class="close-button dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
    (click)="close()"
    type="button"
    aria-label="Close"
  >
    <mat-icon>close</mat-icon>
  </button>

  <div class="modal-header">
    <h2 class="dark:text-white">{{ 'chat.feedback.modalTitle' | transloco }}</h2>
  </div>

<div class="modal-body">
  <!-- Star Rating -->
  <div class="rating-stars flex justify-center gap-2 mb-6">
    @for (star of [1, 2, 3, 4, 5]; track star) {
      <button
        type="button"
        class="star-button text-slate-200 dark:text-slate-700 transition-transform hover:scale-110 focus:outline-none"
        [class.active]="rating() >= star"
        [class.text-amber-500]="rating() >= star"
        [class.dark:text-amber-400]="rating() >= star"
        (click)="setRating(star)"
      >
        <mat-icon class="!w-10 !h-10 !text-[40px]">{{
          rating() >= star ? 'star' : 'star_border'
        }}</mat-icon>
      </button>
    }
  </div>

  <!-- Tags -->
  <div class="feedback-tags flex flex-wrap justify-center gap-2 mb-6">
    @for (tag of availableTags; track tag) {
      <button
        class="tag px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
        [class.selected]="selectedTags().includes(tag)"
        [class.bg-indigo-50]="selectedTags().includes(tag)"
        [class.text-indigo-600]="selectedTags().includes(tag)"
        [class.border-indigo-200]="selectedTags().includes(tag)"
        [class.bg-white]="!selectedTags().includes(tag)"
        [class.text-slate-600]="!selectedTags().includes(tag)"
        [class.border-slate-200]="!selectedTags().includes(tag)"
        [class.hover:border-indigo-300]="!selectedTags().includes(tag)"
        (click)="toggleTag(tag)"
      >
        {{ tag }}
      </button>
    }
  </div>

  <!-- Comment -->
  <div class="comment-section mb-4">
    <textarea
      [(ngModel)]="comment"
      [placeholder]="'chat.feedback.placeholder' | transloco"
      class="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none resize-none transition-all"
      rows="4"
      [disabled]="isSubmitting()"
    ></textarea>
  </div>

  <!-- Payment Info -->
  @if (data.paymentTxHash) {
    <div
      class="payment-link-info mb-6 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg text-xs text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-700"
    >
      <div class="flex items-center gap-2 mb-1">
        <mat-icon class="!w-4 !h-4 !text-[16px]">link</mat-icon>
        <span>{{ 'chat.feedback.linkedTo' | transloco }}</span>
      </div>
      <code
        class="block bg-slate-100 dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-700 font-mono break-all"
      >
        {{ data.paymentTxHash }}
      </code>
    </div>
  }

  <!-- Actions -->
  <div class="feedback-actions flex gap-3">
    <button
      mat-stroked-button
      class="flex-1 !h-11 !rounded-xl border-slate-300 dark:border-slate-600"
      (click)="close()"
      [disabled]="isSubmitting()"
    >
      {{ 'chat.feedback.cancel' | transloco }}
    </button>
    <button
      mat-flat-button
      color="primary"
      class="flex-1 !h-11 !rounded-xl !bg-indigo-600 hover:!bg-indigo-700 text-white"
      (click)="submit()"
      [disabled]="isSubmitting() || rating() === 0"
    >
      @if (isSubmitting()) {
        <div class="flex items-center justify-center gap-2">
          <mat-icon class="animate-spin !w-5 !h-5 !text-[20px]">refresh</mat-icon>
          <span>{{ 'chat.feedback.submitting' | transloco }}</span>
        </div>
      } @else {
        {{ 'chat.feedback.submit' | transloco }}
      }
    </button>
  </div>

  <div class="feedback-note mt-4 text-center text-[10px] text-slate-400">
    \u{1F4A1} {{ 'chat.feedback.note' | transloco }}
  </div>
</div>
</div>
`, styles: ["/* src/app/modules/chat/agent-feedback/agent-feedback.component.scss */\n:host {\n  display: block;\n  max-width: 480px;\n  margin: 0 auto;\n  position: relative;\n}\n:host .modal-header {\n  text-align: center;\n  margin-bottom: 1.5rem;\n  padding-top: 0.5rem;\n}\n:host .modal-header h2 {\n  font-size: 1.125rem;\n  font-weight: 600;\n  margin: 0;\n  letter-spacing: -0.01em;\n  line-height: 1.5;\n}\n:host .close-button {\n  position: absolute;\n  top: 1.25rem;\n  right: 1.25rem;\n  color: #94a3b8;\n  background: transparent;\n  width: 32px;\n  height: 32px;\n  border: none;\n  cursor: pointer;\n  border-radius: 50%;\n  transition: background-color 0.2s, color 0.2s;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 10;\n}\n:host .close-button:hover {\n  background: #f1f5f9;\n  color: #475569;\n}\n:host .close-button mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.star-button {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s;\n}\n.star-button.active {\n  filter: drop-shadow(0 0 4px rgba(245, 158, 11, 0.3));\n}\n.star-button:hover {\n  transform: scale(1.15);\n}\n.tag {\n  outline: none;\n}\n.tag.selected {\n  border-color: #818cf8;\n  box-shadow: 0 2px 4px rgba(99, 102, 241, 0.1);\n}\n.tag:hover:not(.selected) {\n  background-color: #f8fafc;\n}\ntextarea {\n  font-family: inherit;\n}\n/*# sourceMappingURL=agent-feedback.component.css.map */\n"] }]
  }], () => [{ type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }, { type: AgentWalletService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AgentFeedbackComponent, { className: "AgentFeedbackComponent", filePath: "src/app/modules/chat/agent-feedback/agent-feedback.component.ts", lineNumber: 30 });
})();

// src/app/modules/chat/delete-confirmation/delete-confirmation.component.ts
var DeleteConfirmationComponent = class _DeleteConfirmationComponent {
  constructor(dialogRef, data) {
    this.dialogRef = dialogRef;
    this.data = data;
  }
  confirm() {
    this.dialogRef.close(true);
  }
  close() {
    this.dialogRef.close(false);
  }
  static {
    this.\u0275fac = function DeleteConfirmationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DeleteConfirmationComponent)(\u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeleteConfirmationComponent, selectors: [["app-delete-confirmation"]], decls: 18, vars: 12, consts: [[1, "w-full", "bg-white", "dark:bg-slate-900", "overflow-hidden", "flex", "flex-col"], [1, "p-6", "pb-2", "text-center"], [1, "w-12", "h-12", "mx-auto", "mb-4", "rounded-full", "bg-red-50", "dark:bg-red-900/20", "flex", "items-center", "justify-center", "text-red-500"], [1, "!w-6", "!h-6", "!text-[24px]"], [1, "text-lg", "font-bold", "text-slate-900", "dark:text-white", "mb-2"], [1, "text-sm", "text-slate-500", "dark:text-slate-400", "leading-relaxed", "px-4"], [1, "p-6", "pt-6", "flex", "flex-col", "gap-3"], [1, "w-full", "h-10", "rounded-lg", "bg-red-600", "hover:bg-red-700", "text-white", "text-sm", "font-medium", "transition-colors", "shadow-sm", "active:transform", "active:scale-[0.98]", 3, "click"], [1, "w-full", "h-10", "rounded-lg", "bg-white", "dark:bg-slate-800", "border", "border-slate-200", "dark:border-slate-700", "text-slate-700", "dark:text-slate-300", "hover:bg-slate-50", "dark:hover:bg-slate-700/50", "text-sm", "font-medium", "transition-colors", 3, "click"]], template: function DeleteConfirmationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "mat-icon", 3);
        \u0275\u0275text(4, "delete_outline");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "h3", 4);
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p", 5);
        \u0275\u0275text(9);
        \u0275\u0275pipe(10, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "button", 7);
        \u0275\u0275listener("click", function DeleteConfirmationComponent_Template_button_click_12_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(13);
        \u0275\u0275pipe(14, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "button", 8);
        \u0275\u0275listener("click", function DeleteConfirmationComponent_Template_button_click_15_listener() {
          return ctx.close();
        });
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "transloco");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "chat.deleteModal.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 6, "chat.deleteModal.message"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 8, "chat.deleteModal.confirm"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 10, "chat.deleteModal.cancel"), " ");
      }
    }, dependencies: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeleteConfirmationComponent, [{
    type: Component,
    args: [{ selector: "app-delete-confirmation", standalone: true, imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule], template: `<div class="w-full bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
    <!-- Icon + Title -->
    <div class="p-6 pb-2 text-center">
        <div
            class="w-12 h-12 mx-auto mb-4 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500"
        >
            <mat-icon class="!w-6 !h-6 !text-[24px]">delete_outline</mat-icon>
        </div>
        <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">
            {{ 'chat.deleteModal.title' | transloco }}
        </h3>
        <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed px-4">
            {{ 'chat.deleteModal.message' | transloco }}
        </p>
    </div>

    <!-- Actions -->
    <div class="p-6 pt-6 flex flex-col gap-3">
        <button
            (click)="confirm()"
            class="w-full h-10 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors shadow-sm active:transform active:scale-[0.98]"
        >
            {{ 'chat.deleteModal.confirm' | transloco }}
        </button>
        <button
            (click)="close()"
            class="w-full h-10 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm font-medium transition-colors"
        >
            {{ 'chat.deleteModal.cancel' | transloco }}
        </button>
    </div>
</div>
` }]
  }], () => [{ type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeleteConfirmationComponent, { className: "DeleteConfirmationComponent", filePath: "src/app/modules/chat/delete-confirmation/delete-confirmation.component.ts", lineNumber: 14 });
})();

// src/app/modules/chat/payment-confirmation/payment-confirmation.component.ts
function PaymentConfirmationComponent_mat_radio_button_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-radio-button", 36);
    \u0275\u0275text(1, "VKA (Verifik)");
    \u0275\u0275elementEnd();
  }
}
function PaymentConfirmationComponent_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 37);
    \u0275\u0275text(3, "AVAX");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.data.amount, " ");
  }
}
function PaymentConfirmationComponent_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 37);
    \u0275\u0275text(3, "VKA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.data.priceVka, " ");
  }
}
function PaymentConfirmationComponent_ng_container_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, ctx_r0.data.currentBalance, "1.4-4"), " AVAX ");
  }
}
function PaymentConfirmationComponent_ng_container_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, ctx_r0.data.tokenBalance, "1.4-4"), " VKA ");
  }
}
function PaymentConfirmationComponent_ng_container_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, ctx_r0.newBalance, "1.4-4"), " AVAX ");
  }
}
function PaymentConfirmationComponent_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, ctx_r0.newBalance, "1.2-2"), " VKA ");
  }
}
function PaymentConfirmationComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "chat.payment.insufficientFunds"), " ");
  }
}
function PaymentConfirmationComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 38)(2, "mat-icon", 26);
    \u0275\u0275text(3, "data_object");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 39)(5, "div", 28);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 2, "chat.payment.parameters"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.data.details, " ");
  }
}
var PaymentConfirmationComponent = class _PaymentConfirmationComponent {
  constructor(dialogRef, data) {
    this.dialogRef = dialogRef;
    this.data = data;
    this.selectedCurrency = "AVAX";
    if (data.priceVka) {
      this.selectedCurrency = "VKA";
    }
  }
  get newBalance() {
    if (this.selectedCurrency === "AVAX") {
      const current = parseFloat(this.data.currentBalance || "0");
      const cost = parseFloat(this.data.amount || "0");
      return current - cost;
    } else if (this.selectedCurrency === "VKA") {
      const current = parseFloat(this.data.tokenBalance || "0");
      const cost = this.data.priceVka || 0;
      return current - cost;
    }
    return 0;
  }
  confirm() {
    this.dialogRef.close({
      confirmed: true,
      currency: this.selectedCurrency,
      amount: this.selectedCurrency === "AVAX" ? this.data.amount : this.data.priceVka?.toString()
    });
  }
  close() {
    this.dialogRef.close(false);
  }
  static {
    this.\u0275fac = function PaymentConfirmationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentConfirmationComponent)(\u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentConfirmationComponent, selectors: [["app-payment-confirmation"]], decls: 71, vars: 48, consts: [[1, "bg-white", "dark:bg-slate-900", "rounded-2xl", "max-w-md", "w-full", "overflow-hidden"], [1, "p-6", "pb-2"], [1, "text-xl", "font-bold", "dark:text-white", "flex", "items-center", "gap-2"], [1, "w-10", "h-10", "rounded-full", "bg-slate-100", "dark:bg-slate-800", "flex", "items-center", "justify-center"], [1, "text-slate-900", "dark:text-white"], [1, "p-6", "pt-2"], [1, "text-center", "py-6"], [1, "text-xs", "text-slate-500", "uppercase", "tracking-wider", "font-bold", "mb-4"], [1, "flex", "justify-center", "gap-6", "mb-4", 3, "ngModelChange", "ngModel"], ["value", "AVAX", 1, "font-bold"], ["value", "VKA", "class", "font-bold", 4, "ngIf"], [1, "text-5xl", "font-bold", "text-slate-900", "dark:text-white", "flex", "items-center", "justify-center", "gap-1", "transition-all"], [4, "ngIf"], [1, "bg-slate-50", "dark:bg-slate-800/50", "rounded-xl", "p-4", "mb-6", "border", "border-slate-100", "dark:border-slate-700", "space-y-3"], [1, "flex", "justify-between", "items-center"], [1, "text-sm", "text-slate-500", "font-medium"], [1, "font-mono", "text-sm", "dark:text-slate-300"], [1, "w-full", "h-px", "bg-slate-200", "dark:bg-slate-700"], [1, "text-sm", "font-bold", "text-slate-700", "dark:text-slate-200"], [1, "font-mono", "text-sm", "font-bold"], [1, "text-xs", "text-red-500", "text-right", "font-medium", "mt-1"], [1, "mb-8"], [1, "text-xs", "text-slate-400", "uppercase", "font-bold", "tracking-wider", "mb-3", "block", "px-1"], [1, "bg-white", "dark:bg-slate-800", "border", "border-slate-200", "dark:border-slate-700", "rounded-xl", "overflow-hidden"], [1, "p-3", "border-b", "border-slate-100", "dark:border-slate-700", "flex", "items-start", "gap-3"], [1, "w-8", "h-8", "rounded-lg", "bg-blue-50", "dark:bg-blue-900/20", "text-blue-600", "flex", "items-center", "justify-center", "shrink-0"], [1, "!w-4", "!h-4", "!text-[16px]"], [1, "min-w-0"], [1, "text-[10px]", "text-slate-400", "uppercase", "font-bold"], [1, "text-sm", "font-mono", "text-slate-700", "dark:text-slate-300", "break-all", "leading-tight"], [1, "w-8", "h-8", "rounded-lg", "bg-purple-50", "dark:bg-purple-900/20", "text-purple-600", "flex", "items-center", "justify-center", "shrink-0"], [1, "text-xs", "font-mono", "text-slate-600", "dark:text-slate-400", "break-all", "leading-tight"], [1, "p-3", "bg-slate-50", "dark:bg-slate-800/50", "flex", "items-start", "gap-3"], [1, "flex", "gap-3"], ["mat-stroked-button", "", 1, "flex-1", "!h-12", "!rounded-xl", "!border-slate-200", "dark:!border-slate-700", "dark:text-white", 3, "click"], ["mat-flat-button", "", "color", "primary", 1, "flex-[2]", "!h-12", "!rounded-xl", "text-lg", "shadow-lg", "shadow-blue-500/20", 3, "click", "disabled"], ["value", "VKA", 1, "font-bold"], [1, "text-lg", "text-slate-400", "font-normal", "self-end", "mb-1.5", "ml-1"], [1, "w-8", "h-8", "rounded-lg", "bg-emerald-50", "dark:bg-emerald-900/20", "text-emerald-600", "flex", "items-center", "justify-center", "shrink-0"], [1, "min-w-0", "flex-1"], [1, "text-xs", "text-slate-600", "dark:text-slate-400", "mt-1", "font-mono", "bg-white", "dark:bg-slate-900", "border", "border-slate-200", "dark:border-slate-700", "rounded", "p-2"]], template: function PaymentConfirmationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2)(3, "div", 3)(4, "mat-icon", 4);
        \u0275\u0275text(5, "account_balance_wallet");
        \u0275\u0275elementEnd()();
        \u0275\u0275text(6);
        \u0275\u0275pipe(7, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 5)(9, "div", 6)(10, "div", 7);
        \u0275\u0275text(11);
        \u0275\u0275pipe(12, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "mat-radio-group", 8);
        \u0275\u0275twoWayListener("ngModelChange", function PaymentConfirmationComponent_Template_mat_radio_group_ngModelChange_13_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.selectedCurrency, $event) || (ctx.selectedCurrency = $event);
          return $event;
        });
        \u0275\u0275elementStart(14, "mat-radio-button", 9);
        \u0275\u0275text(15, "AVAX");
        \u0275\u0275elementEnd();
        \u0275\u0275template(16, PaymentConfirmationComponent_mat_radio_button_16_Template, 2, 0, "mat-radio-button", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 11);
        \u0275\u0275template(18, PaymentConfirmationComponent_ng_container_18_Template, 4, 1, "ng-container", 12)(19, PaymentConfirmationComponent_ng_container_19_Template, 4, 1, "ng-container", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 13)(21, "div", 14)(22, "span", 15);
        \u0275\u0275text(23);
        \u0275\u0275pipe(24, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "span", 16);
        \u0275\u0275template(26, PaymentConfirmationComponent_ng_container_26_Template, 3, 4, "ng-container", 12)(27, PaymentConfirmationComponent_ng_container_27_Template, 3, 4, "ng-container", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(28, "div", 17);
        \u0275\u0275elementStart(29, "div", 14)(30, "span", 18);
        \u0275\u0275text(31);
        \u0275\u0275pipe(32, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "span", 19);
        \u0275\u0275template(34, PaymentConfirmationComponent_ng_container_34_Template, 3, 4, "ng-container", 12)(35, PaymentConfirmationComponent_ng_container_35_Template, 3, 4, "ng-container", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(36, PaymentConfirmationComponent_Conditional_36_Template, 3, 3, "div", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "div", 21)(38, "label", 22);
        \u0275\u0275text(39);
        \u0275\u0275pipe(40, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "div", 23)(42, "div", 24)(43, "div", 25)(44, "mat-icon", 26);
        \u0275\u0275text(45, "api");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(46, "div", 27)(47, "div", 28);
        \u0275\u0275text(48);
        \u0275\u0275pipe(49, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "div", 29);
        \u0275\u0275text(51);
        \u0275\u0275pipe(52, "transloco");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(53, "div", 24)(54, "div", 30)(55, "mat-icon", 26);
        \u0275\u0275text(56, "wallet");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(57, "div", 27)(58, "div", 28);
        \u0275\u0275text(59);
        \u0275\u0275pipe(60, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "div", 31);
        \u0275\u0275text(62);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(63, PaymentConfirmationComponent_Conditional_63_Template, 10, 4, "div", 32);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(64, "div", 33)(65, "button", 34);
        \u0275\u0275listener("click", function PaymentConfirmationComponent_Template_button_click_65_listener() {
          return ctx.close();
        });
        \u0275\u0275text(66);
        \u0275\u0275pipe(67, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(68, "button", 35);
        \u0275\u0275listener("click", function PaymentConfirmationComponent_Template_button_click_68_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(69);
        \u0275\u0275pipe(70, "transloco");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 28, "chat.payment.title"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 30, "chat.payment.totalCost"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedCurrency);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.data.priceVka);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.selectedCurrency === "AVAX");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedCurrency === "VKA");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 32, "chat.payment.currentBalance"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.selectedCurrency === "AVAX");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedCurrency === "VKA");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 34, "chat.payment.newBalance"));
        \u0275\u0275advance(2);
        \u0275\u0275classProp("text-amber-500", ctx.newBalance < 0.1 && ctx.newBalance >= 0)("text-red-500", ctx.newBalance < 0)("text-emerald-600", ctx.newBalance >= 0.1);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedCurrency === "AVAX");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selectedCurrency === "VKA");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.newBalance < 0 ? 36 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 36, "chat.payment.serviceDetails"));
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(49, 38, "chat.payment.endpoint"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.data.endpoint || \u0275\u0275pipeBind1(52, 40, "chat.payment.unknownEndpoint"), " ");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(60, 42, "chat.payment.receiver"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.data.receiver, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.data.details ? 63 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(67, 44, "chat.payment.cancel"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.newBalance < 0);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(70, 46, "chat.payment.confirmBtn"), " ");
      }
    }, dependencies: [
      CommonModule,
      NgIf,
      DecimalPipe,
      MatDialogModule,
      MatButtonModule,
      MatButton,
      MatIconModule,
      MatIcon,
      TranslocoModule,
      TranslocoPipe,
      MatRadioModule,
      MatRadioGroup,
      MatRadioButton,
      FormsModule,
      NgControlStatus,
      NgModel
    ], styles: ["\n\n/*# sourceMappingURL=payment-confirmation.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentConfirmationComponent, [{
    type: Component,
    args: [{ selector: "app-payment-confirmation", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      MatButtonModule,
      MatIconModule,
      TranslocoModule,
      MatRadioModule,
      FormsModule
    ], template: `<div class="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full overflow-hidden">
    <!-- Header -->
    <div class="p-6 pb-2">
        <h2 class="text-xl font-bold dark:text-white flex items-center gap-2">
            <div
                class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center"
            >
                <mat-icon class="text-slate-900 dark:text-white">account_balance_wallet</mat-icon>
            </div>
            {{ 'chat.payment.title' | transloco }}
        </h2>
    </div>

    <div class="p-6 pt-2">
        <!-- Cost Section -->
        <div class="text-center py-6">
            <div class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-4">
                {{ 'chat.payment.totalCost' | transloco }}
            </div>

            <!-- Currency Selection -->
            <mat-radio-group [(ngModel)]="selectedCurrency" class="flex justify-center gap-6 mb-4">
                <mat-radio-button value="AVAX" class="font-bold">AVAX</mat-radio-button>
                <mat-radio-button value="VKA" class="font-bold" *ngIf="data.priceVka"
                    >VKA (Verifik)</mat-radio-button
                >
            </mat-radio-group>

            <div
                class="text-5xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-1 transition-all"
            >
                <ng-container *ngIf="selectedCurrency === 'AVAX'">
                    {{ data.amount }}
                    <span class="text-lg text-slate-400 font-normal self-end mb-1.5 ml-1"
                        >AVAX</span
                    >
                </ng-container>
                <ng-container *ngIf="selectedCurrency === 'VKA'">
                    {{ data.priceVka }}
                    <span class="text-lg text-slate-400 font-normal self-end mb-1.5 ml-1">VKA</span>
                </ng-container>
            </div>
        </div>

        <!-- Balance Details -->
        <div
            class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-6 border border-slate-100 dark:border-slate-700 space-y-3"
        >
            <div class="flex justify-between items-center">
                <span class="text-sm text-slate-500 font-medium">{{
                    'chat.payment.currentBalance' | transloco
                }}</span>
                <span class="font-mono text-sm dark:text-slate-300">
                    <ng-container *ngIf="selectedCurrency === 'AVAX'">
                        {{ data.currentBalance | number: '1.4-4' }} AVAX
                    </ng-container>
                    <ng-container *ngIf="selectedCurrency === 'VKA'">
                        {{ data.tokenBalance | number: '1.4-4' }} VKA
                    </ng-container>
                </span>
            </div>

            <div class="w-full h-px bg-slate-200 dark:bg-slate-700"></div>

            <div class="flex justify-between items-center">
                <span class="text-sm font-bold text-slate-700 dark:text-slate-200">{{
                    'chat.payment.newBalance' | transloco
                }}</span>
                <span
                    class="font-mono text-sm font-bold"
                    [class.text-amber-500]="newBalance < 0.1 && newBalance >= 0"
                    [class.text-red-500]="newBalance < 0"
                    [class.text-emerald-600]="newBalance >= 0.1"
                >
                    <ng-container *ngIf="selectedCurrency === 'AVAX'">
                        {{ newBalance | number: '1.4-4' }} AVAX
                    </ng-container>
                    <ng-container *ngIf="selectedCurrency === 'VKA'">
                        {{ newBalance | number: '1.2-2' }} VKA
                    </ng-container>
                </span>
            </div>
            @if (newBalance < 0) {
                <div class="text-xs text-red-500 text-right font-medium mt-1">
                    {{ 'chat.payment.insufficientFunds' | transloco }}
                </div>
            }
        </div>

        <!-- Service Info -->
        <div class="mb-8">
            <label
                class="text-xs text-slate-400 uppercase font-bold tracking-wider mb-3 block px-1"
                >{{ 'chat.payment.serviceDetails' | transloco }}</label
            >
            <div
                class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden"
            >
                <!-- Endpoint -->
                <div
                    class="p-3 border-b border-slate-100 dark:border-slate-700 flex items-start gap-3"
                >
                    <div
                        class="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center shrink-0"
                    >
                        <mat-icon class="!w-4 !h-4 !text-[16px]">api</mat-icon>
                    </div>
                    <div class="min-w-0">
                        <div class="text-[10px] text-slate-400 uppercase font-bold">
                            {{ 'chat.payment.endpoint' | transloco }}
                        </div>
                        <div
                            class="text-sm font-mono text-slate-700 dark:text-slate-300 break-all leading-tight"
                        >
                            {{ data.endpoint || ('chat.payment.unknownEndpoint' | transloco) }}
                        </div>
                    </div>
                </div>

                <!-- Receiver -->
                <div
                    class="p-3 border-b border-slate-100 dark:border-slate-700 flex items-start gap-3"
                >
                    <div
                        class="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 flex items-center justify-center shrink-0"
                    >
                        <mat-icon class="!w-4 !h-4 !text-[16px]">wallet</mat-icon>
                    </div>
                    <div class="min-w-0">
                        <div class="text-[10px] text-slate-400 uppercase font-bold">
                            {{ 'chat.payment.receiver' | transloco }}
                        </div>
                        <div
                            class="text-xs font-mono text-slate-600 dark:text-slate-400 break-all leading-tight"
                        >
                            {{ data.receiver }}
                        </div>
                    </div>
                </div>

                <!-- Params (Details) -->
                @if (data.details) {
                    <div class="p-3 bg-slate-50 dark:bg-slate-800/50 flex items-start gap-3">
                        <div
                            class="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center shrink-0"
                        >
                            <mat-icon class="!w-4 !h-4 !text-[16px]">data_object</mat-icon>
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="text-[10px] text-slate-400 uppercase font-bold">
                                {{ 'chat.payment.parameters' | transloco }}
                            </div>
                            <div
                                class="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded p-2"
                            >
                                {{ data.details }}
                            </div>
                        </div>
                    </div>
                }
            </div>
        </div>

        <!-- Actions -->
        <div class="flex gap-3">
            <button
                mat-stroked-button
                class="flex-1 !h-12 !rounded-xl !border-slate-200 dark:!border-slate-700 dark:text-white"
                (click)="close()"
            >
                {{ 'chat.payment.cancel' | transloco }}
            </button>
            <button
                mat-flat-button
                color="primary"
                class="flex-[2] !h-12 !rounded-xl text-lg shadow-lg shadow-blue-500/20"
                (click)="confirm()"
                [disabled]="newBalance < 0"
            >
                {{ 'chat.payment.confirmBtn' | transloco }}
            </button>
        </div>
    </div>
</div>
`, styles: ["/* src/app/modules/chat/payment-confirmation/payment-confirmation.component.scss */\n/*# sourceMappingURL=payment-confirmation.component.css.map */\n"] }]
  }], () => [{ type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentConfirmationComponent, { className: "PaymentConfirmationComponent", filePath: "src/app/modules/chat/payment-confirmation/payment-confirmation.component.ts", lineNumber: 38 });
})();

// src/app/modules/chat/utils/chat-message-display.util.ts
var IMAGE_FIELD_KEYS = /* @__PURE__ */ new Set([
  "image",
  "imagebase64",
  "base64",
  "file",
  "document",
  "imagedata",
  "image_data"
]);
var BASE64_MIN_LENGTH = 200;
var BASE64_PLACEHOLDER = "[Image attachment]";
var DATA_URL_PREFIX = /^data:image\/[a-z0-9+.-]+;base64,/i;
var RAW_BASE64_PATTERN = /^[A-Za-z0-9+/=\s]+$/;
var isLikelyBase64 = (value) => {
  if (typeof value !== "string" || value.length < BASE64_MIN_LENGTH) {
    return false;
  }
  const trimmed = value.trim();
  if (DATA_URL_PREFIX.test(trimmed)) {
    return true;
  }
  const payload = trimmed.replace(/\s/g, "");
  return payload.length >= BASE64_MIN_LENGTH && RAW_BASE64_PATTERN.test(payload);
};
var toImageDataUrl = (value) => {
  const trimmed = value.trim();
  if (DATA_URL_PREFIX.test(trimmed)) {
    return trimmed;
  }
  const payload = trimmed.replace(/\s/g, "");
  const mime = payload.startsWith("iVBORw0KGgo") ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${payload}`;
};
var isImageFieldKey = (key) => IMAGE_FIELD_KEYS.has(key.toLowerCase());
var redactBase64InObject = (value, extractedImages) => {
  if (value === null || value === void 0) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => redactBase64InObject(item, extractedImages));
  }
  if (typeof value !== "object") {
    return value;
  }
  const result = {};
  for (const [key, child] of Object.entries(value)) {
    if (typeof child === "string" && isImageFieldKey(key) && isLikelyBase64(child)) {
      extractedImages.push(toImageDataUrl(child));
      result[key] = BASE64_PLACEHOLDER;
      continue;
    }
    result[key] = redactBase64InObject(child, extractedImages);
  }
  return result;
};
var tryParseToolJson = (text) => {
  const trimmed = text.trim();
  if (!trimmed.startsWith("{")) {
    return null;
  }
  try {
    const parsed = JSON.parse(trimmed);
    if (typeof parsed.tool === "string" && parsed.args && typeof parsed.args === "object") {
      return { tool: parsed.tool, args: parsed.args };
    }
  } catch {
  }
  const match = trimmed.match(/\{[\s\S]*\}/);
  if (!match) {
    return null;
  }
  try {
    const parsed = JSON.parse(match[0]);
    if (typeof parsed.tool === "string" && parsed.args && typeof parsed.args === "object") {
      return { tool: parsed.tool, args: parsed.args };
    }
  } catch {
    return null;
  }
  return null;
};
var redactInlineBase64InText = (text, extractedImages) => {
  const dataUrlPattern = /data:image\/[a-z0-9+.-]+;base64,[A-Za-z0-9+/=\s]{200,}/gi;
  let result = text.replace(dataUrlPattern, (match) => {
    extractedImages.push(match.trim());
    return BASE64_PLACEHOLDER;
  });
  const jsonImagePattern = /("(?:image|imageBase64|base64|file|document)"\s*:\s*")([A-Za-z0-9+/=\s]{200,})(")/gi;
  result = result.replace(jsonImagePattern, (_full, prefix, payload, suffix) => {
    extractedImages.push(toImageDataUrl(payload));
    return `${prefix}${BASE64_PLACEHOLDER}${suffix}`;
  });
  return result;
};
var formatToolCallSummary = (tool, args) => {
  const redactedImages = [];
  const safeArgs = redactBase64InObject(args, redactedImages);
  const parts = Object.entries(safeArgs).filter(([, v]) => v !== BASE64_PLACEHOLDER && v !== "" && v != null).map(([k, v]) => `${k} ${typeof v === "object" ? JSON.stringify(v) : String(v)}`);
  const detail = parts.length > 0 ? ` (${parts.join(", ")})` : "";
  return `Calling **${tool}**${detail}.`;
};
var mergeImages = (existing, extra) => {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const src of [...existing ?? [], ...extra]) {
    if (!src || seen.has(src)) {
      continue;
    }
    seen.add(src);
    out.push(src);
  }
  return out;
};
var prepareMessageForDisplay = (msg) => {
  const extractedImages = [];
  let displayContent = msg.content ?? "";
  let displayToolCall;
  const parsedFromContent = tryParseToolJson(displayContent);
  if (parsedFromContent) {
    displayContent = formatToolCallSummary(parsedFromContent.tool, parsedFromContent.args);
    const redactedArgs = redactBase64InObject(parsedFromContent.args, extractedImages);
    displayToolCall = { tool: parsedFromContent.tool, args: redactedArgs };
  } else {
    displayContent = redactInlineBase64InText(displayContent, extractedImages);
  }
  if (msg.tool_call?.tool) {
    const redactedArgs = redactBase64InObject(msg.tool_call.args, extractedImages);
    displayToolCall = { tool: msg.tool_call.tool, args: redactedArgs };
    if (!parsedFromContent && !displayContent.trim()) {
      displayContent = formatToolCallSummary(msg.tool_call.tool, msg.tool_call.args);
    }
  }
  const displayData = msg.data !== void 0 && msg.data !== null ? redactBase64InObject(msg.data, extractedImages) : msg.data;
  return {
    displayContent,
    displayData,
    allImages: mergeImages(msg.images, extractedImages),
    displayToolCall
  };
};

// src/app/modules/chat/utils/chat-result-summary.util.ts
var KEY_LABELS = {
  fullName: "Full Name",
  firstName: "First Name",
  lastName: "Last Name",
  businessName: "Business Name",
  razonSocial: "Business Name",
  documentType: "Document Type",
  documentNumber: "Document Number",
  curp: "CURP",
  rfc: "RFC",
  nit: "NIT",
  cpf: "CPF",
  cnpj: "CNPJ",
  plate: "Plate",
  placa: "Plate",
  vin: "VIN",
  status: "Status",
  estado: "Status",
  vigencia: "Validity",
  situation: "Situation",
  dateOfBirth: "Date of Birth",
  birthDate: "Date of Birth",
  expirationDate: "Expiration Date",
  issueDate: "Issue Date",
  nationality: "Nationality",
  country: "Country",
  city: "City",
  department: "Department",
  address: "Address",
  gender: "Gender",
  sexo: "Gender",
  liveness: "Liveness",
  score: "Score",
  match: "Match"
};
var PRIORITY_KEYS = [
  "fullName",
  "name",
  "businessName",
  "razonSocial",
  "documentType",
  "documentNumber",
  "curp",
  "rfc",
  "nit",
  "cpf",
  "cnpj",
  "plate",
  "placa",
  "vin",
  "status",
  "estado",
  "vigencia",
  "situation",
  "dateOfBirth",
  "birthDate",
  "expirationDate",
  "issueDate",
  "gender",
  "sexo",
  "nationality",
  "country",
  "city"
];
var MONO_KEYS = /* @__PURE__ */ new Set([
  "documentNumber",
  "documentType",
  "curp",
  "rfc",
  "nit",
  "cpf",
  "cnpj",
  "plate",
  "placa",
  "vin",
  "id",
  "_id",
  "code",
  "requestHash",
  "txHash"
]);
var SKIP_KEYS = /* @__PURE__ */ new Set(["data", "signature", "image", "photo", "front", "back", "backImage", "faceBase64"]);
function humanizeFieldKey(key) {
  if (KEY_LABELS[key])
    return KEY_LABELS[key];
  return key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim();
}
function unwrapPayload(data) {
  if (!data || typeof data !== "object" || Array.isArray(data))
    return null;
  const obj = data;
  if (obj["data"] && typeof obj["data"] === "object" && !Array.isArray(obj["data"])) {
    return obj["data"];
  }
  return obj;
}
function formatScalarValue(val) {
  if (val === null || val === void 0)
    return null;
  if (typeof val === "boolean")
    return val ? "Yes" : "No";
  if (typeof val === "number")
    return String(val);
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (!trimmed || trimmed === "[Image attachment]" || trimmed.startsWith("data:image/"))
      return null;
    return trimmed.length > 140 ? `${trimmed.slice(0, 137)}...` : trimmed;
  }
  return null;
}
function extractResultSummaryCard(data, toolCall, toolName) {
  const rawJson = JSON.stringify(data ?? {}, null, 2);
  const payload = unwrapPayload(data);
  if (!payload) {
    return {
      statusTone: Array.isArray(data) ? "verified" : "neutral",
      statusLabelKey: "chat.result.statusCompleted",
      primaryTitle: toolName || toolCall?.tool || "Verification Result",
      subtitle: Array.isArray(data) ? `${data.length} record(s)` : "",
      fields: [],
      rawJson
    };
  }
  const rawMatches = payload["matches"];
  const rawStatus = payload["status"] ?? payload["estado"] ?? payload["vigencia"] ?? payload["situation"] ?? "";
  const statusText = typeof rawStatus === "string" ? rawStatus : "";
  let statusTone = "verified";
  let statusLabelKey = "chat.result.statusVerified";
  if (payload["error"] === true || /\b(error|failed|not[_ ]?found)\b/i.test(statusText)) {
    statusTone = "error";
    statusLabelKey = "chat.result.statusError";
  } else if (Array.isArray(rawMatches) && rawMatches.length > 0 || /\b(warning|alert|sanction|suspend|expired|anulada|fallecid|invalid|blocked|canceled|cancelada)\b/i.test(statusText)) {
    statusTone = "warning";
    statusLabelKey = "chat.result.statusWarning";
  }
  const firstName = typeof payload["firstName"] === "string" ? payload["firstName"].trim() : "";
  const lastName = typeof payload["lastName"] === "string" ? payload["lastName"].trim() : "";
  const combinedName = [firstName, lastName].filter(Boolean).join(" ");
  const primaryTitle = String(payload["fullName"] || payload["businessName"] || payload["razonSocial"] || payload["name"] || combinedName || payload["documentNumber"] || toolCall?.args?.["documentNumber"] || toolName || toolCall?.tool || "Verification Result");
  const subtitleParts = [];
  const docType = payload["documentType"] || toolCall?.args?.["documentType"];
  const docNum = payload["documentNumber"] || toolCall?.args?.["documentNumber"];
  if (docNum)
    subtitleParts.push(docType ? `${docType} ${docNum}` : String(docNum));
  if (toolCall?.tool)
    subtitleParts.push(toolCall.tool);
  const fields = [];
  const usedKeys = /* @__PURE__ */ new Set();
  const tryPushField = (k, val) => {
    if (usedKeys.has(k) || SKIP_KEYS.has(k) || fields.length >= 10)
      return;
    const formatted = formatScalarValue(val);
    if (!formatted)
      return;
    usedKeys.add(k);
    fields.push({
      key: k,
      label: humanizeFieldKey(k),
      value: formatted,
      monospace: MONO_KEYS.has(k) || k.toLowerCase().includes("number") || k.toLowerCase().includes("id")
    });
  };
  for (const key of PRIORITY_KEYS) {
    if (key in payload)
      tryPushField(key, payload[key]);
  }
  for (const [key, val] of Object.entries(payload)) {
    tryPushField(key, val);
  }
  if (Array.isArray(rawMatches)) {
    usedKeys.add("matches");
    fields.push({
      key: "matches",
      label: "Matches",
      value: String(rawMatches.length),
      monospace: true
    });
  }
  return {
    statusTone,
    statusLabelKey,
    primaryTitle,
    subtitle: subtitleParts.join(" \xB7 "),
    fields,
    rawJson
  };
}
function buildPostmanPrefillFromChat(toolCall, mode = "x402") {
  if (!toolCall?.tool)
    return null;
  const paramValues = {};
  for (const [key, val] of Object.entries(toolCall.args || {})) {
    if (val === void 0 || val === null || val === "[Image attachment]")
      continue;
    if (typeof val === "string" && val.length > 500)
      continue;
    paramValues[key] = val;
  }
  return {
    v: 1,
    source: "history",
    code: toolCall.tool,
    paramValues,
    paymentMode: mode
  };
}

// src/app/modules/chat/utils/chat-image-prepare.util.ts
var CHAT_IMAGE_MAX_SOURCE_FILE_BYTES = 15 * 1024 * 1024;
var CHAT_IMAGE_MAX_LONG_EDGE_PX = 1920;
var CHAT_IMAGE_MIN_LONG_EDGE_PX = 800;
var CHAT_IMAGE_TARGET_DATA_URL_BYTES = 7e5;
var CHAT_IMAGE_MAX_PAYLOAD_BYTES = 95e4;
var CHAT_IMAGE_JSON_OVERHEAD_BYTES = 8e3;
var CHAT_IMAGE_JPEG_QUALITIES = [0.85, 0.75, 0.65, 0.55, 0.45, 0.35];
var CHAT_IMAGE_LONG_EDGE_SCALE_FACTOR = 0.85;
var SUPPORTED_MIME_TYPES = /* @__PURE__ */ new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif"
]);
var SUPPORTED_EXTENSIONS = /* @__PURE__ */ new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
var ChatImagePrepareError = class extends Error {
  constructor(code, message, options) {
    super(message);
    this.name = "ChatImagePrepareError";
    this.code = code;
    this.maxBytes = options?.maxBytes;
    this.actualBytes = options?.actualBytes;
  }
};
var estimateDataUrlByteSize = (dataUrl) => {
  if (!dataUrl?.startsWith("data:")) {
    return dataUrl?.length ?? 0;
  }
  const commaIndex = dataUrl.indexOf(",");
  if (commaIndex < 0) {
    return dataUrl.length;
  }
  const base64Payload = dataUrl.slice(commaIndex + 1);
  return base64Payload.length;
};
var isSupportedChatImageFile = (sourceFile) => {
  if (SUPPORTED_MIME_TYPES.has(sourceFile.type)) {
    return true;
  }
  const extension = "." + (sourceFile.name.split(".").pop()?.toLowerCase() ?? "");
  return SUPPORTED_EXTENSIONS.has(extension);
};
var computeScaledDimensions = (naturalWidth, naturalHeight, maxLongEdgePx) => {
  if (naturalWidth <= 0 || naturalHeight <= 0) {
    return { drawWidth: 1, drawHeight: 1 };
  }
  const longEdge = Math.max(naturalWidth, naturalHeight);
  if (longEdge <= maxLongEdgePx) {
    return { drawWidth: naturalWidth, drawHeight: naturalHeight };
  }
  const scale = maxLongEdgePx / longEdge;
  return {
    drawWidth: Math.max(1, Math.round(naturalWidth * scale)),
    drawHeight: Math.max(1, Math.round(naturalHeight * scale))
  };
};
var loadImageElement = (objectUrl) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => reject(new ChatImagePrepareError("decode_failed", "Failed to decode image"));
  img.src = objectUrl;
});
var canvasToJpegBlob = (canvas, jpegQuality) => new Promise((resolve) => {
  canvas.toBlob((blob) => resolve(blob), "image/jpeg", jpegQuality);
});
var blobToDataUrl = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new ChatImagePrepareError("decode_failed", "Failed to read compressed image"));
  reader.readAsDataURL(blob);
});
var renderJpegDataUrl = (imageElement, drawWidth, drawHeight, jpegQuality) => __async(null, null, function* () {
  const canvas = document.createElement("canvas");
  canvas.width = drawWidth;
  canvas.height = drawHeight;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new ChatImagePrepareError("decode_failed", "Canvas not supported");
  }
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, drawWidth, drawHeight);
  context.drawImage(imageElement, 0, 0, drawWidth, drawHeight);
  const jpegBlob = yield canvasToJpegBlob(canvas, jpegQuality);
  if (!jpegBlob) {
    throw new ChatImagePrepareError("decode_failed", "Failed to compress image");
  }
  return blobToDataUrl(jpegBlob);
});
var prepareChatImageAttachment = (sourceFile) => __async(null, null, function* () {
  if (!isSupportedChatImageFile(sourceFile)) {
    throw new ChatImagePrepareError("unsupported_format", "Unsupported image format");
  }
  if (sourceFile.size > CHAT_IMAGE_MAX_SOURCE_FILE_BYTES) {
    throw new ChatImagePrepareError("source_too_large", "Image file is too large", { maxBytes: CHAT_IMAGE_MAX_SOURCE_FILE_BYTES, actualBytes: sourceFile.size });
  }
  const objectUrl = URL.createObjectURL(sourceFile);
  try {
    const imageElement = yield loadImageElement(objectUrl);
    let maxLongEdgePx = CHAT_IMAGE_MAX_LONG_EDGE_PX;
    let bestDataUrl = null;
    let bestByteSize = Number.POSITIVE_INFINITY;
    while (maxLongEdgePx >= CHAT_IMAGE_MIN_LONG_EDGE_PX) {
      const { drawWidth, drawHeight } = computeScaledDimensions(imageElement.naturalWidth, imageElement.naturalHeight, maxLongEdgePx);
      for (const jpegQuality of CHAT_IMAGE_JPEG_QUALITIES) {
        const candidateDataUrl = yield renderJpegDataUrl(imageElement, drawWidth, drawHeight, jpegQuality);
        const candidateByteSize = estimateDataUrlByteSize(candidateDataUrl);
        if (candidateByteSize < bestByteSize) {
          bestByteSize = candidateByteSize;
          bestDataUrl = candidateDataUrl;
        }
        if (candidateByteSize <= CHAT_IMAGE_TARGET_DATA_URL_BYTES) {
          return {
            dataUrl: candidateDataUrl,
            originalSizeKb: Math.round(sourceFile.size / 1024),
            compressedSizeKb: Math.round(candidateByteSize / 1024)
          };
        }
      }
      maxLongEdgePx = Math.floor(maxLongEdgePx * CHAT_IMAGE_LONG_EDGE_SCALE_FACTOR);
    }
    if (bestDataUrl && bestByteSize <= CHAT_IMAGE_TARGET_DATA_URL_BYTES) {
      return {
        dataUrl: bestDataUrl,
        originalSizeKb: Math.round(sourceFile.size / 1024),
        compressedSizeKb: Math.round(bestByteSize / 1024)
      };
    }
    throw new ChatImagePrepareError("still_too_large", "Image could not be compressed enough for upload", {
      maxBytes: CHAT_IMAGE_TARGET_DATA_URL_BYTES,
      actualBytes: bestByteSize === Number.POSITIVE_INFINITY ? 0 : bestByteSize
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
});
var estimateChatPayloadBytes = (attachmentDataUrls) => {
  const attachmentsTotal = attachmentDataUrls.reduce((sum, dataUrl) => sum + estimateDataUrlByteSize(dataUrl), 0);
  return attachmentsTotal + CHAT_IMAGE_JSON_OVERHEAD_BYTES;
};

// src/app/modules/chat/chat.component.ts
var _c02 = ["scrollContainer"];
var _c1 = ["composerInput"];
var _c2 = ["fileInput"];
var _c3 = ["agentInfoDialog"];
var _c4 = ["walletDialog"];
var _c5 = ["imagePreviewDialog"];
var _c6 = (a0) => ({ price: a0 });
var _c7 = (a0, a1) => ({ selected: a0, total: a1 });
var _forTrack02 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.key;
function ChatComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "mat-icon", 65);
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.toastMessage());
  }
}
function ChatComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 66);
    \u0275\u0275listener("click", function ChatComponent_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSidebar());
    });
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_Conditional_3_Conditional_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 78);
    \u0275\u0275listener("click", function ChatComponent_Conditional_3_Conditional_11_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.sidebarSearchQuery.set(""));
    });
    \u0275\u0275elementStart(1, "mat-icon", 79);
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function ChatComponent_Conditional_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 71)(1, "div", 74)(2, "mat-icon", 75);
    \u0275\u0275text(3, " search ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 76);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275listener("ngModelChange", function ChatComponent_Conditional_3_Conditional_11_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sidebarSearchQuery.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ChatComponent_Conditional_3_Conditional_11_Conditional_6_Template, 3, 0, "button", 77);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r1.sidebarSearchQuery())("placeholder", \u0275\u0275pipeBind1(5, 3, "chat.sidebar.searchPlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.sidebarSearchQuery() ? 6 : -1);
  }
}
function ChatComponent_Conditional_3_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "chat.sidebar.noHistory"), " ");
  }
}
function ChatComponent_Conditional_3_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "chat.sidebar.noSearchMatches"), " ");
  }
}
function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 82);
    \u0275\u0275listener("ngModelChange", function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_1_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.renameInput.set($event));
    })("keydown.enter", function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_1_Template_input_keydown_enter_0_listener() {
      \u0275\u0275restoreView(_r7);
      const conv_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveRename(conv_r8));
    })("keydown.escape", function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_1_Template_input_keydown_escape_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.isRenamingId.set(null));
    })("blur", function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_1_Template_input_blur_0_listener() {
      \u0275\u0275restoreView(_r7);
      const conv_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveRename(conv_r8));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngModel", ctx_r1.renameInput());
  }
}
function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 83);
    \u0275\u0275listener("click", function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const conv_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectConversation(conv_r8.id));
    });
    \u0275\u0275elementStart(1, "mat-icon", 84);
    \u0275\u0275text(2, " chat_bubble_outline ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 85);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 86)(6, "button", 87);
    \u0275\u0275listener("click", function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_2_Template_button_click_6_listener($event) {
      \u0275\u0275restoreView(_r9);
      const conv_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.startRenaming(conv_r8, $event));
    });
    \u0275\u0275elementStart(7, "mat-icon", 79);
    \u0275\u0275text(8, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 88);
    \u0275\u0275listener("click", function ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_2_Template_button_click_9_listener($event) {
      \u0275\u0275restoreView(_r9);
      const conv_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.deleteConversation(conv_r8, $event));
    });
    \u0275\u0275elementStart(10, "mat-icon", 79);
    \u0275\u0275text(11, "delete_outline");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const conv_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", conv_r8.title || "New Conversation", " ");
  }
}
function ChatComponent_Conditional_3_Conditional_15_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80);
    \u0275\u0275template(1, ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_1_Template, 1, 1, "input", 81)(2, ChatComponent_Conditional_3_Conditional_15_For_1_Conditional_2_Template, 12, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const conv_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngClass", ctx_r1.currentConversationId() === conv_r8.id ? "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/50 dark:border-blue-800/60 dark:text-blue-300" : "border-transparent hover:bg-stone-100 dark:hover:bg-gray-800/70");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isRenamingId() === conv_r8.id ? 1 : 2);
  }
}
function ChatComponent_Conditional_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ChatComponent_Conditional_3_Conditional_15_For_1_Template, 3, 2, "div", 80, _forTrack02);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.filteredConversations());
  }
}
function ChatComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aside", 9)(1, "div", 67)(2, "span", 68);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 69);
    \u0275\u0275listener("click", function ChatComponent_Conditional_3_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startNewChat());
    });
    \u0275\u0275elementStart(6, "mat-icon", 70);
    \u0275\u0275text(7, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(11, ChatComponent_Conditional_3_Conditional_11_Template, 7, 5, "div", 71);
    \u0275\u0275elementStart(12, "div", 72);
    \u0275\u0275template(13, ChatComponent_Conditional_3_Conditional_13_Template, 3, 3, "div", 73)(14, ChatComponent_Conditional_3_Conditional_14_Template, 3, 3, "div", 73)(15, ChatComponent_Conditional_3_Conditional_15_Template, 2, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 4, "chat.sidebar.title"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 6, "chat.sidebar.newChat"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.conversations().length > 5 ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.conversations().length === 0 ? 13 : ctx_r1.filteredConversations().length === 0 ? 14 : 15);
  }
}
function ChatComponent_Conditional_28_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 92);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.walletBalance(), " ");
  }
}
function ChatComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 89);
    \u0275\u0275listener("click", function ChatComponent_Conditional_28_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleWalletModal());
    });
    \u0275\u0275elementStart(1, "mat-icon", 90);
    \u0275\u0275text(2, " account_balance_wallet ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 91);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ChatComponent_Conditional_28_Conditional_6_Template, 2, 1, "span", 92);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 93);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275listener("click", function ChatComponent_Conditional_28_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleAgentInfoModal());
    });
    \u0275\u0275elementStart(9, "mat-icon", 94);
    \u0275\u0275text(10, " verified_user ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 95);
    \u0275\u0275text(12, "ERC-8004");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.walletAddress() ? ctx_r1.walletAddress().slice(0, 6) + "..." + ctx_r1.walletAddress().slice(-4) : \u0275\u0275pipeBind1(5, 3, "chat.walletModal.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.walletAddress() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(8, 5, "chat.agentInfo.title"));
  }
}
function ChatComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 96)(2, "span", 97);
    \u0275\u0275element(3, "span", 98);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h1", 99);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 100);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 101)(13, "button", 102);
    \u0275\u0275listener("click", function ChatComponent_Conditional_31_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyPresetKey("chat.launchpad.coPrompt"));
    });
    \u0275\u0275elementStart(14, "div", 103)(15, "span", 104);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 105);
    \u0275\u0275text(19, " colombia_api_identity_lookup ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "p", 106);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 102);
    \u0275\u0275listener("click", function ChatComponent_Conditional_31_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyPresetKey("chat.launchpad.mxPrompt"));
    });
    \u0275\u0275elementStart(24, "div", 103)(25, "span", 104);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 105);
    \u0275\u0275text(29, " mexico_identity_lookup ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "p", 106);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "button", 102);
    \u0275\u0275listener("click", function ChatComponent_Conditional_31_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.applyPresetKey("chat.launchpad.amlPrompt"));
    });
    \u0275\u0275elementStart(34, "div", 103)(35, "span", 104);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 105);
    \u0275\u0275text(39, " world_api_ofac ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "p", 106);
    \u0275\u0275text(41);
    \u0275\u0275pipe(42, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 102);
    \u0275\u0275listener("click", function ChatComponent_Conditional_31_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.triggerOcrPreset());
    });
    \u0275\u0275elementStart(44, "div", 103)(45, "span", 104);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 105);
    \u0275\u0275text(49, " ocr_scan_studio ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "p", 106);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 11, "chat.launchpad.badge"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 13, "chat.launchpad.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 15, "chat.launchpad.subtitle"), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 17, "chat.launchpad.coTitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 19, "chat.launchpad.coDesc"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 21, "chat.launchpad.mxTitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 23, "chat.launchpad.mxDesc"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 25, "chat.launchpad.amlTitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(42, 27, "chat.launchpad.amlDesc"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(47, 29, "chat.launchpad.ocrTitle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(52, 31, "chat.launchpad.ocrDesc"), " ");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 111);
    \u0275\u0275element(1, "span", 114);
    \u0275\u0275elementStart(2, "span", 115);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 116);
    \u0275\u0275text(5, " Snowtrace \u2197 ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const txHash_r12 = \u0275\u0275readContextLet(0);
    const entry_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-emerald-500", entry_r13.msg.paymentStatus === "confirmed")("bg-amber-500", entry_r13.msg.paymentStatus !== "confirmed");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r13.msg.content);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.getSnowtraceUrl() + "/tx/" + txHash_r12, \u0275\u0275sanitizeUrl);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 117);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const feedbackTx_r14 = \u0275\u0275readContextLet(1);
    const entry_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r13.msg.content);
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r1.getSnowtraceUrl() + "/tx/" + feedbackTx_r14, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, "chat.feedback.proof.view"), " \u2197 ");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 113);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", entry_r13.msg.content, " ");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "div", 108);
    \u0275\u0275template(3, ChatComponent_Conditional_32_For_2_Conditional_0_Conditional_3_Template, 6, 6, "div", 111)(4, ChatComponent_Conditional_32_For_2_Conditional_0_Conditional_4_Template, 6, 5, "div", 112)(5, ChatComponent_Conditional_32_For_2_Conditional_0_Conditional_5_Template, 2, 1, "div", 113);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    const txHash_r15 = \u0275\u0275storeLet(entry_r13.msg.paymentTx || ctx_r1.extractPaymentTxHash(entry_r13.msg.content));
    \u0275\u0275advance();
    const feedbackTx_r16 = \u0275\u0275storeLet(ctx_r1.extractTxHash(entry_r13.msg.content));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(txHash_r15 ? 3 : feedbackTx_r16 ? 4 : 5);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_1_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 121);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_1_Conditional_1_For_2_Template_button_click_0_listener() {
      const img_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openImagePreview(ctx_r1.getImageUrl(img_r18)));
    });
    \u0275\u0275element(1, "img", 122);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const img_r18 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.getImageUrl(img_r18), \u0275\u0275sanitizeUrl);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_32_For_2_Conditional_1_Conditional_1_For_2_Template, 2, 1, "button", 120, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(entry_r13.display.allImages);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 119)(1, "p", 123);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(entry_r13.display.displayContent);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 109);
    \u0275\u0275template(1, ChatComponent_Conditional_32_For_2_Conditional_1_Conditional_1_Template, 3, 0, "div", 118)(2, ChatComponent_Conditional_32_For_2_Conditional_1_Conditional_2_Template, 3, 1, "div", 119);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.display.allImages.length > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.display.displayContent ? 2 : -1);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 126);
    \u0275\u0275pipe(1, "markdown");
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(1, 1, entry_r13.display.displayContent), \u0275\u0275sanitizeHtml);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 132);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_5_For_2_Template_button_click_0_listener() {
      const img_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openImagePreview(ctx_r1.getImageUrl(img_r20)));
    });
    \u0275\u0275element(1, "img", 133);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const img_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.getImageUrl(img_r20), \u0275\u0275sanitizeUrl);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 127);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_5_For_2_Template, 2, 1, "button", 131, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(entry_r13.display.allImages);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 137);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", entry_r13.summary.subtitle, " ");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 150)(1, "div", 151);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 152);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r23 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", field_r23.label, " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("font-mono", field_r23.monospace);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r23.value, " ");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 148);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Conditional_0_For_2_Template, 5, 4, "div", 150, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(entry_r13.summary.fields);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 149);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(entry_r13.summary.rawJson);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Conditional_0_Template, 3, 0, "div", 148)(1, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Conditional_1_Template, 2, 1, "pre", 149);
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275conditional(entry_r13.summary.fields.length > 0 ? 0 : 1);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 141)(1, "button", 153);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_19_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r24 = \u0275\u0275nextContext(3);
      const entry_r13 = ctx_r24.$implicit;
      const $index_r22 = ctx_r24.$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.copyResultJson($index_r22, entry_r13.summary.rawJson));
    });
    \u0275\u0275elementStart(2, "mat-icon", 79);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "pre", 154);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r24 = \u0275\u0275nextContext(3);
    const entry_r13 = ctx_r24.$implicit;
    const $index_r22 = ctx_r24.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copiedMessageIndex() === $index_r22 ? "check" : "content_copy", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, ctx_r1.copiedMessageIndex() === $index_r22 ? "chat.result.copied" : "chat.result.copyJson"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(entry_r13.summary.rawJson);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 144);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", entry_r13.msg.elapsedMs, " ms");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 145)(1, "mat-icon", 155);
    \u0275\u0275text(2, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " ERC-8004 Proof ");
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 156);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.openFeedbackModal());
    });
    \u0275\u0275elementStart(1, "mat-icon", 157);
    \u0275\u0275text(2, "star");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "chat.feedback.btn"));
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 158);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r27);
      const entry_r13 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.inspectInPostman(entry_r13.display.displayToolCall));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "chat.result.openInPostman"));
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 128)(1, "div", 134)(2, "div", 17)(3, "div", 21)(4, "h3", 135);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 136);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_9_Template, 2, 1, "p", 137);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 138)(11, "button", 139);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r21);
      const $index_r22 = \u0275\u0275nextContext(2).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setResultMode($index_r22, "summary"));
    });
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 139);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r21);
      const $index_r22 = \u0275\u0275nextContext(2).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setResultMode($index_r22, "json"));
    });
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 140);
    \u0275\u0275template(18, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_18_Template, 2, 1)(19, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_19_Template, 9, 5, "div", 141);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 142)(21, "div", 143);
    \u0275\u0275template(22, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_22_Template, 2, 1, "span", 144)(23, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_23_Template, 4, 0, "span", 145);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 21);
    \u0275\u0275template(25, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_25_Template, 6, 3, "button", 146)(26, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Conditional_26_Template, 4, 3, "button", 147);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r24 = \u0275\u0275nextContext(2);
    const entry_r13 = ctx_r24.$implicit;
    const $index_r22 = ctx_r24.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", entry_r13.summary.primaryTitle, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getStatusPillClasses(entry_r13.summary.statusTone));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 13, entry_r13.summary.statusLabelKey), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(entry_r13.summary.subtitle ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getResultMode($index_r22) === "summary" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-500 dark:text-gray-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 15, "chat.result.summaryTab"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getResultMode($index_r22) === "json" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-500 dark:text-gray-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 17, "chat.result.jsonTab"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.getResultMode($index_r22) === "summary" ? 18 : 19);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(entry_r13.msg.elapsedMs !== void 0 && entry_r13.msg.elapsedMs !== null ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.msg.proof ? 23 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.chatMode() === "x402" && entry_r13.msg.data ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((entry_r13.display.displayToolCall == null ? null : entry_r13.display.displayToolCall.tool) ? 26 : -1);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_7_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", \u0275\u0275pipeBind2(2, 1, "chat.payment.fee", \u0275\u0275pureFunction1(4, _c6, entry_r13.msg.payment_required.priceUsd)), ")");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 129)(1, "div", 159)(2, "div")(3, "div", 160)(4, "mat-icon", 70);
    \u0275\u0275text(5, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "p", 161);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 162);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementStart(14, "span", 163);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_7_Conditional_16_Template, 3, 6, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 164);
    \u0275\u0275listener("click", function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_7_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r28);
      const $index_r22 = \u0275\u0275nextContext(2).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmPayment($index_r22));
    });
    \u0275\u0275elementStart(18, "mat-icon", 70);
    \u0275\u0275text(19, "payments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 8, "chat.payment.required"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", entry_r13.msg.payment_required.toolName || entry_r13.msg.payment_required.endpoint || (entry_r13.display.displayToolCall == null ? null : entry_r13.display.displayToolCall.tool), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 10, "chat.payment.amount"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", entry_r13.msg.payment_required.amount, " ", entry_r13.msg.payment_required.nativeSymbol || "AVAX", "");
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.msg.payment_required.priceUsd ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isProcessingPayment());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 12, ctx_r1.isProcessingPayment() ? "chat.payment.processing" : "chat.payment.payBtn"));
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_14_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 174);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r29 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", country_r29, " ");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 171)(1, "span", 173);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_14_For_5_Template, 2, 1, "span", 174, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "chat.result.ragDetectedCountry"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(entry_r13.msg.rag_context.detectedCountries);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_15_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 176);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cand_r30 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", cand_r30.score, ")");
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 175)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_15_For_2_Conditional_3_Template, 2, 1, "span", 176);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cand_r30 = ctx.$implicit;
    const entry_r13 = \u0275\u0275nextContext(4).$implicit;
    \u0275\u0275property("ngClass", (entry_r13.display.displayToolCall == null ? null : entry_r13.display.displayToolCall.tool) === cand_r30.id ? "border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300" : "border-stone-200 bg-stone-50 text-stone-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cand_r30.id);
    \u0275\u0275advance();
    \u0275\u0275conditional(cand_r30.score !== void 0 ? 3 : -1);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 172);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_15_For_2_Template, 4, 3, "span", 175, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(entry_r13.msg.rag_context.candidates);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 130)(1, "summary", 165)(2, "span", 166)(3, "mat-icon", 167);
    \u0275\u0275text(4, " hub ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 168);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-icon", 169);
    \u0275\u0275text(12, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 170);
    \u0275\u0275template(14, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_14_Template, 6, 3, "div", 171)(15, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Conditional_15_Template, 3, 0, "div", 172);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 4, "chat.result.ragTraceLabel"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(10, 6, "chat.result.ragCatalogCount", \u0275\u0275pureFunction2(9, _c7, entry_r13.msg.rag_context.selectedCount, entry_r13.msg.rag_context.catalogSize)), " ");
    \u0275\u0275advance(5);
    \u0275\u0275conditional((entry_r13.msg.rag_context.detectedCountries == null ? null : entry_r13.msg.rag_context.detectedCountries.length) ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((entry_r13.msg.rag_context.candidates == null ? null : entry_r13.msg.rag_context.candidates.length) ? 15 : -1);
  }
}
function ChatComponent_Conditional_32_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 110)(1, "div", 124);
    \u0275\u0275text(2, " V ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 125);
    \u0275\u0275template(4, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_4_Template, 2, 3, "div", 126)(5, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_5_Template, 3, 0, "div", 127)(6, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_6_Template, 27, 19, "div", 128)(7, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_7_Template, 23, 14, "div", 129)(8, ChatComponent_Conditional_32_For_2_Conditional_2_Conditional_8_Template, 16, 12, "details", 130);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275conditional(entry_r13.display.displayContent ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.display.allImages.length > 0 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.summary ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.msg.payment_required && !entry_r13.msg.data ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(entry_r13.msg.rag_context ? 8 : -1);
  }
}
function ChatComponent_Conditional_32_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChatComponent_Conditional_32_For_2_Conditional_0_Template, 6, 3, "div", 108)(1, ChatComponent_Conditional_32_For_2_Conditional_1_Template, 3, 2, "div", 109)(2, ChatComponent_Conditional_32_For_2_Conditional_2_Template, 9, 5, "div", 110);
  }
  if (rf & 2) {
    const entry_r13 = ctx.$implicit;
    \u0275\u0275conditional(entry_r13.msg.role === "system" ? 0 : entry_r13.msg.role === "user" ? 1 : 2);
  }
}
function ChatComponent_Conditional_32_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 107)(1, "div", 177);
    \u0275\u0275text(2, " V ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 178);
    \u0275\u0275element(4, "mat-spinner", 179);
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 1, ctx_r1.currentThinkingStep() || "agentThinking.header"));
  }
}
function ChatComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_32_For_2_Template, 3, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275template(3, ChatComponent_Conditional_32_Conditional_3_Template, 8, 3, "div", 107);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.renderedMessages());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isLoading() ? 3 : -1);
  }
}
function ChatComponent_Conditional_35_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 180);
    \u0275\u0275element(1, "img", 182);
    \u0275\u0275elementStart(2, "span", 183);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 184);
    \u0275\u0275listener("click", function ChatComponent_Conditional_35_For_2_Template_button_click_4_listener() {
      const $index_r32 = \u0275\u0275restoreView(_r31).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeAttachment($index_r32));
    });
    \u0275\u0275elementStart(5, "mat-icon", 79);
    \u0275\u0275text(6, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const attachment_r33 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", attachment_r33.dataUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", attachment_r33.compressedSizeKb, " KB ");
  }
}
function ChatComponent_Conditional_35_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 181);
    \u0275\u0275element(1, "mat-spinner", 185);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "chat.attachments.preparing"));
  }
}
function ChatComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_35_For_2_Template, 7, 2, "div", 180, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275template(3, ChatComponent_Conditional_35_Conditional_3_Template, 5, 3, "div", 181);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.pendingAttachments());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isPreparingAttachment() ? 3 : -1);
  }
}
function ChatComponent_Conditional_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "mat-spinner", 186);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "chat.agentInfo.loading"));
  }
}
function ChatComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-agent-erc8004", 43);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("agentInfo", ctx_r1.agentInfo());
  }
}
function ChatComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 44);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "chat.agentInfo.noInfo"), " ");
  }
}
function ChatComponent_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275element(1, "img", 187);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.walletQrCode(), \u0275\u0275sanitizeUrl);
  }
}
function ChatComponent_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 188);
    \u0275\u0275listener("click", function ChatComponent_Conditional_94_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r37);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyAddress());
    });
    \u0275\u0275elementStart(1, "mat-icon", 70);
    \u0275\u0275text(2, "content_copy");
    \u0275\u0275elementEnd()();
  }
}
function ChatComponent_Conditional_119_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 64);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.previewImage(), \u0275\u0275sanitizeUrl);
  }
}
var ChatComponent = class _ChatComponent {
  /**
   * Get the Snowtrace explorer URL based on network configuration
   * Uses explicit isTestnet flag from environment, or falls back to chainId/RPC URL detection
   */
  getSnowtraceUrl() {
    if (environment.isTestnet !== void 0) {
      return environment.isTestnet ? "https://testnet.snowtrace.io" : "https://snowtrace.io";
    }
    if (environment.chainId) {
      return environment.chainId === 43113 ? "https://testnet.snowtrace.io" : "https://snowtrace.io";
    }
    const rpcUrl = environment.rpcUrl || "";
    const isTestnet = rpcUrl.includes("test") || rpcUrl.includes("fuji") || rpcUrl.includes("43113");
    return isTestnet ? "https://testnet.snowtrace.io" : "https://snowtrace.io";
  }
  getInitialSidebarState() {
    const saved = localStorage.getItem("isSidebarOpen");
    if (saved !== null) {
      return saved === "true";
    }
    return window.innerWidth >= 1024;
  }
  constructor(http, walletService, _matDialog) {
    this.http = http;
    this.walletService = walletService;
    this._matDialog = _matDialog;
    this.window = window;
    this._transloco = inject(TranslocoService);
    this._router = inject(Router);
    this._dialogBackdropPointerDownTarget = null;
    this.agentInfoRequestInFlight = false;
    this.baseUrl = environment.baseUrl;
    this.smartAgentUrl = environment.smartAgentUrl;
    this.tokenTicker = environment.tokenTicker || "VKA";
    this.apiUrl = `${environment.smartAgentUrl}/api/agent`;
    this.messages = signal([]);
    this.userInput = signal("");
    this.isLoading = signal(false);
    this.walletAddress = signal("");
    this.walletBalance = signal("0");
    this.tokenBalance = signal("0");
    this.showWalletModal = signal(false);
    this.chatMode = signal("x402");
    this.showAgentInfoModal = signal(false);
    this.agentInfo = signal(null);
    this.isLoadingAgentInfo = signal(false);
    this.agentCardUrl = `${this.apiUrl}/agent-card.json`;
    this.showPaymentConfirmationModal = signal(false);
    this.pendingPayment = signal(null);
    this.isProcessingPayment = signal(false);
    this.showPaymentDetails = signal(false);
    this.lastPaymentTx = signal(null);
    this.thinkingSteps = signal([]);
    this.currentThinkingStep = signal("");
    this.conversations = signal([]);
    this.currentConversationId = signal(null);
    this.isSidebarOpen = signal(this.getInitialSidebarState());
    this.isRenamingId = signal(null);
    this.renameInput = signal("");
    this.sidebarSearchQuery = signal("");
    this.filteredConversations = computed(() => {
      const q = this.sidebarSearchQuery().trim().toLowerCase();
      const list = this.conversations();
      if (!q)
        return list;
      return list.filter((conv) => (conv.title || "New Conversation").toLowerCase().includes(q));
    });
    this.resultViewMode = signal({});
    this.copiedMessageIndex = signal(null);
    this.renderedMessages = computed(() => this.messages().map((msg) => {
      const display = prepareMessageForDisplay(msg);
      const hasStructuredData = display.displayData !== void 0 && display.displayData !== null;
      const summary = hasStructuredData ? extractResultSummaryCard(display.displayData, display.displayToolCall) : null;
      return { msg, display, summary };
    }));
    this.pendingAttachments = signal([]);
    this.isPreparingAttachment = signal(false);
    this.walletQrCode = signal("");
    this.showToast = signal(false);
    this.toastMessage = signal("");
    this.previewImage = signal(null);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.walletAddress.set(this.walletService.getAddress());
      const hasWalletAuth = this.hasWalletAuth();
      if (hasWalletAuth) {
        yield this.refreshBalance();
        this.walletService.registerVkaToken();
      }
      const currentWallet = this.walletAddress();
      const lastWallet = localStorage.getItem("lastWalletAddress");
      if (currentWallet !== lastWallet) {
        console.log("Wallet changed, clearing session.");
        localStorage.removeItem("currentConversationId");
        localStorage.setItem("lastWalletAddress", currentWallet || "");
        this.currentConversationId.set(null);
      }
      const savedMode = localStorage.getItem("chatMode");
      const hasCredits = !!localStorage.getItem("accessToken");
      const walletBalance = parseFloat(this.walletBalance() || "0");
      if (savedMode && (savedMode === "x402" && hasWalletAuth || savedMode === "credits" && hasCredits)) {
        this.chatMode.set(savedMode);
      } else {
        if (hasCredits && !hasWalletAuth) {
          this.setChatMode("credits");
        } else if (hasWalletAuth && hasCredits) {
          if (walletBalance < 0.01) {
            this.setChatMode("credits");
          } else {
            this.setChatMode("x402");
          }
        } else if (hasWalletAuth) {
          this.setChatMode("x402");
        }
      }
      if (this.chatMode() === "x402" && hasWalletAuth || this.chatMode() === "credits" && hasCredits) {
        this.loadConversations();
      }
      const savedId = localStorage.getItem("currentConversationId");
      if (savedId) {
        this.selectConversation(savedId);
      } else {
        this.startNewChat(false);
      }
    });
  }
  /**
   * True when the user has a usable wallet session (address + MetaMask or agent key),
   * not merely a stale address in localStorage.
   */
  hasWalletAuth() {
    const address = this.walletService.getAddress();
    if (!address) {
      return false;
    }
    const walletType = localStorage.getItem("x402_wallet_type");
    const hasEncryptedWallet = !!localStorage.getItem("x402_agent_pk_encrypted");
    const hasPlainPk = !!localStorage.getItem("x402_agent_pk");
    return walletType === "metamask" || hasEncryptedWallet || hasPlainPk;
  }
  // --- Conversations Logic ---
  loadConversations() {
    const params = {};
    if (this.chatMode() === "x402" && this.walletAddress()) {
      params.walletAddress = this.walletAddress();
    } else if (this.chatMode() === "credits") {
      params.walletAddress = this.getUserId();
    }
    this.http.get(`${this.apiUrl}/conversations`, { params }).subscribe({
      next: (list) => this.conversations.set(list),
      error: (err) => console.error("Failed to load conversations", err)
    });
  }
  selectConversation(id) {
    this.currentConversationId.set(id);
    localStorage.setItem("currentConversationId", id);
    this.isLoading.set(true);
    let walletAddress = "";
    if (this.chatMode() === "x402") {
      walletAddress = this.walletAddress();
    } else {
      walletAddress = this.getUserId();
    }
    const params = { walletAddress };
    this.http.get(`${this.apiUrl}/history/${id}`, { params }).subscribe({
      next: (data) => {
        this.messages.set(data.messages || []);
        this.isLoading.set(false);
        this.scrollToBottom();
      },
      error: (err) => {
        console.error("Failed to load history", err);
        if (err.status === 403 || err.status === 404) {
          localStorage.removeItem("currentConversationId");
          this.currentConversationId.set(null);
          this.messages.set([]);
        }
        this.isLoading.set(false);
      }
    });
  }
  startNewChat(clearStorage = true) {
    if (clearStorage) {
      localStorage.removeItem("currentConversationId");
    }
    this.currentConversationId.set(null);
    this.userInput.set("");
    this.resetComposerHeight();
    this.pendingAttachments.set([]);
    this.thinkingSteps.set([]);
    this.currentThinkingStep.set("");
    this.isLoading.set(false);
    this.resultViewMode.set({});
    this.messages.set([]);
    if (window.innerWidth < 1024 && clearStorage) {
      this.isSidebarOpen.set(false);
    }
  }
  applyPresetKey(translationKey) {
    this.applyPresetPrompt(this._transloco.translate(translationKey));
  }
  applyPresetPrompt(promptText) {
    this.userInput.set(promptText);
    setTimeout(() => {
      const el = this.composerInput?.nativeElement;
      if (!el)
        return;
      el.focus();
      el.setSelectionRange(promptText.length, promptText.length);
      this.onComposerInput();
    });
  }
  triggerOcrPreset() {
    if (!this.userInput().trim()) {
      const defaultPrompt = this._transloco.translate("chat.launchpad.ocrPrompt");
      this.userInput.set(defaultPrompt);
    }
    this.fileInput?.nativeElement?.click();
    setTimeout(() => this.composerInput?.nativeElement?.focus());
  }
  getResultMode(index) {
    return this.resultViewMode()[index] ?? "summary";
  }
  getStatusPillClasses(tone) {
    switch (tone) {
      case "verified":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300";
      case "warning":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300";
      case "error":
        return "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300";
      default:
        return "bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-gray-300";
    }
  }
  setResultMode(index, mode) {
    this.resultViewMode.update((prev) => __spreadProps(__spreadValues({}, prev), { [index]: mode }));
  }
  copyResultJson(index, rawJson) {
    return __async(this, null, function* () {
      try {
        yield navigator.clipboard.writeText(rawJson);
        this.copiedMessageIndex.set(index);
        setTimeout(() => {
          if (this.copiedMessageIndex() === index) {
            this.copiedMessageIndex.set(null);
          }
        }, 1800);
      } catch (err) {
        console.warn("Clipboard copy failed:", err);
      }
    });
  }
  inspectInPostman(toolCall) {
    if (!toolCall?.tool)
      return;
    const payload = buildPostmanPrefillFromChat(toolCall, this.chatMode());
    if (payload) {
      sessionStorage.setItem(POSTMAN_HISTORY_PREFILL_STORAGE_KEY, JSON.stringify(payload));
    }
    this._router.navigate(["/postman"], { queryParams: { code: toolCall.tool } });
  }
  onComposerInput() {
    const el = this.composerInput?.nativeElement;
    if (!el)
      return;
    if (typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content"))
      return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 176)}px`;
  }
  resetComposerHeight() {
    const el = this.composerInput?.nativeElement;
    if (el)
      el.style.height = "";
  }
  startRenaming(conv, event) {
    event.stopPropagation();
    this.isRenamingId.set(conv.id);
    this.renameInput.set(conv.title);
  }
  saveRename(conv) {
    const newTitle = this.renameInput().trim();
    if (!newTitle || newTitle === conv.title) {
      this.isRenamingId.set(null);
      return;
    }
    let walletAddress = "";
    if (this.chatMode() === "x402") {
      walletAddress = this.walletAddress();
    } else {
      walletAddress = this.getUserId();
    }
    this.http.patch(`${this.apiUrl}/conversations/${conv.id}`, { title: newTitle, walletAddress }).subscribe({
      next: () => {
        this.conversations.update((list) => list.map((c) => c.id === conv.id ? __spreadProps(__spreadValues({}, c), { title: newTitle }) : c));
        this.isRenamingId.set(null);
      },
      error: (err) => console.error("Rename failed", err)
    });
  }
  deleteConversation(conv, event) {
    event.stopPropagation();
    const dialogRef = this._matDialog.open(DeleteConfirmationComponent, {
      panelClass: "delete-confirmation-dialog",
      backdropClass: "backdrop-blur-sm",
      width: "400px",
      maxWidth: "90vw"
    });
    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed)
        return;
      let walletAddress = "";
      if (this.chatMode() === "x402") {
        walletAddress = this.walletAddress();
      } else {
        walletAddress = this.getUserId();
      }
      this.http.delete(`${this.apiUrl}/conversations/${conv.id}`, { params: { walletAddress } }).subscribe({
        next: () => {
          this.conversations.update((list) => list.filter((c) => c.id !== conv.id));
          if (this.currentConversationId() === conv.id) {
            this.startNewChat();
          }
        },
        error: (err) => console.error("Delete failed", err)
      });
    });
  }
  toggleSidebar() {
    this.isSidebarOpen.update((v) => {
      const newState = !v;
      localStorage.setItem("isSidebarOpen", String(newState));
      return newState;
    });
  }
  // --- Existing Logic ---
  loadAgentInfo(force = false) {
    return __async(this, null, function* () {
      if (!force && this.agentInfo()) {
        return;
      }
      if (this.agentInfoRequestInFlight) {
        return;
      }
      this.agentInfoRequestInFlight = true;
      this.isLoadingAgentInfo.set(true);
      try {
        this.http.get(`${this.apiUrl}/info`).subscribe({
          next: (info) => {
            this.agentInfo.set(info);
            this.isLoadingAgentInfo.set(false);
            this.agentInfoRequestInFlight = false;
          },
          error: (err) => {
            console.warn("Failed to load agent info:", err);
            this.isLoadingAgentInfo.set(false);
            this.agentInfoRequestInFlight = false;
          }
        });
      } catch (error) {
        console.warn("Error loading agent info:", error);
        this.isLoadingAgentInfo.set(false);
        this.agentInfoRequestInFlight = false;
      }
    });
  }
  toggleAgentInfoModal() {
    const dialog = this.agentInfoDialog?.nativeElement;
    if (dialog?.open) {
      this.closeAgentInfoModal();
      return;
    }
    this.showAgentInfoModal.set(true);
    dialog?.showModal();
    if (!this.agentInfo()) {
      void this.loadAgentInfo();
    }
  }
  closeAgentInfoModal() {
    this.showAgentInfoModal.set(false);
    const dialog = this.agentInfoDialog?.nativeElement;
    if (dialog?.open)
      dialog.close();
  }
  onAgentInfoDialogClosed() {
    this.showAgentInfoModal.set(false);
  }
  openAuthModal() {
    this._matDialog.open(AuthModalComponent, {
      panelClass: "auth-modal-dialog",
      width: "400px",
      maxWidth: "100vw"
    });
  }
  // --- Chat & Sending ---
  setChatMode(mode) {
    this.chatMode.set(mode);
    localStorage.setItem("chatMode", mode);
    this.currentConversationId.set(null);
    localStorage.removeItem("currentConversationId");
    this.messages.set([]);
    this.refreshBalance();
    this.loadConversations();
    this.startNewChat(false);
  }
  onPaste(event) {
    return __async(this, null, function* () {
      const items = event.clipboardData?.items;
      if (!items) {
        return;
      }
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") === -1) {
          continue;
        }
        const pastedFile = items[i].getAsFile();
        if (pastedFile) {
          yield this.prepareAttachmentFromFile(pastedFile);
        }
      }
    });
  }
  onFileSelected(event) {
    const input = event.target;
    if (input.files) {
      Array.from(input.files).forEach((selectedFile) => {
        void this.prepareAttachmentFromFile(selectedFile);
      });
    }
    input.value = "";
  }
  removeAttachment(index) {
    this.pendingAttachments.update((current) => current.filter((_, i) => i !== index));
  }
  prepareAttachmentFromFile(sourceFile) {
    return __async(this, null, function* () {
      this.isPreparingAttachment.set(true);
      try {
        const prepared = yield prepareChatImageAttachment(sourceFile);
        this.pendingAttachments.update((current) => [
          ...current,
          {
            dataUrl: prepared.dataUrl,
            originalSizeKb: prepared.originalSizeKb,
            compressedSizeKb: prepared.compressedSizeKb
          }
        ]);
        if (prepared.compressedSizeKb < prepared.originalSizeKb) {
          this.showAttachmentNotice(this._transloco.translate("chat.attachments.compressed", {
            from: prepared.originalSizeKb,
            to: prepared.compressedSizeKb
          }));
        }
      } catch (prepareError) {
        this.showAttachmentError(prepareError);
      } finally {
        this.isPreparingAttachment.set(false);
      }
    });
  }
  showAttachmentError(prepareError) {
    let messageKey = "chat.attachments.unsupportedFormat";
    let params = {};
    if (prepareError instanceof ChatImagePrepareError) {
      if (prepareError.code === "source_too_large") {
        messageKey = "chat.attachments.sourceTooLarge";
        params = {
          maxMb: Math.round(CHAT_IMAGE_MAX_SOURCE_FILE_BYTES / (1024 * 1024))
        };
      } else if (prepareError.code === "still_too_large") {
        messageKey = "chat.attachments.stillTooLarge";
      } else if (prepareError.code === "unsupported_format") {
        messageKey = "chat.attachments.unsupportedFormat";
      } else {
        messageKey = "chat.attachments.stillTooLarge";
      }
    }
    this.showAttachmentNotice(this._transloco.translate(messageKey, params));
  }
  showAttachmentNotice(noticeText) {
    this.messages.update((msgs) => [
      ...msgs,
      { role: "system", content: noticeText }
    ]);
    this.scrollToBottom();
  }
  onInputKeydown(event) {
    if (event.key !== "Enter" || event.shiftKey)
      return;
    if (event.isComposing || event.keyCode === 229) {
      return;
    }
    event.preventDefault();
    this.sendMessage();
  }
  sendMessage() {
    return __async(this, null, function* () {
      const input = this.userInput();
      const pendingList = this.pendingAttachments();
      const attachmentDataUrls = pendingList.map((attachment) => attachment.dataUrl);
      if (!input.trim() && attachmentDataUrls.length === 0)
        return;
      if (attachmentDataUrls.length > 0 && estimateChatPayloadBytes(attachmentDataUrls) > CHAT_IMAGE_MAX_PAYLOAD_BYTES) {
        this.showAttachmentNotice(this._transloco.translate("chat.attachments.payloadTooLarge"));
        return;
      }
      const isCredits = this.chatMode() === "credits";
      const hasWallet = !!this.walletService.getAddress();
      const hasCredits = !!localStorage.getItem("accessToken");
      if (!hasWallet && !hasCredits) {
        this.openAuthModal();
        return;
      }
      if (!isCredits && !hasWallet) {
        this.openAuthModal();
        return;
      }
      if (isCredits && !hasCredits) {
        this.openAuthModal();
        return;
      }
      const userMsg = {
        role: "user",
        content: input,
        // For display, we might want to show images?
        // Since backend returns URLs later, for now let's show them as data imgs if we wanted.
        // But preserving current structure, we'll wait for backend response or just not show images in USER bubble immediately
        // unless we extend ChatMessage interface.
        // Let's extend ChatMessage interface first? Added `images?: string[]` to interface below.
        images: attachmentDataUrls
      };
      this.messages.update((msgs) => [...msgs, userMsg]);
      this.userInput.set("");
      this.resetComposerHeight();
      this.pendingAttachments.set([]);
      this.isLoading.set(true);
      this.scrollToBottom();
      this.startThinkingSimulation();
      try {
        yield this.callAgent(input, null, null, attachmentDataUrls);
      } catch (error) {
        this.handleError(error);
      }
    });
  }
  callAgent(_0) {
    return __async(this, arguments, function* (message, paymentTx = null, paymentAmount = null, images = [], pendingToolCall = null, paymentChainId = null) {
      const isCredits = this.chatMode() === "credits";
      const userToken = isCredits ? localStorage.getItem("accessToken") : null;
      const payload = {
        message,
        conversationId: this.currentConversationId(),
        paymentTx: isCredits ? null : paymentTx,
        paymentWallet: isCredits ? this.getUserId() : this.walletAddress(),
        paymentAmount: isCredits ? null : paymentAmount,
        paymentChainId: isCredits ? null : paymentChainId,
        mode: this.chatMode(),
        userToken,
        images,
        pendingToolCall
      };
      this.http.post(`${this.apiUrl}/chat`, payload, { observe: "response" }).subscribe({
        next: (httpResponse) => {
          this.isLoading.set(false);
          this.thinkingSteps.set([]);
          this.currentThinkingStep.set("");
          const response = httpResponse.body;
          const headers = httpResponse.headers;
          if (response.conversationId && !this.currentConversationId()) {
            this.currentConversationId.set(response.conversationId);
            localStorage.setItem("currentConversationId", response.conversationId);
            this.loadConversations();
          }
          const proofHeader = headers.get("x-validation-proof");
          let proof = response.proof || response._proof || proofHeader;
          const msg = {
            role: response.role,
            content: response.content,
            tool_call: response.tool_call,
            payment_required: response.payment_required,
            rag_context: response.rag_context,
            elapsedMs: response.elapsedMs,
            data: response.data,
            proof,
            images: response.images
            // Backend should return image URLs if any were processed/saved
          };
          this.messages.update((msgs) => [...msgs, msg]);
          this.scrollToBottom();
          if (msg.data && msg.role === "assistant") {
            const currentMsgs = this.messages();
            let latestPaymentMsg = null;
            for (let idx = currentMsgs.length - 1; idx >= 0; idx--) {
              const m = currentMsgs[idx];
              if (m.role === "system" && (m.paymentTx || m.content.includes("TX:"))) {
                latestPaymentMsg = m;
                break;
              }
            }
            if (latestPaymentMsg) {
              const txHash = latestPaymentMsg.paymentTx || this.extractPaymentTxHash(latestPaymentMsg.content);
              if (txHash) {
                this.lastPaymentTx.set(txHash);
                this.updatePaymentMessageStatus(txHash, "confirmed");
              }
            }
            if (!msg.proof && this.chatMode() === "x402" && msg.tool_call && msg.data) {
              this.fetchProofAsync(msg, this.messages().length - 1);
            }
          }
        },
        error: (err) => {
          this.handleError(err);
        }
      });
    });
  }
  // --- Helpers & Other Modals (Same as before) ---
  startThinkingSimulation() {
    const steps = [
      "agentThinking.steps.analysing",
      "agentThinking.steps.identifying",
      "agentThinking.steps.checking",
      "agentThinking.steps.consulting",
      "agentThinking.steps.preparing"
    ];
    this.thinkingSteps.set([]);
    this.currentThinkingStep.set("agentThinking.header");
    let i = 0;
    const interval = setInterval(() => {
      if (!this.isLoading() || i >= steps.length) {
        clearInterval(interval);
        return;
      }
      const step = steps[i];
      this.thinkingSteps.update((s) => [...s, step]);
      this.currentThinkingStep.set(step);
      this.scrollToBottom();
      i++;
    }, 800);
  }
  openFeedbackModal() {
    const dialogRef = this._matDialog.open(AgentFeedbackComponent, {
      panelClass: "agent-feedback-dialog",
      backdropClass: "backdrop-blur-sm",
      data: {
        agentTokenId: this.agentInfo()?.agentTokenId ?? 1,
        paymentTxHash: this.lastPaymentTx()
      }
    });
    dialogRef.afterClosed().subscribe((result) => __async(this, null, function* () {
      if (result && result.success) {
        this.messages.update((msgs) => [
          ...msgs,
          {
            role: "system",
            content: `Feedback submitted! Transaction: ${result.txHash}. Waiting for confirmation...`
          }
        ]);
        this.scrollToBottom();
        try {
          this.walletService.startActivePolling();
          yield result.tx.wait();
          this.walletService.pausePolling();
          this.messages.update((msgs) => {
            return msgs.map((msg) => {
              if (msg.role === "system" && msg.content.includes(result.txHash) && msg.content.includes("Waiting")) {
                return __spreadProps(__spreadValues({}, msg), {
                  content: `Feedback submitted! Transaction: ${result.txHash}. Validated.`
                });
              }
              return msg;
            });
          });
          this.scrollToBottom();
          yield this.loadAgentInfo(true);
        } catch (error) {
          this.walletService.pausePolling();
          console.error("Transaction confirmation error:", error);
          this.messages.update((msgs) => [
            ...msgs,
            {
              role: "system",
              content: `\u26A0\uFE0F Transaction was sent but confirmation failed. Please check the explorer.`
            }
          ]);
          this.scrollToBottom();
        }
      } else if (result && result.error) {
        this.handleError(result.error);
      }
    }));
  }
  refreshBalance() {
    return __async(this, null, function* () {
      const [balance, tokenBalance] = yield Promise.all([
        this.walletService.getBalance(),
        this.walletService.getTokenBalance()
      ]);
      this.walletBalance.set(balance);
      this.tokenBalance.set(tokenBalance);
    });
  }
  getImageUrl(src) {
    if (!src)
      return "";
    if (src.startsWith("http") || src.startsWith("data:")) {
      return src;
    }
    if (src.startsWith("/api")) {
      return `${this.smartAgentUrl}${src}`;
    }
    return `${this.baseUrl}${src}`;
  }
  /** Display-safe view: redacts base64, extracts images; does not mutate stored messages. */
  getMessageDisplay(msg) {
    return prepareMessageForDisplay(msg);
  }
  getUserId() {
    try {
      const accountStr = localStorage.getItem("verifik_account");
      if (accountStr) {
        const account = JSON.parse(accountStr);
        if (account && account._id)
          return account._id;
      }
    } catch (e) {
      console.warn("Failed to parse verifik_account from local storage");
    }
    const token = localStorage.getItem("accessToken");
    if (!token)
      return "";
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.clientId || payload._id || payload.id || payload.sub || "authenticated_user";
    } catch (e) {
      console.error("Failed to parse token", e);
      return "authenticated_user";
    }
  }
  togglePaymentDetails() {
    this.showPaymentDetails.update((v) => !v);
  }
  confirmPayment(msgIndex) {
    return __async(this, null, function* () {
      const msg = this.messages()[msgIndex];
      if (!msg.payment_required)
        return;
      yield this.refreshBalance();
      const dialogRef = this._matDialog.open(PaymentConfirmationComponent, {
        panelClass: "payment-confirmation-dialog",
        backdropClass: "backdrop-blur-sm",
        data: {
          amount: msg.payment_required.amount,
          currentBalance: this.walletBalance(),
          tokenBalance: this.tokenBalance(),
          receiver: msg.payment_required.receiver_address,
          endpoint: msg.payment_required.endpoint || msg.payment_required.toolName || "Unknown",
          details: msg.payment_required.details,
          priceVka: msg.payment_required.priceVka,
          vkaContract: msg.payment_required.vkaContract
        }
      });
      dialogRef.afterClosed().subscribe((result) => __async(this, null, function* () {
        if (result && result.confirmed) {
          yield this.executePayment(msg.payment_required, result.currency);
        } else if (result === true) {
          yield this.executePayment(msg.payment_required, "AVAX");
        }
      }));
    });
  }
  // cancelPayment removed (handled by dialog)
  executePayment(details, currency = "AVAX") {
    return __async(this, null, function* () {
      this.isProcessingPayment.set(true);
      const amount = details.amount;
      const contractAddress = details.receiver_address;
      const serviceId = details.serviceId || "cedula-validation";
      const requestId = details.requestId || `req_${Date.now()}`;
      if (details.chainId) {
        try {
          this.walletService.setActiveChain(details.chainId);
        } catch (e) {
          console.warn("[Chat] Backend asked for unsupported chain", details.chainId, e);
        }
      }
      try {
        let txResponse;
        let paidAmount = amount;
        if (currency === "VKA") {
          const priceVka = details["priceVka"] || details.priceUsd;
          const vkaContract = details["vkaContract"] || this.walletService.VKA_CONTRACT_ADDRESS;
          paidAmount = priceVka.toString();
          txResponse = yield this.walletService.payForServiceWithToken(contractAddress, vkaContract, paidAmount);
        } else {
          txResponse = yield this.walletService.payForService(contractAddress, serviceId, requestId, amount);
        }
        const { tx } = txResponse;
        this.addPaymentConfirmationMessage(tx.hash, currency, paidAmount, "pending");
        this.lastPaymentTx.set(tx.hash);
        this.updatePaymentMessageStatus(tx.hash, "processing");
        this.isLoading.set(true);
        this.startThinkingSimulation();
        const originalMsg = this.messages().find((m) => m.payment_required === details);
        const pendingToolCall = originalMsg?.tool_call;
        console.log("Completing payment with tool call:", pendingToolCall);
        yield this.callAgent(
          "Payment complete. Please proceed.",
          tx.hash,
          paidAmount,
          // Use paid amount (VKA or AVAX)
          [],
          pendingToolCall,
          this.walletService.getActiveChain().chainId
        );
        yield this.refreshBalance();
      } catch (error) {
        this.handleError(error);
      } finally {
        this.isProcessingPayment.set(false);
      }
    });
  }
  handleError(error) {
    this.isLoading.set(false);
    console.error(error);
    const httpStatus = error?.status ?? error?.statusCode;
    const errorMessageText = String(error?.message ?? "");
    const isPayloadTooLarge = httpStatus === 413 || errorMessageText.includes("413") || errorMessageText.toLowerCase().includes("entity too large");
    const displayMessage = isPayloadTooLarge ? this._transloco.translate("chat.errors.requestTooLarge") : "Error: " + (errorMessageText || "Something went wrong");
    this.messages.update((msgs) => [
      ...msgs,
      { role: "system", content: displayMessage }
    ]);
    this.scrollToBottom();
  }
  /**
   * Fetch proof asynchronously after the main response
   * This ensures the proof is generated and displayed even if it wasn't included in the initial response
   */
  fetchProofAsync(msg, messageIndex) {
    let paymentTx = null;
    if (this.lastPaymentTx()) {
      paymentTx = this.lastPaymentTx();
    } else {
      const currentMsgs = this.messages();
      for (let idx = currentMsgs.length - 1; idx >= 0; idx--) {
        const paymentMsg = currentMsgs[idx];
        if (paymentMsg.role !== "system" || !paymentMsg.content.includes("TX:"))
          continue;
        const txMatch = paymentMsg.content.match(/TX: (0x[a-fA-F0-9]+)/);
        if (txMatch) {
          paymentTx = txMatch[1];
          break;
        }
      }
    }
    if (!msg.tool_call || !msg.data || !paymentTx) {
      console.log("[Chat] Cannot fetch proof: missing required data", {
        hasToolCall: !!msg.tool_call,
        hasData: !!msg.data,
        hasPaymentTx: !!paymentTx
      });
      return;
    }
    const payload = {
      toolName: msg.tool_call.tool,
      args: msg.tool_call.args,
      result: msg.data,
      paymentTx
    };
    console.log("[Chat] Fetching proof asynchronously for tool:", msg.tool_call.tool);
    this.http.post(`${this.apiUrl}/proof`, payload).subscribe({
      next: (response) => {
        if (response.proof) {
          this.messages.update((msgs) => {
            const updated = [...msgs];
            if (updated[messageIndex]) {
              updated[messageIndex] = __spreadProps(__spreadValues({}, updated[messageIndex]), {
                proof: response.proof
              });
            }
            return updated;
          });
          console.log("[Chat] Proof fetched and updated:", response.proof);
          this.scrollToBottom();
        }
      },
      error: (err) => {
        console.warn("[Chat] Failed to fetch proof:", err);
      }
    });
  }
  toggleWalletModal() {
    return __async(this, null, function* () {
      const dialog = this.walletDialog?.nativeElement;
      if (dialog?.open) {
        this.closeWalletModal();
        return;
      }
      this.showWalletModal.set(true);
      dialog?.showModal();
      if (this.walletAddress()) {
        this.generateQrCode(this.walletAddress());
        yield this.refreshBalance();
      }
    });
  }
  closeWalletModal() {
    this.showWalletModal.set(false);
    const dialog = this.walletDialog?.nativeElement;
    if (dialog?.open)
      dialog.close();
  }
  onWalletDialogClosed() {
    this.showWalletModal.set(false);
  }
  generateQrCode(address) {
    QRCode.toDataURL(address, { width: 200, margin: 1 }, (err, url) => {
      if (!err)
        this.walletQrCode.set(url);
    });
  }
  openImagePreview(image) {
    this.previewImage.set(image);
    const dialog = this.imagePreviewDialog?.nativeElement;
    if (dialog && !dialog.open)
      dialog.showModal();
  }
  closeImagePreview() {
    this.previewImage.set(null);
    const dialog = this.imagePreviewDialog?.nativeElement;
    if (dialog?.open)
      dialog.close();
  }
  onImagePreviewDialogClosed() {
    this.previewImage.set(null);
  }
  /**
   * Safari 15.4-18.x pointer light-dismiss fallback when `closedBy` is unsupported natively.
   */
  onDialogPointerDown(event) {
    this._dialogBackdropPointerDownTarget = event.target;
  }
  onDialogPointerUp(event, dialog) {
    if ("closedBy" in HTMLDialogElement.prototype)
      return;
    if (event.target !== dialog || this._dialogBackdropPointerDownTarget !== dialog)
      return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside && dialog.open) {
      dialog.close("dismiss");
    }
  }
  copyAddress() {
    return __async(this, null, function* () {
      try {
        yield navigator.clipboard.writeText(this.walletAddress());
        this.showToastNotification("Address copied to clipboard!");
      } catch (err) {
        console.error(err);
      }
    });
  }
  showToastNotification(message) {
    this.toastMessage.set(message);
    this.showToast.set(true);
    setTimeout(() => this.showToast.set(false), 3e3);
  }
  resetWallet() {
    return __async(this, null, function* () {
      if (confirm("Are you sure you want to reset your wallet?")) {
        this.walletService.resetWallet();
        this.walletAddress.set("");
        this.agentInfo.set(null);
        localStorage.setItem("lastWalletAddress", "");
        this.startNewChat(true);
        this.conversations.set([]);
        yield this.refreshBalance();
        this.closeWalletModal();
      }
    });
  }
  scrollToBottom() {
    setTimeout(() => {
      if (this.scrollContainer?.nativeElement) {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }
    }, 100);
  }
  /**
   * Helper to extract transaction hash from a string.
   * Used in the template to avoid inline Regex which Angular parser rejects.
   */
  extractTxHash(content) {
    if (!content)
      return null;
    const match = content.match(/Transaction: (0x[a-fA-F0-9]+)/);
    return match ? match[1] : null;
  }
  /**
   * Extract transaction hash from payment message content
   * Handles formats like "Payment sent (VKA)! TX: 0x..." or "Payment sent! TX: 0x..."
   */
  extractPaymentTxHash(content) {
    if (!content)
      return null;
    const match = content.match(/TX:\s*(0x[a-fA-F0-9]+)/i);
    return match ? match[1] : null;
  }
  /**
   * Extract currency from payment message content
   * Handles formats like "Payment sent (VKA)!" or "Payment sent (AVAX)!"
   */
  extractPaymentCurrency(content) {
    if (!content)
      return null;
    const vkaMatch = content.match(/Payment sent\s*\(VKA\)/i);
    if (vkaMatch)
      return "VKA";
    const avaxMatch = content.match(/Payment sent\s*\(AVAX\)/i);
    if (avaxMatch)
      return "AVAX";
    if (content.includes("Payment sent"))
      return "AVAX";
    return null;
  }
  /**
   * Create and add a payment confirmation message to the chat
   * This provides a structured, maintainable way to create payment confirmation messages
   */
  addPaymentConfirmationMessage(txHash, currency, amount, status = "pending") {
    const statusText = status === "pending" ? "Waiting for confirmation..." : status === "processing" ? "Processing..." : "Confirmed";
    const message = {
      role: "system",
      content: `Payment sent (${currency})! TX: ${txHash}. ${statusText}`,
      paymentTx: txHash,
      paymentCurrency: currency,
      paymentAmount: amount,
      paymentStatus: status
    };
    this.messages.update((msgs) => [...msgs, message]);
    this.scrollToBottom();
  }
  /**
   * Update the status of an existing payment message
   * This allows us to update the payment confirmation UI as the transaction progresses
   */
  updatePaymentMessageStatus(txHash, status) {
    this.messages.update((msgs) => msgs.map((msg) => {
      if (msg.role === "system" && msg.paymentTx === txHash) {
        const statusText = status === "processing" ? "Processing..." : "Confirmed";
        return __spreadProps(__spreadValues({}, msg), {
          content: `Payment sent (${msg.paymentCurrency || "AVAX"})! TX: ${txHash}. ${statusText}`,
          paymentStatus: status
        });
      }
      return msg;
    }));
  }
  static {
    this.\u0275fac = function ChatComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChatComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(AgentWalletService), \u0275\u0275directiveInject(MatDialog));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChatComponent, selectors: [["app-chat"]], viewQuery: function ChatComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
        \u0275\u0275viewQuery(_c1, 5);
        \u0275\u0275viewQuery(_c2, 5);
        \u0275\u0275viewQuery(_c3, 5);
        \u0275\u0275viewQuery(_c4, 5);
        \u0275\u0275viewQuery(_c5, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.scrollContainer = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.composerInput = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInput = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.agentInfoDialog = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.walletDialog = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.imagePreviewDialog = _t.first);
      }
    }, decls: 120, vars: 60, consts: [["scrollContainer", ""], ["fileInput", ""], ["composerInput", ""], ["agentInfoDialog", ""], ["walletDialog", ""], ["imagePreviewDialog", ""], [1, "relative", "flex", "h-full", "min-h-0", "flex-1", "overflow-hidden", "bg-stone-50", "text-stone-900", "dark:bg-gray-950", "dark:text-stone-100"], ["role", "status", 1, "fixed", "right-5", "top-5", "z-50", "flex", "items-center", "gap-2", "rounded-xl", "border", "border-emerald-500/30", "bg-gray-900", "px-4", "py-2.5", "text-sm", "font-medium", "text-white", "shadow-lg", "dark:bg-gray-800"], ["type", "button", "aria-label", "Close sidebar", 1, "absolute", "inset-0", "z-30", "bg-slate-900/45", "backdrop-blur-[2px]", "lg:hidden"], [1, "absolute", "inset-y-0", "left-0", "z-40", "flex", "h-full", "w-[272px]", "shrink-0", "flex-col", "border-r", "border-stone-200", "bg-white", "dark:border-gray-800", "dark:bg-gray-900", "lg:static", "lg:z-auto"], [1, "flex", "min-h-0", "min-w-0", "flex-1", "flex-col"], [1, "flex", "shrink-0", "flex-wrap", "items-center", "justify-between", "gap-2", "border-b", "border-stone-200", "bg-white/90", "px-4", "py-2.5", "backdrop-blur", "dark:border-gray-800", "dark:bg-gray-900/90"], [1, "flex", "min-w-0", "items-center", "gap-2.5"], ["type", "button", "aria-label", "Toggle conversations sidebar", 1, "flex", "h-9", "w-9", "items-center", "justify-center", "rounded-xl", "border", "border-stone-200", "bg-white", "text-stone-600", "transition-colors", "hover:bg-stone-100", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:bg-gray-800", 3, "click"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "flex", "min-w-0", "items-center", "gap-2"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "bg-blue-600", "text-xs", "font-bold", "text-white", "shadow-sm"], [1, "min-w-0"], [1, "flex", "items-center", "gap-2"], [1, "truncate", "text-sm", "font-semibold", "tracking-tight", "text-stone-900", "dark:text-white"], [1, "hidden", "rounded-full", "bg-blue-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-blue-600", "dark:bg-blue-950/60", "dark:text-blue-300", "sm:inline-flex"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "inline-flex", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "p-0.5", "dark:border-gray-700", "dark:bg-gray-800"], ["type", "button", 1, "rounded-lg", "px-2.5", "py-1", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], [1, "chat-thread-area", "chat-scrollbar", "flex-1", "min-h-0", "overflow-y-auto", "px-4", "py-6", "sm:px-6"], [1, "mx-auto", "flex", "min-h-full", "max-w-2xl", "flex-col", "justify-center", "py-4"], [1, "mx-auto", "flex", "max-w-3xl", "flex-col", "gap-5", "pb-2"], [1, "shrink-0", "border-t", "border-stone-200/80", "bg-white/90", "px-4", "py-3", "backdrop-blur", "dark:border-gray-800", "dark:bg-gray-950/90"], [1, "mx-auto", "max-w-3xl"], [1, "mb-2.5", "flex", "flex-wrap", "items-center", "gap-2"], [1, "flex", "items-end", "gap-2", "rounded-2xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "shadow-sm", "transition-colors", "focus-within:border-blue-500", "focus-within:ring-2", "focus-within:ring-blue-500/15", "dark:border-gray-700", "dark:bg-gray-900"], ["type", "file", "accept", "image/*", "multiple", "", 1, "sr-only", 3, "change"], ["type", "button", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "text-stone-500", "transition-colors", "hover:bg-stone-100", "hover:text-stone-800", "dark:text-gray-400", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click", "matTooltip"], ["rows", "1", 1, "chat-composer-textarea", "min-w-0", "flex-1", "border-0", "bg-transparent", "py-1.5", "text-sm", "leading-relaxed", "text-stone-900", "placeholder:text-stone-400", "focus:outline-none", "dark:text-stone-100", "dark:placeholder:text-gray-500", 3, "ngModelChange", "input", "keydown", "paste", "ngModel", "placeholder"], ["type", "button", "aria-label", "Send message", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-blue-600", "text-white", "shadow-xs", "transition-colors", "hover:bg-blue-700", "disabled:cursor-not-allowed", "disabled:opacity-40", 3, "click", "disabled"], [1, "mt-1.5", "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "px-1", "text-[11px]", "text-stone-400", "dark:text-gray-500"], ["closedby", "any", "aria-labelledby", "agent-info-dialog-title", 1, "chat-dialog", "chat-dialog--wide", 3, "close", "pointerdown", "pointerup"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200", "bg-white", "shadow-2xl", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "items-center", "justify-between", "border-b", "border-stone-200", "px-5", "py-3.5", "dark:border-gray-800"], ["id", "agent-info-dialog-title", 1, "m-0", "text-base", "font-semibold", "text-stone-900", "dark:text-white"], ["type", "button", "aria-label", "Close agent info dialog", 1, "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-stone-500", "hover:bg-stone-100", "hover:text-stone-800", "dark:text-gray-400", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click"], [1, "chat-scrollbar", "max-h-[75dvh]", "overflow-y-auto", "p-5"], [1, "flex", "items-center", "justify-center", "gap-2", "py-8", "text-sm", "text-stone-500"], [3, "agentInfo"], [1, "py-6", "text-center", "text-sm", "text-stone-500", "dark:text-gray-400"], ["closedby", "any", "aria-labelledby", "wallet-dialog-title", 1, "chat-dialog", "chat-dialog--compact", 3, "close", "pointerdown", "pointerup"], ["id", "wallet-dialog-title", 1, "m-0", "text-base", "font-semibold", "text-stone-900", "dark:text-white"], [1, "m-0", "text-xs", "text-stone-500", "dark:text-gray-400"], ["type", "button", "aria-label", "Close wallet dialog", 1, "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-lg", "text-stone-500", "hover:bg-stone-100", "hover:text-stone-800", "dark:text-gray-400", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click"], [1, "space-y-4", "p-5"], [1, "flex", "justify-center"], [1, "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-3", "dark:border-gray-800", "dark:bg-gray-950"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-400"], [1, "mt-1", "flex", "items-center", "justify-between", "gap-2"], [1, "break-all", "font-mono", "text-xs", "text-stone-800", "dark:text-stone-200"], ["type", "button", "aria-label", "Copy wallet address", 1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200", "bg-white", "text-stone-600", "hover:text-blue-600", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-300"], [1, "grid", "grid-cols-2", "gap-2.5"], [1, "mt-1", "font-mono", "text-sm", "font-bold", "text-stone-900", "dark:text-white"], [1, "flex", "items-center", "gap-2", "pt-1"], ["type", "button", 1, "flex-1", "rounded-xl", "border", "border-stone-200", "bg-white", "px-3", "py-2", "text-xs", "font-semibold", "text-stone-700", "hover:bg-stone-50", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-200", 3, "click"], ["type", "button", 1, "flex-1", "rounded-xl", "border", "border-rose-200", "bg-rose-50", "px-3", "py-2", "text-xs", "font-semibold", "text-rose-700", "hover:bg-rose-100", "dark:border-rose-800", "dark:bg-rose-950/50", "dark:text-rose-300", 3, "click"], ["closedby", "any", "aria-label", "Image Preview", 1, "chat-dialog", "chat-dialog--wide", 3, "close", "pointerdown", "pointerup"], [1, "relative", "overflow-hidden", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-2", "shadow-2xl", "dark:border-gray-800", "dark:bg-gray-900"], ["type", "button", "aria-label", "Close image preview", 1, "absolute", "right-3", "top-3", "z-10", "flex", "h-8", "w-8", "items-center", "justify-center", "rounded-full", "bg-slate-900/75", "text-white", "hover:bg-slate-900", 3, "click"], ["alt", "Full size preview", 1, "max-h-[82dvh]", "w-full", "rounded-xl", "object-contain", 3, "src"], [1, "!h-4", "!w-4", "!text-[16px]", "text-emerald-400"], ["type", "button", "aria-label", "Close sidebar", 1, "absolute", "inset-0", "z-30", "bg-slate-900/45", "backdrop-blur-[2px]", "lg:hidden", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-2", "border-b", "border-stone-200", "px-3.5", "py-3", "dark:border-gray-800"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-stone-500", "dark:text-gray-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "bg-blue-600", "px-2.5", "py-1.5", "text-xs", "font-semibold", "text-white", "shadow-sm", "transition-colors", "hover:bg-blue-700", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]"], [1, "border-b", "border-stone-200/80", "px-3", "py-2", "dark:border-gray-800"], [1, "chat-scrollbar", "flex-1", "space-y-1", "overflow-y-auto", "p-2.5"], [1, "px-3", "py-8", "text-center", "text-xs", "text-stone-400", "dark:text-gray-500"], [1, "relative", "flex", "items-center"], [1, "pointer-events-none", "absolute", "left-2.5", "!h-4", "!w-4", "!text-[16px]", "text-stone-400", "dark:text-gray-500"], ["type", "text", 1, "w-full", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "py-1.5", "pl-8", "pr-7", "text-xs", "text-stone-800", "placeholder:text-stone-400", "focus:border-blue-500", "focus:outline-none", "dark:border-gray-700", "dark:bg-gray-950", "dark:text-stone-100", "dark:placeholder:text-gray-500", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "button", "aria-label", "Clear filter", 1, "absolute", "right-1.5", "flex", "h-5", "w-5", "items-center", "justify-center", "rounded", "text-stone-400", "hover:text-stone-700", "dark:hover:text-stone-200"], ["type", "button", "aria-label", "Clear filter", 1, "absolute", "right-1.5", "flex", "h-5", "w-5", "items-center", "justify-center", "rounded", "text-stone-400", "hover:text-stone-700", "dark:hover:text-stone-200", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "group", "flex", "items-center", "gap-2", "rounded-xl", "border", "px-2.5", "py-2", "text-xs", "transition-colors", 3, "ngClass"], ["type", "text", 1, "min-w-0", "flex-1", "rounded", "border", "border-blue-400", "bg-white", "px-2", "py-1", "text-xs", "text-stone-900", "focus:outline-none", "dark:bg-gray-950", "dark:text-white", 3, "ngModel"], ["type", "text", 1, "min-w-0", "flex-1", "rounded", "border", "border-blue-400", "bg-white", "px-2", "py-1", "text-xs", "text-stone-900", "focus:outline-none", "dark:bg-gray-950", "dark:text-white", 3, "ngModelChange", "keydown.enter", "keydown.escape", "blur", "ngModel"], ["type", "button", 1, "flex", "min-w-0", "flex-1", "items-center", "gap-2", "text-left", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "shrink-0", "opacity-60"], [1, "truncate", "font-medium"], [1, "flex", "shrink-0", "items-center", "gap-0.5", "opacity-0", "transition-opacity", "group-hover:opacity-100", "focus-within:opacity-100"], ["type", "button", "aria-label", "Rename conversation", 1, "flex", "h-6", "w-6", "items-center", "justify-center", "rounded-md", "text-stone-400", "hover:bg-white", "hover:text-stone-700", "dark:hover:bg-gray-800", "dark:hover:text-white", 3, "click"], ["type", "button", "aria-label", "Delete conversation", 1, "flex", "h-6", "w-6", "items-center", "justify-center", "rounded-md", "text-stone-400", "hover:bg-rose-50", "hover:text-rose-600", "dark:hover:bg-rose-950/50", "dark:hover:text-rose-400", 3, "click"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-medium", "text-stone-700", "transition-colors", "hover:border-blue-300", "hover:text-blue-600", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:border-blue-700", "dark:hover:text-blue-300", 3, "click"], [1, "!h-4", "!w-4", "!text-[16px]", "text-blue-600", "dark:text-blue-400"], [1, "hidden", "font-mono", "sm:inline"], [1, "rounded-md", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "text-stone-600", "dark:bg-gray-800", "dark:text-stone-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-xl", "border", "border-stone-200", "bg-white", "px-2.5", "py-1.5", "text-xs", "font-medium", "text-stone-700", "transition-colors", "hover:border-blue-300", "hover:text-blue-600", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:border-blue-700", "dark:hover:text-blue-300", 3, "click", "matTooltip"], [1, "!h-4", "!w-4", "!text-[16px]", "text-emerald-600", "dark:text-emerald-400"], [1, "hidden", "md:inline"], [1, "mb-7", "text-center"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-blue-50", "px-3", "py-1", "text-[11px]", "font-bold", "uppercase", "tracking-widest", "text-blue-600", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "h-1.5", "w-1.5", "rounded-full", "bg-blue-600", "dark:bg-blue-400"], [1, "mt-3", "text-2xl", "font-bold", "tracking-tight", "text-stone-900", "dark:text-white", "sm:text-3xl"], [1, "mx-auto", "mt-2", "max-w-xl", "text-sm", "text-stone-500", "dark:text-gray-400"], [1, "chat-preset-grid"], ["type", "button", 1, "group", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-4", "text-left", "shadow-xs", "transition-all", "hover:-translate-y-0.5", "hover:border-blue-500", "dark:border-gray-800", "dark:bg-gray-900", "dark:hover:border-blue-500", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-blue-600", "dark:text-blue-400"], [1, "rounded", "border", "border-stone-200", "bg-stone-50", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "text-stone-500", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-gray-400"], [1, "mt-1.5", "text-sm", "font-medium", "text-stone-800", "group-hover:text-blue-600", "dark:text-stone-200", "dark:group-hover:text-blue-400"], [1, "animate-fadeIn", "flex", "items-center", "gap-3"], [1, "animate-fadeIn", "flex", "justify-center"], [1, "animate-fadeIn", "flex", "flex-col", "items-end", "gap-2"], [1, "animate-fadeIn", "flex", "items-start", "gap-3"], [1, "flex", "flex-wrap", "items-center", "gap-2", "rounded-full", "border", "border-stone-200", "bg-white", "px-3.5", "py-1.5", "text-xs", "text-stone-700", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900", "dark:text-stone-300"], [1, "flex", "flex-wrap", "items-center", "gap-2", "rounded-full", "border", "border-indigo-200", "bg-indigo-50", "px-3.5", "py-1.5", "text-xs", "text-indigo-700", "dark:border-indigo-800", "dark:bg-indigo-950/50", "dark:text-indigo-300"], [1, "rounded-full", "border", "border-stone-200", "bg-stone-100", "px-3.5", "py-1", "text-xs", "text-stone-600", "dark:border-gray-800", "dark:bg-gray-900", "dark:text-stone-400"], [1, "h-2", "w-2", "rounded-full"], [1, "font-medium"], ["target", "_blank", "rel", "noopener noreferrer", 1, "font-mono", "font-semibold", "text-blue-600", "hover:underline", "dark:text-blue-400", 3, "href"], ["target", "_blank", "rel", "noopener noreferrer", 1, "font-mono", "font-semibold", "underline", 3, "href"], [1, "flex", "flex-wrap", "justify-end", "gap-2"], [1, "max-w-[85%]", "rounded-2xl", "rounded-br-xs", "bg-blue-600", "px-4", "py-2.5", "text-sm", "leading-relaxed", "text-white", "shadow-xs", "sm:max-w-[34rem]"], ["type", "button", 1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-white", "shadow-xs", "transition-transform", "hover:scale-[1.02]", "dark:border-gray-800", "dark:bg-gray-900"], ["type", "button", 1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-white", "shadow-xs", "transition-transform", "hover:scale-[1.02]", "dark:border-gray-800", "dark:bg-gray-900", 3, "click"], ["alt", "Uploaded attachment", 1, "h-24", "w-24", "object-cover", 3, "src"], [1, "m-0", "whitespace-pre-wrap", "break-words"], [1, "mt-0.5", "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-blue-600", "text-xs", "font-bold", "text-white", "shadow-xs"], [1, "min-w-0", "flex-1", "space-y-2.5"], [1, "prose", "prose-sm", "max-w-none", "text-stone-800", "dark:prose-invert", "dark:text-stone-200", 3, "innerHTML"], [1, "flex", "flex-wrap", "gap-2"], [1, "overflow-hidden", "rounded-2xl", "border", "border-stone-200", "bg-white", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900"], [1, "rounded-2xl", "border", "border-amber-300/70", "bg-amber-50/70", "p-4", "dark:border-amber-700/50", "dark:bg-amber-950/25"], [1, "rounded-xl", "border", "border-stone-200/90", "bg-white/80", "px-3", "py-2", "text-xs", "text-stone-600", "dark:border-gray-800", "dark:bg-gray-900/70", "dark:text-gray-400"], ["type", "button", 1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-white", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900"], ["type", "button", 1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-white", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900", 3, "click"], ["alt", "Result attachment", 1, "h-24", "w-24", "object-cover", 3, "src"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-b", "border-stone-200", "px-4", "py-3", "dark:border-gray-800"], [1, "m-0", "truncate", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "m-0", "mt-0.5", "truncate", "font-mono", "text-[11px]", "text-stone-500", "dark:text-gray-400"], [1, "inline-flex", "rounded-lg", "border", "border-stone-200", "bg-stone-100", "p-0.5", "dark:border-gray-700", "dark:bg-gray-800"], ["type", "button", 1, "rounded-md", "px-2.5", "py-1", "text-[11px]", "font-semibold", "transition-colors", 3, "click", "ngClass"], [1, "p-4"], [1, "relative"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "border-t", "border-stone-200", "bg-stone-50/70", "px-4", "py-2.5", "text-xs", "dark:border-gray-800", "dark:bg-gray-950/50"], [1, "flex", "flex-wrap", "items-center", "gap-2", "text-stone-500", "dark:text-gray-400"], [1, "font-mono", "text-[11px]"], [1, "inline-flex", "items-center", "gap-1", "rounded-full", "bg-emerald-50", "px-2", "py-0.5", "text-[11px]", "font-medium", "text-emerald-700", "dark:bg-emerald-950/60", "dark:text-emerald-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-700", "transition-colors", "hover:border-amber-300", "hover:text-amber-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:text-amber-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-blue-50", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-blue-600", "transition-colors", "hover:bg-blue-100", "dark:bg-blue-950/60", "dark:text-blue-300", "dark:hover:bg-blue-900/60"], [1, "grid", "grid-cols-1", "gap-2.5", "sm:grid-cols-2", "lg:grid-cols-3"], [1, "chat-scrollbar", "max-h-60", "overflow-auto", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-3", "font-mono", "text-xs", "text-stone-800", "dark:border-gray-800", "dark:bg-gray-950", "dark:text-stone-200"], [1, "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "px-3", "py-2", "dark:border-gray-800", "dark:bg-gray-950/60"], [1, "text-[10px]", "font-semibold", "uppercase", "tracking-wider", "text-stone-400", "dark:text-gray-500"], [1, "mt-0.5", "break-words", "text-xs", "font-medium", "text-stone-900", "dark:text-stone-100"], ["type", "button", 1, "absolute", "right-2", "top-2", "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2", "py-1", "text-[11px]", "font-medium", "text-stone-600", "shadow-xs", "hover:text-stone-900", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-300", "dark:hover:text-white", 3, "click"], [1, "chat-scrollbar", "max-h-72", "overflow-auto", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "p-3", "pr-24", "font-mono", "text-xs", "text-stone-800", "dark:border-gray-800", "dark:bg-gray-950", "dark:text-stone-200"], [1, "!h-3", "!w-3", "!text-[12px]"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "border-stone-200", "bg-white", "px-2.5", "py-1", "text-[11px]", "font-medium", "text-stone-700", "transition-colors", "hover:border-amber-300", "hover:text-amber-700", "dark:border-gray-700", "dark:bg-gray-900", "dark:text-stone-300", "dark:hover:text-amber-300", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-amber-500"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "rounded-lg", "bg-blue-50", "px-2.5", "py-1", "text-[11px]", "font-semibold", "text-blue-600", "transition-colors", "hover:bg-blue-100", "dark:bg-blue-950/60", "dark:text-blue-300", "dark:hover:bg-blue-900/60", 3, "click"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "flex", "items-center", "gap-1.5", "text-xs", "font-bold", "uppercase", "tracking-wider", "text-amber-700", "dark:text-amber-300"], [1, "mt-1", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-stone-600", "dark:text-stone-300"], [1, "font-mono", "font-bold"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "bg-blue-600", "px-4", "py-2", "text-xs", "font-semibold", "text-white", "shadow-xs", "transition-colors", "hover:bg-blue-700", "disabled:opacity-50", 3, "click", "disabled"], [1, "flex", "cursor-pointer", "list-none", "items-center", "justify-between", "gap-2", "font-medium", "text-stone-700", "dark:text-stone-300"], [1, "flex", "items-center", "gap-1.5"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-blue-600", "dark:text-blue-400"], [1, "rounded", "bg-stone-100", "px-1.5", "py-0.5", "font-mono", "text-[10px]", "text-stone-500", "dark:bg-gray-800", "dark:text-gray-400"], [1, "!h-4", "!w-4", "!text-[16px]", "opacity-60"], [1, "mt-2.5", "space-y-2", "border-t", "border-stone-200/70", "pt-2", "dark:border-gray-800"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "flex", "flex-wrap", "gap-1.5"], [1, "text-[11px]", "font-medium", "text-stone-500", "dark:text-gray-400"], [1, "rounded-full", "bg-blue-50", "px-2", "py-0.5", "text-[10px]", "font-semibold", "text-blue-700", "dark:bg-blue-950/60", "dark:text-blue-300"], [1, "inline-flex", "items-center", "gap-1", "rounded-lg", "border", "px-2", "py-0.5", "font-mono", "text-[10px]", 3, "ngClass"], [1, "opacity-60"], [1, "flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-xl", "bg-blue-600", "text-xs", "font-bold", "text-white"], [1, "inline-flex", "items-center", "gap-2.5", "rounded-2xl", "border", "border-stone-200", "bg-white", "px-4", "py-2.5", "text-xs", "font-medium", "text-stone-600", "shadow-xs", "dark:border-gray-800", "dark:bg-gray-900", "dark:text-stone-300"], ["diameter", "16"], [1, "relative", "flex", "items-center", "gap-2", "rounded-xl", "border", "border-stone-200", "bg-white", "p-1.5", "pr-7", "shadow-xs", "dark:border-gray-700", "dark:bg-gray-900"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1.5", "text-xs", "text-stone-500", "dark:border-gray-700", "dark:bg-gray-900"], ["alt", "Pending upload", 1, "h-10", "w-10", "rounded-lg", "object-cover", 3, "src"], [1, "font-mono", "text-[10px]", "text-stone-500", "dark:text-gray-400"], ["type", "button", "aria-label", "Remove attachment", 1, "absolute", "right-1", "top-1", "flex", "h-5", "w-5", "items-center", "justify-center", "rounded-full", "bg-stone-100", "text-stone-500", "hover:bg-rose-100", "hover:text-rose-600", "dark:bg-gray-800", "dark:text-gray-400", 3, "click"], ["diameter", "14"], ["diameter", "20"], ["alt", "Wallet QR Code", 1, "h-36", "w-36", "rounded-xl", "border", "border-stone-200", "bg-white", "p-2", 3, "src"], ["type", "button", "aria-label", "Copy wallet address", 1, "flex", "h-7", "w-7", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-stone-200", "bg-white", "text-stone-600", "hover:text-blue-600", "dark:border-gray-700", "dark:bg-gray-800", "dark:text-stone-300", 3, "click"]], template: function ChatComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 6);
        \u0275\u0275template(1, ChatComponent_Conditional_1_Template, 5, 1, "div", 7)(2, ChatComponent_Conditional_2_Template, 1, 0, "button", 8)(3, ChatComponent_Conditional_3_Template, 16, 8, "aside", 9);
        \u0275\u0275elementStart(4, "div", 10)(5, "header", 11)(6, "div", 12)(7, "button", 13);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_7_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleSidebar());
        });
        \u0275\u0275elementStart(8, "mat-icon", 14);
        \u0275\u0275text(9, "menu");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 15)(11, "div", 16);
        \u0275\u0275text(12, " V ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 17)(14, "div", 18)(15, "span", 19);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "span", 20);
        \u0275\u0275text(18);
        \u0275\u0275pipe(19, "transloco");
        \u0275\u0275pipe(20, "transloco");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(21, "div", 21)(22, "div", 22)(23, "button", 23);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_23_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setChatMode("x402"));
        });
        \u0275\u0275text(24, " x402 ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "button", 23);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_25_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setChatMode("credits"));
        });
        \u0275\u0275text(26);
        \u0275\u0275pipe(27, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(28, ChatComponent_Conditional_28_Template, 13, 7);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "main", 24, 0);
        \u0275\u0275template(31, ChatComponent_Conditional_31_Template, 53, 33, "div", 25)(32, ChatComponent_Conditional_32_Template, 4, 1, "div", 26);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "footer", 27)(34, "div", 28);
        \u0275\u0275template(35, ChatComponent_Conditional_35_Template, 4, 1, "div", 29);
        \u0275\u0275elementStart(36, "div", 30)(37, "input", 31, 1);
        \u0275\u0275listener("change", function ChatComponent_Template_input_change_37_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onFileSelected($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "button", 32);
        \u0275\u0275pipe(40, "transloco");
        \u0275\u0275pipe(41, "transloco");
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_39_listener() {
          \u0275\u0275restoreView(_r1);
          const fileInput_r34 = \u0275\u0275reference(38);
          return \u0275\u0275resetView(fileInput_r34.click());
        });
        \u0275\u0275elementStart(42, "mat-icon", 14);
        \u0275\u0275text(43, "add_photo_alternate");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(44, "textarea", 33, 2);
        \u0275\u0275pipe(46, "transloco");
        \u0275\u0275listener("ngModelChange", function ChatComponent_Template_textarea_ngModelChange_44_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.userInput.set($event));
        })("input", function ChatComponent_Template_textarea_input_44_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onComposerInput());
        })("keydown", function ChatComponent_Template_textarea_keydown_44_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onInputKeydown($event));
        })("paste", function ChatComponent_Template_textarea_paste_44_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onPaste($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "button", 34);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_47_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.sendMessage());
        });
        \u0275\u0275elementStart(48, "mat-icon", 14);
        \u0275\u0275text(49, "arrow_upward");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(50, "div", 35)(51, "span");
        \u0275\u0275text(52);
        \u0275\u0275pipe(53, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "span");
        \u0275\u0275text(55);
        \u0275\u0275pipe(56, "transloco");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(57, "dialog", 36, 3);
        \u0275\u0275listener("close", function ChatComponent_Template_dialog_close_57_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onAgentInfoDialogClosed());
        })("pointerdown", function ChatComponent_Template_dialog_pointerdown_57_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDialogPointerDown($event));
        })("pointerup", function ChatComponent_Template_dialog_pointerup_57_listener($event) {
          \u0275\u0275restoreView(_r1);
          const agentInfoDialog_r35 = \u0275\u0275reference(58);
          return \u0275\u0275resetView(ctx.onDialogPointerUp($event, agentInfoDialog_r35));
        });
        \u0275\u0275elementStart(59, "div", 37)(60, "div", 38)(61, "h2", 39);
        \u0275\u0275text(62);
        \u0275\u0275pipe(63, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(64, "button", 40);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_64_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.closeAgentInfoModal());
        });
        \u0275\u0275elementStart(65, "mat-icon", 14);
        \u0275\u0275text(66, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(67, "div", 41);
        \u0275\u0275template(68, ChatComponent_Conditional_68_Template, 5, 3, "div", 42)(69, ChatComponent_Conditional_69_Template, 1, 1, "app-agent-erc8004", 43)(70, ChatComponent_Conditional_70_Template, 3, 3, "p", 44);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(71, "dialog", 45, 4);
        \u0275\u0275listener("close", function ChatComponent_Template_dialog_close_71_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onWalletDialogClosed());
        })("pointerdown", function ChatComponent_Template_dialog_pointerdown_71_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDialogPointerDown($event));
        })("pointerup", function ChatComponent_Template_dialog_pointerup_71_listener($event) {
          \u0275\u0275restoreView(_r1);
          const walletDialog_r36 = \u0275\u0275reference(72);
          return \u0275\u0275resetView(ctx.onDialogPointerUp($event, walletDialog_r36));
        });
        \u0275\u0275elementStart(73, "div", 37)(74, "div", 38)(75, "div")(76, "h2", 46);
        \u0275\u0275text(77);
        \u0275\u0275pipe(78, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(79, "p", 47);
        \u0275\u0275text(80);
        \u0275\u0275pipe(81, "transloco");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(82, "button", 48);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_82_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.closeWalletModal());
        });
        \u0275\u0275elementStart(83, "mat-icon", 14);
        \u0275\u0275text(84, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(85, "div", 49);
        \u0275\u0275template(86, ChatComponent_Conditional_86_Template, 2, 1, "div", 50);
        \u0275\u0275elementStart(87, "div", 51)(88, "div", 52);
        \u0275\u0275text(89);
        \u0275\u0275pipe(90, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(91, "div", 53)(92, "code", 54);
        \u0275\u0275text(93);
        \u0275\u0275elementEnd();
        \u0275\u0275template(94, ChatComponent_Conditional_94_Template, 3, 0, "button", 55);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(95, "div", 56)(96, "div", 51)(97, "div", 52);
        \u0275\u0275text(98, "AVAX");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(99, "div", 57);
        \u0275\u0275text(100);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(101, "div", 51)(102, "div", 52);
        \u0275\u0275text(103);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(104, "div", 57);
        \u0275\u0275text(105);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(106, "div", 58)(107, "button", 59);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_107_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.refreshBalance());
        });
        \u0275\u0275text(108);
        \u0275\u0275pipe(109, "transloco");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(110, "button", 60);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_110_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.resetWallet());
        });
        \u0275\u0275text(111);
        \u0275\u0275pipe(112, "transloco");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(113, "dialog", 61, 5);
        \u0275\u0275listener("close", function ChatComponent_Template_dialog_close_113_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onImagePreviewDialogClosed());
        })("pointerdown", function ChatComponent_Template_dialog_pointerdown_113_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDialogPointerDown($event));
        })("pointerup", function ChatComponent_Template_dialog_pointerup_113_listener($event) {
          \u0275\u0275restoreView(_r1);
          const imagePreviewDialog_r38 = \u0275\u0275reference(114);
          return \u0275\u0275resetView(ctx.onDialogPointerUp($event, imagePreviewDialog_r38));
        });
        \u0275\u0275elementStart(115, "div", 62)(116, "button", 63);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_116_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.closeImagePreview());
        });
        \u0275\u0275elementStart(117, "mat-icon", 14);
        \u0275\u0275text(118, "close");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(119, ChatComponent_Conditional_119_Template, 1, 1, "img", 64);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_9_0;
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showToast() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isSidebarOpen() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isSidebarOpen() ? 3 : -1);
        \u0275\u0275advance(13);
        \u0275\u0275textInterpolate1(" ", ((tmp_9_0 = ctx.agentInfo()) == null ? null : tmp_9_0.identity == null ? null : tmp_9_0.identity.name) || "Verifik AI Agent", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.chatMode() === "x402" ? \u0275\u0275pipeBind1(19, 32, "chat.header.subtitle") : \u0275\u0275pipeBind1(20, 34, "chat.mode.credits"), " ");
        \u0275\u0275advance(5);
        \u0275\u0275property("ngClass", ctx.chatMode() === "x402" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-500 dark:text-gray-400");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.chatMode() === "credits" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-500 dark:text-gray-400");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(27, 36, "chat.mode.credits"), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.chatMode() === "x402" ? 28 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.renderedMessages().length === 0 && !ctx.isLoading() ? 31 : 32);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.pendingAttachments().length > 0 || ctx.isPreparingAttachment() ? 35 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275property("matTooltip", \u0275\u0275pipeBind1(40, 38, "chat.composer.attachTitle"));
        \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(41, 40, "chat.composer.attachTitle"));
        \u0275\u0275advance(5);
        \u0275\u0275property("ngModel", ctx.userInput())("placeholder", \u0275\u0275pipeBind1(46, 42, "chat.inputPlaceholder"));
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.isLoading() || !ctx.userInput().trim() && ctx.pendingAttachments().length === 0);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(53, 44, "chat.composer.enterHint"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(56, 46, "chat.header.disclaimer"));
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(63, 48, "chat.agentInfo.title"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.isLoadingAgentInfo() ? 68 : ctx.agentInfo() ? 69 : 70);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(78, 50, "chat.walletModal.title"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(81, 52, "chat.walletModal.subtitle"), " ");
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.walletQrCode() ? 86 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(90, 54, "chat.walletModal.addressLabel"), " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.walletAddress() || "\u2014", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.walletAddress() ? 94 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1(" ", ctx.walletBalance(), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.tokenTicker, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.tokenBalance(), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(109, 56, "chat.walletModal.refresh"), " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(112, 58, "chat.walletModal.reset"), " ");
        \u0275\u0275advance(8);
        \u0275\u0275conditional(ctx.previewImage() ? 119 : -1);
      }
    }, dependencies: [
      CommonModule,
      NgClass,
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      MatIconModule,
      MatIcon,
      MatButtonModule,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      MatTooltipModule,
      MatTooltip,
      TranslocoModule,
      TranslocoPipe,
      MatDialogModule,
      MarkdownPipe,
      AgentErc8004Component
    ], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex: 1 1 0%;\n  min-height: 0;\n  height: 100%;\n  width: 100%;\n  overflow: hidden;\n}\n.chat-thread-area[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  container-name: chat;\n}\n.chat-preset-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 0.75rem;\n}\n@container chat (inline-size >= 540px) {\n  .chat-preset-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.chat-scrollbar[_ngcontent-%COMP%] {\n  scrollbar-width: thin;\n  scrollbar-color: rgba(148, 163, 184, 0.45) transparent;\n}\n.chat-composer-textarea[_ngcontent-%COMP%] {\n  field-sizing: content;\n  min-height: 2.25rem;\n  max-height: 11rem;\n  resize: none;\n  overflow-y: auto;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(148, 163, 184, 0.45) transparent;\n}\ndialog.chat-dialog[_ngcontent-%COMP%] {\n  margin: auto;\n  border: none;\n  padding: 0;\n  background: transparent;\n  color: inherit;\n  max-width: min(92vw, 42rem);\n  width: 100%;\n  max-height: 90dvh;\n  overflow: visible;\n}\ndialog.chat-dialog.chat-dialog--wide[_ngcontent-%COMP%] {\n  max-width: min(92vw, 48rem);\n}\ndialog.chat-dialog.chat-dialog--compact[_ngcontent-%COMP%] {\n  max-width: min(92vw, 28rem);\n}\ndialog.chat-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\ndialog.chat-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(15, 23, 42, 0.58);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n}\n.animate-fadeIn[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_chatFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n@keyframes _ngcontent-%COMP%_chatFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .animate-fadeIn[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=chat.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChatComponent, [{
    type: Component,
    args: [{ selector: "app-chat", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatIconModule,
      MatButtonModule,
      MatProgressSpinnerModule,
      MatTooltipModule,
      TranslocoModule,
      MatDialogModule,
      MarkdownPipe,
      AgentErc8004Component
    ], template: `<div class="relative flex h-full min-h-0 flex-1 overflow-hidden bg-stone-50 text-stone-900 dark:bg-gray-950 dark:text-stone-100">
    <!-- Toast Notification -->
    @if (showToast()) {
        <div
            role="status"
            class="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg dark:bg-gray-800"
        >
            <mat-icon class="!h-4 !w-4 !text-[16px] text-emerald-400">check_circle</mat-icon>
            <span>{{ toastMessage() }}</span>
        </div>
    }

    <!-- Mobile Sidebar Backdrop -->
    @if (isSidebarOpen()) {
        <button
            type="button"
            class="absolute inset-0 z-30 bg-slate-900/45 backdrop-blur-[2px] lg:hidden"
            aria-label="Close sidebar"
            (click)="toggleSidebar()"
        ></button>
    }

    <!-- Collapsible Conversation Sidebar -->
    @if (isSidebarOpen()) {
        <aside
            class="absolute inset-y-0 left-0 z-40 flex h-full w-[272px] shrink-0 flex-col border-r border-stone-200 bg-white dark:border-gray-800 dark:bg-gray-900 lg:static lg:z-auto"
        >
            <div class="flex items-center justify-between gap-2 border-b border-stone-200 px-3.5 py-3 dark:border-gray-800">
                <span class="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-gray-400">
                    {{ 'chat.sidebar.title' | transloco }}
                </span>
                <button
                    type="button"
                    (click)="startNewChat()"
                    class="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                    <mat-icon class="!h-4 !w-4 !text-[16px]">add</mat-icon>
                    <span>{{ 'chat.sidebar.newChat' | transloco }}</span>
                </button>
            </div>

            @if (conversations().length > 5) {
                <div class="border-b border-stone-200/80 px-3 py-2 dark:border-gray-800">
                    <div class="relative flex items-center">
                        <mat-icon class="pointer-events-none absolute left-2.5 !h-4 !w-4 !text-[16px] text-stone-400 dark:text-gray-500">
                            search
                        </mat-icon>
                        <input
                            type="text"
                            [ngModel]="sidebarSearchQuery()"
                            (ngModelChange)="sidebarSearchQuery.set($event)"
                            [placeholder]="'chat.sidebar.searchPlaceholder' | transloco"
                            class="w-full rounded-lg border border-stone-200 bg-stone-50 py-1.5 pl-8 pr-7 text-xs text-stone-800 placeholder:text-stone-400 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-950 dark:text-stone-100 dark:placeholder:text-gray-500"
                        />
                        @if (sidebarSearchQuery()) {
                            <button
                                type="button"
                                aria-label="Clear filter"
                                (click)="sidebarSearchQuery.set('')"
                                class="absolute right-1.5 flex h-5 w-5 items-center justify-center rounded text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                            </button>
                        }
                    </div>
                </div>
            }

            <div class="chat-scrollbar flex-1 space-y-1 overflow-y-auto p-2.5">
                @if (conversations().length === 0) {
                    <div class="px-3 py-8 text-center text-xs text-stone-400 dark:text-gray-500">
                        {{ 'chat.sidebar.noHistory' | transloco }}
                    </div>
                } @else if (filteredConversations().length === 0) {
                    <div class="px-3 py-8 text-center text-xs text-stone-400 dark:text-gray-500">
                        {{ 'chat.sidebar.noSearchMatches' | transloco }}
                    </div>
                } @else {
                    @for (conv of filteredConversations(); track conv.id) {
                        <div
                            class="group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs transition-colors"
                            [ngClass]="
                                currentConversationId() === conv.id
                                    ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/50 dark:border-blue-800/60 dark:text-blue-300'
                                    : 'border-transparent hover:bg-stone-100 dark:hover:bg-gray-800/70'
                            "
                        >
                            @if (isRenamingId() === conv.id) {
                                <input
                                    type="text"
                                    [ngModel]="renameInput()"
                                    (ngModelChange)="renameInput.set($event)"
                                    (keydown.enter)="saveRename(conv)"
                                    (keydown.escape)="isRenamingId.set(null)"
                                    (blur)="saveRename(conv)"
                                    class="min-w-0 flex-1 rounded border border-blue-400 bg-white px-2 py-1 text-xs text-stone-900 focus:outline-none dark:bg-gray-950 dark:text-white"
                                />
                            } @else {
                                <button
                                    type="button"
                                    (click)="selectConversation(conv.id)"
                                    class="flex min-w-0 flex-1 items-center gap-2 text-left"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px] shrink-0 opacity-60">
                                        chat_bubble_outline
                                    </mat-icon>
                                    <span class="truncate font-medium">
                                        {{ conv.title || 'New Conversation' }}
                                    </span>
                                </button>
                                <div class="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                                    <button
                                        type="button"
                                        aria-label="Rename conversation"
                                        (click)="startRenaming(conv, $event)"
                                        class="flex h-6 w-6 items-center justify-center rounded-md text-stone-400 hover:bg-white hover:text-stone-700 dark:hover:bg-gray-800 dark:hover:text-white"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">edit</mat-icon>
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Delete conversation"
                                        (click)="deleteConversation(conv, $event)"
                                        class="flex h-6 w-6 items-center justify-center rounded-md text-stone-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                                    >
                                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">delete_outline</mat-icon>
                                    </button>
                                </div>
                            }
                        </div>
                    }
                }
            </div>
        </aside>
    }

    <!-- Main Chat Playground Column -->
    <div class="flex min-h-0 min-w-0 flex-1 flex-col">
        <!-- Top Header Bar -->
        <header class="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-white/90 px-4 py-2.5 backdrop-blur dark:border-gray-800 dark:bg-gray-900/90">
            <div class="flex min-w-0 items-center gap-2.5">
                <button
                    type="button"
                    (click)="toggleSidebar()"
                    aria-label="Toggle conversations sidebar"
                    class="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 transition-colors hover:bg-stone-100 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-300 dark:hover:bg-gray-800"
                >
                    <mat-icon class="!h-5 !w-5 !text-[20px]">menu</mat-icon>
                </button>

                <div class="flex min-w-0 items-center gap-2">
                    <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white shadow-sm">
                        V
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-2">
                            <span class="truncate text-sm font-semibold tracking-tight text-stone-900 dark:text-white">
                                {{ agentInfo()?.identity?.name || 'Verifik AI Agent' }}
                            </span>
                            <span class="hidden rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:bg-blue-950/60 dark:text-blue-300 sm:inline-flex">
                                {{ chatMode() === 'x402' ? ('chat.header.subtitle' | transloco) : ('chat.mode.credits' | transloco) }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex flex-wrap items-center gap-2">
                <!-- Mode Switcher -->
                <div class="inline-flex rounded-xl border border-stone-200 bg-stone-100 p-0.5 dark:border-gray-700 dark:bg-gray-800">
                    <button
                        type="button"
                        (click)="setChatMode('x402')"
                        class="rounded-lg px-2.5 py-1 text-xs font-semibold transition-all"
                        [ngClass]="
                            chatMode() === 'x402'
                                ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                : 'text-stone-500 dark:text-gray-400'
                        "
                    >
                        x402
                    </button>
                    <button
                        type="button"
                        (click)="setChatMode('credits')"
                        class="rounded-lg px-2.5 py-1 text-xs font-semibold transition-all"
                        [ngClass]="
                            chatMode() === 'credits'
                                ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                : 'text-stone-500 dark:text-gray-400'
                        "
                    >
                        {{ 'chat.mode.credits' | transloco }}
                    </button>
                </div>

                @if (chatMode() === 'x402') {
                    <button
                        type="button"
                        (click)="toggleWalletModal()"
                        class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:border-blue-700 dark:hover:text-blue-300"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] text-blue-600 dark:text-blue-400">
                            account_balance_wallet
                        </mat-icon>
                        <span class="hidden font-mono sm:inline">
                            {{ walletAddress() ? (walletAddress().slice(0, 6) + '...' + walletAddress().slice(-4)) : ('chat.walletModal.title' | transloco) }}
                        </span>
                        @if (walletAddress()) {
                            <span class="rounded-md bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-600 dark:bg-gray-800 dark:text-stone-300">
                                {{ walletBalance() }}
                            </span>
                        }
                    </button>

                    <button
                        type="button"
                        (click)="toggleAgentInfoModal()"
                        class="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-200 dark:hover:border-blue-700 dark:hover:text-blue-300"
                        [matTooltip]="'chat.agentInfo.title' | transloco"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px] text-emerald-600 dark:text-emerald-400">
                            verified_user
                        </mat-icon>
                        <span class="hidden md:inline">ERC-8004</span>
                    </button>
                }
            </div>
        </header>

        <!-- Scrollable Playground Body -->
        <main
            #scrollContainer
            class="chat-thread-area chat-scrollbar flex-1 min-h-0 overflow-y-auto px-4 py-6 sm:px-6"
        >
            @if (renderedMessages().length === 0 && !isLoading()) {
                <!-- 2x2 Launchpad Empty State -->
                <div class="mx-auto flex min-h-full max-w-2xl flex-col justify-center py-4">
                    <div class="mb-7 text-center">
                        <span class="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:bg-blue-950/60 dark:text-blue-300">
                            <span class="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></span>
                            {{ 'chat.launchpad.badge' | transloco }}
                        </span>
                        <h1 class="mt-3 text-2xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-3xl">
                            {{ 'chat.launchpad.title' | transloco }}
                        </h1>
                        <p class="mx-auto mt-2 max-w-xl text-sm text-stone-500 dark:text-gray-400">
                            {{ 'chat.launchpad.subtitle' | transloco }}
                        </p>
                    </div>

                    <div class="chat-preset-grid">
                        <!-- CO Citizen ID -->
                        <button
                            type="button"
                            (click)="applyPresetKey('chat.launchpad.coPrompt')"
                            class="group rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-500"
                        >
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    {{ 'chat.launchpad.coTitle' | transloco }}
                                </span>
                                <span class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                                    colombia_api_identity_lookup
                                </span>
                            </div>
                            <p class="mt-1.5 text-sm font-medium text-stone-800 group-hover:text-blue-600 dark:text-stone-200 dark:group-hover:text-blue-400">
                                {{ 'chat.launchpad.coDesc' | transloco }}
                            </p>
                        </button>

                        <!-- MX Registry -->
                        <button
                            type="button"
                            (click)="applyPresetKey('chat.launchpad.mxPrompt')"
                            class="group rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-500"
                        >
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    {{ 'chat.launchpad.mxTitle' | transloco }}
                                </span>
                                <span class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                                    mexico_identity_lookup
                                </span>
                            </div>
                            <p class="mt-1.5 text-sm font-medium text-stone-800 group-hover:text-blue-600 dark:text-stone-200 dark:group-hover:text-blue-400">
                                {{ 'chat.launchpad.mxDesc' | transloco }}
                            </p>
                        </button>

                        <!-- AML Watchlists -->
                        <button
                            type="button"
                            (click)="applyPresetKey('chat.launchpad.amlPrompt')"
                            class="group rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-500"
                        >
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    {{ 'chat.launchpad.amlTitle' | transloco }}
                                </span>
                                <span class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                                    world_api_ofac
                                </span>
                            </div>
                            <p class="mt-1.5 text-sm font-medium text-stone-800 group-hover:text-blue-600 dark:text-stone-200 dark:group-hover:text-blue-400">
                                {{ 'chat.launchpad.amlDesc' | transloco }}
                            </p>
                        </button>

                        <!-- OCR Vision -->
                        <button
                            type="button"
                            (click)="triggerOcrPreset()"
                            class="group rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-500"
                        >
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    {{ 'chat.launchpad.ocrTitle' | transloco }}
                                </span>
                                <span class="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                                    ocr_scan_studio
                                </span>
                            </div>
                            <p class="mt-1.5 text-sm font-medium text-stone-800 group-hover:text-blue-600 dark:text-stone-200 dark:group-hover:text-blue-400">
                                {{ 'chat.launchpad.ocrDesc' | transloco }}
                            </p>
                        </button>
                    </div>
                </div>
            } @else {
                <!-- Active Conversation Thread -->
                <div class="mx-auto flex max-w-3xl flex-col gap-5 pb-2">
                    @for (entry of renderedMessages(); track $index) {
                        @if (entry.msg.role === 'system') {
                            @let txHash = entry.msg.paymentTx || extractPaymentTxHash(entry.msg.content);
                            @let feedbackTx = extractTxHash(entry.msg.content);
                            <div class="animate-fadeIn flex justify-center">
                                @if (txHash) {
                                    <div class="flex flex-wrap items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs text-stone-700 shadow-xs dark:border-gray-800 dark:bg-gray-900 dark:text-stone-300">
                                        <span class="h-2 w-2 rounded-full" [class.bg-emerald-500]="entry.msg.paymentStatus === 'confirmed'" [class.bg-amber-500]="entry.msg.paymentStatus !== 'confirmed'"></span>
                                        <span class="font-medium">{{ entry.msg.content }}</span>
                                        <a
                                            [href]="getSnowtraceUrl() + '/tx/' + txHash"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="font-mono font-semibold text-blue-600 hover:underline dark:text-blue-400"
                                        >
                                            Snowtrace \u2197
                                        </a>
                                    </div>
                                } @else if (feedbackTx) {
                                    <div class="flex flex-wrap items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
                                        <span>{{ entry.msg.content }}</span>
                                        <a
                                            [href]="getSnowtraceUrl() + '/tx/' + feedbackTx"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="font-mono font-semibold underline"
                                        >
                                            {{ 'chat.feedback.proof.view' | transloco }} \u2197
                                        </a>
                                    </div>
                                } @else {
                                    <div class="rounded-full border border-stone-200 bg-stone-100 px-3.5 py-1 text-xs text-stone-600 dark:border-gray-800 dark:bg-gray-900 dark:text-stone-400">
                                        {{ entry.msg.content }}
                                    </div>
                                }
                            </div>
                        } @else if (entry.msg.role === 'user') {
                            <div class="animate-fadeIn flex flex-col items-end gap-2">
                                @if (entry.display.allImages.length > 0) {
                                    <div class="flex flex-wrap justify-end gap-2">
                                        @for (img of entry.display.allImages; track $index) {
                                            <button
                                                type="button"
                                                (click)="openImagePreview(getImageUrl(img))"
                                                class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs transition-transform hover:scale-[1.02] dark:border-gray-800 dark:bg-gray-900"
                                            >
                                                <img
                                                    [src]="getImageUrl(img)"
                                                    alt="Uploaded attachment"
                                                    class="h-24 w-24 object-cover"
                                                />
                                            </button>
                                        }
                                    </div>
                                }
                                @if (entry.display.displayContent) {
                                    <div class="max-w-[85%] rounded-2xl rounded-br-xs bg-blue-600 px-4 py-2.5 text-sm leading-relaxed text-white shadow-xs sm:max-w-[34rem]">
                                        <p class="m-0 whitespace-pre-wrap break-words">{{ entry.display.displayContent }}</p>
                                    </div>
                                }
                            </div>
                        } @else {
                            <!-- Assistant Turn -->
                            <div class="animate-fadeIn flex items-start gap-3">
                                <div class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xs font-bold text-white shadow-xs">
                                    V
                                </div>

                                <div class="min-w-0 flex-1 space-y-2.5">
                                    <!-- Narrative Text -->
                                    @if (entry.display.displayContent) {
                                        <div class="prose prose-sm max-w-none text-stone-800 dark:prose-invert dark:text-stone-200" [innerHTML]="entry.display.displayContent | markdown"></div>
                                    }

                                    <!-- Result Images if any -->
                                    @if (entry.display.allImages.length > 0) {
                                        <div class="flex flex-wrap gap-2">
                                            @for (img of entry.display.allImages; track $index) {
                                                <button
                                                    type="button"
                                                    (click)="openImagePreview(getImageUrl(img))"
                                                    class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900"
                                                >
                                                    <img
                                                        [src]="getImageUrl(img)"
                                                        alt="Result attachment"
                                                        class="h-24 w-24 object-cover"
                                                    />
                                                </button>
                                            }
                                        </div>
                                    }

                                    <!-- Structured Tool Result Card -->
                                    @if (entry.summary) {
                                        <div class="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900">
                                            <!-- Card Header -->
                                            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-4 py-3 dark:border-gray-800">
                                                <div class="min-w-0">
                                                    <div class="flex flex-wrap items-center gap-2">
                                                        <h3 class="m-0 truncate text-sm font-semibold text-stone-900 dark:text-white">
                                                            {{ entry.summary.primaryTitle }}
                                                        </h3>
                                                        <span
                                                            class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                                                            [ngClass]="getStatusPillClasses(entry.summary.statusTone)"
                                                        >
                                                            {{ entry.summary.statusLabelKey | transloco }}
                                                        </span>
                                                    </div>
                                                    @if (entry.summary.subtitle) {
                                                        <p class="m-0 mt-0.5 truncate font-mono text-[11px] text-stone-500 dark:text-gray-400">
                                                            {{ entry.summary.subtitle }}
                                                        </p>
                                                    }
                                                </div>

                                                <!-- Summary / JSON Segmented Control -->
                                                <div class="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 dark:border-gray-700 dark:bg-gray-800">
                                                    <button
                                                        type="button"
                                                        (click)="setResultMode($index, 'summary')"
                                                        class="rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors"
                                                        [ngClass]="
                                                            getResultMode($index) === 'summary'
                                                                ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                                                : 'text-stone-500 dark:text-gray-400'
                                                        "
                                                    >
                                                        {{ 'chat.result.summaryTab' | transloco }}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        (click)="setResultMode($index, 'json')"
                                                        class="rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors"
                                                        [ngClass]="
                                                            getResultMode($index) === 'json'
                                                                ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                                                                : 'text-stone-500 dark:text-gray-400'
                                                        "
                                                    >
                                                        {{ 'chat.result.jsonTab' | transloco }}
                                                    </button>
                                                </div>
                                            </div>

                                            <!-- Card Body -->
                                            <div class="p-4">
                                                @if (getResultMode($index) === 'summary') {
                                                    @if (entry.summary.fields.length > 0) {
                                                        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                                                            @for (field of entry.summary.fields; track field.key) {
                                                                <div class="rounded-xl border border-stone-200/80 bg-stone-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-950/60">
                                                                    <div class="text-[10px] font-semibold uppercase tracking-wider text-stone-400 dark:text-gray-500">
                                                                        {{ field.label }}
                                                                    </div>
                                                                    <div
                                                                        class="mt-0.5 break-words text-xs font-medium text-stone-900 dark:text-stone-100"
                                                                        [class.font-mono]="field.monospace"
                                                                    >
                                                                        {{ field.value }}
                                                                    </div>
                                                                </div>
                                                            }
                                                        </div>
                                                    } @else {
                                                        <pre class="chat-scrollbar max-h-60 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-3 font-mono text-xs text-stone-800 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-200">{{ entry.summary.rawJson }}</pre>
                                                    }
                                                } @else {
                                                    <div class="relative">
                                                        <button
                                                            type="button"
                                                            (click)="copyResultJson($index, entry.summary.rawJson)"
                                                            class="absolute right-2 top-2 inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-medium text-stone-600 shadow-xs hover:text-stone-900 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300 dark:hover:text-white"
                                                        >
                                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                                                                {{ copiedMessageIndex() === $index ? 'check' : 'content_copy' }}
                                                            </mat-icon>
                                                            <span>{{ (copiedMessageIndex() === $index ? 'chat.result.copied' : 'chat.result.copyJson') | transloco }}</span>
                                                        </button>
                                                        <pre class="chat-scrollbar max-h-72 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-3 pr-24 font-mono text-xs text-stone-800 dark:border-gray-800 dark:bg-gray-950 dark:text-stone-200">{{ entry.summary.rawJson }}</pre>
                                                    </div>
                                                }
                                            </div>

                                            <!-- Card Action Footer -->
                                            <div class="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 bg-stone-50/70 px-4 py-2.5 text-xs dark:border-gray-800 dark:bg-gray-950/50">
                                                <div class="flex flex-wrap items-center gap-2 text-stone-500 dark:text-gray-400">
                                                    @if (entry.msg.elapsedMs !== undefined && entry.msg.elapsedMs !== null) {
                                                        <span class="font-mono text-[11px]">{{ entry.msg.elapsedMs }} ms</span>
                                                    }
                                                    @if (entry.msg.proof) {
                                                        <span class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                                                            <mat-icon class="!h-3 !w-3 !text-[12px]">verified</mat-icon>
                                                            ERC-8004 Proof
                                                        </span>
                                                    }
                                                </div>

                                                <div class="flex flex-wrap items-center gap-2">
                                                    @if (chatMode() === 'x402' && entry.msg.data) {
                                                        <button
                                                            type="button"
                                                            (click)="openFeedbackModal()"
                                                            class="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-700 transition-colors hover:border-amber-300 hover:text-amber-700 dark:border-gray-700 dark:bg-gray-900 dark:text-stone-300 dark:hover:text-amber-300"
                                                        >
                                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-amber-500">star</mat-icon>
                                                            <span>{{ 'chat.feedback.btn' | transloco }}</span>
                                                        </button>
                                                    }
                                                    @if (entry.display.displayToolCall?.tool) {
                                                        <button
                                                            type="button"
                                                            (click)="inspectInPostman(entry.display.displayToolCall!)"
                                                            class="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-600 transition-colors hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
                                                        >
                                                            <span>{{ 'chat.result.openInPostman' | transloco }}</span>
                                                        </button>
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                    }

                                    <!-- Payment Required Prompt -->
                                    @if (entry.msg.payment_required && !entry.msg.data) {
                                        <div class="rounded-2xl border border-amber-300/70 bg-amber-50/70 p-4 dark:border-amber-700/50 dark:bg-amber-950/25">
                                            <div class="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                                                        <mat-icon class="!h-4 !w-4 !text-[16px]">lock</mat-icon>
                                                        <span>{{ 'chat.payment.required' | transloco }}</span>
                                                    </div>
                                                    <p class="mt-1 text-sm font-semibold text-stone-900 dark:text-white">
                                                        {{ entry.msg.payment_required.toolName || entry.msg.payment_required.endpoint || entry.display.displayToolCall?.tool }}
                                                    </p>
                                                    <p class="mt-0.5 text-xs text-stone-600 dark:text-stone-300">
                                                        {{ 'chat.payment.amount' | transloco }}
                                                        <span class="font-mono font-bold">{{ entry.msg.payment_required.amount }} {{ entry.msg.payment_required.nativeSymbol || 'AVAX' }}</span>
                                                        @if (entry.msg.payment_required.priceUsd) {
                                                            <span> ({{ 'chat.payment.fee' | transloco:{ price: entry.msg.payment_required.priceUsd } }})</span>
                                                        }
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    [disabled]="isProcessingPayment()"
                                                    (click)="confirmPayment($index)"
                                                    class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-50"
                                                >
                                                    <mat-icon class="!h-4 !w-4 !text-[16px]">payments</mat-icon>
                                                    <span>{{ (isProcessingPayment() ? 'chat.payment.processing' : 'chat.payment.payBtn') | transloco }}</span>
                                                </button>
                                            </div>
                                        </div>
                                    }

                                    <!-- Mini-RAG Provenance Disclosure -->
                                    @if (entry.msg.rag_context) {
                                        <details class="rounded-xl border border-stone-200/90 bg-white/80 px-3 py-2 text-xs text-stone-600 dark:border-gray-800 dark:bg-gray-900/70 dark:text-gray-400">
                                            <summary class="flex cursor-pointer list-none items-center justify-between gap-2 font-medium text-stone-700 dark:text-stone-300">
                                                <span class="flex items-center gap-1.5">
                                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-blue-600 dark:text-blue-400">
                                                        hub
                                                    </mat-icon>
                                                    <span>{{ 'chat.result.ragTraceLabel' | transloco }}</span>
                                                    <span class="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-gray-800 dark:text-gray-400">
                                                        {{ 'chat.result.ragCatalogCount' | transloco:{ selected: entry.msg.rag_context.selectedCount, total: entry.msg.rag_context.catalogSize } }}
                                                    </span>
                                                </span>
                                                <mat-icon class="!h-4 !w-4 !text-[16px] opacity-60">expand_more</mat-icon>
                                            </summary>

                                            <div class="mt-2.5 space-y-2 border-t border-stone-200/70 pt-2 dark:border-gray-800">
                                                @if (entry.msg.rag_context.detectedCountries?.length) {
                                                    <div class="flex flex-wrap items-center gap-1.5">
                                                        <span class="text-[11px] font-medium text-stone-500 dark:text-gray-400">
                                                            {{ 'chat.result.ragDetectedCountry' | transloco }}
                                                        </span>
                                                        @for (country of entry.msg.rag_context.detectedCountries; track country) {
                                                            <span class="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                                                                {{ country }}
                                                            </span>
                                                        }
                                                    </div>
                                                }

                                                @if (entry.msg.rag_context.candidates?.length) {
                                                    <div class="flex flex-wrap gap-1.5">
                                                        @for (cand of entry.msg.rag_context.candidates; track cand.id) {
                                                            <span
                                                                class="inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono text-[10px]"
                                                                [ngClass]="
                                                                    entry.display.displayToolCall?.tool === cand.id
                                                                        ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                                                                        : 'border-stone-200 bg-stone-50 text-stone-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
                                                                "
                                                            >
                                                                <span>{{ cand.id }}</span>
                                                                @if (cand.score !== undefined) {
                                                                    <span class="opacity-60">({{ cand.score }})</span>
                                                                }
                                                            </span>
                                                        }
                                                    </div>
                                                }
                                            </div>
                                        </details>
                                    }
                                </div>
                            </div>
                        }
                    }

                    @if (isLoading()) {
                        <div class="animate-fadeIn flex items-center gap-3">
                            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xs font-bold text-white">
                                V
                            </div>
                            <div class="inline-flex items-center gap-2.5 rounded-2xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-medium text-stone-600 shadow-xs dark:border-gray-800 dark:bg-gray-900 dark:text-stone-300">
                                <mat-spinner diameter="16"></mat-spinner>
                                <span>{{ (currentThinkingStep() || 'agentThinking.header') | transloco }}</span>
                            </div>
                        </div>
                    }
                </div>
            }
        </main>

        <!-- Floating Docked Composer Footer -->
        <footer class="shrink-0 border-t border-stone-200/80 bg-white/90 px-4 py-3 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
            <div class="mx-auto max-w-3xl">
                <!-- Pending Attachments Strip -->
                @if (pendingAttachments().length > 0 || isPreparingAttachment()) {
                    <div class="mb-2.5 flex flex-wrap items-center gap-2">
                        @for (attachment of pendingAttachments(); track $index) {
                            <div class="relative flex items-center gap-2 rounded-xl border border-stone-200 bg-white p-1.5 pr-7 shadow-xs dark:border-gray-700 dark:bg-gray-900">
                                <img
                                    [src]="attachment.dataUrl"
                                    alt="Pending upload"
                                    class="h-10 w-10 rounded-lg object-cover"
                                />
                                <span class="font-mono text-[10px] text-stone-500 dark:text-gray-400">
                                    {{ attachment.compressedSizeKb }} KB
                                </span>
                                <button
                                    type="button"
                                    aria-label="Remove attachment"
                                    (click)="removeAttachment($index)"
                                    class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-rose-100 hover:text-rose-600 dark:bg-gray-800 dark:text-gray-400"
                                >
                                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                                </button>
                            </div>
                        }
                        @if (isPreparingAttachment()) {
                            <div class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs text-stone-500 dark:border-gray-700 dark:bg-gray-900">
                                <mat-spinner diameter="14"></mat-spinner>
                                <span>{{ 'chat.attachments.preparing' | transloco }}</span>
                            </div>
                        }
                    </div>
                }

                <!-- Composer Input Pill -->
                <div class="flex items-end gap-2 rounded-2xl border border-stone-200 bg-white px-3 py-2 shadow-sm transition-colors focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 dark:border-gray-700 dark:bg-gray-900">
                    <input
                        #fileInput
                        type="file"
                        accept="image/*"
                        multiple
                        class="sr-only"
                        (change)="onFileSelected($event)"
                    />
                    <button
                        type="button"
                        (click)="fileInput.click()"
                        [matTooltip]="'chat.composer.attachTitle' | transloco"
                        [attr.aria-label]="'chat.composer.attachTitle' | transloco"
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px]">add_photo_alternate</mat-icon>
                    </button>

                    <textarea
                        #composerInput
                        rows="1"
                        class="chat-composer-textarea min-w-0 flex-1 border-0 bg-transparent py-1.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-stone-100 dark:placeholder:text-gray-500"
                        [ngModel]="userInput()"
                        (ngModelChange)="userInput.set($event)"
                        (input)="onComposerInput()"
                        (keydown)="onInputKeydown($event)"
                        (paste)="onPaste($event)"
                        [placeholder]="'chat.inputPlaceholder' | transloco"
                    ></textarea>

                    <button
                        type="button"
                        aria-label="Send message"
                        [disabled]="isLoading() || (!userInput().trim() && pendingAttachments().length === 0)"
                        (click)="sendMessage()"
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px]">arrow_upward</mat-icon>
                    </button>
                </div>

                <div class="mt-1.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-stone-400 dark:text-gray-500">
                    <span>{{ 'chat.composer.enterHint' | transloco }}</span>
                    <span>{{ 'chat.header.disclaimer' | transloco }}</span>
                </div>
            </div>
        </footer>
    </div>

    <!-- Native Top-Layer ERC-8004 Agent Identity Dialog -->
    <dialog
        #agentInfoDialog
        closedby="any"
        aria-labelledby="agent-info-dialog-title"
        class="chat-dialog chat-dialog--wide"
        (close)="onAgentInfoDialogClosed()"
        (pointerdown)="onDialogPointerDown($event)"
        (pointerup)="onDialogPointerUp($event, agentInfoDialog)"
    >
        <div class="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
            <div class="flex items-center justify-between border-b border-stone-200 px-5 py-3.5 dark:border-gray-800">
                <h2 id="agent-info-dialog-title" class="m-0 text-base font-semibold text-stone-900 dark:text-white">
                    {{ 'chat.agentInfo.title' | transloco }}
                </h2>
                <button
                    type="button"
                    aria-label="Close agent info dialog"
                    (click)="closeAgentInfoModal()"
                    class="flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                >
                    <mat-icon class="!h-5 !w-5 !text-[20px]">close</mat-icon>
                </button>
            </div>
            <div class="chat-scrollbar max-h-[75dvh] overflow-y-auto p-5">
                @if (isLoadingAgentInfo()) {
                    <div class="flex items-center justify-center gap-2 py-8 text-sm text-stone-500">
                        <mat-spinner diameter="20"></mat-spinner>
                        <span>{{ 'chat.agentInfo.loading' | transloco }}</span>
                    </div>
                } @else if (agentInfo()) {
                    <app-agent-erc8004 [agentInfo]="agentInfo()"></app-agent-erc8004>
                } @else {
                    <p class="py-6 text-center text-sm text-stone-500 dark:text-gray-400">
                        {{ 'chat.agentInfo.noInfo' | transloco }}
                    </p>
                }
            </div>
        </div>
    </dialog>

    <!-- Native Top-Layer Wallet Info Dialog -->
    <dialog
        #walletDialog
        closedby="any"
        aria-labelledby="wallet-dialog-title"
        class="chat-dialog chat-dialog--compact"
        (close)="onWalletDialogClosed()"
        (pointerdown)="onDialogPointerDown($event)"
        (pointerup)="onDialogPointerUp($event, walletDialog)"
    >
        <div class="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900">
            <div class="flex items-center justify-between border-b border-stone-200 px-5 py-3.5 dark:border-gray-800">
                <div>
                    <h2 id="wallet-dialog-title" class="m-0 text-base font-semibold text-stone-900 dark:text-white">
                        {{ 'chat.walletModal.title' | transloco }}
                    </h2>
                    <p class="m-0 text-xs text-stone-500 dark:text-gray-400">
                        {{ 'chat.walletModal.subtitle' | transloco }}
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Close wallet dialog"
                    (click)="closeWalletModal()"
                    class="flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                >
                    <mat-icon class="!h-5 !w-5 !text-[20px]">close</mat-icon>
                </button>
            </div>

            <div class="space-y-4 p-5">
                @if (walletQrCode()) {
                    <div class="flex justify-center">
                        <img
                            [src]="walletQrCode()"
                            alt="Wallet QR Code"
                            class="h-36 w-36 rounded-xl border border-stone-200 bg-white p-2"
                        />
                    </div>
                }

                <div class="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-gray-800 dark:bg-gray-950">
                    <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                        {{ 'chat.walletModal.addressLabel' | transloco }}
                    </div>
                    <div class="mt-1 flex items-center justify-between gap-2">
                        <code class="break-all font-mono text-xs text-stone-800 dark:text-stone-200">
                            {{ walletAddress() || '\u2014' }}
                        </code>
                        @if (walletAddress()) {
                            <button
                                type="button"
                                aria-label="Copy wallet address"
                                (click)="copyAddress()"
                                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-300"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px]">content_copy</mat-icon>
                            </button>
                        }
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-2.5">
                    <div class="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-gray-800 dark:bg-gray-950">
                        <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-400">AVAX</div>
                        <div class="mt-1 font-mono text-sm font-bold text-stone-900 dark:text-white">
                            {{ walletBalance() }}
                        </div>
                    </div>
                    <div class="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-gray-800 dark:bg-gray-950">
                        <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                            {{ tokenTicker }}
                        </div>
                        <div class="mt-1 font-mono text-sm font-bold text-stone-900 dark:text-white">
                            {{ tokenBalance() }}
                        </div>
                    </div>
                </div>

                <div class="flex items-center gap-2 pt-1">
                    <button
                        type="button"
                        (click)="refreshBalance()"
                        class="flex-1 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800 dark:text-stone-200"
                    >
                        {{ 'chat.walletModal.refresh' | transloco }}
                    </button>
                    <button
                        type="button"
                        (click)="resetWallet()"
                        class="flex-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
                    >
                        {{ 'chat.walletModal.reset' | transloco }}
                    </button>
                </div>
            </div>
        </div>
    </dialog>

    <!-- Native Top-Layer Image Preview Dialog -->
    <dialog
        #imagePreviewDialog
        closedby="any"
        aria-label="Image Preview"
        class="chat-dialog chat-dialog--wide"
        (close)="onImagePreviewDialogClosed()"
        (pointerdown)="onDialogPointerDown($event)"
        (pointerup)="onDialogPointerUp($event, imagePreviewDialog)"
    >
        <div class="relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-2 shadow-2xl dark:border-gray-800 dark:bg-gray-900">
            <button
                type="button"
                aria-label="Close image preview"
                (click)="closeImagePreview()"
                class="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900"
            >
                <mat-icon class="!h-5 !w-5 !text-[20px]">close</mat-icon>
            </button>
            @if (previewImage()) {
                <img
                    [src]="previewImage()!"
                    alt="Full size preview"
                    class="max-h-[82dvh] w-full rounded-xl object-contain"
                />
            }
        </div>
    </dialog>
</div>
`, styles: ["/* src/app/modules/chat/chat.component.scss */\n:host {\n  display: flex;\n  flex: 1 1 0%;\n  min-height: 0;\n  height: 100%;\n  width: 100%;\n  overflow: hidden;\n}\n.chat-thread-area {\n  container-type: inline-size;\n  container-name: chat;\n}\n.chat-preset-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 0.75rem;\n}\n@container chat (inline-size >= 540px) {\n  .chat-preset-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.chat-scrollbar {\n  scrollbar-width: thin;\n  scrollbar-color: rgba(148, 163, 184, 0.45) transparent;\n}\n.chat-composer-textarea {\n  field-sizing: content;\n  min-height: 2.25rem;\n  max-height: 11rem;\n  resize: none;\n  overflow-y: auto;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(148, 163, 184, 0.45) transparent;\n}\ndialog.chat-dialog {\n  margin: auto;\n  border: none;\n  padding: 0;\n  background: transparent;\n  color: inherit;\n  max-width: min(92vw, 42rem);\n  width: 100%;\n  max-height: 90dvh;\n  overflow: visible;\n}\ndialog.chat-dialog.chat-dialog--wide {\n  max-width: min(92vw, 48rem);\n}\ndialog.chat-dialog.chat-dialog--compact {\n  max-width: min(92vw, 28rem);\n}\ndialog.chat-dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog.chat-dialog::backdrop {\n  background: rgba(15, 23, 42, 0.58);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n}\n.animate-fadeIn {\n  animation: chatFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n}\n@keyframes chatFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .animate-fadeIn {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=chat.component.css.map */\n"] }]
  }], () => [{ type: HttpClient }, { type: AgentWalletService }, { type: MatDialog }], { scrollContainer: [{
    type: ViewChild,
    args: ["scrollContainer"]
  }], composerInput: [{
    type: ViewChild,
    args: ["composerInput"]
  }], fileInput: [{
    type: ViewChild,
    args: ["fileInput"]
  }], agentInfoDialog: [{
    type: ViewChild,
    args: ["agentInfoDialog"]
  }], walletDialog: [{
    type: ViewChild,
    args: ["walletDialog"]
  }], imagePreviewDialog: [{
    type: ViewChild,
    args: ["imagePreviewDialog"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChatComponent, { className: "ChatComponent", filePath: "src/app/modules/chat/chat.component.ts", lineNumber: 179 });
})();

// src/app/modules/chat/chat.routes.ts
var chat_routes_default = [
  {
    path: "",
    component: ChatComponent
  }
];
export {
  chat_routes_default as default
};
//# sourceMappingURL=chunk-WKFBLCUO.js.map
