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
        loadComponent: () => import("./chunk-GCUS33XA.js").then((m) => m.SmartLinkProjectListComponent)
      },
      {
        path: "new/setup/:step",
        loadComponent: () => import("./chunk-LGJA2PHD.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: "new/setup",
        loadComponent: () => import("./chunk-LGJA2PHD.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/setup/:step",
        loadComponent: () => import("./chunk-LGJA2PHD.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/setup",
        loadComponent: () => import("./chunk-LGJA2PHD.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/sessions/:sessionId",
        loadComponent: () => import("./chunk-7AHTTCUJ.js").then((m) => m.SmartLinkSessionDetailComponent)
      },
      {
        path: ":projectId/sessions",
        loadComponent: () => import("./chunk-6FGDT5CV.js").then((m) => m.SmartLinkSessionsComponent)
      },
      {
        path: ":projectId",
        loadComponent: () => import("./chunk-BN3GIUCA.js").then((m) => m.SmartLinkProjectDetailComponent)
      }
    ]
  }
];
export {
  smart_links_routes_default as default
};
//# sourceMappingURL=chunk-E4CPXO3F.js.map
