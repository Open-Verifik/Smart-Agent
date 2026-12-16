import {
  buildClientRetentionSavePayload
} from "./chunk-5GYMX3MR.js";
import {
  getBusinessUserClientId
} from "./chunk-RFTILOXP.js";
import {
  SettingsService
} from "./chunk-LWMA7QLG.js";
import {
  HttpWrapperService
} from "./chunk-VSMCVSAC.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  Injectable,
  catchError,
  forkJoin,
  map,
  of,
  setClassMetadata,
  shareReplay,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-QFOMXKRG.js";

// src/app/core/data-retention/manual-erase.util.ts
var UNSUPPORTED_RETENTION_TYPE = "unsupported_retention_type";
function isRetentionOverride(stored) {
  if (!stored || typeof stored !== "object")
    return false;
  if (typeof stored.allowManualDelete === "boolean")
    return true;
  if (stored.mode)
    return true;
  if (stored.webhookHoldHours != null)
    return true;
  return Boolean(stored.types && typeof stored.types === "object" && Object.keys(stored.types).length > 0);
}
function resolveAllowManualDeleteFlag(project, account) {
  if (!project.loaded)
    return null;
  if (isRetentionOverride(project.stored))
    return project.stored?.allowManualDelete !== false;
  if (!account.loaded)
    return null;
  if (!isRetentionOverride(account.stored))
    return true;
  return account.stored?.allowManualDelete !== false;
}
function projectIdFromRef(project) {
  if (!project)
    return null;
  if (typeof project === "string") {
    const id2 = project.trim();
    return id2 || null;
  }
  const id = project._id?.trim();
  return id || null;
}
function documentValidationFilesUrl(apiUrl, id) {
  return `${trimApiUrl(apiUrl)}/v2/document-validations/${requiredId(id, "document validation")}/files`;
}
function appRegistrationDataUrl(apiUrl, id) {
  return `${trimApiUrl(apiUrl)}/v2/app-registrations/${requiredId(id, "app registration")}/data`;
}
function manualEraseErrorKey(error) {
  const { status, code, message } = readHttpError(error);
  if (status === 403)
    return "settings.dataRetention.eraseDisabled";
  if (status === 404)
    return "settings.dataRetention.eraseNotFound";
  if (status === 409 || code === UNSUPPORTED_RETENTION_TYPE || message === UNSUPPORTED_RETENTION_TYPE) {
    return "settings.dataRetention.eraseUnsupported";
  }
  return "settings.dataRetention.eraseFailed";
}
function trimApiUrl(apiUrl) {
  return apiUrl.replace(/\/+$/, "");
}
function requiredId(id, label) {
  const trimmed = id.trim();
  if (!trimmed)
    throw new Error(`A ${label} id is required.`);
  return encodeURIComponent(trimmed);
}
function readHttpError(error) {
  if (!error || typeof error !== "object")
    return {};
  const record = error;
  const status = typeof record.status === "number" ? record.status : void 0;
  const body = record.error;
  if (typeof body === "string")
    return { status, message: body };
  if (body && typeof body === "object") {
    const nested = body;
    return {
      status,
      code: typeof nested.code === "string" ? nested.code : void 0,
      message: typeof nested.message === "string" ? nested.message : void 0
    };
  }
  return {
    status,
    code: typeof record.code === "string" ? record.code : void 0,
    message: typeof record.message === "string" ? record.message : void 0
  };
}

