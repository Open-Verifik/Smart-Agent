import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  HttpClient,
  Injectable,
  Observable,
  catchError,
  firstValueFrom,
  inject,
  setClassMetadata,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/core/services/attachment.service.ts
function isBackendDownloadUrl(url, apiUrl) {
  try {
    const backend = new URL(apiUrl);
    return new URL(url, backend).origin === backend.origin;
  } catch {
    return false;
  }
}
var AttachmentService = class _AttachmentService {
  constructor() {
    this._http = inject(HttpClient);
  }
  get apiUrl() {
    return environment.apiUrl;
  }
  get authHeaders() {
    const token = localStorage.getItem("accessToken");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  /**
   * Upload a file to the backend; returns the persisted attachment record.
   *
   * The file is read as a base64 data URI and posted to
   * `POST /v2/attachments`. Use {@link deleteAttachment} to clean up later.
   */
  uploadAttachment(file, opts = { source: "project" }) {
    return new Observable((observer) => {
      const reader = new FileReader();
      reader.onload = () => {
        const body = {
          file: reader.result,
          name: file.name,
          size: file.size,
          type: file.type,
          source: opts.source,
          expirationDays: opts.expirationDays,
          metadata: __spreadValues({ status: "active", uploadedAt: (/* @__PURE__ */ new Date()).toISOString() }, opts.metadata || {})
        };
        this._http.post(`${this.apiUrl}/v2/attachments`, body, { headers: this.authHeaders }).pipe(catchError((err) => throwError(() => err))).subscribe({
          next: (res) => observer.next(res),
          error: (err) => observer.error(err),
          complete: () => observer.complete()
        });
      };
      reader.onerror = () => observer.error(new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });
  }
  /** Best-effort delete (the backend cleans up expired attachments anyway). */
  deleteAttachment(id) {
    if (!id)
      return new Observable((o) => (o.next(null), o.complete()));
    return this._http.delete(`${this.apiUrl}/v2/attachments/${id}`, { headers: this.authHeaders }).pipe(catchError((err) => throwError(() => err)));
  }
  /** Request a fresh 15-minute signed download URL for a private attachment. */
  refreshAttachmentUrl(id) {
    return this._http.post(`${this.apiUrl}/v2/attachments/${id}/refresh-url`, {}, { headers: this.authHeaders }).pipe(catchError((err) => throwError(() => err)));
  }
  /** Resolve relative backend signed paths (`/v2/attachments/signed/...`) against `environment.apiUrl`. */
  resolveDownloadUrl(rawUrl) {
    const value = String(rawUrl || "").trim();
    if (!value)
      return "";
    if (/^https?:\/\//i.test(value))
      return value;
    const base = this.apiUrl.replace(/\/+$/, "");
    return `${base}${value.startsWith("/") ? "" : "/"}${value}`;
  }
  /**
   * Download an attachment via its signed expiring URL.
   * If the token has expired (HTTP 410) or been rejected (403), refreshes the signed link
   * via `POST /v2/attachments/:id/refresh-url` and retries once automatically.
   */
  downloadAttachmentFromUrl(attachment) {
    return __async(this, null, function* () {
      const initialTarget = this.resolveDownloadUrl(attachment?.signedUrl || attachment?.url);
      if (!initialTarget && !attachment?._id) {
        throw new Error("Attachment URL is missing");
      }
      const fetchFile = (url) => __async(this, null, function* () {
        const isBackendTarget = isBackendDownloadUrl(url, this.apiUrl);
        return fetch(url, {
          credentials: "omit",
          headers: isBackendTarget ? this.authHeaders : void 0
        });
      });
      let targetUrl = initialTarget;
      let response = targetUrl ? yield fetchFile(targetUrl) : null;
      if ((!response || response.status === 410 || response.status === 403) && attachment?._id) {
        const refreshed = yield firstValueFrom(this.refreshAttachmentUrl(attachment._id));
        const nextUrl = this.resolveDownloadUrl(refreshed?.data?.signedUrl || refreshed?.data?.url);
        if (!nextUrl) {
          throw new Error("Failed to refresh attachment download link");
        }
        attachment.url = refreshed.data.url;
        attachment.signedUrl = refreshed.data.signedUrl;
        attachment.expiresAt = refreshed.data.expiresAt;
        targetUrl = nextUrl;
        response = yield fetchFile(targetUrl);
      }
      if (!response || !response.ok) {
        throw new Error(`HTTP ${response?.status ?? "ERR"}`);
      }
      const blob = yield response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = attachment.name?.trim() || "attachment";
      anchor.rel = "noopener noreferrer";
      anchor.click();
      URL.revokeObjectURL(objectUrl);
    });
  }
  static {
    this.\u0275fac = function AttachmentService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttachmentService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AttachmentService, factory: _AttachmentService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttachmentService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AttachmentService
};
//# sourceMappingURL=chunk-ORV4REKF.js.map
