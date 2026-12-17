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
import "./chunk-HBAA5N5A.js";
import "./chunk-6OLU52GS.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-business/projects/smart-business-projects.routes.ts
var smart_business_projects_routes_default = [
  {
    path: "",
    canActivate: [staffPermissionGuard],
    data: { permission: { any: [["smartBusinessProjects", "read"], ["smartBusinessRecords", "read"]] } },
    loadComponent: () => import("./chunk-32BZ7QH5.js").then((m) => m.BusinessProjectListComponent)
  },
  {
    path: "new/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "create" } },
    loadComponent: () => import("./chunk-DZ6P2JDH.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: "new/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "create" } },
    loadComponent: () => import("./chunk-DZ6P2JDH.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId/records/:recordId/app-registration/:appRegistrationId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-SQYI73YU.js").then((m) => m.SmartBusinessCompanyRecordDetailComponent)
  },
  {
    path: ":projectId/records/:recordId",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-SQYI73YU.js").then((m) => m.SmartBusinessCompanyRecordDetailComponent)
  },
  {
    path: ":projectId/records",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessRecords", action: "read" } },
    loadComponent: () => import("./chunk-ZJEMMPUC.js").then((m) => m.BusinessProjectRecordsComponent)
  },
  {
    path: ":projectId/setup/:step",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "update" } },
    loadComponent: () => import("./chunk-DZ6P2JDH.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId/setup",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartBusinessProjects", action: "update" } },
    loadComponent: () => import("./chunk-DZ6P2JDH.js").then((m) => m.BusinessSetupHostComponent)
  },
  {
    path: ":projectId",
    canActivate: [staffPermissionGuard],
    data: { permission: { any: [["smartBusinessProjects", "read"], ["smartBusinessRecords", "read"]] } },
    loadComponent: () => import("./chunk-F77FPWFF.js").then((m) => m.BusinessProjectDetailComponent)
  }
];
export {
  smart_business_projects_routes_default as default
};
//# sourceMappingURL=chunk-TKUAOEXL.js.map
