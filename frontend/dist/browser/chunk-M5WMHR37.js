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

// src/app/modules/smart-tools/smart-tools.routes.ts
var smart_tools_routes_default = [
  { path: "", redirectTo: "smart-reduce", pathMatch: "full" },
  {
    path: "smart-reduce",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartTools" } },
    loadComponent: () => import("./chunk-YO2JEUAS.js").then((m) => m.SmartReduceComponent)
  },
  {
    path: "whatsapp-messages",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-HG3JXQQW.js").then((m) => m.MessagesListComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools" } }
  },
  {
    path: "whatsapp-messages/new",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-ZEZ5JPCE.js").then((m) => m.MessageComposeComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools", action: "execute" } }
  },
  {
    path: "whatsapp-messages/:id",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-P7TZLI6G.js").then((m) => m.MessageDetailComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools" } }
  },
  {
    path: "sms-messages",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-HG3JXQQW.js").then((m) => m.MessagesListComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools" } }
  },
  {
    path: "sms-messages/new",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-ZEZ5JPCE.js").then((m) => m.MessageComposeComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools", action: "execute" } }
  },
  {
    path: "sms-messages/:id",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-P7TZLI6G.js").then((m) => m.MessageDetailComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools" } }
  }
];
export {
  smart_tools_routes_default as default
};
//# sourceMappingURL=chunk-M5WMHR37.js.map
