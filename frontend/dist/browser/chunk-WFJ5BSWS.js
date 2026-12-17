import {
  FuseConfigService
} from "./chunk-AUXCCXGL.js";
import {
  takeUntilDestroyed,
  toSignal
} from "./chunk-6OLU52GS.js";
import {
  NavigationEnd,
  Router
} from "./chunk-7WWERYGF.js";
import {
  DOCUMENT,
  DestroyRef,
  Injectable,
  Observable,
  computed,
  distinctUntilChanged,
  filter,
  inject,
  of,
  setClassMetadata,
  signal,
  switchMap,
  ɵɵdefineInjectable
} from "./chunk-H6CGBOPK.js";

// src/app/core/appearance/auto-scheme.ts
var AUTO_SCHEME_DARK_START_HOUR = 19;
var AUTO_SCHEME_LIGHT_START_HOUR = 7;
var resolveAutoScheme = (now = /* @__PURE__ */ new Date()) => {
  const hour = now.getHours();
  if (hour >= AUTO_SCHEME_DARK_START_HOUR || hour < AUTO_SCHEME_LIGHT_START_HOUR) {
    return "dark";
  }
  return "light";
};
var msUntilNextAutoSchemeChange = (now = /* @__PURE__ */ new Date()) => {
  const next = new Date(now);
  next.setSeconds(0, 0);
  next.setMinutes(0);
  const hour = now.getHours();
  if (hour >= AUTO_SCHEME_DARK_START_HOUR) {
    next.setDate(next.getDate() + 1);
    next.setHours(AUTO_SCHEME_LIGHT_START_HOUR);
  } else if (hour < AUTO_SCHEME_LIGHT_START_HOUR) {
    next.setHours(AUTO_SCHEME_LIGHT_START_HOUR);
  } else {
    next.setHours(AUTO_SCHEME_DARK_START_HOUR);
  }
  return Math.max(next.getTime() - now.getTime(), 1e3);
};

// src/app/core/appearance/resolved-scheme.service.ts
var ResolvedSchemeService = class _ResolvedSchemeService {
  constructor() {
    this._fuseConfigService = inject(FuseConfigService);
    this.resolved$ = this._fuseConfigService.config$.pipe(switchMap((config) => {
      if (config.scheme === "dark" || config.scheme === "light") {
        return of(config.scheme);
      }
      return this._watchAutoScheme();
    }), distinctUntilChanged());
    this._watchAutoScheme = () => new Observable((subscriber) => {
      let timeoutId;
      const emit = () => {
        subscriber.next(resolveAutoScheme());
      };
      const schedule = () => {
        timeoutId = setTimeout(() => {
          emit();
          schedule();
        }, msUntilNextAutoSchemeChange());
      };
      emit();
      schedule();
      return () => {
        if (timeoutId !== void 0) {
          clearTimeout(timeoutId);
        }
      };
    });
  }
  static {
    this.\u0275fac = function ResolvedSchemeService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ResolvedSchemeService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ResolvedSchemeService, factory: _ResolvedSchemeService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResolvedSchemeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/core/appearance/seasonal-theme.util.ts
var SEASONAL_SNOW_STORAGE_KEY = "verifik.seasonal.snowEnabled";
var isSeasonalHolidayDate = (date = /* @__PURE__ */ new Date()) => {
  const month = date.getMonth();
  const day = date.getDate();
  return month === 11 || month === 0 && day <= 6;
};
var parseHolidayQueryOverride = (search) => {
  if (!search) {
    return null;
  }
  try {
    const raw = new URLSearchParams(search).get("holiday");
    if (raw === null) {
      return null;
    }
    const normalized = raw.trim().toLowerCase();
    if (normalized === "true" || normalized === "1" || normalized === "on") {
      return true;
    }
    if (normalized === "false" || normalized === "0" || normalized === "off") {
      return false;
    }
  } catch {
    return null;
  }
  return null;
};
var resolveInitialSnowEnabled = (storedValue, prefersReducedMotion) => {
  if (storedValue === "true") {
    return true;
  }
  if (storedValue === "false") {
    return false;
  }
  return !prefersReducedMotion;
};

// src/app/core/appearance/seasonal-theme.service.ts
var readReducedMotionPreference = (win) => {
  try {
    return Boolean(win?.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  } catch {
    return false;
  }
};
var readStoredSnowPreference = (win) => {
  try {
    return win?.localStorage?.getItem(SEASONAL_SNOW_STORAGE_KEY) ?? null;
  } catch {
    return null;
  }
};
var writeStoredSnowPreference = (win, enabled) => {
  try {
    win?.localStorage?.setItem(SEASONAL_SNOW_STORAGE_KEY, String(enabled));
  } catch {
  }
};
var SeasonalThemeService = class _SeasonalThemeService {
  constructor() {
    this._document = inject(DOCUMENT);
    this._router = inject(Router);
    this._destroyRef = inject(DestroyRef);
    this._resolvedSchemeService = inject(ResolvedSchemeService);
    this._window = this._document?.defaultView ?? null;
    this.queryOverride = signal(parseHolidayQueryOverride(this._window?.location?.search ?? ""));
    this.prefersReducedMotion = signal(readReducedMotionPreference(this._window));
    this.snowEnabled = signal(resolveInitialSnowEnabled(readStoredSnowPreference(this._window), this.prefersReducedMotion()));
    this.isHolidaySeason = computed(() => {
      const override = this.queryOverride();
      return override !== null ? override : isSeasonalHolidayDate();
    });
    this.snowActive = computed(() => this.isHolidaySeason() && this.snowEnabled());
    this.resolvedScheme = toSignal(this._resolvedSchemeService.resolved$, {
      initialValue: "dark"
    });
    this._router.events.pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed(this._destroyRef)).subscribe(() => {
      this.queryOverride.set(parseHolidayQueryOverride(this._window?.location?.search ?? ""));
    });
    const mediaQuery = this._window?.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mediaQuery?.addEventListener) {
      const onMotionPreferenceChange = (event) => {
        this.prefersReducedMotion.set(event.matches);
        if (event.matches && readStoredSnowPreference(this._window) !== "true") {
          this.snowEnabled.set(false);
        }
      };
      mediaQuery.addEventListener("change", onMotionPreferenceChange);
      this._destroyRef.onDestroy(() => mediaQuery.removeEventListener("change", onMotionPreferenceChange));
    }
  }
  toggleSnow() {
    this.setSnowEnabled(!this.snowEnabled());
  }
  setSnowEnabled(enabled) {
    this.snowEnabled.set(enabled);
    writeStoredSnowPreference(this._window, enabled);
  }
  static {
    this.\u0275fac = function SeasonalThemeService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SeasonalThemeService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SeasonalThemeService, factory: _SeasonalThemeService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SeasonalThemeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  ResolvedSchemeService,
  SeasonalThemeService
};
//# sourceMappingURL=chunk-WFJ5BSWS.js.map
