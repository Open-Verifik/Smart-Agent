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

// src/app/modules/smart-tools/smart-tools.routes.ts
var smart_tools_routes_default = [
  { path: "", redirectTo: "smart-reduce", pathMatch: "full" },
  {
    path: "smart-reduce",
    canActivate: [staffPermissionGuard],
    data: { permission: { resource: "smartTools" } },
    loadComponent: () => import("./chunk-CB5JXBAP.js").then((m) => m.SmartReduceComponent)
  },
  {
    path: "whatsapp-messages",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-J4NYDK63.js").then((m) => m.MessagesListComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools" } }
  },
  {
    path: "whatsapp-messages/new",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-YP6SIFV7.js").then((m) => m.MessageComposeComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools", action: "execute" } }
  },
  {
    path: "whatsapp-messages/:id",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-X5JFW5GP.js").then((m) => m.MessageDetailComponent),
    data: { phoneGateway: "whatsapp", permission: { resource: "smartTools" } }
  },
  {
    path: "sms-messages",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-J4NYDK63.js").then((m) => m.MessagesListComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools" } }
  },
  {
    path: "sms-messages/new",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-YP6SIFV7.js").then((m) => m.MessageComposeComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools", action: "execute" } }
  },
  {
    path: "sms-messages/:id",
    canActivate: [staffPermissionGuard],
    loadComponent: () => import("./chunk-X5JFW5GP.js").then((m) => m.MessageDetailComponent),
    data: { phoneGateway: "sms", permission: { resource: "smartTools" } }
  }
];
export {
  smart_tools_routes_default as default
};
//# sourceMappingURL=chunk-6HTA2IRS.js.map
