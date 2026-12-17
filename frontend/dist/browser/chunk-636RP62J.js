import {
  LEGACY_DEMO_REDIRECTS
} from "./chunk-ZLR5RISK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/demos/demos.routes.ts
var demoRoutes = [
  { path: "", loadComponent: () => import("./chunk-6QOWPWDF.js").then((m) => m.DemosHubComponent) },
  {
    path: "create-collection",
    loadComponent: () => import("./chunk-XXYCG6TA.js").then((m) => m.CreateCollectionDemoComponent)
  },
  {
    path: "create-person",
    loadComponent: () => import("./chunk-SVKG3FSC.js").then((m) => m.CreatePersonDemoComponent)
  },
  {
    path: "create-person-with-liveness",
    loadComponent: () => import("./chunk-PNCZSMQ2.js").then((m) => m.CreatePersonWithLivenessDemoComponent)
  },
  {
    path: "update-person",
    loadComponent: () => import("./chunk-FBSON6MZ.js").then((m) => m.UpdatePersonDemoComponent)
  },
  {
    path: "delete-person",
    loadComponent: () => import("./chunk-RVXM2JWF.js").then((m) => m.DeletePersonDemoComponent)
  },
  {
    path: "search-person",
    loadComponent: () => import("./chunk-ATQB7MUI.js").then((m) => m.SearchPersonDemoComponent)
  },
  {
    path: "search-live-person",
    loadComponent: () => import("./chunk-OJDISQIV.js").then((m) => m.SearchLivePersonDemoComponent)
  },
  {
    path: "search-active-user",
    loadComponent: () => import("./chunk-5U34XCWD.js").then((m) => m.SearchActiveUserDemoComponent)
  },
  {
    path: "detect-face",
    loadComponent: () => import("./chunk-RG27WBNX.js").then((m) => m.DetectFaceDemoComponent)
  },
  {
    path: "search-crops",
    loadComponent: () => import("./chunk-CI4AZYA7.js").then((m) => m.SearchCropsDemoComponent)
  },
  {
    path: "face-comparison",
    loadComponent: () => import("./chunk-LK3GIOBD.js").then((m) => m.FaceComparisonDemoComponent)
  },
  {
    path: "face-comparison-liveness",
    loadComponent: () => import("./chunk-U4453W4G.js").then((m) => m.FaceComparisonLivenessDemoComponent)
  },
  {
    path: "verify-face",
    loadComponent: () => import("./chunk-3O44OZZZ.js").then((m) => m.VerifyFaceDemoComponent)
  },
  {
    path: "liveness",
    loadComponent: () => import("./chunk-EUDMXH74.js").then((m) => m.LivenessDemoComponent)
  },
  {
    path: "humanid-create",
    loadComponent: () => import("./chunk-7QSET4A7.js").then((m) => m.HumanidCreateDemoComponent)
  },
  {
    path: "humanid-create-qr",
    loadComponent: () => import("./chunk-YEWDFY4V.js").then((m) => m.HumanidCreateQrDemoComponent)
  },
  {
    path: "humanid-decrypt",
    loadComponent: () => import("./chunk-6WRQ5ACB.js").then((m) => m.HumanidDecryptDemoComponent)
  },
  {
    path: "humanid-preview",
    loadComponent: () => import("./chunk-AFAYKA77.js").then((m) => m.HumanidPreviewDemoComponent)
  },
  ...Object.entries(LEGACY_DEMO_REDIRECTS).map(([legacy, canonical]) => ({
    path: legacy,
    redirectTo: canonical,
    pathMatch: "full"
  }))
];
var demos_routes_default = demoRoutes;
export {
  demos_routes_default as default
};
//# sourceMappingURL=chunk-636RP62J.js.map
