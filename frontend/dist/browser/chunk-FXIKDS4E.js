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
      return "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800/60";
    case "due":
      return "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60";
    case "valid":
      return "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60";
    default:
      return "bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-200/70 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700/60";
  }
}

export {
  assetCoverages,
  coverageChipClasses
};
//# sourceMappingURL=chunk-FXIKDS4E.js.map
