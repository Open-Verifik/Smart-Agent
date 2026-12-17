import {
  Router
} from "./chunk-7WWERYGF.js";
import {
  MatDialog
} from "./chunk-72TCHCHO.js";
import {
  BehaviorSubject,
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-H6CGBOPK.js";

// src/app/core/auth/auth.utils.ts
var AuthUtils = class {
  static {
    this.ACCESS_TOKEN_EXPIRES_AT_KEY = "accessTokenExpiresAt";
  }
  /**
   * Parsed JWT payload, or null if the string is not a decodable JWT.
   */
  static getJwtPayload(token) {
    if (!token || token.trim() === "" || token.split(".").length !== 3) {
      return null;
    }
    try {
      return this._decodeToken(token);
    } catch {
      return null;
    }
  }
  /**
   * Expiration from the Verifik expiresAt claim, then the standard exp claim.
   */
  static getTokenExpirationDate(token) {
    if (!token || token.trim() === "" || token.split(".").length !== 3) {
      return null;
    }
    try {
      return this._getTokenExpirationDate(token);
    } catch {
      return null;
    }
  }
  /**
   * Writes the session JWT and the expiry date beside it.
   */
  static storeAccessToken(token) {
    localStorage.setItem("accessToken", token);
    const expiresAt = this.getTokenExpirationDate(token);
    if (!expiresAt) {
      localStorage.removeItem(this.ACCESS_TOKEN_EXPIRES_AT_KEY);
      return;
    }
    localStorage.setItem(this.ACCESS_TOKEN_EXPIRES_AT_KEY, expiresAt.toISOString());
  }
  /**
   * True when the stored expiry date is still ahead of now.
   * A token with no readable date is kept, so a refresh does not replace it.
   */
  static accessTokenStillValid(token) {
    const expiresAt = this.getTokenExpirationDate(token);
    if (!expiresAt)
      return true;
    return expiresAt.getTime() > Date.now();
  }
  /**
   * Is token expired?
   *
   * @param token
   * @param offsetSeconds
   */
  static isTokenExpired(token, offsetSeconds) {
    if (!token || token === "" || token.trim() === "") {
      return true;
    }
    if (token.split(".").length !== 3) {
      return true;
    }
    let date = null;
    try {
      date = this._getTokenExpirationDate(token);
    } catch (error) {
      console.warn("Failed to decode token:", error);
      return true;
    }
    offsetSeconds = offsetSeconds || 0;
    if (date === null) {
      return false;
    }
    return !(date.valueOf() > (/* @__PURE__ */ new Date()).valueOf() + offsetSeconds * 1e3);
  }
  // -----------------------------------------------------------------------------------------------------
  // @ Private methods
  // -----------------------------------------------------------------------------------------------------
  /**
   * Base64 decoder
   * Credits: https://github.com/atk
   *
   * @param str
   * @private
   */
  static _b64decode(str) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    let output = "";
    str = String(str).replace(/=+$/, "");
    if (str.length % 4 === 1) {
      throw new Error("'atob' failed: The string to be decoded is not correctly encoded.");
    }
    for (
      let bc = 0, bs, buffer, idx = 0;
      // get next character
      buffer = str.charAt(idx++);
      // character found in table? initialize bit storage and add its ascii value;
      ~buffer && (bs = bc % 4 ? bs * 64 + buffer : buffer, // and if not first of each 4 characters,
      // convert the first 8 bits to one ascii character
      bc++ % 4) ? output += String.fromCharCode(255 & bs >> (-2 * bc & 6)) : 0
    ) {
      buffer = chars.indexOf(buffer);
    }
    return output;
  }
  /**
   * Base64 unicode decoder
   *
   * @param str
   * @private
   */
  static _b64DecodeUnicode(str) {
    return decodeURIComponent(Array.prototype.map.call(this._b64decode(str), (c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join(""));
  }
  /**
   * URL Base 64 decoder
   *
   * @param str
   * @private
   */
  static _urlBase64Decode(str) {
    let output = str.replace(/-/g, "+").replace(/_/g, "/");
    switch (output.length % 4) {
      case 0: {
        break;
      }
      case 2: {
        output += "==";
        break;
      }
      case 3: {
        output += "=";
        break;
      }
      default: {
        throw Error("Illegal base64url string!");
      }
    }
    return this._b64DecodeUnicode(output);
  }
  /**
   * Decode token
   *
   * @param token
   * @private
   */
  static _decodeToken(token) {
    if (!token) {
      return null;
    }
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new Error("The inspected token doesn't appear to be a JWT. Check to make sure it has three parts and see https://jwt.io for more.");
    }
    const decoded = this._urlBase64Decode(parts[1]);
    if (!decoded) {
      throw new Error("Cannot decode the token.");
    }
    return JSON.parse(decoded);
  }
  /**
   * Get token expiration date
   *
   * @param token
   * @private
   */
  static _getTokenExpirationDate(token) {
    const decodedToken = this._decodeToken(token);
    const rawExpiration = decodedToken?.expiresAt ?? decodedToken?.exp;
    if (rawExpiration === void 0 || rawExpiration === null || rawExpiration === "") {
      return null;
    }
    const expiration = Number(rawExpiration);
    if (!Number.isFinite(expiration) || expiration <= 0) {
      return null;
    }
    const milliseconds = expiration > 1e12 ? expiration : expiration * 1e3;
    const date = new Date(milliseconds);
    return Number.isNaN(date.getTime()) ? null : date;
  }
};

// src/app/core/services/session.service.ts
var SessionService = class _SessionService {
  constructor() {
    this._router = inject(Router);
    this._matDialog = inject(MatDialog);
    this._isLoggingOut = false;
    this._reloadCount = 0;
    this._lastReloadTime = 0;
    this.MAX_RELOADS_PER_MINUTE = 3;
    this.RELOAD_WINDOW_MS = 6e4;
    this._sessionExpired$ = new BehaviorSubject(false);
    this.sessionExpired$ = this._sessionExpired$.asObservable();
    this.RELOAD_TRACKING_KEY = "session_reload_tracking";
    this.AUTH_MODAL_ID = "verifik-auth-modal";
    this._authModalPending = false;
    this._authCacheCleaners = [];
    this._loadReloadTracking();
  }
  /**
   * Check if the current access token is valid (exists and not expired)
   */
  isTokenValid() {
    const token = localStorage.getItem("accessToken");
    if (!token || token.trim() === "") {
      return false;
    }
    if (AuthUtils.isTokenExpired(token) || this._storedExpiryHasPassed()) {
      console.warn("[SessionService] Token check failed: Token appears expired");
      return false;
    }
    return true;
  }
  /**
   * Check if user has any valid authentication (Web2 or Web3)
   */
  hasValidAuthentication() {
    if (this.isTokenValid()) {
      return true;
    }
    const walletAddress = localStorage.getItem("x402_agent_address");
    const walletType = localStorage.getItem("x402_wallet_type");
    const hasEncryptedWallet = !!localStorage.getItem("x402_agent_pk_encrypted");
    const hasPlainPk = !!localStorage.getItem("x402_agent_pk");
    if (walletAddress && (walletType === "metamask" || hasEncryptedWallet || hasPlainPk)) {
      return true;
    }
    return false;
  }
  /**
   * Handle session expiration
   * Called when a 401/403 is received or token is detected as expired
   *
   * @param options Configuration options
   * @param options.clearWeb2Only Only clear Web2 credentials (preserve wallet)
   * @param options.silent Don't navigate, just cleanup
   * @param options.showModal Show auth modal instead of redirecting
   * @param options.redirectToSignIn Navigate home and open the sign-in dialog
   */
  handleSessionExpired(options = {}) {
    if (this._isLoggingOut) {
      console.warn("[SessionService] Already handling session expiration, skipping...");
      return;
    }
    this._isLoggingOut = true;
    console.log("[SessionService] Handling session expiration", options);
    this._clearWeb2Credentials();
    if (!options.clearWeb2Only) {
      this._clearWeb3Credentials();
    }
    this._runAuthCacheCleaners();
    this._sessionExpired$.next(true);
    this._matDialog.closeAll();
    setTimeout(() => {
      this._isLoggingOut = false;
    }, 1e3);
    if (options.showModal) {
      this.openAuthModal();
    }
    if (options.redirectToSignIn) {
      void this._router.navigate(["/"]);
      return;
    }
    if (options.showModal) {
      return;
    }
    if (!options.silent) {
      void this._router.navigate(["/"]);
    }
  }
  /**
   * Drops a revoked Web2 session and opens sign-in.
   * Does not reload and does not request a replacement token.
   */
  handleRevokedSession() {
    this.handleSessionExpired({
      clearWeb2Only: true,
      showModal: true,
      redirectToSignIn: true
    });
  }
  /**
   * Registers in-memory auth cleanup (session user, cached role, account snapshot).
   * Called when the Web2 session is cleared.
   */
  registerAuthCacheCleaner(cleaner) {
    this._authCacheCleaners.push(cleaner);
  }
  /**
   * Opens the existing sign-in / create-account dialog.
   * No-ops when that dialog is already open or about to open.
   */
  openAuthModal() {
    if (this._authModalPending || this._matDialog.getDialogById(this.AUTH_MODAL_ID)) {
      return;
    }
    this._authModalPending = true;
    void import("./chunk-BCQKPTIC.js").then(({ AuthModalComponent }) => {
      if (this._matDialog.getDialogById(this.AUTH_MODAL_ID)) {
        this._authModalPending = false;
        return;
      }
      const dialogRef = this._matDialog.open(AuthModalComponent, {
        id: this.AUTH_MODAL_ID,
        panelClass: "auth-modal-dialog",
        width: "400px",
        maxWidth: "100vw"
      });
      dialogRef.afterClosed().subscribe(() => {
        this._authModalPending = false;
      });
    }).catch(() => {
      this._authModalPending = false;
    });
  }
  _runAuthCacheCleaners() {
    for (const cleaner of this._authCacheCleaners) {
      try {
        cleaner();
      } catch (error) {
        console.warn("[SessionService] Auth cache cleanup failed", error);
      }
    }
  }
  /**
   * Clear all Web2-related credentials from localStorage
   */
  _clearWeb2Credentials() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem(AuthUtils.ACCESS_TOKEN_EXPIRES_AT_KEY);
    localStorage.removeItem("verifik_account");
    localStorage.removeItem("user");
    localStorage.removeItem("currentConversationId");
  }
  /**
   * Clear all Web3-related credentials from localStorage
   */
  _clearWeb3Credentials() {
    localStorage.removeItem("x402_agent_address");
    localStorage.removeItem("x402_agent_pk");
    localStorage.removeItem("x402_agent_pk_encrypted");
    localStorage.removeItem("x402_wallet_type");
    localStorage.removeItem("x402_encryption_method");
    localStorage.removeItem("x402_encryption_salt");
    localStorage.removeItem("x402_credential_id");
    localStorage.removeItem("lastWalletAddress");
  }
  /**
   * Clear all session data (both Web2 and Web3)
   */
  clearAllSessionData() {
    this._clearWeb2Credentials();
    this._clearWeb3Credentials();
    localStorage.removeItem(this.RELOAD_TRACKING_KEY);
  }
  /**
   * Safe reload with loop prevention
   * Tracks reloads and prevents infinite loops
   *
   * @returns true if reload was allowed, false if blocked due to loop detection
   */
  safeReload() {
    const now = Date.now();
    if (now - this._lastReloadTime < this.RELOAD_WINDOW_MS) {
      this._reloadCount++;
    } else {
      this._reloadCount = 1;
    }
    this._lastReloadTime = now;
    this._saveReloadTracking();
    if (this._reloadCount > this.MAX_RELOADS_PER_MINUTE) {
      console.error("[SessionService] Reload loop detected! Stopping reload and clearing session.");
      this.clearAllSessionData();
      this._router.navigate(["/"]);
      return false;
    }
    location.reload();
    return true;
  }
  /**
   * Load reload tracking from localStorage
   */
  _loadReloadTracking() {
    try {
      const tracking = localStorage.getItem(this.RELOAD_TRACKING_KEY);
      if (tracking) {
        const data = JSON.parse(tracking);
        const now = Date.now();
        if (now - data.lastReloadTime < this.RELOAD_WINDOW_MS) {
          this._reloadCount = data.reloadCount;
          this._lastReloadTime = data.lastReloadTime;
          if (this._reloadCount > this.MAX_RELOADS_PER_MINUTE) {
            console.error("[SessionService] Reload loop detected on init! Clearing session.");
            this.clearAllSessionData();
          }
        } else {
          localStorage.removeItem(this.RELOAD_TRACKING_KEY);
        }
      }
    } catch (error) {
      console.warn("[SessionService] Failed to load reload tracking", error);
      localStorage.removeItem(this.RELOAD_TRACKING_KEY);
    }
  }
  /**
   * Save reload tracking to localStorage
   */
  _saveReloadTracking() {
    try {
      localStorage.setItem(this.RELOAD_TRACKING_KEY, JSON.stringify({
        reloadCount: this._reloadCount,
        lastReloadTime: this._lastReloadTime
      }));
    } catch (error) {
      console.warn("[SessionService] Failed to save reload tracking", error);
    }
  }
  /**
   * Reset reload tracking (call after successful login)
   */
  resetReloadTracking() {
    this._reloadCount = 0;
    this._lastReloadTime = 0;
    localStorage.removeItem(this.RELOAD_TRACKING_KEY);
  }
  /**
   * Check if token is about to expire (within 5 minutes)
   * Useful for proactive session refresh
   */
  isTokenExpiringSoon(offsetSeconds = 300) {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      return false;
    }
    return AuthUtils.isTokenExpired(token, -offsetSeconds);
  }
  /**
   * Get time until token expires (in milliseconds)
   * Returns -1 if token is invalid or already expired
   */
  getTokenExpirationTime() {
    const token = localStorage.getItem("accessToken");
    if (!token || token.trim() === "") {
      return -1;
    }
    const expiresAt = AuthUtils.getTokenExpirationDate(token) || this._readStoredExpiry();
    if (!expiresAt)
      return -1;
    const remaining = expiresAt.getTime() - Date.now();
    return remaining > 0 ? remaining : -1;
  }
  /**
   * The date stored beside the session token, when the JWT itself has no claim.
   */
  _readStoredExpiry() {
    const stored = localStorage.getItem(AuthUtils.ACCESS_TOKEN_EXPIRES_AT_KEY);
    if (!stored)
      return null;
    const expiresAt = new Date(stored);
    return Number.isNaN(expiresAt.getTime()) ? null : expiresAt;
  }
  /**
   * True when accessTokenExpiresAt is present and already in the past.
   */
  _storedExpiryHasPassed() {
    const expiresAt = this._readStoredExpiry();
    if (!expiresAt)
      return false;
    return expiresAt.getTime() <= Date.now();
  }
  static {
    this.\u0275fac = function SessionService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SessionService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SessionService, factory: _SessionService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SessionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  AuthUtils,
  SessionService
};
//# sourceMappingURL=chunk-P3KVGDMC.js.map
