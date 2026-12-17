// src/app/modules/auth/docs-connect/docs-connect-security.ts
var PRODUCTION_DOCS_CONNECT_ORIGINS = /* @__PURE__ */ new Set([
  "https://docs.verifik.co"
]);
var LOCAL_DEV_DOCS_CONNECT_ORIGINS = /* @__PURE__ */ new Set([
  "http://localhost:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:3001"
]);
var ALLOWED_DOCS_CONNECT_ORIGINS = /* @__PURE__ */ new Set([
  ...PRODUCTION_DOCS_CONNECT_ORIGINS,
  ...LOCAL_DEV_DOCS_CONNECT_ORIGINS
]);
var NON_PROD_SMART_AGENT_HOSTNAMES = /* @__PURE__ */ new Set([
  "localhost",
  "127.0.0.1",
  "staging.verifik.co",
  "sandbox.verifik.co"
]);
function getAllowedDocsConnectOrigins(hostHostname) {
  const host = typeof hostHostname === "string" ? hostHostname.trim().toLowerCase() : typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
  if (host && NON_PROD_SMART_AGENT_HOSTNAMES.has(host)) {
    return ALLOWED_DOCS_CONNECT_ORIGINS;
  }
  return PRODUCTION_DOCS_CONNECT_ORIGINS;
}
function validateDocsConnectParams(rawOrigin, rawState, hostHostname) {
  const trimmedOrigin = typeof rawOrigin === "string" ? rawOrigin.trim() : "";
  if (!trimmedOrigin) {
    return { ok: false, reason: "missing_origin" };
  }
  let parsed;
  try {
    parsed = new URL(trimmedOrigin);
  } catch {
    return { ok: false, reason: "untrusted_origin" };
  }
  if (parsed.origin !== trimmedOrigin.replace(/\/+$/, "") || parsed.pathname !== "/" || parsed.search !== "" || parsed.hash !== "" || parsed.username !== "" || parsed.password !== "") {
    return { ok: false, reason: "untrusted_origin" };
  }
  const allowedOrigins = getAllowedDocsConnectOrigins(hostHostname);
  if (!allowedOrigins.has(parsed.origin)) {
    return { ok: false, reason: "untrusted_origin" };
  }
  const trimmedState = typeof rawState === "string" ? rawState.trim() : "";
  if (!trimmedState) {
    return { ok: false, reason: "missing_state" };
  }
  if (trimmedState.length < 8 || trimmedState.length > 256 || !/^[A-Za-z0-9._-]+$/.test(trimmedState)) {
    return { ok: false, reason: "invalid_state" };
  }
  return {
    ok: true,
    origin: parsed.origin,
    state: trimmedState
  };
}
function buildDocsAuthPayload(params) {
  return {
    type: "VERIFIK_DOCS_AUTH",
    state: params.state,
    token: params.token,
    email: params.email && params.email.trim() ? params.email.trim() : null
  };
}
function deliverDocsAuthMessage(opener, allowedOrigin, payload, hostHostname) {
  if (!opener || typeof opener.postMessage !== "function") {
    return false;
  }
  if (!getAllowedDocsConnectOrigins(hostHostname).has(allowedOrigin)) {
    return false;
  }
  if (!payload.token || !payload.state) {
    return false;
  }
  opener.postMessage(payload, allowedOrigin);
  return true;
}
function extractAccountEmail(rawAccountJson, rawUserJson, jwtToken) {
  for (const raw of [rawAccountJson, rawUserJson]) {
    if (!raw || raw === "undefined" || raw === "null")
      continue;
    try {
      const parsed = JSON.parse(raw);
      const candidate = parsed?.email || parsed?.user?.email;
      if (typeof candidate === "string" && candidate.trim()) {
        return candidate.trim();
      }
    } catch {
    }
  }
  if (jwtToken && typeof jwtToken === "string") {
    const parts = jwtToken.split(".");
    if (parts.length === 3) {
      try {
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, "=");
        const decoded = JSON.parse(atob(padded));
        const claimEmail = decoded?.email || decoded?.user?.email;
        if (typeof claimEmail === "string" && claimEmail.trim()) {
          return claimEmail.trim();
        }
      } catch {
      }
    }
  }
  return null;
}

export {
  validateDocsConnectParams,
  buildDocsAuthPayload,
  deliverDocsAuthMessage,
  extractAccountEmail
};
//# sourceMappingURL=chunk-DK76ID24.js.map
