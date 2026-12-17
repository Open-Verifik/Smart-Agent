import {
  environment
} from "./chunk-E7WJJ6NH.js";

// src/app/core/security/safe-url.util.ts
var CONTROL_CHARS_RE = /[\x00-\x1f\x7f]/;
var SAFE_INTERNAL_PATH_RE = /^\/(?!\/|\\)/;
var SAFE_PDF_DATA_URL_RE = /^data:application\/pdf;base64,[A-Za-z0-9+/=\s]+$/i;
var SAFE_RASTER_IMAGE_DATA_URL_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i;
function extractOrigin(rawUrl) {
  const trimmed = typeof rawUrl === "string" ? rawUrl.trim() : "";
  if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.origin && parsed.origin !== "null" ? parsed.origin : null;
  } catch {
    return null;
  }
}
function isVerifikDomain(hostname) {
  const host = hostname.toLowerCase();
  return host === "verifik.co" || host.endsWith(".verifik.co") || host === "verifik.app" || host.endsWith(".verifik.app");
}
function isSafeBlobUrl(url) {
  if (!url || CONTROL_CHARS_RE.test(url)) {
    return false;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === "blob:";
  } catch {
    return false;
  }
}
function isSafeInternalPath(path) {
  if (typeof path !== "string") {
    return false;
  }
  const trimmed = path.trim();
  if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
    return false;
  }
  return SAFE_INTERNAL_PATH_RE.test(trimmed);
}
function isSafeHttpUrl(url, options) {
  if (typeof url !== "string") {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    if (options?.requireHttps) {
      return protocol === "https:";
    }
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}
function isSafeHttpsUrl(url) {
  return isSafeHttpUrl(url, { requireHttps: true });
}
function isTrustedApiUrl(url) {
  if (typeof url !== "string") {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed || CONTROL_CHARS_RE.test(trimmed)) {
    return false;
  }
  if (isSafeInternalPath(trimmed)) {
    return true;
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }
  const protocol = parsed.protocol.toLowerCase();
  if (protocol !== "https:" && protocol !== "http:") {
    return false;
  }
  const trustedOrigins = /* @__PURE__ */ new Set();
  for (const candidate of [
    environment.apiUrl,
    environment.baseUrl,
    environment.smartAgentUrl,
    typeof window !== "undefined" ? window.location?.origin : ""
  ]) {
    const origin = extractOrigin(candidate);
    if (origin) {
      trustedOrigins.add(origin);
    }
  }
  if (parsed.origin && parsed.origin !== "null" && trustedOrigins.has(parsed.origin)) {
    return true;
  }
  if (protocol === "https:" && isVerifikDomain(parsed.hostname)) {
    return true;
  }
  return false;
}
function isSafePdfDataUrl(url) {
  if (typeof url !== "string") {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }
  if (SAFE_PDF_DATA_URL_RE.test(trimmed)) {
    return true;
  }
  return isSafeHttpUrl(trimmed) || isSafeBlobUrl(trimmed);
}
function isSafeRasterImageDataUrl(url) {
  if (typeof url !== "string") {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }
  if (SAFE_RASTER_IMAGE_DATA_URL_RE.test(trimmed)) {
    return true;
  }
  return isSafeHttpUrl(trimmed) || isSafeBlobUrl(trimmed);
}

export {
  isSafeInternalPath,
  isSafeHttpUrl,
  isSafeHttpsUrl,
  isTrustedApiUrl,
  isSafePdfDataUrl,
  isSafeRasterImageDataUrl
};
//# sourceMappingURL=chunk-M3252ONK.js.map
