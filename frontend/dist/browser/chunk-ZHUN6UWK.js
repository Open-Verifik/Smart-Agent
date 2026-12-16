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

// src/app/modules/smart-monitor/smart-monitor.routes.ts
var smart_monitor_routes_default = [
  {
    path: "",
    redirectTo: "status-check",
    pathMatch: "full"
  },
  {
    path: "status-check",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-K7I7K2ZZ.js").then((m) => m.StatusCheckComponent)
  },
  {
    path: "incidents",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-3KGH5DR7.js").then((m) => m.IncidentsComponent)
  },
  {
    path: "incidents/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-EUR7D4TI.js").then((m) => m.IncidentDetailComponent)
  },
  {
    path: "webhooks",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-37WQUX5C.js").then((m) => m.WebhooksListComponent)
  },
  {
    path: "webhooks/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-OASIU3F7.js").then((m) => m.WebhookDetailComponent)
  }
];
export {
  smart_monitor_routes_default as default
};
//# sourceMappingURL=chunk-ZHUN6UWK.js.map
