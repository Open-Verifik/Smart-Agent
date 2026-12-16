// src/app/modules/smart-fleet/assets/fleet-coverage.util.ts
var COVERAGE_DUE_DAYS = 30;
var MS_PER_DAY = 24 * 60 * 60 * 1e3;
var CRITICAL_STATUSES = /* @__PURE__ */ new Set([
  "VENCIDO",
  "VENCIDA",
  "NO VIGENTE",
  "SUSPENDIDA",
  "CANCELADA",
  "INACTIVA",
  "RECHAZADA"
]);
function coverageOf(expiresAt) {
  if (!expiresAt)
    return { tone: "unknown", days: null };
  const timestamp = new Date(expiresAt).getTime();
  if (Number.isNaN(timestamp))
    return { tone: "unknown", days: null };
  const days = Math.floor((timestamp - Date.now()) / MS_PER_DAY);
  if (days < 0)
    return { tone: "expired", days };
  if (days <= COVERAGE_DUE_DAYS)
    return { tone: "due", days };
  return { tone: "valid", days };
}
function thresholdChip(checkType, state) {
  const expiresAt = typeof state?.expiresAt === "string" ? state.expiresAt : null;
  const status = typeof state?.status === "string" ? state.status.trim().toUpperCase() || null : null;
  const base = coverageOf(expiresAt);
  const tone = status && CRITICAL_STATUSES.has(status) ? "expired" : base.tone;
  return { checkType, tone, days: base.days, status };
}
function finesChip(checkType, state) {
  if (!state || typeof state.count !== "number" && typeof state.checkedAt !== "string" && state["clear"] === void 0) {
    return { checkType, tone: "unknown", days: null };
  }
  const count = typeof state.count === "number" ? state.count : 0;
  const rawAmount = state["totalAmount"] ?? state.total;
  const totalAmount = typeof rawAmount === "number" ? rawAmount : null;
  const tone = count > 0 ? "due" : "valid";
  return { checkType, tone, days: null, count, totalAmount };
}
function assetCoverages(asset) {
  const state = asset.lastKnownState ?? {};
  if (asset.type === "driver") {
    const chips2 = [
      thresholdChip("driver_license", state["driver_license"]),
      finesChip("driver_fines", state["driver_fines"])
    ];
    const known2 = chips2.filter((chip) => chip.tone !== "unknown");
    return known2.length ? known2 : [{ checkType: "driver_license", tone: "unknown", days: null }];
  }
  const chips = [
    thresholdChip("soat", state["soat"]),
    thresholdChip("rtm", state["rtm"]),
    finesChip("comparendos", state["comparendos"])
  ];
  const known = chips.filter((chip) => chip.tone !== "unknown");
  return known.length ? known : [{ checkType: "soat", tone: "unknown", days: null }];
}
function coverageChipClasses(tone) {
  switch (tone) {
    case "expired":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
    case "due":
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
    case "valid":
      return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300";
    default:
      return "bg-stone-100 text-stone-500 dark:bg-gray-800 dark:text-stone-400";
  }
}

export {
  assetCoverages,
  coverageChipClasses
};
//# sourceMappingURL=chunk-W4SZJ4XR.js.map
