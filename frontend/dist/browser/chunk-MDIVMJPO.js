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

// src/app/modules/smart-enroll/smart-enroll.routes.ts
var smart_enroll_routes_default = [
  { path: "", redirectTo: "smart-scan", pathMatch: "full" },
  {
    path: "smart-scan",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollScan" } },
    loadChildren: () => import("./chunk-PJLB3RFR.js").then((m) => m.default)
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
    loadChildren: () => import("./chunk-6YE5AQT6.js").then((m) => m.default)
  },
  {
    path: "projects",
    loadChildren: () => import("./chunk-F3ZBPUTU.js").then((m) => m.default)
  },
  {
    path: "collections",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-HY4K5X5V.js").then((m) => m.CollectionsListComponent)
  },
  {
    path: "people",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-FBT4EVQE.js").then((m) => m.PeopleListComponent)
  },
  {
    path: "api",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-EUBT2K3L.js").then((m) => m.BiometricsApiComponent)
  },
  {
    path: "usage-history",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-XT3QP4PL.js").then((m) => m.SmartEnrollUsageHistoryComponent)
  },
  {
    path: "demos",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadChildren: () => import("./chunk-52YNUGRU.js").then((m) => m.default)
  }
];
export {
  smart_enroll_routes_default as default
};
//# sourceMappingURL=chunk-MDIVMJPO.js.map
