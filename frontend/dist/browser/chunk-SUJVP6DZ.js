import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/smart-scan/document-liveness/document-liveness-forensics.util.ts
var CALIBRATION_THRESHOLDS = {
  SOFT: 35,
  REGULAR: 50,
  HARD: 70
};
var QUALITY_WARNING_LABELS = {
  DOCUMENT_CROPPED: "Document borders cropped",
  COLORLESS_DOCUMENT: "Grayscale / colorless capture",
  LOW_RESOLUTION: "Low image resolution",
  BLURRY_IMAGE: "Motion or focus blur detected",
  GLARE_DETECTED: "Specular glare detected",
  TOO_DARK: "Underexposed / low light",
  TOO_BRIGHT: "Overexposed capture"
};
function normalizeLivenessPercent(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0)
    return 0;
  const pct = num > 1 ? num : num * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
}
function resolveCalibration(raw) {
  const upper = String(raw || "REGULAR").toUpperCase();
  if (upper === "SOFT" || upper === "HARD" || upper === "REGULAR")
    return upper;
  return "REGULAR";
}
function buildDefaultLivenessConfig(enabled = false) {
  return {
    enabled,
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    calibration: "REGULAR",
    includeForensicReport: true,
    ignoreDocumentCroppedValidation: false,
    ignoreColourLessValidation: false
  };
}
function countEnabledPipelines(config) {
  return (config.validateScreenReplay ? 1 : 0) + (config.validatePrintedCopy ? 1 : 0) + (config.validatePortraitSubstitution ? 1 : 0) + (config.validateDigitalManipulation ? 1 : 0);
}
function buildLivenessRequestPayload(image, config, documentValidationId) {
  const cal = resolveCalibration(config.calibration);
  return __spreadProps(__spreadValues({
    image
  }, documentValidationId ? { documentValidationId } : {}), {
    saveImage: false,
    validateScreenReplay: config.validateScreenReplay,
    validatePrintedCopy: config.validatePrintedCopy,
    validatePortraitSubstitution: config.validatePortraitSubstitution,
    validateDigitalManipulation: config.validateDigitalManipulation,
    screenReplayCalibration: cal,
    printedCopyCalibration: cal,
    portraitSubstitutionCalibration: cal,
    digitalManipulationCalibration: cal,
    ignoreDocumentCroppedValidation: config.ignoreDocumentCroppedValidation,
    ignoreColourLessValidation: config.ignoreColourLessValidation,
    includeForensicReport: config.includeForensicReport
  });
}
function resolveDocumentLivenessObject(value) {
  if (!value || typeof value === "string")
    return null;
  if (typeof value !== "object")
    return null;
  return value;
}
function buildForensicPipelines(liveness) {
  if (!liveness)
    return [];
  const defs = [
    {
      key: "screenReplay",
      labelKey: "smartScan.liveness.pipeline.screenReplay",
      descKey: "smartScan.liveness.pipeline.screenReplayDesc",
      icon: "screenshot_monitor",
      enabled: Boolean(liveness.validateScreenReplay),
      prob: liveness.screenReplayProbability ?? liveness.decisionConfidence?.["screenReplay"],
      score: liveness.sreenReplayScore,
      calibration: liveness.screenReplayCalibration ?? liveness.sreenReplayCalibration,
      warnings: liveness.screenReplayWarnings,
      errors: liveness.screenReplayErrors
    },
    {
      key: "printedCopy",
      labelKey: "smartScan.liveness.pipeline.printedCopy",
      descKey: "smartScan.liveness.pipeline.printedCopyDesc",
      icon: "print",
      enabled: Boolean(liveness.validatePrintedCopy),
      prob: liveness.printedCopyProbability ?? liveness.decisionConfidence?.["printedCopy"],
      score: liveness.printedCopyScore,
      calibration: liveness.printedCopyCalibration,
      warnings: liveness.printedCopyWarnings,
      errors: liveness.printedCopyErrors
    },
    {
      key: "portraitSubstitution",
      labelKey: "smartScan.liveness.pipeline.portraitSubstitution",
      descKey: "smartScan.liveness.pipeline.portraitSubstitutionDesc",
      icon: "portrait",
      enabled: Boolean(liveness.validatePortraitSubstitution),
      prob: liveness.portraitSubstitutionProbability ?? liveness.decisionConfidence?.["portraitSubstitution"],
      score: liveness.portraitSubstitutionScore,
      calibration: liveness.portraitSubstitutionCalibration,
      warnings: liveness.portraitSubstitutionWarnings,
      errors: liveness.portraitSubstitutionErrors
    },
    {
      key: "digitalManipulation",
      labelKey: "smartScan.liveness.pipeline.digitalManipulation",
      descKey: "smartScan.liveness.pipeline.digitalManipulationDesc",
      icon: "auto_fix_high",
      enabled: Boolean(liveness.validateDigitalManipulation),
      prob: liveness.digitalManipulationProbability ?? liveness.decisionConfidence?.["digitalManipulation"],
      score: liveness.digitalManipulationScore,
      calibration: liveness.digitalManipulationCalibration,
      warnings: liveness.digitalManipulationWarnings,
      errors: liveness.digitalManipulationErrors
    }
  ];
  return defs.map((d) => {
    const calibration = resolveCalibration(d.calibration);
    const thresholdPercent = CALIBRATION_THRESHOLDS[calibration];
    const rawMetric = d.score != null && Number.isFinite(Number(d.score)) ? d.score : d.prob;
    const probabilityPercent = d.enabled ? normalizeLivenessPercent(rawMetric) : 0;
    const warnings = Array.isArray(d.warnings) ? d.warnings.filter(Boolean) : [];
    const errors = Array.isArray(d.errors) ? d.errors.filter(Boolean) : [];
    return {
      key: d.key,
      labelKey: d.labelKey,
      descKey: d.descKey,
      icon: d.icon,
      enabled: d.enabled,
      probabilityPercent,
      thresholdPercent,
      calibration,
      passed: d.enabled ? probabilityPercent >= thresholdPercent && errors.length === 0 : true,
      warnings,
      errors
    };
  });
}
function humanizeQualityWarning(code) {
  const trimmed = String(code || "").trim();
  if (!trimmed)
    return "";
  const upper = trimmed.toUpperCase();
  if (QUALITY_WARNING_LABELS[upper])
    return QUALITY_WARNING_LABELS[upper];
  return trimmed.replace(/[_-]+/g, " ").toLowerCase().replace(/^./, (ch) => ch.toUpperCase());
}
function sanitizeLivenessForRawJson(liveness) {
  if (!liveness)
    return null;
  const copy = __objRest(liveness, []);
  delete copy["provider"];
  delete copy["rawResponse"];
  return copy;
}

export {
  CALIBRATION_THRESHOLDS,
  normalizeLivenessPercent,
  resolveCalibration,
  buildDefaultLivenessConfig,
  countEnabledPipelines,
  buildLivenessRequestPayload,
  resolveDocumentLivenessObject,
  buildForensicPipelines,
  humanizeQualityWarning,
  sanitizeLivenessForRawJson
};
//# sourceMappingURL=chunk-SUJVP6DZ.js.map
