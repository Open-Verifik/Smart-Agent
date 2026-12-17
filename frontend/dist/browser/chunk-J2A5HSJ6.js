import {
  SessionService
} from "./chunk-YMC5AB4W.js";
import {
  HttpWrapperService
} from "./chunk-67MX4CI5.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-H6CGBOPK.js";

// src/app/modules/status-check/status-check.service.ts
var StatusCheckService = class _StatusCheckService {
  constructor() {
    this.baseUrl = environment.baseUrl;
    this._httpWrapper = inject(HttpWrapperService);
    this._sessionService = inject(SessionService, { optional: true });
  }
  isSignedIn() {
    return this._sessionService ? this._sessionService.isTokenValid() : Boolean(localStorage.getItem("accessToken"));
  }
  getStatusRecord(data) {
    const path = this.isSignedIn() ? "/v2/api-status-records" : "/v2/public/api-status-records";
    return this._httpWrapper.sendRequest("get", this.baseUrl + path, data);
  }
  getIncidentsSubscriptions(data) {
    return this._httpWrapper.sendRequest("get", this.baseUrl + "/v2/incident-subscriptions", data);
  }
  postIncidentsSubscriptions(data) {
    return this._httpWrapper.sendRequest("post", this.baseUrl + "/v2/incident-subscriptions", data);
  }
  putIncidentsSubscriptions(data) {
    return this._httpWrapper.sendRequest("put", this.baseUrl + "/v2/incident-subscriptions/" + data._id, data);
  }
  deleteIncidentsSubscriptions(data) {
    return this._httpWrapper.sendRequest("delete", this.baseUrl + "/v2/incident-subscriptions/" + data._id, data);
  }
  getIncidents(data) {
    return this._httpWrapper.sendRequest("get", this.baseUrl + "/v2/incidents", data);
  }
  getIncidentLogs(data) {
    return this._httpWrapper.sendRequest("get", this.baseUrl + "/v2/incident-logs", data);
  }
  getAppFeatures(data) {
    const path = this.isSignedIn() ? "/v2/app-features" : "/v2/public/app-features";
    return this._httpWrapper.sendRequest("get", this.baseUrl + path, data);
  }
  static {
    this.\u0275fac = function StatusCheckService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StatusCheckService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StatusCheckService, factory: _StatusCheckService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatusCheckService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  StatusCheckService
};
//# sourceMappingURL=chunk-J2A5HSJ6.js.map
