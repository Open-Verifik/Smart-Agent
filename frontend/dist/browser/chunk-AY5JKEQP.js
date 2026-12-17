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
    loadComponent: () => import("./chunk-OKSWHQDP.js").then((m) => m.StatusCheckComponent)
  },
  {
    path: "incidents",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-V453FRES.js").then((m) => m.IncidentsComponent)
  },
  {
    path: "incidents/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorStatus" } },
    loadComponent: () => import("./chunk-AWATEWFY.js").then((m) => m.IncidentDetailComponent)
  },
  {
    path: "webhooks",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-WQ6KDY72.js").then((m) => m.WebhooksListComponent)
  },
  {
    path: "webhooks/:id",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartMonitorWebhooks" } },
    loadComponent: () => import("./chunk-CZ7B573Z.js").then((m) => m.WebhookDetailComponent)
  }
];
export {
  smart_monitor_routes_default as default
};
//# sourceMappingURL=chunk-AY5JKEQP.js.map
