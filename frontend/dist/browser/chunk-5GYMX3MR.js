import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/core/data-retention/retention.model.ts
var CORE_TYPES = ["documentImages", "ocrExtraction", "faceImages", "documentLiveness"];
var REJECTED_RETENTION_TYPES = ["livenessResults", "apiResponseLogs"];
var WEBHOOK_HOLD_MIN = 24;
var WEBHOOK_HOLD_MAX = 72;
var RETENTION_DURATION_PRESETS = [
  { value: null, labelKey: "settings.dataRetention.durationForever", hours: null },
  { value: 12, labelKey: "settings.dataRetention.duration12h", hours: 12 },
  { value: 24, labelKey: "settings.dataRetention.duration24h", hours: 24 },
  { value: 36, labelKey: "settings.dataRetention.duration36h", hours: 36 },
  { value: 48, labelKey: "settings.dataRetention.duration48h", hours: 48 },
  { value: 168, labelKey: "settings.dataRetention.duration1w", hours: 168 },
  { value: 336, labelKey: "settings.dataRetention.duration2w", hours: 336 },
  { value: 720, labelKey: "settings.dataRetention.duration1m", hours: 720 },
  { value: 2160, labelKey: "settings.dataRetention.duration3m", hours: 2160 },
  { value: 4320, labelKey: "settings.dataRetention.duration6m", hours: 4320 },
  { value: 8760, labelKey: "settings.dataRetention.duration12m", hours: 8760 },
  { value: 17520, labelKey: "settings.dataRetention.duration2y", hours: 17520 },
  { value: 26280, labelKey: "settings.dataRetention.duration3y", hours: 26280 },
  { value: 43800, labelKey: "settings.dataRetention.duration5y", hours: 43800 },
  { value: 87600, labelKey: "settings.dataRetention.duration10y", hours: 87600 },
  { value: "custom", labelKey: "settings.dataRetention.durationCustom", hours: null }
];
var RETENTION_TYPE_META = [
  {
    type: "documentImages",
    titleKey: "settings.dataRetention.typeDocumentImages",
    descriptionKey: "settings.dataRetention.typeDocumentImagesDesc",
    icon: "heroicons_outline:identification"
  },
  {
    type: "ocrExtraction",
    titleKey: "settings.dataRetention.typeOcrExtraction",
    descriptionKey: "settings.dataRetention.typeOcrExtractionDesc",
    icon: "heroicons_outline:document-text"
  },
  {
    type: "faceImages",
    titleKey: "settings.dataRetention.typeFaceImages",
    descriptionKey: "settings.dataRetention.typeFaceImagesDesc",
    icon: "heroicons_outline:user-circle"
  },
  {
    type: "documentLiveness",
    titleKey: "settings.dataRetention.typeDocumentLiveness",
    descriptionKey: "settings.dataRetention.typeDocumentLivenessDesc",
    icon: "heroicons_outline:shield-check"
  }
];
var RETENTION_MODE_LABEL_KEYS = {
  store: "settings.dataRetention.modeStore",
  ephemeral: "settings.dataRetention.modeEphemeral",
  none: "settings.dataRetention.modeNone"
};

