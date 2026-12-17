// src/app/modules/smart-enroll/projects/legacy-quota/smart-enroll-usage.util.ts
var DEFAULT_ENROLL_LOOKUP_DISCOUNT_PERCENT = 50;
var toFiniteNumber = (value, fallback = 0) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
};
var usagePercent = (used, limit) => {
  const usedN = Math.max(0, toFiniteNumber(used));
  const limitN = toFiniteNumber(limit);
  if (limitN <= 0)
    return usedN > 0 ? 100 : 0;
  return Math.min(100, Math.round(usedN / limitN * 100));
};
var remaining = (used, limit) => {
  return Math.max(0, toFiniteNumber(limit) - Math.max(0, toFiniteNumber(used)));
};
var overageCount = (used, limit) => {
  return Math.max(0, Math.max(0, toFiniteNumber(used)) - toFiniteNumber(limit));
};
var usageTone = (used, limit) => {
  if (overageCount(used, limit) > 0)
    return "alert";
  const percent = usagePercent(used, limit);
  if (percent >= 90)
    return "alert";
  if (percent >= 70)
    return "warn";
  return "ok";
};
var daysUntilReset = (endDate, now = /* @__PURE__ */ new Date()) => {
  if (!endDate)
    return 0;
  const end = endDate instanceof Date ? endDate : new Date(endDate);
  if (Number.isNaN(end.getTime()))
    return 0;
  return Math.max(0, Math.ceil((end.getTime() - now.getTime()) / 864e5));
};
var discountedOveragePrice = (listPrice, percent) => {
  const price = toFiniteNumber(listPrice);
  if (price < 0)
    return 0;
  const raw = Number(percent);
  const safePercent = Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : DEFAULT_ENROLL_LOOKUP_DISCOUNT_PERCENT;
  return parseFloat((price * (1 - safePercent / 100)).toFixed(6));
};

export {
  DEFAULT_ENROLL_LOOKUP_DISCOUNT_PERCENT,
  usagePercent,
  remaining,
  overageCount,
  usageTone,
  daysUntilReset,
  discountedOveragePrice
};
//# sourceMappingURL=chunk-2VZFS2JK.js.map
