import {
  staffPermissionGuard
} from "./chunk-UZJNZTZO.js";
import "./chunk-V5O5XDRI.js";
import "./chunk-4XNUWOE4.js";
import "./chunk-WF4LQYBZ.js";
import "./chunk-LIVZONM4.js";
import "./chunk-KIDCOZ6S.js";
import "./chunk-LW5VPDEG.js";
import "./chunk-KPJIDDLL.js";
import "./chunk-IEDGIT2X.js";
import "./chunk-Y3TYLV2M.js";
import "./chunk-3TKOBACE.js";
import "./chunk-M3252ONK.js";
import "./chunk-Q6MQA5OI.js";
import "./chunk-RIXASSWT.js";
import "./chunk-MRSOK62J.js";
import "./chunk-MKGZMPVI.js";
import "./chunk-M4TWH46J.js";
import "./chunk-VQSFOSSA.js";
import "./chunk-2WYJ6R7E.js";
import "./chunk-MTVFKSFA.js";
import "./chunk-6EMV4K5Y.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-ZLFIHVQ6.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/smart-business-projects.routes.ts
var smart_business_projects_routes_default = [
  {
    path: "",
    canActivate: [staffPermissionGuard],
    data: { permission: { any: [["smartBusinessProjects", "read"], ["smartBusinessRecords", "read"]] } },
    loadComponent: () => import("./chunk-32AHCJKC.js").then((m) => m.BusinessProjectListComponent)
  },
  {
    path: "new/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "create" } },
    loadComponent: () => import("./chunk-VIUNPW3D.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: "new/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "create" } },
    loadComponent: () => import("./chunk-VIUNPW3D.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId/records/:recordId/app-registration/:appRegistrationId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-FKKKTY5T.js").then((m) => m.SmartBusinessCompanyRecordDetailComponent)
  },
  {
    path: ":projectId/records/:recordId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-FKKKTY5T.js").then((m) => m.SmartBusinessCompanyRecordDetailComponent)
  },
  {
    path: ":projectId/records",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-NVLQQ2UA.js").then((m) => m.BusinessProjectRecordsComponent)
  },
  {
    path: ":projectId/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "update" } },
    loadComponent: () => import("./chunk-VIUNPW3D.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "update" } },
    loadComponent: () => import("./chunk-VIUNPW3D.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId",
    canActivate: [staffPermissionGuard],
    data: { permission: { any: [["smartBusinessProjects", "read"], ["smartBusinessRecords", "read"]] } },
    loadComponent: () => import("./chunk-N5T6MUG3.js").then((m) => m.BusinessProjectDetailComponent)
  }
];
export {
  smart_business_projects_routes_default as default
};
//# sourceMappingURL=chunk-Z7HFLQFA.js.map
