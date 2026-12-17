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
    loadComponent: () => import("./chunk-6Y7LQKUU.js").then((m) => m.StatusCheckComponent)
  },
  {
    path: "incidents",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-URFFK5JH.js").then((m) => m.IncidentsComponent)
  },
  {
    path: "incidents/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-E3KNSEKK.js").then((m) => m.IncidentDetailComponent)
  },
  {
    path: "webhooks",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-HLOHXPOE.js").then((m) => m.WebhooksListComponent)
  },
  {
    path: "webhooks/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-C4VTTPZE.js").then((m) => m.WebhookDetailComponent)
  }
];
export {
  smart_monitor_routes_default as default
};
//# sourceMappingURL=chunk-YAXLYRAS.js.map
