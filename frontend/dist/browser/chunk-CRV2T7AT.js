import {
  progressForDraftLeave,
  progressForValidNavigation
} from "./chunk-H3FBMRRA.js";
import {
  staffPermissionGuard
} from "./chunk-SQ3TT54P.js";
import "./chunk-J2FMUI47.js";
import "./chunk-K65S2TGO.js";
import "./chunk-7F66QTAM.js";
import "./chunk-BTYSPUED.js";
import "./chunk-IA6ACO6P.js";
import "./chunk-UEDUUJ4L.js";
import "./chunk-QDSYXO72.js";
import {
  MatSnackBar
} from "./chunk-HO2MG2BD.js";
import "./chunk-D2LQ7SSP.js";
import "./chunk-VSMCVSAC.js";
import "./chunk-M3252ONK.js";
import "./chunk-VI4P22AJ.js";
import "./chunk-QVB4GSRH.js";
import "./chunk-ZL5LUXBN.js";
import "./chunk-ZYJCHLOK.js";
import "./chunk-5ZLMNQ7X.js";
import "./chunk-HLKARXJJ.js";
import "./chunk-XSG62WKF.js";
import "./chunk-QWSFT3VT.js";
import {
  Router
} from "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
import {
  Injectable,
  NgZone,
  Observable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-QFOMXKRG.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-access/projects/setup/smart-access-setup-save.guard.ts
var SmartAccessSetupSaveGuard = class _SmartAccessSetupSaveGuard {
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
            component.assignProjectAfterCreate(response.data._id, response?.data ?? null);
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
    const progress = progressForValidNavigation(currentStepIndex, nextStepIndex, component.savedLastStep(), component.stepsLength);
    return new Observable((observer) => {
      let emitted = false;
      component.saveProject(progress).subscribe({
        next: (response) => {
          emitted = true;
          this._ngZone.run(() => {
            component.saving.set(false);
            const finishedWizard = currentStepIndex === component.stepsLength - 1 && progress.currentStep >= component.stepsLength;
            component.rememberWizardProgress(progress, finishedWizard ? "active" : void 0);
            if ((!component.projectId || component.projectId === "new") && response?.data?._id) {
              const newId = response.data._id;
              component.assignProjectAfterCreate(newId, response?.data ?? null);
              component.form?.markAsPristine();
              observer.next(false);
              observer.complete();
              if (nextStepIndex !== null && !isNaN(nextStepIndex)) {
                const isLast = nextStepIndex === component.stepsLength - 1;
                if (isLast) {
                  this._router.navigate(["/smart-access/projects", newId]);
                } else {
                  this._router.navigate(["/smart-access/projects", newId, "setup", nextStepIndex]);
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
    const msg = error?.error?.message || error?.message || "smartAccessProjects.setup.api_error";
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
    this.\u0275fac = function SmartAccessSetupSaveGuard_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartAccessSetupSaveGuard)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmartAccessSetupSaveGuard, factory: _SmartAccessSetupSaveGuard.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartAccessSetupSaveGuard, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/modules/smart-access/projects/smart-access-projects.routes.ts
var smart_access_projects_routes_default = [
  {
    path: "",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "read" } },
    loadComponent: () => import("./chunk-UXF3JVSV.js").then((m) => m.AccessProjectListComponent)
  },
  {
    path: "new/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "create" } },
    loadComponent: () => import("./chunk-TLKE64JZ.js").then((m) => m.SmartAccessSetupHostComponent),
    canDeactivate: [SmartAccessSetupSaveGuard]
  },
  {
    path: "new/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "create" } },
    loadComponent: () => import("./chunk-TLKE64JZ.js").then((m) => m.SmartAccessSetupHostComponent),
    canDeactivate: [SmartAccessSetupSaveGuard]
  },
  {
    path: ":projectId/records/:loginId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "read" } },
    loadComponent: () => import("./chunk-A7SWBXDR.js").then((m) => m.AccessLoginDetailComponent)
  },
  {
    path: ":projectId/records",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "read" } },
    loadComponent: () => import("./chunk-U6D7CUXT.js").then((m) => m.AccessProjectRecordsComponent)
  },
  {
    path: ":projectId/users",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "read" } },
    loadComponent: () => import("./chunk-NOE6YIGR.js").then((m) => m.AccessProjectUsersComponent)
  },
  {
    path: ":projectId/staff",
    canActivate: [staffPermissionGuard],
    data: { permission: { any: [["team", "read"], ["smartAccess", "update"]] } },
    loadComponent: () => import("./chunk-42M3C5OT.js").then((m) => m.AccessProjectStaffComponent)
  },
  {
    path: ":projectId/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "update" } },
    loadComponent: () => import("./chunk-TLKE64JZ.js").then((m) => m.SmartAccessSetupHostComponent),
    canDeactivate: [SmartAccessSetupSaveGuard]
  },
  {
    path: ":projectId/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "update" } },
    loadComponent: () => import("./chunk-TLKE64JZ.js").then((m) => m.SmartAccessSetupHostComponent),
    canDeactivate: [SmartAccessSetupSaveGuard]
  },
  {
    path: ":projectId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartAccess", action: "read" } },
    loadComponent: () => import("./chunk-V32IW7QS.js").then((m) => m.AccessProjectDetailComponent)
  }
];
export {
  smart_access_projects_routes_default as default
};
//# sourceMappingURL=chunk-CRV2T7AT.js.map
