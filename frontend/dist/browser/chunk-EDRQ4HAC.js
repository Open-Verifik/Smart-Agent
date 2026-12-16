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
      class: "border border-zinc-200/90 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
      icon: "heroicons_outline:shield-check",
      tooltip: "smartScan.retentionPurgedTooltip"
    };
  }
  if (isNoStorage(retention)) {
    return {
      label: "smartScan.retentionNoStorage",
      class: "border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200",
      icon: "heroicons_outline:shield-exclamation",
      tooltip: "smartScan.retentionNoStorageTooltip"
    };
  }
  if (isEphemeral(retention)) {
    return {
      label: "smartScan.retentionEphemeral",
      class: "border border-zinc-200/90 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200",
      icon: "heroicons_outline:clock",
      tooltip: "smartScan.retentionEphemeralTooltip"
    };
  }
  return null;
};

// src/app/modules/smart-enroll/smart-scan/smart-scan.types.ts
var resolveEnrollmentRecordLink = (scan) => {
  if (!scan)
    return null;
  const ar = scan.appRegistration;
  const recordId = typeof ar === "string" ? ar : ar?._id;
  if (!recordId)
    return null;
  const fromScan = typeof scan.project === "string" ? scan.project : scan.project?._id;
  const fromAr = ar && typeof ar !== "string" ? typeof ar.project === "string" ? ar.project : ar.project?._id : void 0;
  const projectId = fromScan || fromAr;
  if (!projectId)
    return null;
  return { projectId, recordId };
};

export {
  isPurged,
  isNoStorage,
  isEphemeral,
  getRetentionBadge,
  resolveEnrollmentRecordLink
};
//# sourceMappingURL=chunk-EDRQ4HAC.js.map
