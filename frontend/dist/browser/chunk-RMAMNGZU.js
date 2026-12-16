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
        loadComponent: () => import("./chunk-H22DAFPU.js").then((m) => m.SmartLinkProjectListComponent)
      },
      {
        path: "new/setup/:step",
        loadComponent: () => import("./chunk-W76F7ERF.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: "new/setup",
        loadComponent: () => import("./chunk-W76F7ERF.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/setup/:step",
        loadComponent: () => import("./chunk-W76F7ERF.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/setup",
        loadComponent: () => import("./chunk-W76F7ERF.js").then((m) => m.SmartLinkSetupComponent)
      },
      {
        path: ":projectId/sessions/:sessionId",
        loadComponent: () => import("./chunk-2MUXXTOA.js").then((m) => m.SmartLinkSessionDetailComponent)
      },
      {
        path: ":projectId/sessions",
        loadComponent: () => import("./chunk-UMNXR637.js").then((m) => m.SmartLinkSessionsComponent)
      },
      {
        path: ":projectId",
        loadComponent: () => import("./chunk-3D2EKY27.js").then((m) => m.SmartLinkProjectDetailComponent)
      }
    ]
  }
];
export {
  smart_links_routes_default as default
};
//# sourceMappingURL=chunk-RMAMNGZU.js.map
