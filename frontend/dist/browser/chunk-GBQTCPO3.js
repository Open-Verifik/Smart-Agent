import {
  isStaffSessionRevoked
} from "./chunk-LQZIFUC2.js";
import {
  AuthService
} from "./chunk-BOPQWDYI.js";
import {
  AuthUtils,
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
  catchError,
  inject,
  map,
  setClassMetadata,
  throwError,
  ɵɵdefineInjectable
} from "./chunk-H6CGBOPK.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/settings/settings.service.ts
var SettingsService = class _SettingsService {
  constructor() {
    this.apiUrl = environment.apiUrl;
    this._httpWrapper = inject(HttpWrapperService);
    this._authService = inject(AuthService);
    this._sessionService = inject(SessionService);
  }
  /**
   * Get the current access token from localStorage
   */
  get accessToken() {
    return localStorage.getItem("accessToken") || "";
  }
  /**
   * Set the access token in localStorage
   */
  set accessToken(token) {
    AuthUtils.storeAccessToken(token);
  }
  /**
   * Issue a new JWT with the selected expiration period (does not modify the existing token string).
   *
   * @param expiresIn - Number of months for the new JWT validity (1-36 in UI)
   * @returns Observable with the new access token
   *
   * API: GET /v2/auth/session?origin=refresh&expiresIn={months}
   * Docs: https://docs.verifik.co/authentication/renew-your-token-jwt
   */
  renewToken(expiresIn = 1) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/auth/session`;
    const params = {
      origin: "refresh",
      expiresIn: expiresIn.toString()
    };
    return this._httpWrapper.sendRequest("get", url, params).pipe(map((response) => {
      if (response?.accessToken) {
        this.accessToken = response.accessToken;
      }
      return response;
    }), catchError((error) => {
      console.error("[SettingsService] Token renewal failed:", error);
      if (isStaffSessionRevoked(error)) {
        this._authService.signOut(true);
        this._sessionService.handleRevokedSession();
      }
      return throwError(() => error);
    }));
  }
  /**
   * Revoke all previous tokens and generate a new one
   *
   * This service performs two actions:
   * 1. Expires all tokens that were previously generated
   * 2. Creates an entirely new token with the selected validity period
   *
   * @returns Observable with the new token
   *
   * API: POST /v2/auth/renew-and-revoke
   * Docs: https://docs.verifik.co/authentication/create-new-token-and-revoke-previous-tokens
   */
  revokeAndGenerateNew(expiresIn, alias) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/auth/renew-and-revoke`;
    return this._httpWrapper.sendRequest("post", url, { expiresIn, alias }).pipe(map((response) => {
      const newToken = response?.token || response?.accessToken;
      if (newToken) {
        this.accessToken = newToken;
      }
      return response;
    }), catchError((error) => {
      console.error("[SettingsService] Token revocation failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * One page of saved masks for this client. The full JWT is never returned.
   * @param page - 1-based page. The server returns 25 rows per page.
   */
  listJsonWebTokens(page = 1) {
    const url = `${this.apiUrl}/v2/json-web-tokens`;
    return this._httpWrapper.sendRequest("get", url, { page }).pipe(map((response) => {
      const data = response?.data || [];
      const pages = Number(response?.pages);
      return {
        data,
        total: Number(response?.total) || data.length,
        page: Number(response?.page) || page,
        pages: Number.isFinite(pages) && pages > 0 ? pages : 1
      };
    }), catchError((error) => throwError(() => error)));
  }
  /**
   * Stores the current localStorage JWT as a mask. Same suffix is kept once.
   * @param alias
   */
  registerJsonWebToken(alias) {
    const url = `${this.apiUrl}/v2/json-web-tokens`;
    return this._httpWrapper.sendRequest("post", url, { alias }).pipe(map((response) => response?.data), catchError((error) => throwError(() => error)));
  }
  /**
   * Renames a saved token. Does not change the secret.
   * @param id
   * @param alias
   */
  updateJsonWebTokenAlias(id, alias) {
    const url = `${this.apiUrl}/v2/json-web-tokens/${id}`;
    return this._httpWrapper.sendRequest("put", url, { alias }).pipe(map((response) => response?.data), catchError((error) => throwError(() => error)));
  }
  /**
   * Get masked version of a token for display
   * Shows first 12 and last 12 characters
   */
  getMaskedToken(token) {
    if (!token)
      return "";
    const visibleChars = 12;
    if (token.length <= visibleChars * 2) {
      return "\u2022".repeat(token.length);
    }
    const start = token.substring(0, visibleChars);
    const end = token.substring(token.length - visibleChars);
    const middleLength = token.length - visibleChars * 2;
    return `${start}${"\u2022".repeat(Math.min(middleLength, 20))}${end}`;
  }
  // ============================================
  // Profile Management
  // ============================================
  /**
   * Get the user profile from localStorage
   */
  getStoredProfile() {
    const userStr = localStorage.getItem("verifik_account") || localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  }
  /**
   * Update user profile in localStorage
   */
  updateStoredProfile(profile) {
    const existingUserStr = localStorage.getItem("verifik_account") || localStorage.getItem("user");
    const existingUser = existingUserStr ? JSON.parse(existingUserStr) : {};
    const updatedUser = __spreadValues(__spreadValues({}, existingUser), profile);
    if (localStorage.getItem("verifik_account")) {
      localStorage.setItem("verifik_account", JSON.stringify(updatedUser));
    } else {
      localStorage.setItem("user", JSON.stringify(updatedUser));
    }
  }
  /**
   * Update user profile on the server
   *
   * @param userId - The user's ID
   * @param profileData - The profile data to update
   * @returns Observable with the updated profile
   *
   * API: PUT /v2/client/{userId}
   */
  updateProfile(userId, profileData) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/clients/${userId}`;
    return this._httpWrapper.sendRequest("put", url, profileData).pipe(map((response) => {
      if (response?.data) {
        this.updateStoredProfile(response.data);
      }
      return response;
    }), catchError((error) => {
      console.error("[SettingsService] Profile update failed:", error);
      return throwError(() => error);
    }));
  }
  // ============================================
  // Billing Configuration
  // ============================================
  /**
   * Get billing configuration for the current client
   *
   * @param clientId - The client's ID
   * @returns Observable with the billing configuration
   *
   * API: GET /v2/client-settings?where_client={clientId}&findOne=true
   */
  getBillingConfig(clientId) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/client-settings`;
    const params = {
      where_client: clientId,
      findOne: "true"
    };
    return this._httpWrapper.sendRequest("get", url, params).pipe(catchError((error) => {
      console.error("[SettingsService] Get billing config failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Create or update billing configuration
   *
   * @param billingData - The billing data to save
   * @returns Observable with the updated billing configuration
   *
   * API: POST /v2/client-settings
   */
  saveBillingConfig(billingData) {
    if (!this.accessToken)
      return throwError(() => new Error("No access token available"));
    const url = `${this.apiUrl}/v2/client-settings`;
    return this._httpWrapper.sendRequest("post", url, billingData).pipe(catchError((error) => {
      console.error("[SettingsService] Save billing config failed:", error);
      return throwError(() => error);
    }));
  }
  updateClientSettings(settingsId, payload) {
    if (!this.accessToken)
      return throwError(() => new Error("No access token available"));
    const url = `${this.apiUrl}/v2/client-settings/${settingsId}`;
    return this._httpWrapper.sendRequest("put", url, payload).pipe(catchError((error) => {
      console.error("[SettingsService] Update client settings failed:", error);
      return throwError(() => error);
    }));
  }
  // ============================================
  // Workspace Management
  // ============================================
  /**
   * Get workspace for the current client
   *
   * @param clientId - The client's ID
   * @returns Observable with the workspace data
   *
   * API: GET /v2/workspaces?where_client={clientId}&findOne=1
   */
  getWorkspace(clientId) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/work-spaces`;
    const params = {
      where_client: clientId,
      findOne: "1"
    };
    return this._httpWrapper.sendRequest("get", url, params).pipe(catchError((error) => {
      console.error("[SettingsService] Get workspace failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Create a new workspace
   *
   * @param workspaceData - The workspace data to create
   * @returns Observable with the created workspace
   *
   * API: POST /v2/work-spaces
   */
  createWorkspace(workspaceData) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/work-spaces`;
    return this._httpWrapper.sendRequest("post", url, workspaceData).pipe(catchError((error) => {
      console.error("[SettingsService] Create workspace failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Update an existing workspace
   *
   * @param workspaceId - The workspace ID
   * @param workspaceData - The workspace data to update
   * @returns Observable with the updated workspace
   *
   * API: PUT /v2/work-spaces/{workspaceId}
   */
  updateWorkspace(workspaceId, workspaceData) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/work-spaces/${workspaceId}`;
    return this._httpWrapper.sendRequest("put", url, workspaceData).pipe(catchError((error) => {
      console.error("[SettingsService] Update workspace failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Delete a workspace
   *
   * @param workspaceId - The workspace ID
   * @returns Observable with the deletion result
   *
   * API: DELETE /v2/work-spaces/{workspaceId}
   */
  deleteWorkspace(workspaceId) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/work-spaces/${workspaceId}`;
    return this._httpWrapper.sendRequest("delete", url).pipe(catchError((error) => {
      console.error("[SettingsService] Delete workspace failed:", error);
      return throwError(() => error);
    }));
  }
  // ============================================
  // Staff Management
  // ============================================
  /**
   * Get all staff members for the current client
   *
   * @returns Observable with the staff list
   *
   * API: GET /v2/staff
   */
  getStaff() {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/staff`;
    return this._httpWrapper.sendRequest("get", url, {}).pipe(catchError((error) => {
      console.error("[SettingsService] Get staff failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Create a new staff member
   *
   * @param staffData - The staff data to create
   * @returns Observable with the created staff member
   *
   * API: POST /v2/staff
   */
  createStaff(staffData) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/staff`;
    return this._httpWrapper.sendRequest("post", url, staffData).pipe(catchError((error) => {
      console.error("[SettingsService] Create staff failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Update an existing staff member
   *
   * @param staffId - The staff ID
   * @param staffData - The staff data to update
   * @returns Observable with the updated staff member
   *
   * API: PUT /v2/staff/{staffId}
   */
  updateStaff(staffId, staffData) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/staff/${staffId}`;
    return this._httpWrapper.sendRequest("put", url, staffData).pipe(catchError((error) => {
      console.error("[SettingsService] Update staff failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Delete a staff member
   *
   * @param staffId - The staff ID
   * @returns Observable with the deletion result
   *
   * API: DELETE /v2/staff/{staffId}
   */
  deleteStaff(staffId) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/staff/${staffId}`;
    return this._httpWrapper.sendRequest("delete", url).pipe(catchError((error) => {
      console.error("[SettingsService] Delete staff failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Reinvite a staff member
   *
   * @param staffData - The staff member to reinvite
   * @returns Observable with the reinvite result
   *
   * API: POST /v2/staff/reinvite
   */
  reinviteStaff(staffData) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/staff/reinvite`;
    return this._httpWrapper.sendRequest("post", url, staffData).pipe(catchError((error) => {
      console.error("[SettingsService] Reinvite staff failed:", error);
      return throwError(() => error);
    }));
  }
  // ============================================
  // Subscription Management
  // ============================================
  /**
   * Get the current client's subscription
   *
   * @param clientId - The client's ID
   * @returns Observable with the subscription data
   *
   * API: GET /v2/client-subscription-plans?where_client={clientId}&where_active=true&findOne=1
   */
  getMySubscription(clientId) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/client-subscription-plans`;
    const params = {
      where_client: clientId,
      where_active: "true",
      findOne: "1"
    };
    return this._httpWrapper.sendRequest("get", url, params).pipe(catchError((error) => {
      console.error("[SettingsService] Get subscription failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Active SmartAccess plan for the client (if any).
   *
   * API: GET /v2/client-smart-access-plans?where_client={clientId}&where_status=active&findOne=1
   */
  getSmartAccessPlan(clientId) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/client-smart-access-plans`;
    const params = {
      where_client: clientId,
      where_status: "active",
      findOne: "1"
    };
    return this._httpWrapper.sendRequest("get", url, params).pipe(catchError((error) => {
      console.error("[SettingsService] Get SmartAccess plan failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Active SmartEnroll plan for the client (if any).
   *
   * API: GET /v2/client-smart-enroll-plans?where_client={clientId}&where_status=active&findOne=1
   */
  getSmartEnrollPlan(clientId) {
    if (!this.accessToken)
      return throwError(() => new Error("No access token available"));
    const url = `${this.apiUrl}/v2/client-smart-enroll-plans`;
    const params = {
      where_status: "active",
      findOne: "1"
    };
    return this._httpWrapper.sendRequest("get", url, params).pipe(catchError((error) => {
      console.error("[SettingsService] Get SmartEnroll plan failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * Dashboard email notification preferences for the current client.
   *
   * API: GET /v2/notification-settings?where_client={clientId}&findOne=1
   */
  getNotificationSettings(clientId) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/notification-settings`;
    const params = {
      where_client: clientId,
      findOne: "1"
    };
    return this._httpWrapper.sendRequest("get", url, params).pipe(catchError((error) => {
      console.error("[SettingsService] Get notification settings failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * API: POST /v2/notification-settings
   */
  createNotificationSettings(payload) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/notification-settings`;
    return this._httpWrapper.sendRequest("post", url, payload).pipe(catchError((error) => {
      console.error("[SettingsService] Create notification settings failed:", error);
      return throwError(() => error);
    }));
  }
  /**
   * API: PUT /v2/notification-settings/{id}
   */
  updateNotificationSettings(id, payload) {
    if (!this.accessToken) {
      return throwError(() => new Error("No access token available"));
    }
    const url = `${this.apiUrl}/v2/notification-settings/${id}`;
    return this._httpWrapper.sendRequest("put", url, payload).pipe(catchError((error) => {
      console.error("[SettingsService] Update notification settings failed:", error);
      return throwError(() => error);
    }));
  }
  static {
    this.\u0275fac = function SettingsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettingsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SettingsService, factory: _SettingsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettingsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  SettingsService
};
//# sourceMappingURL=chunk-GBQTCPO3.js.map
