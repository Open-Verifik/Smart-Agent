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

// src/app/modules/smart-business/smart-business.routes.ts
var smart_business_routes_default = [
  { path: "", redirectTo: "projects", pathMatch: "full" },
  { path: "companies", redirectTo: "projects", pathMatch: "full" },
  {
    path: "projects",
    loadChildren: () => import("./chunk-HCV6RXAT.js").then((m) => m.default)
  },
  {
    path: "smart-scan",
    canActivate: [staffPermissionGuard],
    data: {
      scanTarget: "business",
      scanBasePath: "/smart-business/smart-scan",
      permission: { resource: "smartBusinessProjects" }
    },
    loadChildren: () => import("./chunk-NG3FJ2EO.js").then((m) => m.default)
  },
  {
    path: "document-templates",
    canActivate: [staffPermissionGuard],
    data: {
      scanTarget: "business",
      basePath: "/smart-business/document-templates",
      scanBasePath: "/smart-business/smart-scan",
      permission: { resource: "smartBusinessProjects" }
    },
    loadChildren: () => import("./chunk-LKQVX6QL.js").then((m) => m.default)
  },
  {
    path: "plans",
    redirectTo: "/subscription-plans",
    pathMatch: "full"
  }
];
export {
  smart_business_routes_default as default
};
//# sourceMappingURL=chunk-RANGTLEB.js.map
