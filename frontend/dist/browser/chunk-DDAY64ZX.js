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
    loadComponent: () => import("./chunk-HSSWOVD3.js").then((m) => m.StatusCheckComponent)
  },
  {
    path: "incidents",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-WN3MLTM4.js").then((m) => m.IncidentsComponent)
  },
  {
    path: "incidents/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-RTPTGCVR.js").then((m) => m.IncidentDetailComponent)
  },
  {
    path: "webhooks",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-6GEFFQP3.js").then((m) => m.WebhooksListComponent)
  },
  {
    path: "webhooks/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-ZNOW3SSS.js").then((m) => m.WebhookDetailComponent)
  }
];
export {
  smart_monitor_routes_default as default
};
//# sourceMappingURL=chunk-DDAY64ZX.js.map
