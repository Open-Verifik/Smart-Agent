import {
  staffPermissionGuard
} from "./chunk-YNPVAWOY.js";
import "./chunk-PM3ZUNX6.js";
import "./chunk-H7FI7BE5.js";
import "./chunk-3HYL6F6E.js";
import "./chunk-NOINB7C5.js";
import "./chunk-CF4IDGAL.js";
import "./chunk-ZHPFQEO4.js";
import "./chunk-UNY3GGBI.js";
import "./chunk-HBAA5N5A.js";
import "./chunk-PIXJR42P.js";
import "./chunk-67MX4CI5.js";
import "./chunk-M3252ONK.js";
import "./chunk-72TCHCHO.js";
import "./chunk-WFFCZIAA.js";
import "./chunk-DECLK5W6.js";
import "./chunk-7TWW63PD.js";
import "./chunk-64HE7BM5.js";
import "./chunk-YO7LGWMX.js";
import "./chunk-HJZ4SAGZ.js";
import "./chunk-6OLU52GS.js";
import "./chunk-7WWERYGF.js";
import "./chunk-E7WJJ6NH.js";
import "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-enroll.routes.ts
var smart_enroll_routes_default = [
  { path: "", redirectTo: "smart-scan", pathMatch: "full" },
  {
    path: "smart-scan",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollScan" } },
    loadChildren: () => import("./chunk-VAQTOYQX.js").then((m) => m.default)
  },
  {
    path: "document-templates",
    canActivate: [staffPermissionGuard],
    data: {
      scanTarget: "personal",
      basePath: "/smart-enroll/document-templates",
      scanBasePath: "/smart-enroll/smart-scan",
      permission: { resource: "smartEnrollScan" }
    },
    loadChildren: () => import("./chunk-VIXZWYMC.js").then((m) => m.default)
  },
  {
    path: "projects",
    loadChildren: () => import("./chunk-SMSQSZBE.js").then((m) => m.default)
  },
  {
    path: "collections",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-T7OL6RVD.js").then((m) => m.CollectionsListComponent)
  },
  {
    path: "people",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-EQKRT2P6.js").then((m) => m.PeopleListComponent)
  },
  {
    path: "api",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-D2S33Q4F.js").then((m) => m.BiometricsApiComponent)
  },
  {
    path: "usage-history",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-JV25ZT2D.js").then((m) => m.SmartEnrollUsageHistoryComponent)
  },
  {
    path: "demos",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadChildren: () => import("./chunk-SWDIUMOT.js").then((m) => m.default)
  }
];
export {
  smart_enroll_routes_default as default
};
//# sourceMappingURL=chunk-MPL3SJMY.js.map
