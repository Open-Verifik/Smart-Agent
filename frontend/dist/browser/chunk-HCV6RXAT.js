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
import "./chunk-HO2MG2BD.js";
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
import "./chunk-3IWEH3PB.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-QFOMXKRG.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/smart-business-projects.routes.ts
var smart_business_projects_routes_default = [
  {
    path: "",
    canActivate: [staffPermissionGuard],
    data: { permission: { any: [["smartBusinessProjects", "read"], ["smartBusinessRecords", "read"]] } },
    loadComponent: () => import("./chunk-YV4GBLPK.js").then((m) => m.BusinessProjectListComponent)
  },
  {
    path: "new/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "create" } },
    loadComponent: () => import("./chunk-KH6IJAXS.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: "new/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "create" } },
    loadComponent: () => import("./chunk-KH6IJAXS.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId/records/:recordId/app-registration/:appRegistrationId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-GOYNSP5D.js").then((m) => m.SmartBusinessCompanyRecordDetailComponent)
  },
  {
    path: ":projectId/records/:recordId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-GOYNSP5D.js").then((m) => m.SmartBusinessCompanyRecordDetailComponent)
  },
  {
    path: ":projectId/records",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-4O64UXIS.js").then((m) => m.BusinessProjectRecordsComponent)
  },
  {
    path: ":projectId/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "update" } },
    loadComponent: () => import("./chunk-KH6IJAXS.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "update" } },
    loadComponent: () => import("./chunk-KH6IJAXS.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId",
    canActivate: [staffPermissionGuard],
    data: { permission: { any: [["smartBusinessProjects", "read"], ["smartBusinessRecords", "read"]] } },
    loadComponent: () => import("./chunk-75IOILYQ.js").then((m) => m.BusinessProjectDetailComponent)
  }
];
export {
  smart_business_projects_routes_default as default
};
//# sourceMappingURL=chunk-HCV6RXAT.js.map
