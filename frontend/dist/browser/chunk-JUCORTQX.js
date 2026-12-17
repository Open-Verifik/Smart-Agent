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

// src/app/modules/smart-business/smart-business.routes.ts
var smart_business_routes_default = [
  { path: "", redirectTo: "projects", pathMatch: "full" },
  { path: "companies", redirectTo: "projects", pathMatch: "full" },
  {
    path: "projects",
    loadChildren: () => import("./chunk-TKUAOEXL.js").then((m) => m.default)
  },
  {
    path: "smart-scan",
    canActivate: [staffPermissionGuard],
    data: {
      scanTarget: "business",
      scanBasePath: "/smart-business/smart-scan",
      permission: { resource: "smartBusinessProjects" }
    },
    loadChildren: () => import("./chunk-FOA24T6L.js").then((m) => m.default)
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
    loadChildren: () => import("./chunk-VTBOXV4P.js").then((m) => m.default)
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
//# sourceMappingURL=chunk-JUCORTQX.js.map
