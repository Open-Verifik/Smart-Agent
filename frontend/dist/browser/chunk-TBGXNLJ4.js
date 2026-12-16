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

// src/app/modules/smart-business/smart-business.routes.ts
var smart_business_routes_default = [
  { path: "", redirectTo: "projects", pathMatch: "full" },
  { path: "companies", redirectTo: "projects", pathMatch: "full" },
  {
    path: "projects",
    loadChildren: () => import("./chunk-Z7HFLQFA.js").then((m) => m.default)
  },
  {
    path: "smart-scan",
    canActivate: [staffPermissionGuard],
    data: {
      scanTarget: "business",
      scanBasePath: "/smart-business/smart-scan",
      permission: { resource: "smartBusinessProjects" }
    },
    loadChildren: () => import("./chunk-WKEBYY6K.js").then((m) => m.default)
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
    loadChildren: () => import("./chunk-3QGJRRNK.js").then((m) => m.default)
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
//# sourceMappingURL=chunk-TBGXNLJ4.js.map