// src/app/core/data-retention/data-retention.service.ts
var DataRetentionService = class _DataRetentionService {
  constructor(_http, _settings) {
    this._http = _http;
    this._settings = _settings;
    this.apiUrl = environment.apiUrl;
    this.accountLookup$ = null;
    this.projectLookups = /* @__PURE__ */ new Map();
  }
  /**
   * Persists the account retention policy.
   * @param clientId - Business client id.
   * @param policy - Policy limited to enforced types.
   * @returns The client-settings response from the API.
   * @throws Error when `clientId` is empty, before any request is sent.
   */
  saveClientRetention(clientId, policy) {
    let body;
    try {
      body = buildClientRetentionSavePayload(clientId, policy);
    } catch (error) {
      return throwError(() => error);
    }
    return this._http.sendRequest("post", `${this.apiUrl}/v2/client-settings`, body).pipe(tap(() => {
      this.accountLookup$ = null;
    }), catchError((error) => throwError(() => error)));
  }
  /**
   * Whether manual erase is allowed for a record.
   * A saved project `dataRetention` block wins. Otherwise the account setting is used.
   * The account lookup and each project lookup are cached, so opening another
   * scan or enrollee does not fetch settings again.
   *
   * Pass `projectRetentionLoaded` when the view already has the project document.
   * Returns null when the deciding level could not be loaded. The button stays
   * available in that case, and a 403 uses the same "turned off" message.
   * @param options.projectId - Project to read when the view does not already have it.
   * @param options.projectRetention - `Project.dataRetention` already on screen.
   * @param options.projectRetentionLoaded - True when `projectRetention` is authoritative, including null.
   */
  resolveAllowManualDelete(options) {
    const projectId = options.projectId?.trim() || null;
    const project$ = options.projectRetentionLoaded ? of({ loaded: true, stored: options.projectRetention ?? null }) : projectId ? this.projectRetention(projectId) : of({ loaded: true, stored: null });
    return forkJoin({ project: project$, account: this.accountRetention() }).pipe(map(({ project, account }) => resolveAllowManualDeleteFlag(project, account)));
  }
  /**
   * Drops one cached project override. Call this after that project's retention save
   * so the next scan detail reads the new flag.
   * @param projectId - Project that was just saved.
   */
  forgetProjectRetention(projectId) {
    const id = projectId.trim();
    if (id)
      this.projectLookups.delete(id);
  }
  /**
   * Erases stored images for one document scan.
   * `DELETE /v2/document-validations/:id/files`. The validation record stays.
   * The server returns 403 when manual erase is off for the account or project.
   * @param id - Document validation id.
   * @returns The API response. Callers should reload the scan afterward.
   * @throws Error when `id` is blank, before any request is sent.
   */
  eraseDocumentValidationFiles(id) {
    let url;
    try {
      url = documentValidationFilesUrl(this.apiUrl, id);
    } catch (error) {
      return throwError(() => error);
    }
    return this._http.sendRequest("delete", url).pipe(catchError((error) => throwError(() => error)));
  }
  /**
   * Erases stored data for one enrollee.
   * `DELETE /v2/app-registrations/:id/data`. The registration record stays.
   * The server returns 403 when manual erase is off for the account or project.
   * @param id - App registration id.
   * @returns The API response. Callers should reload the enrollee afterward.
   * @throws Error when `id` is blank, before any request is sent.
   */
  eraseAppRegistrationData(id) {
    let url;
    try {
      url = appRegistrationDataUrl(this.apiUrl, id);
    } catch (error) {
      return throwError(() => error);
    }
    return this._http.sendRequest("delete", url).pipe(catchError((error) => throwError(() => error)));
  }
  accountRetention() {
    if (!this.accountLookup$) {
      const clientId = getBusinessUserClientId();
      if (!clientId) {
        this.accountLookup$ = of({ loaded: false });
      } else {
        this.accountLookup$ = this._settings.getBillingConfig(clientId).pipe(map((res) => ({
          loaded: true,
          stored: res?.data?.data ?? null
        })), catchError(() => of({ loaded: false })), shareReplay({ bufferSize: 1, refCount: false }));
      }
    }
    return this.accountLookup$;
  }
  /**
   * Reads `Project.dataRetention` without a product-type filter, so a SmartEnroll
   * or Human Auth project both resolve. Cached by id.
   */
  projectRetention(projectId) {
    const cached = this.projectLookups.get(projectId);
    if (cached)
      return cached;
    const request$ = this._http.sendRequest("get", `${this.apiUrl}/v2/projects/${encodeURIComponent(projectId)}`, {
      select: "dataRetention"
    }).pipe(map((res) => readProjectRetention(res)), catchError(() => of({ loaded: false })), shareReplay({ bufferSize: 1, refCount: false }));
    this.projectLookups.set(projectId, request$);
    return request$;
  }
  static {
    this.\u0275fac = function DataRetentionService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataRetentionService)(\u0275\u0275inject(HttpWrapperService), \u0275\u0275inject(SettingsService));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DataRetentionService, factory: _DataRetentionService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataRetentionService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpWrapperService }, { type: SettingsService }], null);
})();
function readProjectRetention(res) {
  const root = res;
  const data = root && typeof root === "object" && "data" in root ? root.data : null;
  if (!data || typeof data !== "object")
    return { loaded: false };
  const record = data;
  return { loaded: true, stored: record.dataRetention ?? null };
}

export {
  projectIdFromRef,
  manualEraseErrorKey,
  DataRetentionService
};
//# sourceMappingURL=chunk-SDMRBYSZ.js.map
