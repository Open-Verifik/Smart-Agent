import {
  progressForDraftLeave,
  progressForValidNavigation
} from "./chunk-H3FBMRRA.js";
import {
  staffPermissionGuard
} from "./chunk-QDNISMRT.js";
import "./chunk-BMRKNOZU.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-X3UUREAC.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import "./chunk-HJZ4SAGZ.js";
import "./chunk-ZHPFQEO4.js";
import "./chunk-UNY3GGBI.js";
import {
  MatSnackBar
} from "./chunk-HBAA5N5A.js";
import "./chunk-6OLU52GS.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import {
  Router
} from "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import {
  Injectable,
  NgZone,
  Observable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/setup/setup-save.guard.ts
var SetupSaveGuard = class _SetupSaveGuard {
  constructor() {
    this._router = inject(Router);
    this._ngZone = inject(NgZone);
    this._snack = inject(MatSnackBar);
  }
  canDeactivate(component, currentRoute, _currentState, nextState) {
    if (!component.form?.dirty)
      return true;
    if (component.saving())
      return false;
    const currentStepIndex = this._resolveCurrentStepIndex(currentRoute, component.stepIndex);
    const nextStepIndex = nextState ? this._getStepFromState(nextState) : null;
    const navigatingAway = nextStepIndex === null || isNaN(nextStepIndex);
    const navigatingBack = nextStepIndex !== null && nextStepIndex < currentStepIndex;
    const currentStepIsValid = component.isFormValidForStep(currentStepIndex);
    if (navigatingAway && !currentStepIsValid) {
      return this._confirmLeave(component, currentStepIndex);
    }
    if (navigatingBack) {
      return currentStepIsValid ? this._triggerSave(component, currentStepIndex, nextStepIndex) : true;
    }
    return currentStepIsValid ? this._triggerSave(component, currentStepIndex, nextStepIndex) : false;
  }
  _confirmLeave(component, stepIndex) {
    return new Observable((observer) => {
      component.confirmNavigation().afterClosed().subscribe((action) => {
        if (action === "discard") {
          component.form?.markAsPristine();
          observer.next(true);
          observer.complete();
          return;
        }
        if (action !== "save") {
          observer.next(false);
          observer.complete();
          return;
        }
        this._saveDraftAndLeave(component, stepIndex, observer);
      });
    });
  }
  _saveDraftAndLeave(component, stepIndex, observer) {
    const progress = progressForDraftLeave(stepIndex, component.savedLastStep());
    let emitted = false;
    component.saveDraft(progress).subscribe({
      next: (response) => {
        emitted = true;
        this._ngZone.run(() => {
          component.saving.set(false);
          component.rememberWizardProgress(progress, "draft");
          if ((!component.projectId || component.projectId === "new") && response?.data?._id) {
            component.updateProjectId(response.data._id);
          }
          component.form?.markAsPristine();
          observer.next(true);
          observer.complete();
        });
      },
      error: (error) => {
        emitted = true;
        this._showSaveError(error);
        this._ngZone.run(() => {
          component.saving.set(false);
          observer.next(false);
          observer.complete();
        });
      },
      complete: () => {
        if (emitted)
          return;
        this._ngZone.run(() => {
          component.saving.set(false);
          observer.next(false);
          observer.complete();
        });
      }
    });
  }
  _triggerSave(component, currentStepIndex, nextStepIndex) {
    const progress = progressForValidNavigation(currentStepIndex, nextStepIndex, component.savedLastStep(), component.steps.length);
    return new Observable((observer) => {
      let emitted = false;
      component.saveProject(progress).subscribe({
        next: (response) => {
          emitted = true;
          this._ngZone.run(() => {
            component.saving.set(false);
            component.rememberWizardProgress(progress);
            if ((!component.projectId || component.projectId === "new") && response?.data?._id) {
              const newId = response.data._id;
              component.updateProjectId(newId);
              component.form?.markAsPristine();
              component.form?.updateValueAndValidity({ emitEvent: false });
              observer.next(false);
              observer.complete();
              if (nextStepIndex !== null && !isNaN(nextStepIndex)) {
                const isLast = nextStepIndex === component.steps.length - 1;
                if (isLast) {
                  this._router.navigate(["/smart-enroll/projects", newId]);
                } else {
                  this._router.navigate([
                    "/smart-enroll/projects",
                    newId,
                    "setup",
                    nextStepIndex
                  ]);
                }
              }
            } else {
              component.form?.markAsPristine();
              observer.next(true);
              observer.complete();
            }
          });
        },
        error: (error) => {
          emitted = true;
          this._showSaveError(error);
          this._ngZone.run(() => {
            component.saving.set(false);
            observer.next(false);
            observer.complete();
          });
        },
        complete: () => {
          if (emitted)
            return;
          this._ngZone.run(() => {
            component.saving.set(false);
            observer.next(false);
            observer.complete();
          });
        }
      });
    });
  }
  _showSaveError(error) {
    const msg = error?.error?.message || error?.message || "smartEnrollProjects.setup.api_error";
    this._snack.open(msg, "Close", { duration: 3e3 });
  }
  _resolveCurrentStepIndex(route, fallbackStepIndex) {
    const stepParam = route.paramMap.get("step");
    const parsedStep = stepParam === null ? Number.NaN : Number(stepParam);
    if (Number.isFinite(parsedStep))
      return parsedStep;
    return Number.isFinite(fallbackStepIndex) ? fallbackStepIndex : 0;
  }
  _getStepFromState(state) {
    let route = state.root;
    while (route.firstChild) {
      route = route.firstChild;
      if (route.params?.["step"])
        return +route.params["step"];
    }
    return null;
  }
  static {
    this.\u0275fac = function SetupSaveGuard_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SetupSaveGuard)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SetupSaveGuard, factory: _SetupSaveGuard.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SetupSaveGuard, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/modules/smart-enroll/projects/smart-enroll-projects.routes.ts
var smart_enroll_projects_routes_default = [
  {
    path: "",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollProjects", "read"],
          ["smartEnrollRecords", "read"],
          ["humanAuthn", "read"]
        ]
      }
    },
    loadComponent: () => import("./chunk-FF6SQ2XF.js").then((m) => m.ProjectListComponent)
  },
  {
    path: "new/setup/:step",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollProjects", "create"],
          ["humanAuthn", "create"]
        ]
      }
    },
    loadComponent: () => import("./chunk-FFEK6GAZ.js").then((m) => m.SetupHostComponent),
    canDeactivate: [SetupSaveGuard]
  },
  {
    path: "new/setup",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollProjects", "create"],
          ["humanAuthn", "create"]
        ]
      }
    },
    loadComponent: () => import("./chunk-FFEK6GAZ.js").then((m) => m.SetupHostComponent),
    canDeactivate: [SetupSaveGuard]
  },
  {
    path: ":projectId/records/:recordId",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollRecords", "read"],
          ["humanAuthn", "read"]
        ]
      }
    },
    loadComponent: () => import("./chunk-67FISQHS.js").then((m) => m.ProjectRecordDetailComponent)
  },
  {
    path: ":projectId/records",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollRecords", "read"],
          ["humanAuthn", "read"]
        ]
      }
    },
    loadComponent: () => import("./chunk-7R43D5O7.js").then((m) => m.ProjectRecordsComponent)
  },
  {
    path: ":projectId/staff",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["team", "read"],
          ["smartEnrollProjects", "update"],
          ["humanAuthn", "update"]
        ]
      }
    },
    loadComponent: () => import("./chunk-PXQE7BGN.js").then((m) => m.ProjectStaffComponent)
  },
  {
    path: ":projectId/setup/:step",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollProjects", "update"],
          ["humanAuthn", "update"]
        ]
      }
    },
    loadComponent: () => import("./chunk-FFEK6GAZ.js").then((m) => m.SetupHostComponent),
    canDeactivate: [SetupSaveGuard]
  },
  {
    path: ":projectId/setup",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollProjects", "update"],
          ["humanAuthn", "update"]
        ]
      }
    },
    loadComponent: () => import("./chunk-FFEK6GAZ.js").then((m) => m.SetupHostComponent),
    canDeactivate: [SetupSaveGuard]
  },
  {
    path: ":projectId",
    canActivate: [staffPermissionGuard],
    data: {
      permission: {
        any: [
          ["smartEnrollProjects", "read"],
          ["smartEnrollRecords", "read"],
          ["humanAuthn", "read"]
        ]
      }
    },
    loadComponent: () => import("./chunk-M577RF5L.js").then((m) => m.ProjectDetailComponent)
  }
];
export {
  smart_enroll_projects_routes_default as default
};
//# sourceMappingURL=chunk-LVDFD5ON.js.map
