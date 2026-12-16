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

// src/app/modules/smart-links/smart-links.routes.ts
var smart_links_routes_default = [
  { path: "", redirectTo: "projects", pathMatch: "full" },
  {
    path: "projects",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartLinks", action: "read" } },
    children: [
      {
        path: "",
        loadComponent: () => import("./chunk-CNV5GXKL.js").then((m) => m.SmartLinkProjectListComponent)
      },
      {
        path: "new/setup/:step",
        loadComponent: () => import("./chunk-WCAADLTT.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: "new/setup",
        loadComponent: () => import("./chunk-WCAADLTT.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/setup/:step",
        loadComponent: () => import("./chunk-WCAADLTT.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/setup",
        loadComponent: () => import("./chunk-WCAADLTT.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/sessions/:sessionId",
        loadComponent: () => import("./chunk-LZVNVY6Z.js").then((m) => m.SmartLinkSessionDetailComponent)
      },
      {
        path: ":projectId/sessions",
        loadComponent: () => import("./chunk-43E7L76K.js").then((m) => m.SmartLinkSessionsComponent)
      },
      {
        path: ":projectId",
        loadComponent: () => import("./chunk-TML5Q2J3.js").then((m) => m.SmartLinkProjectDetailComponent)
      }
    ]
  }
];
export {
  smart_links_routes_default as default
};
//# sourceMappingURL=chunk-RTZUWATO.js.map
