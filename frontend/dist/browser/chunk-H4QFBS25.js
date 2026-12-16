// src/app/modules/smart-enroll/smart-scan/smart-scan-retention.util.ts
var isPurged = (retention) => {
  return Boolean(retention?.purgedAt);
};
var isNoStorage = (retention) => {
  return retention?.mode === "none" && !retention?.purgedAt;
};
var isEphemeral = (retention) => {
  return retention?.mode === "ephemeral" && !retention?.purgedAt;
};
var getRetentionBadge = (retention) => {
  if (!retention)
    return null;
  if (isPurged(retention)) {
    return {
      label: "smartScan.retentionPurged",
      class: "bg-stone-200/90 text-stone-700 dark:bg-stone-800 dark:text-stone-300",
      icon: "heroicons_outline:shield-check",
      tooltip: "smartScan.retentionPurgedTooltip"
    };
  }
  if (isNoStorage(retention)) {
    return {
      label: "smartScan.retentionNoStorage",
      class: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
      icon: "heroicons_outline:shield-exclamation",
      tooltip: "smartScan.retentionNoStorageTooltip"
    };
  }
  if (isEphemeral(retention)) {
    return {
      label: "smartScan.retentionEphemeral",
      class: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
      icon: "heroicons_outline:clock",
      tooltip: "smartScan.retentionEphemeralTooltip"
    };
  }
  return null;
};

export {
  isPurged,
  isNoStorage,
  isEphemeral,
  getRetentionBadge
};
//# sourceMappingURL=chunk-H4QFBS25.js.map
