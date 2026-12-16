import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/smart-scan.routes.ts
var smart_scan_routes_default = [
  { path: "", redirectTo: "list", pathMatch: "full" },
  {
    path: "list",
    loadComponent: () => import("./chunk-JT3NQ6SX.js").then((m) => m.ScanListComponent)
  },
  {
    path: "new",
    loadComponent: () => import("./chunk-AAAIN3U6.js").then((m) => m.ScanToolComponent)
  },
  {
    path: "document-type/new",
    loadComponent: () => import("./chunk-UJZGCLMD.js").then((m) => m.DocumentTypeWizardComponent)
  },
  {
    path: "document-type/:id",
    loadComponent: () => import("./chunk-UJZGCLMD.js").then((m) => m.DocumentTypeWizardComponent)
  },
  {
    path: ":id",
    loadComponent: () => import("./chunk-RIMN5NE2.js").then((m) => m.ScanDetailComponent)
  }
];
export {
  smart_scan_routes_default as default
};
//# sourceMappingURL=chunk-WKEBYY6K.js.map