// src/app/core/data-retention/retention.util.ts
var MODES = ["store", "ephemeral", "none"];
function defaultRetentionPolicy() {
  return {
    mode: "store",
    webhookHoldHours: WEBHOOK_HOLD_MIN,
    allowManualDelete: true,
    types: mapTypes(null, () => ({ mode: "store", retentionHours: null }))
  };
}
function mapTypes(source, fn) {
  const out = {};
  for (const type of CORE_TYPES) {
    const rule = source?.types[type] ?? { mode: "store", retentionHours: null };
    out[type] = fn(type, rule);
  }
  return out;
}
function clampWebhookHoldHours(hours) {
  const parsed = Number(hours);
  if (!Number.isFinite(parsed))
    return WEBHOOK_HOLD_MIN;
  return Math.max(WEBHOOK_HOLD_MIN, Math.min(WEBHOOK_HOLD_MAX, Math.round(parsed)));
}
function normalizeTypeRule(rule) {
  const mode = asMode(rule.mode) ?? "store";
  if (mode !== "store")
    return { mode, retentionHours: null };
  const hours = Number(rule.retentionHours);
  return {
    mode,
    retentionHours: Number.isFinite(hours) && hours > 0 ? Math.round(hours) : null
  };
}
function syncGlobalToGranular(policy, mode) {
  return __spreadProps(__spreadValues({}, policy), {
    mode,
    types: mapTypes(policy, (_type, rule) => normalizeTypeRule({ mode, retentionHours: rule.retentionHours }))
  });
}
function computeIsCustomized(policy) {
  if (!policy?.types)
    return false;
  const modes = CORE_TYPES.map((type) => policy.types[type]?.mode);
  return !modes.every((mode) => mode === policy.mode);
}
function computeAllSameMode(policy) {
  if (!policy?.types)
    return null;
  const modes = CORE_TYPES.map((type) => policy.types[type]?.mode);
  const first = modes[0];
  if (first && modes.every((mode) => mode === first))
    return first;
  return null;
}
function setTypeRule(policy, type, rule) {
  const types = mapTypes(policy, (key, current) => key === type ? normalizeTypeRule(rule) : current);
  const next = __spreadProps(__spreadValues({}, policy), { types });
  const shared = computeAllSameMode(next);
  if (shared)
    next.mode = shared;
  return next;
}
function setWebhookHold(policy, hours) {
  return __spreadProps(__spreadValues({}, policy), { webhookHoldHours: clampWebhookHoldHours(hours) });
}
function setAllowManualDelete(policy, allowed) {
  return __spreadProps(__spreadValues({}, policy), { allowManualDelete: allowed });
}
function policyFromStored(stored) {
  if (!stored || !stored.mode && !stored.types)
    return null;
  const baseline = asMode(stored.mode) ?? "store";
  const seeded = syncGlobalToGranular(defaultRetentionPolicy(), baseline);
  const types = mapTypes(seeded, (type, rule) => {
    const saved = stored.types?.[type];
    if (!saved)
      return rule;
    return normalizeTypeRule({
      mode: saved.mode ?? rule.mode,
      retentionHours: saved.retentionHours
    });
  });
  const next = {
    mode: baseline,
    webhookHoldHours: clampWebhookHoldHours(stored.webhookHoldHours ?? WEBHOOK_HOLD_MIN),
    allowManualDelete: stored.allowManualDelete !== false,
    types
  };
  const shared = computeAllSameMode(next);
  if (shared)
    next.mode = shared;
  return next;
}
function buildProjectRetentionOverride(policy) {
  if (!policy)
    return null;
  const normalized = normalizePolicy(policy);
  return {
    mode: normalized.mode,
    webhookHoldHours: normalized.webhookHoldHours,
    allowManualDelete: normalized.allowManualDelete,
    types: mapTypes(normalized, (_type, rule) => __spreadValues({}, rule)),
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function buildClientRetentionSavePayload(clientId, policy) {
  const client = clientId.trim();
  if (!client) {
    throw new Error("A client id is required to save data retention.");
  }
  return {
    client,
    data: normalizePolicy(policy)
  };
}
function getRetentionModeLabel(translate, mode, inheritedKey = "smartEnrollProjects.detail.retention.accountDefault") {
  const known = asMode(mode);
  if (!known)
    return translate(inheritedKey);
  return translate(RETENTION_MODE_LABEL_KEYS[known]);
}
function faceImagesHeldUntilHold(policy) {
  return policy?.types.faceImages?.mode === "none";
}
function normalizePolicy(policy) {
  const types = mapTypes(policy, (_type, rule) => normalizeTypeRule(rule));
  for (const rejected of REJECTED_RETENTION_TYPES) {
    delete types[rejected];
  }
  const next = {
    mode: asMode(policy.mode) ?? "store",
    webhookHoldHours: clampWebhookHoldHours(policy.webhookHoldHours),
    allowManualDelete: policy.allowManualDelete !== false,
    types
  };
  const shared = computeAllSameMode(next);
  if (shared)
    next.mode = shared;
  return next;
}
function asMode(value) {
  return MODES.includes(value) ? value : null;
}

export {
  WEBHOOK_HOLD_MIN,
  WEBHOOK_HOLD_MAX,
  RETENTION_DURATION_PRESETS,
  RETENTION_TYPE_META,
  defaultRetentionPolicy,
  syncGlobalToGranular,
  computeIsCustomized,
  setTypeRule,
  setWebhookHold,
  setAllowManualDelete,
  policyFromStored,
  buildProjectRetentionOverride,
  buildClientRetentionSavePayload,
  getRetentionModeLabel,
  faceImagesHeldUntilHold
};
//# sourceMappingURL=chunk-5GYMX3MR.js.map
