import {
  SmartAccessProjectsService
} from "./chunk-R6ED63XQ.js";
import "./chunk-QDNISMRT.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import "./chunk-HJZ4SAGZ.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import "./chunk-HBAA5N5A.js";
import {
  TranslocoModule,
  TranslocoPipe
} from "./chunk-6OLU52GS.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import {
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  CommonModule,
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/access-login-detail/access-login-detail.component.ts
var _c0 = (a0) => ["/smart-access/projects", a0];
var _c1 = (a0) => ["/smart-access/projects", a0, "records"];
function AccessLoginDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "mat-spinner", 3);
    \u0275\u0275elementEnd();
  }
}
function AccessLoginDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 4);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, ctx_r0.error()), " ");
  }
}
function AccessLoginDetailComponent_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header", 5)(1, "div", 6)(2, "nav", 7)(3, "a", 8);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 9);
    \u0275\u0275text(7, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 10);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 9);
    \u0275\u0275text(12, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "a", 11);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 9);
    \u0275\u0275text(16, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "a", 11);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 9);
    \u0275\u0275text(21, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 12);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 13)(25, "button", 14);
    \u0275\u0275pipe(26, "transloco");
    \u0275\u0275listener("click", function AccessLoginDetailComponent_Conditional_3_Conditional_0_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.back());
    });
    \u0275\u0275elementStart(27, "mat-icon", 15);
    \u0275\u0275text(28, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div")(30, "h1", 16);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 17);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(35, "main", 18)(36, "div", 19)(37, "div", 20)(38, "span", 21);
    \u0275\u0275text(39);
    \u0275\u0275pipe(40, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "strong", 22);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 20)(44, "span", 21);
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "strong", 22);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 20)(50, "span", 21);
    \u0275\u0275text(51);
    \u0275\u0275pipe(52, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "strong", 23);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 24)(56, "span", 21);
    \u0275\u0275text(57);
    \u0275\u0275pipe(58, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "strong", 23);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_14_0;
    let tmp_16_0;
    let tmp_18_0;
    let tmp_20_0;
    const r_r3 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 18, "smartAccessProjects.detail.breadcrumbBrand"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 20, "smartAccessProjects.title"));
    \u0275\u0275advance(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(36, _c0, ctx_r0.projectId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.projectName || ctx_r0.projectId);
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(38, _c1, ctx_r0.projectId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 22, "smartAccessProjects.recordsTitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(r_r3._id);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(26, 24, "smartAccessProjects.backToProject"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(32, 26, "smartAccessProjects.loginDetail.title"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_12_0 = r_r3.status) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(40, 28, "smartAccessProjects.colName"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_14_0 = r_r3.name) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(46, 30, "smartAccessProjects.colEmail"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_16_0 = r_r3.email) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(52, 32, "smartAccessProjects.colPhone"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_18_0 = r_r3.phone) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(58, 34, "smartAccessProjects.colCreated"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_20_0 = r_r3.createdAt) !== null && tmp_20_0 !== void 0 ? tmp_20_0 : "\u2014");
  }
}
function AccessLoginDetailComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AccessLoginDetailComponent_Conditional_3_Conditional_0_Template, 61, 40);
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_1_0 = ctx_r0.row()) ? 0 : -1, tmp_1_0);
  }
}
var AccessLoginDetailComponent = class _AccessLoginDetailComponent {
  constructor() {
    this._route = inject(ActivatedRoute);
    this._router = inject(Router);
    this._projectsService = inject(SmartAccessProjectsService);
    this.loading = signal(true);
    this.error = signal(null);
    this.row = signal(null);
    this.projectId = "";
    this.projectName = "";
  }
  ngOnInit() {
    this.projectId = this._route.snapshot.paramMap.get("projectId") ?? "";
    const loginId = this._route.snapshot.paramMap.get("loginId");
    if (!this.projectId || !loginId) {
      void this._router.navigate(["/smart-access/projects"]);
      return;
    }
    this._projectsService.getProject(this.projectId).subscribe({
      next: (p) => {
        this.projectName = p?.name ?? "";
      }
    });
    this._projectsService.getAppLogin(loginId).subscribe({
      next: (r) => {
        if (!r)
          this.error.set("smartAccessProjects.projectNotFound");
        this.row.set(r);
        this.loading.set(false);
      },
      error: () => {
        this.error.set("smartAccessProjects.recordsLoadError");
        this.loading.set(false);
      }
    });
  }
  back() {
    void this._router.navigate(["/smart-access/projects", this.projectId, "records"]);
  }
  static {
    this.\u0275fac = function AccessLoginDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccessLoginDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessLoginDetailComponent, selectors: [["smart-access-login-detail"]], decls: 4, vars: 1, consts: [[1, "flex", "min-h-screen", "min-w-0", "flex-auto", "flex-col", "bg-[#FAFAFA]", "dark:bg-zinc-950"], [1, "flex", "justify-center", "py-20"], [1, "mx-auto", "mt-8", "w-full", "max-w-3xl", "px-5"], ["diameter", "36"], [1, "rounded-2xl", "border", "border-rose-200/90", "bg-rose-50/90", "p-4", "text-sm", "text-rose-800", "dark:border-rose-900/50", "dark:bg-rose-950/40", "dark:text-rose-300"], [1, "border-b", "border-zinc-200/80", "bg-white", "px-5", "py-5", "dark:border-zinc-800", "dark:bg-zinc-950", "md:px-8", "md:py-6"], [1, "mx-auto", "max-w-3xl"], [1, "flex", "flex-wrap", "items-center", "gap-1.5", "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], ["routerLink", "/chat", 1, "text-zinc-600", "underline-offset-4", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "text-zinc-300", "dark:text-zinc-700"], ["routerLink", "/smart-access/projects", 1, "text-zinc-600", "underline-offset-4", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white"], [1, "text-zinc-600", "underline-offset-4", "hover:text-zinc-900", "hover:underline", "dark:text-zinc-400", "dark:hover:text-white", 3, "routerLink"], [1, "break-all", "font-mono", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-4", "flex", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "text-zinc-600", "shadow-xs", "transition-colors", "hover:border-zinc-300", "hover:bg-zinc-50", "hover:text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-300", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], [1, "text-xl", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white", "md:text-2xl"], [1, "mt-0.5", "text-xs", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "mx-auto", "w-full", "max-w-3xl", "px-5", "py-8", "md:px-8"], [1, "overflow-hidden", "rounded-2xl", "border", "border-zinc-200/85", "bg-white", "shadow-xs", "dark:border-zinc-800", "dark:bg-zinc-900/90"], [1, "flex", "items-center", "justify-between", "gap-4", "border-b", "border-zinc-100", "px-5", "py-3.5", "text-sm", "dark:border-zinc-800"], [1, "text-zinc-500", "dark:text-zinc-400"], [1, "font-semibold", "text-zinc-900", "dark:text-white"], [1, "font-semibold", "tabular-nums", "text-zinc-900", "dark:text-white"], [1, "flex", "items-center", "justify-between", "gap-4", "px-5", "py-3.5", "text-sm"]], template: function AccessLoginDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275template(1, AccessLoginDetailComponent_Conditional_1_Template, 2, 0, "div", 1)(2, AccessLoginDetailComponent_Conditional_2_Template, 4, 3, "div", 2)(3, AccessLoginDetailComponent_Conditional_3_Template, 1, 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 1 : ctx.error() ? 2 : 3);
      }
    }, dependencies: [CommonModule, RouterModule, RouterLink, MatButtonModule, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n/*# sourceMappingURL=access-login-detail.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessLoginDetailComponent, [{
    type: Component,
    args: [{ selector: "smart-access-login-detail", standalone: true, imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, TranslocoModule], template: `
        <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
            @if (loading()) {
                <div class="flex justify-center py-20"><mat-spinner diameter="36"></mat-spinner></div>
            } @else if (error()) {
                <div class="mx-auto mt-8 w-full max-w-3xl px-5">
                    <div class="rounded-2xl border border-rose-200/90 bg-rose-50/90 p-4 text-sm text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                        {{ error()! | transloco }}
                    </div>
                </div>
            } @else {
                @if (row(); as r) {
                    <header class="border-b border-zinc-200/80 bg-white px-5 py-5 dark:border-zinc-800 dark:bg-zinc-950 md:px-8 md:py-6">
                        <div class="mx-auto max-w-3xl">
                            <nav class="flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                <a routerLink="/chat" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ 'smartAccessProjects.detail.breadcrumbBrand' | transloco }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <a routerLink="/smart-access/projects" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ 'smartAccessProjects.title' | transloco }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <a [routerLink]="['/smart-access/projects', projectId]" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ projectName || projectId }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <a [routerLink]="['/smart-access/projects', projectId, 'records']" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ 'smartAccessProjects.recordsTitle' | transloco }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <span class="break-all font-mono font-semibold text-zinc-900 dark:text-white">{{ r._id }}</span>
                            </nav>
                            <div class="mt-4 flex items-center gap-3">
                                <button
                                    type="button"
                                    (click)="back()"
                                    class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                                    [attr.aria-label]="'smartAccessProjects.backToProject' | transloco"
                                >
                                    <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">arrow_back</mat-icon>
                                </button>
                                <div>
                                    <h1 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">{{ 'smartAccessProjects.loginDetail.title' | transloco }}</h1>
                                    <p class="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">{{ r.status ?? '\u2014' }}</p>
                                </div>
                            </div>
                        </div>
                    </header>
                    <main class="mx-auto w-full max-w-3xl px-5 py-8 md:px-8">
                        <div class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                            <div class="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-3.5 text-sm dark:border-zinc-800">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colName' | transloco }}</span>
                                <strong class="font-semibold text-zinc-900 dark:text-white">{{ r.name ?? '\u2014' }}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-3.5 text-sm dark:border-zinc-800">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colEmail' | transloco }}</span>
                                <strong class="font-semibold text-zinc-900 dark:text-white">{{ r.email ?? '\u2014' }}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-3.5 text-sm dark:border-zinc-800">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colPhone' | transloco }}</span>
                                <strong class="font-semibold tabular-nums text-zinc-900 dark:text-white">{{ r.phone ?? '\u2014' }}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colCreated' | transloco }}</span>
                                <strong class="font-semibold tabular-nums text-zinc-900 dark:text-white">{{ r.createdAt ?? '\u2014' }}</strong>
                            </div>
                        </div>
                    </main>
                }
            }
        </div>
    `, styles: ["/* angular:styles/component:scss;bc2ec86c0693f070b011dfac24e00c804bf2e312467da8923fbd699c73a7bfae;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-access/projects/access-login-detail/access-login-detail.component.ts */\n:host {\n  display: flex;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n/*# sourceMappingURL=access-login-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessLoginDetailComponent, { className: "AccessLoginDetailComponent", filePath: "src/app/modules/smart-access/projects/access-login-detail/access-login-detail.component.ts", lineNumber: 88 });
})();
export {
  AccessLoginDetailComponent
};
//# sourceMappingURL=chunk-6DL2IEHV.js.map
