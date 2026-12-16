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

// src/app/modules/smart-enroll/smart-enroll.routes.ts
var smart_enroll_routes_default = [
  { path: "", redirectTo: "smart-scan", pathMatch: "full" },
  {
    path: "smart-scan",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollScan" } },
    loadChildren: () => import("./chunk-M66REG5N.js").then((m) => m.default)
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
    loadChildren: () => import("./chunk-4O7I7HNK.js").then((m) => m.default)
  },
  {
    path: "projects",
    loadChildren: () => import("./chunk-3VQOAA23.js").then((m) => m.default)
  },
  {
    path: "collections",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-463FZNCS.js").then((m) => m.CollectionsListComponent)
  },
  {
    path: "people",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-FYL53KMQ.js").then((m) => m.PeopleListComponent)
  },
  {
    path: "api",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-VIT52RD5.js").then((m) => m.BiometricsApiComponent)
  },
  {
    path: "usage-history",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadComponent: () => import("./chunk-BOMSEPKA.js").then((m) => m.SmartEnrollUsageHistoryComponent)
  },
  {
    path: "demos",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartEnrollBiometrics" } },
    loadChildren: () => import("./chunk-RKWI7EEK.js").then((m) => m.default)
  }
];
export {
  smart_enroll_routes_default as default
};
//# sourceMappingURL=chunk-UNLG3VIK.js.map
