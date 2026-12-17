// src/app/modules/history/history-charge.util.ts
var CEDULA_CHARGE_ON_NOT_FOUND_PATHS = ["/v2/co/cedula"];
var CEDULA_CHARGE_ON_NOT_FOUND_CODES = [
  "colombia_api_identity_lookup",
  "colombia_api_identity_lookup_vigencia"
];
var RUNT_CHARGE_ON_NOT_FOUND_PATHS = [
  "/v2/co/runt/conductor",
  "/v3/co/runt/conductor",
  "/v2/co/runt/vehiculo",
  "/v2/co/runt/vehiculo-completo",
  "/v2/co/runt/vehiculo-soat",
  "/v2/co/runt/vehicle-by-plate",
  "/v2/co/runt/vehicle-by-vin",
  "/v2/co/runt/vehicle-by-plate-simplified",
  "/v2/co/runt/vehicle-by-plate-only"
];
var RUNT_CHARGE_ON_NOT_FOUND_CODES = [
  "colombia_api_driver",
  "colombia_api_driver_basic",
  "colombia_api_vehicle",
  "colombia_api_vehicle_complete",
  "colombia_api_vehicle_soat",
  "colombia_api_vehicle_complete_by_plate",
  "colombia_api_vehicle_complete_by_vin",
  "colombia_api_vehicle_complete_by_plate_simplified",
  "colombia_api_runt_vehicle_by_plate_only"
];
var AFILIACIONES_CHARGE_ON_404_PATHS = ["/v2/co/afiliaciones"];
var AFILIACIONES_CHARGE_ON_404_CODES = ["colombia_api_affiliations"];
var SIBGA_CHARGE_ON_NOT_FOUND_PATHS = ["/v2/co/sibga/valuation"];
var SIBGA_CHARGE_ON_NOT_FOUND_CODES = ["colombia_api_vehicle_valuation_sibga"];
var HISTORY_NOT_CHARGED_PENDING_EXPLANATION_KEY = "history.notChargedExplanation";
var HISTORY_NOT_CHARGED_FAILED_EXPLANATION_KEY = "history.notChargedFailedExplanation";
var NOT_FOUND_CODES = /* @__PURE__ */ new Set([
  "notfound",
  "not_found",
  "document_not_found",
  "record_not_found"
]);
var isHistoryRequestNotCharged = (row) => !isHistoryRequestCharged(row);
var isHistoryRequestCharged = (row) => {
  if (!row)
    return false;
  const explicit = readExplicitCharge(row);
  if (explicit != null)
    return explicit;
  if (hasOnChainPayment(row))
    return true;
  const statusCode = parseStatusCode(row.statusCode);
  const numericCost = parseNumeric(row.cost);
  const rowFailed = isFailedRow(row) || statusCode != null && statusCode >= 400;
  if (isPendingRow(row) && (statusCode == null || statusCode < 400))
    return false;
  if (rowFailed && numericCost === 0)
    return false;
  if (statusCode != null && statusCode >= 400)
    return isBillableNotFound(row, statusCode);
  if (statusCode != null && statusCode >= 200 && statusCode < 400)
    return true;
  if (isFailedRow(row))
    return false;
  if (isSuccessRow(row))
    return true;
  return false;
};
var resolveHistoryExportCost = (row, formatCredits, notChargedLabel) => {
  if (hasOnChainPayment(row)) {
    const paymentAmount = typeof row.paymentAmount === "number" ? Number.isFinite(row.paymentAmount) ? String(row.paymentAmount) : "" : typeof row.paymentAmount === "string" ? row.paymentAmount.trim() : "";
    const fallbackCost = row.cost != null ? String(row.cost).trim() : "";
    const amount = paymentAmount || fallbackCost;
    return amount ? `${amount} AVAX` : "\u2014";
  }
  if (isHistoryRequestNotCharged(row))
    return notChargedLabel;
  const numericCost = parseNumeric(row.cost);
  return formatCredits(numericCost);
};
var historyNotChargedExplanationKey = (row) => isPendingRow(row) ? HISTORY_NOT_CHARGED_PENDING_EXPLANATION_KEY : HISTORY_NOT_CHARGED_FAILED_EXPLANATION_KEY;
var canonicalHistoryEndpoint = (endpoint) => {
  if (!endpoint || typeof endpoint !== "string")
    return "";
  let value = endpoint.trim();
  if (!value)
    return "";
  const queryAt = value.search(/[?#]/);
  if (queryAt >= 0)
    value = value.slice(0, queryAt);
  if (/^https?:\/\//i.test(value)) {
    try {
      value = new URL(value).pathname;
    } catch {
    }
  }
  value = value.replace(/\\/g, "/");
  if (!value.startsWith("/"))
    value = `/${value}`;
  value = value.replace(/\/{2,}/g, "/").replace(/\/+$/, "").toLowerCase();
  const versioned = value.match(/\/v[23]\/.+$/);
  return versioned ? versioned[0] : value;
};
var isBillableNotFound = (row, statusCode) => {
  if (statusCode !== 404)
    return false;
  const kind = notFoundKind(row);
  if (!kind)
    return false;
  if (kind === "afiliaciones")
    return true;
  const verdict = notFoundVerdict(readErrorSignals(row));
  return verdict !== "other";
};
var notFoundKind = (row) => {
  const path = canonicalHistoryEndpoint(row.endpoint);
  if (path) {
    if (matchesPath(path, CEDULA_CHARGE_ON_NOT_FOUND_PATHS))
      return "cedula";
    if (matchesPath(path, RUNT_CHARGE_ON_NOT_FOUND_PATHS))
      return "runt";
    if (matchesPath(path, AFILIACIONES_CHARGE_ON_404_PATHS))
      return "afiliaciones";
    if (matchesPath(path, SIBGA_CHARGE_ON_NOT_FOUND_PATHS))
      return "sibga";
    return null;
  }
  const code = (row.code || "").trim().toLowerCase();
  if (!code)
    return null;
  if (CEDULA_CHARGE_ON_NOT_FOUND_CODES.some((item) => item === code))
    return "cedula";
  if (RUNT_CHARGE_ON_NOT_FOUND_CODES.some((item) => item === code))
    return "runt";
  if (AFILIACIONES_CHARGE_ON_404_CODES.some((item) => item === code))
    return "afiliaciones";
  if (SIBGA_CHARGE_ON_NOT_FOUND_CODES.some((item) => item === code))
    return "sibga";
  return null;
};
var matchesPath = (path, paths) => paths.some((item) => item === path);
var notFoundVerdict = (signals) => {
  if (!signals)
    return "unknown";
  if (signals.codes.some(isNotFoundCode))
    return "not-found";
  if (signals.texts.some((text) => isCedulaNoExisteText(text) || isRegistryNotFoundText(text)))
    return "not-found";
  if (signals.codes.length > 0 || signals.texts.length > 0)
    return "other";
  return "unknown";
};
var readErrorSignals = (row) => {
  const sources = [row.apiResponse, row.response, row.exception];
  const codes = [];
  const texts = [];
  let saw = false;
  sources.forEach((source) => {
    const payload = parseMaybeJson(source);
    if (payload == null || payload === "")
      return;
    saw = true;
    collectErrorSignals(payload, codes, texts, 0);
  });
  return saw ? { codes, texts } : null;
};
var parseMaybeJson = (value) => {
  if (typeof value !== "string")
    return value;
  const trimmed = value.trim();
  if (!trimmed.startsWith("{") && !trimmed.startsWith("["))
    return value;
  try {
    return JSON.parse(trimmed);
  } catch {
    return value;
  }
};
var collectErrorSignals = (value, codes, texts, depth) => {
  if (depth > 4 || value == null)
    return;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed)
      texts.push(trimmed);
    return;
  }
  if (typeof value !== "object")
    return;
  if (Array.isArray(value)) {
    value.slice(0, 8).forEach((item) => collectErrorSignals(item, codes, texts, depth + 1));
    return;
  }
  const record = value;
  ["code", "errorCode", "error_code"].forEach((key) => {
    if (typeof record[key] === "string" && record[key])
      codes.push(record[key]);
  });
  ["message", "documentStatus", "errorMessage"].forEach((key) => {
    if (typeof record[key] === "string" && record[key])
      texts.push(record[key]);
  });
  ["data", "error", "body", "response"].forEach((key) => {
    const nested = record[key];
    if (nested && typeof nested === "object")
      collectErrorSignals(nested, codes, texts, depth + 1);
  });
};
var isNotFoundCode = (code) => NOT_FOUND_CODES.has(normalizeCode(code));
var normalizeCode = (code) => code.trim().toLowerCase().replace(/[\s-]+/g, "_");
var foldText = (value) => value.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
var isCedulaNoExisteText = (value) => /cedula\s+no\s+existe/.test(foldText(value));
var isRegistryNotFoundText = (value) => {
  const folded = foldText(value);
  return folded.includes("record not found") || folded.includes("document not found") || folded.includes("documento no encontrado") || folded.includes("registro no encontrado");
};
var readExplicitCharge = (row) => {
  const onRow = readChargeFields(row);
  if (onRow != null)
    return onRow;
  const response = parseMaybeJson(row.apiResponse);
  if (response && typeof response === "object")
    return readChargeFields(response);
  return null;
};
var readChargeFields = (source) => {
  const record = source;
  if (typeof record["charged"] === "boolean")
    return record["charged"];
  const credits = record["credits"];
  if (credits && typeof credits === "object" && typeof credits.charged === "boolean") {
    return credits.charged;
  }
  const creditsCharged = parseNumeric(record["creditsCharged"]);
  if (creditsCharged != null)
    return creditsCharged > 0;
  const billing = record["billing"];
  if (billing && typeof billing === "object") {
    const chargedCredits = parseNumeric(billing.chargedCredits);
    if (chargedCredits != null)
      return chargedCredits > 0;
  }
  return null;
};
var hasOnChainPayment = (row) => {
  if (typeof row.paymentTx === "string" && row.paymentTx.trim())
    return true;
  if (typeof row.paymentAmount === "number")
    return Number.isFinite(row.paymentAmount);
  return typeof row.paymentAmount === "string" && row.paymentAmount.trim() !== "";
};
var parseStatusCode = (value) => {
  if (typeof value === "number" && Number.isFinite(value))
    return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};
var parseNumeric = (value) => {
  if (typeof value === "number" && Number.isFinite(value))
    return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};
var isPendingRow = (row) => {
  if (!row)
    return true;
  if (row.historyStatus === "pending" || row.status === "queue")
    return true;
  if (row.historyStatus === "failed" || row.historyStatus === "success")
    return false;
  if (row.status === "failed" || row.status === "timed-out" || row.status === "ok")
    return false;
  return parseStatusCode(row.statusCode) == null;
};
var isFailedRow = (row) => row.historyStatus === "failed" || row.status === "failed" || row.status === "timed-out";
var isSuccessRow = (row) => row.historyStatus === "success" || row.status === "ok";

export {
  isHistoryRequestNotCharged,
  resolveHistoryExportCost,
  historyNotChargedExplanationKey
};
//# sourceMappingURL=chunk-2OBEITK4.js.map
