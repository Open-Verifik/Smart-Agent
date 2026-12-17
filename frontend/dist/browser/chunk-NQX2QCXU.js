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

// src/app/modules/smart-tools/smart-tools.routes.ts
var smart_tools_routes_default = [
  { path: "", redirectTo: "smart-reduce", pathMatch: "full" },
  {
    path: "smart-reduce",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartTools" } },
    loadComponent: () => import("./chunk-BTBWPSL2.js").then((m) => m.SmartReduceComponent)
  },
  {
    path: "whatsapp-messages",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-IMPXWKMZ.js").then((m) => m.MessagesListComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools" } }
  },
  {
    path: "whatsapp-messages/new",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-6SPLNPGE.js").then((m) => m.MessageComposeComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools", action: "execute" } }
  },
  {
    path: "whatsapp-messages/:id",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-C6I7YHMK.js").then((m) => m.MessageDetailComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools" } }
  },
  {
    path: "sms-messages",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-IMPXWKMZ.js").then((m) => m.MessagesListComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools" } }
  },
  {
    path: "sms-messages/new",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-6SPLNPGE.js").then((m) => m.MessageComposeComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools", action: "execute" } }
  },
  {
    path: "sms-messages/:id",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-C6I7YHMK.js").then((m) => m.MessageDetailComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools" } }
  }
];
export {
  smart_tools_routes_default as default
};
//# sourceMappingURL=chunk-NQX2QCXU.js.map
