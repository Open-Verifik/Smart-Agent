import {
  HttpWrapperService
} from "./chunk-VSMCVSAC.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  Injectable,
  inject,
  of,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable
} from "./chunk-QFOMXKRG.js";

// src/app/core/services/onboarding.service.ts
var STORAGE_COMPLETED_TASKS_KEY = "verifik_onboarding_completed_task_ids";
var STORAGE_ALL_COMPLETED_KEY = "verifik_onboarding_all_completed";
var OnboardingService = class _OnboardingService {
  constructor() {
    this._httpWrapper = inject(HttpWrapperService);
    this._apiUrl = environment.apiUrl;
    this._cachedOnboarding = null;
    this._completedTasks = /* @__PURE__ */ new Set();
    this._reportedStatus = /* @__PURE__ */ new Set();
    this._allCompleted = false;
    this._hydrateFromStorage();
  }
  _hydrateFromStorage() {
    if (typeof localStorage === "undefined")
      return;
    try {
      if (localStorage.getItem(STORAGE_ALL_COMPLETED_KEY) === "true") {
        this._allCompleted = true;
      }
      const raw = localStorage.getItem(STORAGE_COMPLETED_TASKS_KEY);
      if (raw) {
        const ids = JSON.parse(raw);
        if (Array.isArray(ids)) {
          ids.forEach((id) => this._completedTasks.add(id));
        }
      }
    } catch {
    }
  }
  _syncCompletedFromOnboarding(onboarding) {
    if (!onboarding?.tasks)
      return;
    this._cachedOnboarding = onboarding;
    const tasks = onboarding.tasks;
    tasks.forEach((t) => {
      if (t.status === "COMPLETED") {
        this._completedTasks.add(t.taskId);
      }
    });
    if (tasks.length > 0 && tasks.every((t) => t.status === "COMPLETED")) {
      this._allCompleted = true;
      try {
        localStorage.setItem(STORAGE_ALL_COMPLETED_KEY, "true");
      } catch {
      }
    }
    try {
      localStorage.setItem(STORAGE_COMPLETED_TASKS_KEY, JSON.stringify([...this._completedTasks]));
    } catch {
    }
  }
  /**
   * Check whether a specific task is already completed
   */
  isTaskCompleted(taskId) {
    return this._allCompleted || this._completedTasks.has(taskId);
  }
  /**
   * Check whether all onboarding tasks are finished
   */
  areAllTasksCompleted() {
    return this._allCompleted;
  }
  /**
   * Mark a task as completed locally (e.g. when subscription plans confirm active status)
   */
  markTaskCompletedLocally(taskId) {
    this._completedTasks.add(taskId);
    try {
      localStorage.setItem(STORAGE_COMPLETED_TASKS_KEY, JSON.stringify([...this._completedTasks]));
    } catch {
    }
  }
  /**
   * Get the client's onboarding progress checklist
   */
  getOnboarding() {
    return this._httpWrapper.sendRequest("get", `${this._apiUrl}/v2/onboarding`).pipe(tap((res) => {
      if (res?.data) {
        this._syncCompletedFromOnboarding(res.data);
      }
    }));
  }
  /**
   * Update the status of an onboarding task (e.g. VISITED, STARTED, STUCK).
   * Short-circuits network calls if the task is already completed or if the status
   * was already sent in the current session.
   */
  updateTaskStatus(taskId, status) {
    const fallbackResponse = {
      data: this._cachedOnboarding ?? {
        client: "",
        tasks: [],
        isActivated: true,
        totalRewardedAmount: 0
      }
    };
    if (this._allCompleted || this._completedTasks.has(taskId)) {
      return of(fallbackResponse);
    }
    const reportKey = `${taskId}:${status}`;
    if (this._reportedStatus.has(reportKey)) {
      return of(fallbackResponse);
    }
    this._reportedStatus.add(reportKey);
    return this._httpWrapper.sendRequest("post", `${this._apiUrl}/v2/onboarding/tasks/${taskId}/status`, {
      status
    }).pipe(tap((res) => {
      if (res?.data) {
        this._syncCompletedFromOnboarding(res.data);
      }
    }));
  }
  /**
   * Trigger backend verification of an onboarding task
   */
  verifyTask(taskId) {
    return this._httpWrapper.sendRequest("post", `${this._apiUrl}/v2/onboarding/tasks/${taskId}/verify`, {}).pipe(tap((res) => {
      if (res?.data?.onboarding) {
        this._syncCompletedFromOnboarding(res.data.onboarding);
      }
    }));
  }
  /**
   * Trigger backend verification of all incomplete onboarding tasks
   */
  verifyAllTasks() {
    return this._httpWrapper.sendRequest("post", `${this._apiUrl}/v2/onboarding/verify-all`, {}).pipe(tap((res) => {
      if (res?.data) {
        this._syncCompletedFromOnboarding(res.data);
      }
    }));
  }
  static {
    this.\u0275fac = function OnboardingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OnboardingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OnboardingService, factory: _OnboardingService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OnboardingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  OnboardingService
};
//# sourceMappingURL=chunk-3UIRMRUO.js.map
