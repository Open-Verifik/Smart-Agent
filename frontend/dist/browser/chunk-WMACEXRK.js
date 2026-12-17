import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  HttpClient,
  Injectable,
  catchError,
  map,
  of,
  setClassMetadata,
  shareReplay,
  signal,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-H6CGBOPK.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/report-theme/report-theme.model.ts
var REPORT_THEME_IDS = ["premium_dark", "light_cards", "editorial", "dashboard"];
var CABIFY_DRIVER_PROFILE = "cabify_driver";
var THEME_FONT_OPTIONS = ["Manrope", "Fraunces", "Newsreader", "Source Sans 3", "Inter"];
var THEME_BLOCK_KINDS = [
  "coverPage",
  "scoreGauge",
  "categoryBreakdown",
  "checkTable",
  "findings",
  "sources"
];
var THEME_SECTION_TYPE = {
  coverPage: "coverPage",
  scoreGauge: "scoreGauge",
  categoryBreakdown: "categoryBreakdown",
  checkTable: "checkTable",
  findings: "findings",
  sources: "sources"
};
var isReportThemeId = (value) => typeof value === "string" && REPORT_THEME_IDS.includes(value);
var normalizeReportThemeId = (value) => {
  const raw = typeof value === "string" ? value : value && typeof value === "object" && typeof value.id === "string" ? value.id : null;
  if (!raw)
    return null;
  if (raw === "smart_enroll_v2")
    return "light_cards";
  return isReportThemeId(raw) ? raw : null;
};
var themeBlockKindFromType = (type) => {
  if (!type)
    return null;
  const found = THEME_BLOCK_KINDS.find((kind) => THEME_SECTION_TYPE[kind] === type);
  return found ?? null;
};
var defaultScoreSettings = () => ({
  enabled: true,
  profile: CABIFY_DRIVER_PROFILE,
  format: "percent"
});
var normalizeScoreSettings = (value) => {
  const base = defaultScoreSettings();
  if (!value)
    return __spreadProps(__spreadValues({}, base), { enabled: false });
  const format = value.format === "unit" || value.format === "percent" ? value.format : base.format;
  const profile = typeof value.profile === "string" && value.profile.trim() ? value.profile.trim() : base.profile;
  return {
    enabled: value.enabled === true,
    profile,
    format
  };
};
var isReportThemeLocale = (value) => value === "en" || value === "es" || value === "pt";
var parseReportThemeLocale = (value) => {
  if (typeof value !== "string")
    return void 0;
  const normalized = value.trim().toLowerCase().replace(/_/g, "-");
  if (!normalized)
    return void 0;
  const primary = normalized.split("-")[0];
  return isReportThemeLocale(primary) ? primary : void 0;
};
var firstReportLocale = (...values) => {
  for (const value of values) {
    const parsed = parseReportThemeLocale(value);
    if (parsed)
      return parsed;
  }
  return void 0;
};
var normalizeReportThemeLocale = (value, fallback = "es") => parseReportThemeLocale(value) ?? fallback;
var sharedDefaults = {
  logoText: "verifik",
  showVerifiedBadge: true,
  density: "balanced",
  locale: "es",
  coverTitle: "",
  eyebrow: "",
  headlineApprove: "",
  headlineReview: "",
  headlineReject: "",
  legalNote: "",
  showWeights: true,
  showDeductions: true,
  showFields: true,
  showHowItWorks: true
};
var TOKEN_PRESETS = {
  premium_dark: __spreadProps(__spreadValues({}, sharedDefaults), {
    logo: "",
    cover: "#0b1730",
    accent: "#8b7cff",
    brand: "#c4b8ff",
    page: "#07111f",
    surface: "#101b2d",
    card: "#162338",
    ink: "#f4f7fb",
    muted: "#93a0b5",
    success: "#3dd68c",
    warning: "#f5a524",
    danger: "#fb7185",
    line: "rgba(255,255,255,0.08)",
    displayFont: "Manrope",
    bodyFont: "Manrope"
  }),
  light_cards: __spreadProps(__spreadValues({}, sharedDefaults), {
    logo: "",
    cover: "#e8ebe6",
    accent: "#6d4aff",
    brand: "#6d4aff",
    page: "#e6ebe3",
    surface: "#ffffff",
    card: "#f3f6f1",
    ink: "#142018",
    muted: "#5d6b63",
    success: "#1f9d55",
    warning: "#d97706",
    danger: "#dc2626",
    line: "#e3e8e1",
    displayFont: "Manrope",
    bodyFont: "Manrope"
  }),
  editorial: __spreadProps(__spreadValues({}, sharedDefaults), {
    logo: "",
    cover: "#fffdf8",
    accent: "#5b4dff",
    brand: "#161616",
    page: "#f6f3ec",
    surface: "#fbfaf6",
    card: "#ffffff",
    ink: "#1a1a1a",
    muted: "#6f6a64",
    success: "#1f8a4c",
    warning: "#b45309",
    danger: "#b91c1c",
    line: "#e4dfd6",
    displayFont: "Manrope",
    bodyFont: "Source Sans 3"
  }),
  dashboard: __spreadProps(__spreadValues({}, sharedDefaults), {
    logo: "",
    cover: "#f6f7fb",
    accent: "#6d4aff",
    brand: "#6d4aff",
    page: "#eef0f6",
    surface: "#ffffff",
    card: "#f6f7fb",
    ink: "#1c2033",
    muted: "#6d7388",
    success: "#22a559",
    warning: "#f08a24",
    danger: "#e11d48",
    line: "#e6e8f0",
    displayFont: "Manrope",
    bodyFont: "Manrope"
  })
};
var defaultThemeTokens = (theme) => __spreadValues({}, TOKEN_PRESETS[theme]);
var str = (val) => typeof val === "string" ? val : "";
var extractReportThemeConfig = (rawTheme, rawTokens, rawScoreSettings, rawScale) => {
  const themeId = normalizeReportThemeId(rawTheme);
  const base = defaultThemeTokens(themeId ?? "premium_dark");
  const obj = rawTheme && typeof rawTheme === "object" && !Array.isArray(rawTheme) ? rawTheme : null;
  const objTokens = obj?.["tokens"] && typeof obj["tokens"] === "object" ? obj["tokens"] : null;
  const colors = objTokens?.["colors"] && typeof objTokens["colors"] === "object" ? objTokens["colors"] : null;
  const fonts = objTokens?.["fonts"] && typeof objTokens["fonts"] === "object" ? objTokens["fonts"] : null;
  const headlines = obj?.["headlines"] && typeof obj["headlines"] === "object" ? obj["headlines"] : null;
  const merged = __spreadProps(__spreadValues(__spreadValues({}, base), rawTokens ?? {}), {
    logo: str(rawTokens?.logo) || str(objTokens?.["logoUrl"]) || str(objTokens?.["logo"]) || base.logo,
    logoText: str(rawTokens?.logoText) || str(objTokens?.["logoText"]) || str(obj?.["logoText"]) || base.logoText,
    showVerifiedBadge: rawTokens?.showVerifiedBadge ?? (typeof obj?.["showVerifiedBadge"] === "boolean" ? obj["showVerifiedBadge"] : base.showVerifiedBadge),
    density: rawTokens?.density ?? (obj?.["density"] === "compact" || obj?.["density"] === "balanced" || obj?.["density"] === "full" ? obj["density"] : base.density),
    locale: firstReportLocale(rawTokens?.locale, obj?.["locale"], objTokens?.["locale"]) ?? base.locale,
    coverTitle: str(rawTokens?.coverTitle) || str(obj?.["coverTitle"]) || base.coverTitle,
    eyebrow: str(rawTokens?.eyebrow) || str(obj?.["eyebrow"]) || base.eyebrow,
    headlineApprove: str(rawTokens?.headlineApprove) || str(headlines?.["approve"]) || base.headlineApprove,
    headlineReview: str(rawTokens?.headlineReview) || str(headlines?.["review"]) || base.headlineReview,
    headlineReject: str(rawTokens?.headlineReject) || str(headlines?.["reject"]) || base.headlineReject,
    legalNote: str(rawTokens?.legalNote) || str(obj?.["legalNote"]) || base.legalNote,
    showWeights: rawTokens?.showWeights ?? (typeof obj?.["showWeights"] === "boolean" ? obj["showWeights"] : base.showWeights),
    showDeductions: rawTokens?.showDeductions ?? (typeof obj?.["showDeductions"] === "boolean" ? obj["showDeductions"] : base.showDeductions),
    showFields: rawTokens?.showFields ?? (typeof obj?.["showFields"] === "boolean" ? obj["showFields"] : base.showFields),
    showHowItWorks: rawTokens?.showHowItWorks ?? (typeof obj?.["showHowItWorks"] === "boolean" ? obj["showHowItWorks"] : base.showHowItWorks),
    accent: str(rawTokens?.accent) || str(objTokens?.["accent"]) || str(obj?.["accent"]) || base.accent,
    brand: str(rawTokens?.brand) || str(objTokens?.["brand"]) || str(colors?.["mark"]) || base.brand,
    cover: str(rawTokens?.cover) || str(colors?.["cover"]) || str(objTokens?.["cover"]) || base.cover,
    page: str(rawTokens?.page) || str(colors?.["page"]) || base.page,
    surface: str(rawTokens?.surface) || str(colors?.["coverCard"]) || base.surface,
    card: str(rawTokens?.card) || str(colors?.["card"]) || base.card,
    ink: str(rawTokens?.ink) || str(colors?.["ink"]) || base.ink,
    muted: str(rawTokens?.muted) || str(colors?.["label"]) || base.muted,
    line: str(rawTokens?.line) || str(colors?.["line"]) || base.line,
    success: str(rawTokens?.success) || str(colors?.["success"]) || base.success,
    warning: str(rawTokens?.warning) || str(colors?.["warning"]) || base.warning,
    danger: str(rawTokens?.danger) || str(colors?.["danger"]) || base.danger,
    displayFont: str(rawTokens?.displayFont) || str(fonts?.["display"]) || base.displayFont,
    bodyFont: str(rawTokens?.bodyFont) || str(fonts?.["body"]) || base.bodyFont
  });
  const scoreBase = normalizeScoreSettings(rawScoreSettings);
  const scaleFromObj = obj?.["scoreScale"] === "unit" || obj?.["scoreScale"] === "percent" ? obj["scoreScale"] : null;
  const scoreSettings = {
    enabled: typeof rawScoreSettings?.enabled === "boolean" ? rawScoreSettings.enabled : typeof obj?.["scoreEnabled"] === "boolean" ? obj["scoreEnabled"] : true,
    profile: rawScoreSettings?.profile && rawScoreSettings.profile.trim() || str(obj?.["scoreProfile"]) || scoreBase.profile,
    format: rawScale ?? scaleFromObj ?? scoreBase.format
  };
  return { themeId, tokens: merged, scoreSettings };
};
var toBackendReportThemePayload = (themeId, tokens, scoreSettings, blocks) => {
  const headlines = {};
  if (tokens.headlineApprove.trim())
    headlines.approve = tokens.headlineApprove.trim();
  if (tokens.headlineReview.trim())
    headlines.review = tokens.headlineReview.trim();
  if (tokens.headlineReject.trim())
    headlines.reject = tokens.headlineReject.trim();
  return __spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
    id: themeId,
    locale: firstReportLocale(tokens.locale) ?? "es",
    scoreScale: scoreSettings.format,
    scoreEnabled: scoreSettings.enabled,
    scoreProfile: scoreSettings.profile,
    density: tokens.density || "balanced",
    showVerifiedBadge: tokens.showVerifiedBadge !== false,
    showWeights: tokens.showWeights !== false,
    showDeductions: tokens.showDeductions !== false,
    showFields: tokens.showFields !== false,
    showHowItWorks: tokens.showHowItWorks !== false
  }, tokens.eyebrow.trim() ? { eyebrow: tokens.eyebrow.trim() } : {}), tokens.coverTitle.trim() ? { coverTitle: tokens.coverTitle.trim() } : {}), tokens.legalNote.trim() ? { legalNote: tokens.legalNote.trim() } : {}), Object.keys(headlines).length ? { headlines } : {}), {
    blocks: blocks?.length ? blocks : ["cover", "executive", "categoryDetail", "sources"],
    tokens: __spreadProps(__spreadValues({
      logoText: tokens.logoText.trim() || "verifik"
    }, tokens.logo.trim() ? { logoUrl: tokens.logo.trim() } : {}), {
      accent: tokens.accent,
      colors: {
        cover: tokens.cover || tokens.surface,
        mark: tokens.brand,
        page: tokens.page,
        card: tokens.card,
        ink: tokens.ink,
        label: tokens.muted,
        success: tokens.success,
        warning: tokens.warning,
        danger: tokens.danger
      },
      fonts: {
        display: tokens.displayFont,
        body: tokens.bodyFont
      }
    })
  });
};
var readThemeBlockConfig = (config) => {
  const raw = config && typeof config === "object" ? config : {};
  const eyebrow = typeof raw["eyebrow"] === "string" ? raw["eyebrow"] : "";
  return {
    eyebrow,
    showWeights: raw["showWeights"] !== false,
    showDeductions: raw["showDeductions"] !== false,
    showFields: raw["showFields"] !== false
  };
};
var themeBlockToggleSupport = (kind) => ({
  showWeights: kind === "categoryBreakdown",
  showFields: kind === "checkTable",
  showDeductions: kind === "checkTable"
});
var fontStack = (family) => `"${family}", Manrope, "Source Sans 3", system-ui, sans-serif`;

// src/app/modules/smart-batch/report-theme/report-theme.format.ts
var decisionForScore = (value) => {
  const points = value * 100;
  if (points >= 90)
    return "approve";
  if (points >= 70)
    return "review";
  return "reject";
};
var formatScore = (value, format) => {
  if (!Number.isFinite(value))
    return format === "unit" ? "0.00" : "0";
  const clamped = Math.max(0, Math.min(1, value));
  if (format === "unit")
    return clamped.toFixed(2);
  return `${Math.round(clamped * 100)}%`;
};
var formatScaleMax = (format) => format === "unit" ? "1" : "100";
var formatWeight = (weight) => `${Math.round(weight * 100)}%`;
var formatDeduction = (deduction, format) => {
  if (format === "unit")
    return `\u2212${deduction.toFixed(2)}`;
  const points = deduction * 100;
  const digits = Math.abs(points - Math.round(points)) < 0.05 ? String(Math.round(points)) : points.toFixed(1);
  return `\u2212${digits}%`;
};
var categoryShare = (category) => Math.max(0, category.score) * Math.max(0, category.weight);
var axisAngle = (index, count) => -Math.PI / 2 + index * 2 * Math.PI / count;
var radarPoint = (index, count, score, cx, cy, radius) => {
  const angle = axisAngle(index, count);
  const reach = radius * Math.max(0, Math.min(1, score));
  return {
    x: cx + reach * Math.cos(angle),
    y: cy + reach * Math.sin(angle)
  };
};
var radarPolygon = (scores, cx, cy, radius) => scores.map((score, index) => {
  const point = radarPoint(index, scores.length, score, cx, cy, radius);
  return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
}).join(" ");
var radarLabelPoint = (index, count, cx, cy, radius) => radarPoint(index, count, 1, cx, cy, radius);

// src/app/modules/smart-batch/report-theme/report-theme.sample.ts
var t = (locale, copy) => copy[locale];
var maskDoc = (val) => {
  const s = String(val ?? "").trim();
  if (!s)
    return "\u2014";
  return s.length <= 4 ? s : `\u2022\u2022\u2022\u2022${s.slice(-4)}`;
};
var formatCop = (val) => {
  const num = Number(String(val ?? "").replace(/[^0-9.-]/g, ""));
  if (!Number.isFinite(num) || num <= 0)
    return null;
  return `$${Math.round(num).toLocaleString("es-CO")} COP`;
};
var firstPayloadByPrefix = (results, steps, predicate) => {
  for (const step of steps) {
    const code = step.featureCode || step.appFeature?.code || "";
    if (predicate(code) && results[step.sequence])
      return results[step.sequence];
  }
  return null;
};
var buildScoreModelFromSampleData = (sample, settings, language = "es") => {
  const locale = normalizeReportThemeLocale(language);
  const profile = settings?.profile || sample.scoreProfile || "cabify_driver";
  const input = sample.inputData ?? {};
  const results = sample.results ?? {};
  const rawSteps = Array.isArray(sample.steps) ? sample.steps.filter((s) => s.enabled !== false) : [];
  const steps = rawSteps.length ? rawSteps : Object.keys(results).map((k) => Number(k)).filter((n) => Number.isFinite(n)).sort((a, b) => a - b).map((sequence) => ({
    sequence,
    enabled: true,
    featureCode: `step_${sequence}`,
    name: t(locale, { en: `Step ${sequence}`, es: `Paso ${sequence}`, pt: `Etapa ${sequence}` })
  }));
  const errors = Array.isArray(sample.errors) ? sample.errors : [];
  if (!steps.length && !Object.keys(results).length && !Object.keys(input).length) {
    return syntheticVerificationScore(profile, locale);
  }
  const runPayload = firstPayloadByPrefix(results, steps, (c) => c.includes("vehicle_complete")) ?? Object.values(results).find((r) => r && typeof r === "object" && "informacionGeneral" in r) ?? null;
  const simitPayload = firstPayloadByPrefix(results, steps, (c) => c.includes("simit")) ?? Object.values(results).find((r) => r && typeof r === "object" && ("multas" in r || "fines" in r)) ?? null;
  const fasecoldaPayload = firstPayloadByPrefix(results, steps, (c) => c.includes("valores_fasecolda")) ?? Object.values(results).find((r) => r && typeof r === "object" && "valueModel" in r) ?? null;
  const claimsPayload = firstPayloadByPrefix(results, steps, (c) => c.includes("sinister_fasecolda")) ?? Object.values(results).find((r) => r && typeof r === "object" && ("sinister" in r || "claims" in r)) ?? null;
  const gen = runPayload?.informacionGeneral ?? {};
  const isVehicle = Boolean(runPayload || fasecoldaPayload || profile === "fleet" || profile === "vehicle_purchase" || input["plate"] && !input["fullName"]);
  const errSteps = new Set(errors.map((e) => Number(e.step)));
  const checks = [];
  const findings = [];
  const sources = [];
  const categories = [];
  if (isVehicle) {
    const plate = String(gen.noPlaca || runPayload?.plate || input["plate"] || "DSV067");
    const makeModel = [gen.marca || fasecoldaPayload?.marke, gen.linea || fasecoldaPayload?.line1, gen.modelo].filter(Boolean).join(" ");
    const latestSoat = Array.isArray(runPayload?.soat) ? runPayload.soat[0] : null;
    const latestRtm = Array.isArray(runPayload?.tecnoMecanica) ? runPayload.tecnoMecanica[0] : null;
    const soatOk = latestSoat ? /vigente/i.test(String(latestSoat.estado || "")) : true;
    const rtmOk = latestRtm ? latestRtm.vigente === "SI" || /vigente|aprobad/i.test(String(latestRtm.estado || "")) : true;
    const fineCount = Array.isArray(simitPayload?.fines) ? simitPayload.fines.length : Array.isArray(simitPayload?.multas) ? simitPayload.multas.length : Number(simitPayload?.cantMultasPagar ?? 0);
    const latestVal = Array.isArray(fasecoldaPayload?.valueModel) ? fasecoldaPayload.valueModel.find((v) => String(v.modelo) === String(gen.modelo)) ?? fasecoldaPayload.valueModel[0] : null;
    const valCop = latestVal?.valor ? formatCop(Number(latestVal.valor) * 1e3) : null;
    const claimsCount = Array.isArray(claimsPayload?.sinister) ? claimsPayload.sinister.length : Number(claimsPayload?.totalClaims ?? 0);
    const vehicleStatus = soatOk && rtmOk && fineCount === 0 && claimsCount === 0 ? "clear" : "review";
    const scoreVal = vehicleStatus === "clear" ? 1 : 0.85;
    categories.push({
      id: "vehicle",
      labelKey: "reportTheme.sample.catVehicle",
      label: t(locale, { en: "Vehicle", es: "Veh\xEDculo", pt: "Ve\xEDculo" }),
      score: scoreVal,
      weight: 0.7
    });
    categories.push({
      id: "driving",
      labelKey: "reportTheme.sample.catDriving",
      label: t(locale, { en: "Traffic & Fines", es: "Tr\xE1nsito y multas", pt: "Tr\xE2nsito e multas" }),
      score: fineCount === 0 ? 1 : 0.75,
      weight: 0.3
    });
    checks.push({
      id: "vehicle_registry",
      labelKey: "reportTheme.sample.catVehicle",
      label: t(locale, {
        en: "Vehicle registry & status",
        es: "Registro oficial del veh\xEDculo",
        pt: "Registro oficial do ve\xEDculo"
      }),
      status: "clear",
      score: 1,
      deduction: 0,
      fields: [
        { labelKey: "reportTheme.sample.fieldPlate", label: t(locale, { en: "Plate", es: "Placa", pt: "Placa" }), value: plate },
        { labelKey: "reportTheme.sample.vehicle", label: t(locale, { en: "Vehicle", es: "Veh\xEDculo", pt: "Ve\xEDculo" }), value: makeModel || plate },
        { labelKey: "reportTheme.sample.status", label: t(locale, { en: "Status", es: "Estado", pt: "Status" }), value: String(gen.estadoDelVehiculo || "ACTIVO") }
      ]
    });
    checks.push({
      id: "soat",
      labelKey: "reportTheme.sample.soat",
      label: t(locale, {
        en: "Mandatory insurance (SOAT)",
        es: "Seguro obligatorio (SOAT)",
        pt: "Seguro obrigat\xF3rio (SOAT)"
      }),
      status: soatOk ? "clear" : "review",
      score: soatOk ? 1 : 0.6,
      deduction: soatOk ? 0 : 0.4,
      fields: [
        { labelKey: "reportTheme.sample.status", label: t(locale, { en: "Status", es: "Estado", pt: "Status" }), value: latestSoat?.estado || "VIGENTE" },
        ...latestSoat?.fechaVencimiento ? [{ labelKey: "reportTheme.sample.fieldValidUntil", label: t(locale, { en: "Expires", es: "Vence", pt: "Validade" }), value: String(latestSoat.fechaVencimiento) }] : []
      ]
    });
    checks.push({
      id: "rtm",
      labelKey: "reportTheme.sample.rtm",
      label: t(locale, {
        en: "Technical inspection",
        es: "Revisi\xF3n t\xE9cnico-mec\xE1nica",
        pt: "Inspe\xE7\xE3o t\xE9cnico-mec\xE2nica"
      }),
      status: rtmOk ? "clear" : "review",
      score: rtmOk ? 1 : 0.6,
      deduction: rtmOk ? 0 : 0.4,
      fields: [
        {
          labelKey: "reportTheme.sample.status",
          label: t(locale, { en: "Status", es: "Estado", pt: "Status" }),
          value: rtmOk ? t(locale, { en: "Valid", es: "Vigente", pt: "V\xE1lido" }) : String(latestRtm?.estado || t(locale, { en: "Expired", es: "Vencida", pt: "Vencida" }))
        },
        ...latestRtm?.fechaVencimiento ? [{ labelKey: "reportTheme.sample.fieldValidUntil", label: t(locale, { en: "Expires", es: "Vence", pt: "Validade" }), value: String(latestRtm.fechaVencimiento) }] : []
      ]
    });
    if (simitPayload) {
      checks.push({
        id: "fines",
        labelKey: "reportTheme.sample.fines",
        label: t(locale, { en: "Traffic citations", es: "Comparendos e infracciones", pt: "Infra\xE7\xF5es de tr\xE2nsito" }),
        status: fineCount === 0 ? "clear" : "review",
        score: fineCount === 0 ? 1 : 0.75,
        deduction: fineCount === 0 ? 0 : 0.25,
        fields: [{ labelKey: "reportTheme.sample.fines", label: t(locale, { en: "Pending", es: "Pendientes", pt: "Pendentes" }), value: String(fineCount) }]
      });
    }
    if (valCop) {
      checks.push({
        id: "valuation",
        labelKey: "reportTheme.sample.valuation",
        label: t(locale, { en: "Commercial valuation", es: "Valoraci\xF3n comercial", pt: "Avalia\xE7\xE3o comercial" }),
        status: "clear",
        score: 1,
        deduction: 0,
        fields: [{ labelKey: "reportTheme.sample.valuation", label: t(locale, { en: "Guide value", es: "Valor gu\xEDa", pt: "Valor de refer\xEAncia" }), value: valCop }]
      });
    }
    findings.push({
      tone: vehicleStatus === "clear" ? "success" : "warning",
      titleKey: "vehicle_status",
      title: vehicleStatus === "clear" ? t(locale, {
        en: "Active vehicle & valid coverages",
        es: "Veh\xEDculo activo y coberturas al d\xEDa",
        pt: "Ve\xEDculo ativo e coberturas em dia"
      }) : t(locale, {
        en: "Check coverage expiry",
        es: "Revisar vigencia o hallazgos",
        pt: "Verificar validade ou achados"
      }),
      detailKey: "vehicle_detail",
      detail: `${plate} \xB7 ${makeModel || ""} \xB7 ${valCop || t(locale, { en: "SOAT & inspection verified", es: "SOAT y t\xE9cnico-mec\xE1nica verificados", pt: "SOAT e inspe\xE7\xE3o verificados" })}`
    });
    for (const s of steps) {
      const hasErr = errSteps.has(s.sequence);
      const hasRes = Boolean(results[s.sequence]);
      sources.push({
        nameKey: s.name || s.featureCode || t(locale, { en: `Step ${s.sequence}`, es: `Paso ${s.sequence}`, pt: `Etapa ${s.sequence}` }),
        name: s.name || s.featureCode || t(locale, { en: `Step ${s.sequence}`, es: `Paso ${s.sequence}`, pt: `Etapa ${s.sequence}` }),
        status: hasErr ? "error" : hasRes ? "ok" : "empty",
        reference: String(s.featureCode || s.sequence),
        consultedAt: "15:42"
      });
    }
    return {
      profile,
      rulesVersion: "1.1.0",
      value: scoreVal,
      decision: decisionForScore(scoreVal),
      coverage: steps.length ? Math.round((steps.length - errSteps.size) / steps.length * 100) / 100 : 1,
      confidence: "high",
      checkCount: checks.length,
      reviewCount: checks.filter((c) => c.status === "review").length,
      isVehicle: true,
      subjectName: makeModel ? `${plate} \xB7 ${makeModel}` : plate,
      documentLabel: t(locale, { en: "Plate", es: "Placa", pt: "Placa" }),
      documentMasked: plate,
      plate,
      licenseClass: [gen.claseVehiculo, gen.tipoServicio].filter(Boolean).join(" \xB7 ") || "\u2014",
      reportNumber: sample.reportId || "SR-CO-VEH-0001",
      issuedLabel: t(locale, {
        en: "Nov 9, 2026, 13:42 COT",
        es: "9 nov 2026, 13:42 COT",
        pt: "9 nov 2026, 13:42 COT"
      }),
      verificationCode: `VK-${plate}`,
      weightedAverage: scoreVal,
      deductions: Math.round((1 - scoreVal) * 100) / 100,
      eyebrowText: t(locale, {
        en: "Verification report \xB7 Vehicles \xB7 Colombia",
        es: "Informe de verificaci\xF3n \xB7 Veh\xEDculos \xB7 Colombia",
        pt: "Relat\xF3rio de verifica\xE7\xE3o \xB7 Ve\xEDculos \xB7 Col\xF4mbia"
      }),
      coverTitleText: t(locale, {
        en: "Vehicle verification",
        es: "Verificaci\xF3n de veh\xEDculo",
        pt: "Verifica\xE7\xE3o de ve\xEDculo"
      }),
      headlineText: vehicleStatus === "clear" ? t(locale, { en: "Vehicle approved", es: "Veh\xEDculo aprobado", pt: "Ve\xEDculo aprovado" }) : t(locale, { en: "Manual vehicle review", es: "Revisi\xF3n manual del veh\xEDculo", pt: "Revis\xE3o manual do ve\xEDculo" }),
      summaryText: t(locale, {
        en: "Registry status, mandatory insurance, inspection, and traffic history evaluated.",
        es: "Se verificaron registro oficial, SOAT, t\xE9cnico-mec\xE1nica y comparendos de tr\xE1nsito.",
        pt: "Registro oficial, seguro obrigat\xF3rio, inspe\xE7\xE3o e hist\xF3rico de tr\xE2nsito avaliados."
      }),
      subjectRows: [
        { label: t(locale, { en: "Plate", es: "Placa", pt: "Placa" }), value: plate, ok: true },
        { label: t(locale, { en: "Vehicle", es: "Veh\xEDculo", pt: "Ve\xEDculo" }), value: makeModel || "\u2014", ok: true },
        { label: "SOAT", value: latestSoat?.estado || "VIGENTE", ok: soatOk },
        {
          label: t(locale, { en: "Valuation", es: "Valor comercial", pt: "Valor comercial" }),
          value: valCop || (fineCount === 0 ? t(locale, { en: "Clear", es: "Sin multas", pt: "Sem multas" }) : `${fineCount}`),
          ok: fineCount === 0
        }
      ],
      categories,
      checks,
      findings,
      sources
    };
  }
  const r1 = (steps[0] ? results[steps[0].sequence] : null) ?? Object.values(results)[0] ?? {};
  const fullName = String(input["fullName"] || r1?.fullName || t(locale, { en: "Sample Citizen", es: "Ciudadano de muestra", pt: "Cidad\xE3o de exemplo" }));
  const docType = String(input["documentType"] || "CC");
  const docNum = maskDoc(input["documentNumber"] || r1?.documentNumber || "1000000001");
  const isDriver = Boolean(profile.includes("driver") || sample.batchName?.toLowerCase().includes("conductor"));
  for (const s of steps) {
    const hasErr = errSteps.has(s.sequence);
    const res = results[s.sequence];
    const code = s.featureCode || s.appFeature?.code || "";
    const title = s.name || code.replace(/_/g, " ") || t(locale, { en: `Check ${s.sequence}`, es: `Consulta ${s.sequence}`, pt: `Consulta ${s.sequence}` });
    const criminalHit = Boolean(res?.hasRecord) || Array.isArray(res?.antecedentes) && res.antecedentes.length > 0 || Array.isArray(res?.data) && res.data.some((entry) => entry?.hasSanctions || entry?.inhabilidad);
    const listHit = Boolean(res?.isPep) || Boolean(res?.foundInOFAC) || Boolean(res?.foundInONU) || Boolean(res?.foundInInterpol) || Boolean(res?.foundInEU);
    const judicialCount = Array.isArray(res?.procesos) ? res.procesos.length : 0;
    const hit = criminalHit || listHit;
    const status = hit ? "review" : "clear";
    const score = hit ? 0.75 : hasErr ? 0.95 : 1;
    const deduction = hit ? 0.08 : 0;
    const detailValue = hasErr ? t(locale, { en: "Source timeout", es: "No respondi\xF3", pt: "Fonte n\xE3o respondeu" }) : hit ? t(locale, { en: "Record found \u2014 review", es: "Hallazgo para revisi\xF3n", pt: "Registro encontrado \u2014 revis\xE3o" }) : judicialCount > 0 ? t(locale, {
      en: `${judicialCount} civil filings (plaintiff)`,
      es: `${judicialCount} procesos (demandante)`,
      pt: `${judicialCount} processos (autor)`
    }) : t(locale, { en: "Clear", es: "Sin hallazgos", pt: "Sem ocorr\xEAncias" });
    checks.push({
      id: code || `step_${s.sequence}`,
      labelKey: title,
      label: title,
      status,
      score,
      deduction,
      fields: [{ labelKey: title, label: t(locale, { en: "Result", es: "Resultado", pt: "Resultado" }), value: detailValue }]
    });
    sources.push({
      nameKey: title,
      name: title,
      status: hasErr ? "error" : res ? "ok" : "empty",
      reference: code || String(s.sequence),
      consultedAt: "15:42"
    });
  }
  const totalDeductions = Math.round(checks.reduce((acc, c) => acc + c.deduction, 0) * 100) / 100;
  const hitChecks = checks.filter((c) => c.status !== "clear");
  const overallScore = Math.max(0.5, Math.round((1 - Math.min(0.4, totalDeductions)) * 100) / 100);
  const coverage = steps.length ? Math.round((steps.length - errSteps.size) / steps.length * 100) / 100 : 1;
  const bgScore = hitChecks.length ? 0.78 : 1;
  categories.push({ id: "identity", labelKey: "reportTheme.sample.catIdentity", label: t(locale, { en: "Identity", es: "Identidad", pt: "Identidade" }), score: 1, weight: 0.3 }, { id: "records", labelKey: "reportTheme.sample.catBackground", label: t(locale, { en: "Background", es: "Antecedentes", pt: "Antecedentes" }), score: bgScore, weight: 0.35 }, { id: "judicial", labelKey: "reportTheme.sample.catDriving", label: t(locale, { en: "Judicial & Fiscal", es: "Judicial y fiscal", pt: "Judicial e fiscal" }), score: errSteps.size ? 0.95 : 1, weight: 0.2 }, { id: "watchlists", labelKey: "reportTheme.sample.catLists", label: t(locale, { en: "Lists & PEP", es: "Listas y PEP", pt: "Listas e PEP" }), score: 1, weight: 0.15 });
  findings.push({
    tone: "success",
    titleKey: "identity_verified",
    title: t(locale, {
      en: "Document & identity confirmed",
      es: "Documento e identidad verificados",
      pt: "Documento e identidade confirmados"
    }),
    detailKey: "identity_verified_detail",
    detail: `${fullName} \xB7 ${docType} ${docNum}`
  });
  if (hitChecks.length) {
    findings.push({
      tone: "warning",
      titleKey: "records_review",
      title: t(locale, {
        en: `${hitChecks.length} check(s) require manual review`,
        es: `${hitChecks.length} consulta(s) con hallazgo para revisi\xF3n`,
        pt: `${hitChecks.length} verifica\xE7\xE3o(\xF5es) requer(em) revis\xE3o manual`
      }),
      detailKey: "records_review_detail",
      detail: hitChecks.map((c) => c.label).join(", ")
    });
  }
  if (errSteps.size > 0) {
    findings.push({
      tone: "info",
      titleKey: "source_timeout",
      title: t(locale, {
        en: `${errSteps.size} external source did not respond`,
        es: `${errSteps.size} fuente externa no respondi\xF3 a tiempo`,
        pt: `${errSteps.size} fonte externa n\xE3o respondeu a tempo`
      }),
      detailKey: "source_timeout_detail",
      detail: t(locale, {
        en: `${steps.length - errSteps.size} of ${steps.length} sources verified (${Math.round(coverage * 100)}% coverage).`,
        es: `Se completaron ${steps.length - errSteps.size} de ${steps.length} consultas (${Math.round(coverage * 100)}% de cobertura).`,
        pt: `${steps.length - errSteps.size} de ${steps.length} fontes verificadas (${Math.round(coverage * 100)}% de cobertura).`
      })
    });
  } else {
    findings.push({
      tone: "success",
      titleKey: "identity_summary",
      title: t(locale, {
        en: "Official checks completed",
        es: "Consultas oficiales completadas",
        pt: "Consultas oficiais conclu\xEDdas"
      }),
      detailKey: "identity_detail",
      detail: t(locale, {
        en: `${steps.length} sources verified with ${Math.round(coverage * 100)}% coverage.`,
        es: `Se verificaron ${steps.length} fuentes con cobertura del ${Math.round(coverage * 100)}%.`,
        pt: `${steps.length} fontes verificadas com cobertura de ${Math.round(coverage * 100)}%.`
      })
    });
  }
  return {
    profile,
    rulesVersion: "1.1.0",
    value: overallScore,
    decision: decisionForScore(overallScore),
    coverage,
    confidence: "high",
    checkCount: checks.length,
    reviewCount: hitChecks.length,
    subjectName: fullName,
    documentLabel: docType,
    documentMasked: docNum,
    plate: String(input["plate"] || "\u2014"),
    licenseClass: isDriver ? "C1" : "\u2014",
    reportNumber: sample.reportId || "SR-CO-0001",
    issuedLabel: t(locale, {
      en: "Nov 9, 2026, 13:42 COT",
      es: "9 nov 2026, 13:42 COT",
      pt: "9 nov 2026, 13:42 COT"
    }),
    verificationCode: `VK-SYN-${docNum.slice(-4)}`,
    weightedAverage: overallScore,
    deductions: totalDeductions,
    eyebrowText: t(locale, {
      en: `Verification report \xB7 ${isDriver ? "Drivers" : "Identity"} \xB7 Colombia`,
      es: `Informe de verificaci\xF3n \xB7 ${isDriver ? "Conductores" : "Identidad"} \xB7 Colombia`,
      pt: `Relat\xF3rio de verifica\xE7\xE3o \xB7 ${isDriver ? "Motoristas" : "Identidade"} \xB7 Col\xF4mbia`
    }),
    coverTitleText: isDriver ? t(locale, { en: "Driver verification", es: "Verificaci\xF3n de conductor", pt: "Verifica\xE7\xE3o de motorista" }) : t(locale, { en: "Identity verification", es: "Verificaci\xF3n de identidad", pt: "Verifica\xE7\xE3o de identidade" }),
    headlineText: overallScore >= 0.9 ? isDriver ? t(locale, { en: "Driver approved", es: "Conductor aprobado", pt: "Motorista aprovado" }) : t(locale, { en: "Identity verified", es: "Identidad verificada", pt: "Identidade verificada" }) : t(locale, { en: "Manual review", es: "Revisi\xF3n manual", pt: "Revis\xE3o manual" }),
    summaryText: t(locale, {
      en: "Checks summarized across official registries and restrictive lists.",
      es: "Resumen de consultas en fuentes oficiales y listas de control.",
      pt: "Resumo das consultas em registros oficiais e listas restritivas."
    }),
    subjectRows: [
      { label: t(locale, { en: "Person", es: "Persona", pt: "Pessoa" }), value: fullName, ok: true },
      { label: docType, value: docNum, ok: true },
      { label: t(locale, { en: "Coverage", es: "Cobertura", pt: "Cobertura" }), value: `${Math.round(coverage * 100)}%`, ok: coverage >= 0.8 },
      ...input["plate"] ? [{ label: t(locale, { en: "Plate", es: "Placa", pt: "Placa" }), value: String(input["plate"]), ok: true }] : []
    ],
    categories,
    checks,
    findings,
    sources
  };
};
var SAMPLE_COPY = {
  en: {
    catIdentity: "Identity",
    catBackground: "Judicial records",
    catDriving: "Driving",
    catLists: "Lists and PEP",
    catVehicle: "Vehicle",
    catCompanies: "Companies",
    fieldDocument: "Document",
    fieldDocumentNumber: "Number",
    fieldName: "Name",
    fieldRecords: "Records",
    fieldCompanyRecords: "Company records",
    fieldClass: "Class",
    fieldValidUntil: "Valid until",
    fieldRestriction: "Restriction",
    fieldMatch: "Match",
    fieldPlate: "Plate",
    fieldInsurance: "Insurance",
    findingListsTitle: "Name-only match",
    findingListsDetail: "An international list returned a namesake with no document number.",
    findingInsuranceTitle: "Mandatory insurance expired",
    findingInsuranceDetail: "It expired on Oct 31, 2026.",
    findingIdentityTitle: "Identity confirmed",
    findingIdentityDetail: "Valid document and the name matches the civil registry.",
    sourceRegistry: "Civil registry",
    sourceLicense: "Driver license",
    sourceLists: "International lists",
    sourceInsurance: "Mandatory insurance",
    sourceVehicle: "Vehicle registry",
    sourceCompanies: "Company registry",
    eyebrowChile: "Verification report \xB7 drivers \xB7 Chile",
    titleDriver: "Driver verification",
    headlineApprove: "Driver approved",
    headlineReview: "Manual review",
    headlineReject: "Driver rejected",
    summaryApprove: "Every category responded and no check needs review. The license has a minor restriction (corrective lenses) and the vehicle is registered to someone else, which is common for fleets.",
    summaryReview: "Two checks need a manual review. An international list returned a name-only match, and the mandatory insurance has expired. The civil registry confirms the document."
  },
  es: {
    catIdentity: "Identidad",
    catBackground: "Antecedentes",
    catDriving: "Conducci\xF3n",
    catLists: "Listas y PEP",
    catVehicle: "Veh\xEDculo",
    catCompanies: "Empresas",
    fieldDocument: "Documento",
    fieldDocumentNumber: "N\xFAmero",
    fieldName: "Nombre",
    fieldRecords: "Anotaciones",
    fieldCompanyRecords: "Registros de empresa",
    fieldClass: "Clase",
    fieldValidUntil: "Vigencia",
    fieldRestriction: "Restricci\xF3n",
    fieldMatch: "Coincidencia",
    fieldPlate: "Patente",
    fieldInsurance: "Seguro",
    findingListsTitle: "Coincidencia solo por nombre",
    findingListsDetail: "Una lista internacional devolvi\xF3 un hom\xF3nimo sin n\xFAmero de documento.",
    findingInsuranceTitle: "Seguro obligatorio vencido",
    findingInsuranceDetail: "Venci\xF3 el 31/10/2026.",
    findingIdentityTitle: "Identidad confirmada",
    findingIdentityDetail: "Documento vigente y el nombre coincide con el registro civil.",
    sourceRegistry: "Registro civil",
    sourceLicense: "Licencia de conducir",
    sourceLists: "Listas internacionales",
    sourceInsurance: "Seguro obligatorio",
    sourceVehicle: "Registro de veh\xEDculos",
    sourceCompanies: "Registro de empresas",
    eyebrowChile: "Informe de verificaci\xF3n \xB7 conductores \xB7 Chile",
    titleDriver: "Verificaci\xF3n de conductor",
    headlineApprove: "Conductor aprobado",
    headlineReview: "Revisi\xF3n manual",
    headlineReject: "Conductor rechazado",
    summaryApprove: "Todas las categor\xEDas respondieron y ning\xFAn chequeo requiere revisi\xF3n. La licencia tiene una restricci\xF3n leve (uso de lentes) y el veh\xEDculo figura a nombre de otra persona, lo que es habitual en flotas.",
    summaryReview: "Dos chequeos requieren revisi\xF3n. Una lista internacional devolvi\xF3 un hom\xF3nimo sin n\xFAmero de documento y el seguro obligatorio est\xE1 vencido. El registro civil confirma el documento."
  },
  pt: {
    catIdentity: "Identidade",
    catBackground: "Antecedentes",
    catDriving: "Condu\xE7\xE3o",
    catLists: "Listas e PEP",
    catVehicle: "Ve\xEDculo",
    catCompanies: "Empresas",
    fieldDocument: "Documento",
    fieldDocumentNumber: "N\xFAmero",
    fieldName: "Nome",
    fieldRecords: "Registros",
    fieldCompanyRecords: "Registros empresariais",
    fieldClass: "Categoria",
    fieldValidUntil: "Validade",
    fieldRestriction: "Restri\xE7\xE3o",
    fieldMatch: "Correspond\xEAncia",
    fieldPlate: "Placa",
    fieldInsurance: "Seguro",
    findingListsTitle: "Correspond\xEAncia apenas por nome",
    findingListsDetail: "Uma lista internacional retornou um hom\xF4nimo sem n\xFAmero de documento.",
    findingInsuranceTitle: "Seguro obrigat\xF3rio vencido",
    findingInsuranceDetail: "Venceu em 31/10/2026.",
    findingIdentityTitle: "Identidade confirmada",
    findingIdentityDetail: "Documento v\xE1lido e o nome corresponde ao registro civil.",
    sourceRegistry: "Registro civil",
    sourceLicense: "Carteira de habilita\xE7\xE3o",
    sourceLists: "Listas internacionais",
    sourceInsurance: "Seguro obrigat\xF3rio",
    sourceVehicle: "Registro de ve\xEDculos",
    sourceCompanies: "Registro de empresas",
    eyebrowChile: "Relat\xF3rio de verifica\xE7\xE3o \xB7 motoristas \xB7 Chile",
    titleDriver: "Verifica\xE7\xE3o de motorista",
    headlineApprove: "Motorista aprovado",
    headlineReview: "Revis\xE3o manual",
    headlineReject: "Motorista rejeitado",
    summaryApprove: "Todas as categorias responderam e nenhuma verifica\xE7\xE3o requer revis\xE3o. A habilita\xE7\xE3o possui uma restri\xE7\xE3o leve (uso de lentes corretivas) e o ve\xEDculo est\xE1 registrado em nome de terceiros, o que \xE9 comum em frotas.",
    summaryReview: "Duas verifica\xE7\xF5es requerem revis\xE3o manual. Uma lista internacional retornou um hom\xF4nimo sem n\xFAmero de documento e o seguro obrigat\xF3rio est\xE1 vencido. O registro civil confirma o documento."
  }
};
var sampleCopy = (language, key) => {
  if (!key)
    return void 0;
  const id = key.slice(key.lastIndexOf(".") + 1);
  return SAMPLE_COPY[language][id];
};
var withSampleLocale = (model, language) => {
  const headlineKey = model.decision === "approve" ? "reportTheme.sample.headlineApprove" : model.decision === "reject" ? "reportTheme.sample.headlineReject" : "reportTheme.sample.headlineReview";
  const summaryKey = model.decision === "approve" ? "reportTheme.sample.summaryApprove" : "reportTheme.sample.summaryReview";
  return __spreadProps(__spreadValues({}, model), {
    eyebrowText: model.eyebrowText || sampleCopy(language, "reportTheme.sample.eyebrowChile"),
    coverTitleText: model.coverTitleText || sampleCopy(language, "reportTheme.sample.titleDriver"),
    headlineText: model.headlineText || sampleCopy(language, headlineKey),
    summaryText: model.summaryText || sampleCopy(language, summaryKey),
    categories: model.categories.map((category) => __spreadProps(__spreadValues({}, category), {
      label: category.label || sampleCopy(language, category.labelKey)
    })),
    checks: model.checks.map((check) => __spreadProps(__spreadValues({}, check), {
      label: check.label || sampleCopy(language, check.labelKey),
      fields: check.fields.map((field) => __spreadProps(__spreadValues({}, field), {
        label: field.label || sampleCopy(language, field.labelKey)
      }))
    })),
    findings: model.findings.map((finding) => __spreadProps(__spreadValues({}, finding), {
      title: finding.title || sampleCopy(language, finding.titleKey),
      detail: finding.detail || sampleCopy(language, finding.detailKey)
    })),
    sources: model.sources.map((source) => __spreadProps(__spreadValues({}, source), {
      name: source.name || sampleCopy(language, source.nameKey)
    }))
  });
};
var syntheticVerificationScore = (profile, language = "es") => {
  const locale = normalizeReportThemeLocale(language);
  const value = 0.89;
  const model = {
    profile,
    rulesVersion: "1.1.0",
    value,
    decision: decisionForScore(value),
    coverage: 1,
    confidence: "high",
    checkCount: 13,
    reviewCount: 2,
    subjectName: "Valentina Prueba Soto",
    documentLabel: "RUN",
    documentMasked: "\u2022\u2022\u2022\u202278-5",
    plate: "ZZTT99",
    licenseClass: "B",
    reportNumber: "SR-2611-0413",
    issuedLabel: t(locale, {
      en: "Nov 9, 2026, 15:42 CLT",
      es: "9 nov 2026, 15:42 CLT",
      pt: "9 nov 2026, 15:42 CLT"
    }),
    verificationCode: "VK-3HPL-91KC",
    weightedAverage: 0.9,
    deductions: 0.01,
    categories: [
      { id: "identity", labelKey: "reportTheme.sample.catIdentity", score: 1, weight: 0.2 },
      { id: "background", labelKey: "reportTheme.sample.catBackground", score: 1, weight: 0.2 },
      { id: "driving", labelKey: "reportTheme.sample.catDriving", score: 0.95, weight: 0.2 },
      { id: "vehicle", labelKey: "reportTheme.sample.catVehicle", score: 0.7, weight: 0.15 },
      { id: "lists", labelKey: "reportTheme.sample.catLists", score: 0.7, weight: 0.15 },
      { id: "companies", labelKey: "reportTheme.sample.catCompanies", score: 1, weight: 0.1 }
    ],
    checks: [
      {
        id: "identity",
        labelKey: "reportTheme.sample.catIdentity",
        status: "clear",
        score: 1,
        deduction: 0,
        fields: [
          { labelKey: "reportTheme.sample.fieldDocument", value: t(locale, { en: "Valid", es: "Vigente", pt: "V\xE1lido" }) },
          { labelKey: "reportTheme.sample.fieldName", value: "Valentina Prueba Soto" },
          { labelKey: "reportTheme.sample.fieldDocumentNumber", value: "\u2022\u2022\u2022\u202278-5" }
        ],
        noteKey: "reportTheme.sample.noteIdentity"
      },
      {
        id: "background",
        labelKey: "reportTheme.sample.catBackground",
        status: "clear",
        score: 1,
        deduction: 0,
        fields: [{ labelKey: "reportTheme.sample.fieldRecords", value: "0" }],
        noteKey: "reportTheme.sample.noteBackground"
      },
      {
        id: "driving",
        labelKey: "reportTheme.sample.catDriving",
        status: "review",
        score: 0.95,
        deduction: 0.012,
        fields: [
          { labelKey: "reportTheme.sample.fieldClass", value: "B" },
          { labelKey: "reportTheme.sample.fieldValidUntil", value: "03/2031" },
          {
            labelKey: "reportTheme.sample.fieldRestriction",
            value: t(locale, { en: "Corrective lenses", es: "Uso de lentes", pt: "Lentes corretivas" })
          }
        ],
        noteKey: "reportTheme.sample.noteLicense"
      },
      {
        id: "lists",
        labelKey: "reportTheme.sample.catLists",
        status: "review",
        score: 0.7,
        deduction: 0.03,
        fields: [
          {
            labelKey: "reportTheme.sample.fieldMatch",
            value: t(locale, { en: "Name only", es: "Solo nombre", pt: "Apenas nome" })
          }
        ],
        noteKey: "reportTheme.sample.noteLists"
      },
      {
        id: "vehicle",
        labelKey: "reportTheme.sample.catVehicle",
        status: "review",
        score: 0.7,
        deduction: 0.03,
        fields: [
          { labelKey: "reportTheme.sample.fieldPlate", value: "ZZTT99" },
          {
            labelKey: "reportTheme.sample.fieldInsurance",
            value: t(locale, {
              en: "Expired 31 Oct 2026",
              es: "Venci\xF3 el 31/10/2026",
              pt: "Venceu em 31/10/2026"
            })
          }
        ],
        noteKey: "reportTheme.sample.noteVehicle"
      },
      {
        id: "companies",
        labelKey: "reportTheme.sample.catCompanies",
        status: "clear",
        score: 1,
        deduction: 0,
        fields: [{ labelKey: "reportTheme.sample.fieldCompanyRecords", value: "0" }],
        noteKey: "reportTheme.sample.noteCompanies"
      }
    ],
    findings: [
      {
        tone: "warning",
        titleKey: "reportTheme.sample.findingListsTitle",
        detailKey: "reportTheme.sample.findingListsDetail"
      },
      {
        tone: "warning",
        titleKey: "reportTheme.sample.findingInsuranceTitle",
        detailKey: "reportTheme.sample.findingInsuranceDetail"
      },
      {
        tone: "success",
        titleKey: "reportTheme.sample.findingIdentityTitle",
        detailKey: "reportTheme.sample.findingIdentityDetail"
      }
    ],
    sources: [
      { nameKey: "reportTheme.sample.sourceRegistry", status: "ok", reference: "SRCeI", consultedAt: "15:41" },
      { nameKey: "reportTheme.sample.sourceLicense", status: "ok", reference: "SRCeI licencia", consultedAt: "15:41" },
      { nameKey: "reportTheme.sample.sourceLists", status: "ok", reference: "INT-LIST-04", consultedAt: "15:42" },
      { nameKey: "reportTheme.sample.sourceInsurance", status: "ok", reference: "SOAP", consultedAt: "15:42" },
      { nameKey: "reportTheme.sample.sourceVehicle", status: "empty", reference: "RVM", consultedAt: "15:42" },
      { nameKey: "reportTheme.sample.sourceCompanies", status: "ok", reference: "SII", consultedAt: "15:42" }
    ]
  };
  return withSampleLocale(model, locale);
};
var withDisplayFields = (model, format = "percent", language = "es") => {
  const locale = normalizeReportThemeLocale(language);
  const decisionLabel = model.headlineText || (model.decision === "approve" ? t(locale, { en: "Approved", es: "Aprobado", pt: "Aprovado" }) : model.decision === "reject" ? t(locale, { en: "Rejected", es: "Rechazado", pt: "Rejeitado" }) : t(locale, { en: "Manual review", es: "Revisi\xF3n manual", pt: "Revis\xE3o manual" }));
  const scoreText = format === "unit" ? model.value.toFixed(2) : `${Math.round(model.value * 100)}%`;
  const confidenceLabel = model.confidence === "high" ? t(locale, { en: "High", es: "Alta", pt: "Alta" }) : model.confidence === "low" ? t(locale, { en: "Low", es: "Baja", pt: "Baixa" }) : t(locale, { en: "Medium", es: "Media", pt: "M\xE9dia" });
  return __spreadProps(__spreadValues({}, model), {
    scoreDisplay: model.scoreDisplay ?? `${scoreText} \u2014 ${decisionLabel}`,
    coverageDisplay: model.coverageDisplay ?? `${Math.round(model.coverage * 100)}%`,
    confidenceLabel: model.confidenceLabel ?? confidenceLabel,
    decisionLabel: model.decisionLabel ?? decisionLabel
  });
};
var ensureVerificationSample = (sample, settings, language = "es") => {
  if (!settings?.enabled)
    return sample;
  const locale = normalizeReportThemeLocale(language);
  const format = settings.format === "unit" ? "unit" : "percent";
  if (sample.verificationScore && typeof sample.verificationScore === "object") {
    return __spreadProps(__spreadValues({}, sample), { verificationScore: withDisplayFields(sample.verificationScore, format, locale) });
  }
  return __spreadProps(__spreadValues({}, sample), {
    verificationScore: withDisplayFields(buildScoreModelFromSampleData(sample, settings, locale), format, locale)
  });
};

// src/app/modules/smart-batch/report-theme/report-score-api.adapter.ts
var SCORE_API = {
  enabled: "score",
  profile: "scoreProfile",
  unit: "unit",
  percent: "percent",
  theme: "reportTheme",
  tokens: "themeTokens",
  scale: "scoreScale"
};
var THEME_STARTERS_PATH = "/v2/smart-report-templates/theme-starters";
var SCORE_PROFILES_PATH = "/v2/smart-report-templates/score-profiles";
var FALLBACK_SCORE_PROFILES = [
  { id: "cabify_driver", labelKey: "reportTheme.profileCabify" },
  { id: "fleet", label: "Veh\xEDculo / Flota (fleet)" },
  { id: "vehicle_purchase", label: "Compra / Concesionario (vehicle_purchase)" },
  { id: "background_check", label: "Antecedentes (background_check)" },
  { id: "identity_lookup", label: "Identidad (identity_lookup)" },
  { id: "kyc", label: "KYC persona" },
  { id: "kyb", label: "KYB empresa" }
];
var parseScoreProfiles = (body) => {
  const root = asRecord(body);
  const data = root && "data" in root ? root["data"] : body;
  const list = Array.isArray(data) ? data : asRecord(data)?.["profiles"];
  if (!Array.isArray(list))
    return [];
  const profiles = [];
  for (const item of list) {
    if (typeof item === "string" && item.trim()) {
      profiles.push({ id: item.trim() });
      continue;
    }
    const record = asRecord(item);
    const id = typeof record?.["id"] === "string" ? record["id"].trim() : "";
    if (!id)
      continue;
    const label = typeof record?.["name"] === "string" ? record["name"] : typeof record?.["label"] === "string" ? record["label"] : void 0;
    profiles.push(__spreadValues({ id }, label ? { label } : {}));
  }
  return profiles;
};
var resolveScoreProfileId = (current, profiles) => {
  const known = profiles.length ? profiles : FALLBACK_SCORE_PROFILES;
  if (current && known.some((profile) => profile.id === current))
    return current;
  return known.find((profile) => profile.id === "cabify_driver")?.id ?? known[0].id;
};
var verificationRequestFields = (input) => {
  const themed = Boolean(input.theme);
  const enabled = input.scoreSettings?.enabled === true;
  if (!themed && !enabled)
    return {};
  const body = {};
  if (input.theme) {
    if (input.structuredTheme && typeof input.theme === "string" && input.themeTokens && input.scoreSettings) {
      body[SCORE_API.theme] = toBackendReportThemePayload(input.theme, input.themeTokens, input.scoreSettings);
    } else {
      body[SCORE_API.theme] = input.theme;
    }
  }
  if (input.theme && input.themeTokens)
    body[SCORE_API.tokens] = input.themeTokens;
  if (input.scoreSettings) {
    body[SCORE_API.enabled] = enabled;
    if (enabled) {
      body[SCORE_API.profile] = input.scoreSettings.profile;
      body[SCORE_API.scale] = input.scoreSettings.format === "unit" ? SCORE_API.unit : SCORE_API.percent;
    }
  }
  return body;
};
var asRecord = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var sectionsOf = (value) => {
  const record = asRecord(value);
  const list = Array.isArray(value) ? value : record?.["sections"];
  if (!Array.isArray(list) || !list.length)
    return null;
  const sections = list.filter((item) => !!asRecord(item) && typeof item.type === "string");
  return sections.length ? sections : null;
};
var starterFrom = (theme, value) => {
  if (!isThemeId(theme))
    return null;
  const sections = sectionsOf(value);
  if (!sections)
    return null;
  const record = asRecord(value);
  const name = typeof record?.["name"] === "string" ? record["name"] : void 0;
  return __spreadValues({ reportTheme: theme, sections }, name ? { name } : {});
};
var isThemeId = (value) => value === "premium_dark" || value === "light_cards" || value === "editorial" || value === "dashboard";
var parseThemeStarters = (body) => {
  const root = asRecord(body);
  const data = root && "data" in root ? root["data"] : body;
  const found = [];
  if (Array.isArray(data)) {
    for (const item of data) {
      const record = asRecord(item);
      const starter = starterFrom(record?.["reportTheme"] ?? record?.["theme"], record);
      if (starter)
        found.push(starter);
    }
    return found;
  }
  const map2 = asRecord(data);
  if (!map2)
    return found;
  for (const [key, value] of Object.entries(map2)) {
    const record = asRecord(value);
    const starter = starterFrom(record?.["reportTheme"] ?? key, record ?? value);
    if (starter)
      found.push(starter);
  }
  return found;
};

// src/app/modules/smart-batch/smart-report.service.ts
var templateLayerZ = (template) => {
  const map2 = {};
  for (const [id, z] of Object.entries(template.layoutOverlayZ ?? {})) {
    const value = Number(z);
    if (Number.isFinite(value) && value > 0)
      map2[id] = value;
  }
  for (const section of template.sections ?? []) {
    const z = Number(section.style?.zIndex);
    if (section.id && Number.isFinite(z) && z > 0)
      map2[`sec:${section.id}`] = z;
  }
  (template.sheetImages ?? []).forEach((image, index) => {
    const z = Number(image.zIndex);
    map2[`img:${image.id}`] = Number.isFinite(z) && z > 0 ? z : 48 + index;
  });
  return map2;
};
var SYSTEM_TEMPLATE_FIELDS = [
  "type",
  "systemKey",
  "tier",
  "nameKey",
  "descriptionKey",
  "presetSteps"
];
var TEMPLATE_WRITE_KEYS = [
  "name",
  "description",
  "type",
  "systemKey",
  "country",
  "category",
  "tier",
  "nameKey",
  "descriptionKey",
  "presetSteps",
  "layoutVersion",
  "batchConfiguration",
  "logo",
  "reportTheme",
  "themeTokens",
  "scoreScale",
  "scoreSettings",
  "primaryColor",
  "identityColor",
  "pageBackgroundColor",
  "header",
  "footer",
  "legend",
  "legendPosition",
  "termsAndConditions",
  "termsPosition",
  "sections",
  "pageSize",
  "orientation",
  "margins",
  "pdfEngine",
  "showPageNumbers",
  "pageNumberPosition",
  "pageNumberDivider",
  "watermark",
  "security",
  "signature",
  "logoSettings",
  "sheetImages",
  "customFonts",
  "headerLogos",
  "bodyTopPadding",
  "layoutLayerFlags",
  "layoutOverlayZ",
  "sampleData",
  "endpointDesign",
  "isActive"
];
var SECTION_ALLOWED_KEYS = /* @__PURE__ */ new Set([
  "id",
  "type",
  "order",
  "dataPath",
  "label",
  "layerName",
  "staticContent",
  "columns",
  "maxColumns",
  "maxRows",
  "columnsPerRow",
  "hiddenKeys",
  "keyOrder",
  "showRowLines",
  "rowLineStyle",
  "rowLineColor",
  "rowLineWidth",
  "rowLineMark",
  "keyOverrides",
  "valueRules",
  "ruleField",
  "ruleColumnKey",
  "ruleRulesSectionId",
  "ruleTableMode",
  "frame",
  "itemTitle",
  "itemTemplate",
  "linkToSectionId",
  "linkUrl",
  "pairLayout",
  "chartKind",
  "chartPalette",
  "chartBreakdown",
  "chartKeys",
  "chartColors",
  "blockIds",
  "showDisplayRows",
  "showWhenEmpty",
  "emptyMessage",
  "shape",
  "iconSvg",
  "iconName",
  "iconKeepColors",
  "x",
  "y",
  "width",
  "height",
  "page",
  "style",
  "condition",
  "customCells",
  "statusRules",
  "config",
  "cellOverrides"
]);
var FRAME_ALLOWED_KEYS = /* @__PURE__ */ new Set([
  "x",
  "y",
  "width",
  "height",
  "page",
  "minHeight",
  "fixedBox"
]);
var sanitizeSectionForApi = (section) => {
  if (!section || typeof section !== "object")
    return section;
  const sec = __spreadValues({}, section);
  for (const key of Object.keys(sec)) {
    if (!SECTION_ALLOWED_KEYS.has(key)) {
      delete sec[key];
    }
  }
  if (sec["frame"] && typeof sec["frame"] === "object") {
    const frame = __spreadValues({}, sec["frame"]);
    for (const fKey of Object.keys(frame)) {
      if (!FRAME_ALLOWED_KEYS.has(fKey)) {
        delete frame[fKey];
      }
    }
    sec["frame"] = frame;
  }
  if (sec["style"] && typeof sec["style"] === "object") {
    const style = __spreadValues({}, sec["style"]);
    delete style["isDragging"];
    delete style["selected"];
    delete style["active"];
    delete style["hovered"];
    delete style["preview"];
    delete style["dragging"];
    delete style["resizing"];
    sec["style"] = style;
  }
  return sec;
};
var sanitizeTemplateForApi = (template, mode = "create") => {
  const payload = JSON.parse(JSON.stringify(template));
  delete payload._id;
  delete payload.client;
  delete payload.thumbnail;
  delete payload.createdAt;
  delete payload.updatedAt;
  delete payload.clonedFromSystemKey;
  delete payload.__v;
  delete payload.emailHistory;
  delete payload.lastEmailedAt;
  const batchRef = payload.batchConfiguration;
  if (!batchRef) {
    delete payload.batchConfiguration;
  } else if (typeof batchRef === "object") {
    const id = batchRef._id ?? batchRef.id;
    if (typeof id === "string" && id) {
      payload.batchConfiguration = id;
    } else {
      delete payload.batchConfiguration;
    }
  }
  if (mode === "update" && payload.logo === "") {
    payload.logo = "";
  } else if (typeof payload.logo !== "string" || !payload.logo) {
    delete payload.logo;
  }
  if (mode === "update") {
    for (const key of SYSTEM_TEMPLATE_FIELDS) {
      delete payload[key];
    }
  }
  const allowedKeys = new Set(TEMPLATE_WRITE_KEYS);
  for (const key of Object.keys(payload)) {
    if (!allowedKeys.has(key)) {
      delete payload[key];
    }
  }
  if (Array.isArray(payload.sections)) {
    payload.sections = payload.sections.map((s) => sanitizeSectionForApi(s));
  }
  if (payload.header && typeof payload.header === "object") {
    payload.header = sanitizeSectionForApi(payload.header);
  }
  if (payload.footer && typeof payload.footer === "object") {
    payload.footer = sanitizeSectionForApi(payload.footer);
  }
  return payload;
};
var extractDisallowedFields = (errorOrMessage) => {
  let text = "";
  if (typeof errorOrMessage === "string") {
    text = errorOrMessage;
  } else if (errorOrMessage && typeof errorOrMessage === "object") {
    const err = errorOrMessage;
    if (typeof err["error"] === "string") {
      text = err["error"];
    } else if (err["error"] && typeof err["error"] === "object") {
      const nested = err["error"];
      if (typeof nested["message"] === "string") {
        text = nested["message"];
      }
    }
    if (!text && typeof err["message"] === "string") {
      text = err["message"];
    }
  }
  if (!text || typeof text !== "string")
    return [];
  const fields = [];
  const regex = /["'\\]*([^"'\s\\]+)["'\\]*\s+is not allowed/gi;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match[1]) {
      fields.push(match[1]);
    }
  }
  return Array.from(new Set(fields));
};
var omitDisallowedPath = (obj, path) => {
  if (!obj || typeof obj !== "object" || !path)
    return false;
  if (Object.prototype.hasOwnProperty.call(obj, path)) {
    delete obj[path];
    return true;
  }
  const parts = path.replace(/\[(\w+)\]/g, ".$1").split(".");
  if (parts.length === 1) {
    if (parts[0] in obj) {
      delete obj[parts[0]];
      return true;
    }
    let removed = false;
    if (Array.isArray(obj.sections)) {
      for (const section of obj.sections) {
        if (section && typeof section === "object") {
          if (path in section) {
            delete section[path];
            removed = true;
          }
          if (section.frame && typeof section.frame === "object" && path in section.frame) {
            delete section.frame[path];
            removed = true;
          }
          if (section.style && typeof section.style === "object" && path in section.style) {
            delete section.style[path];
            removed = true;
          }
        }
      }
    }
    return removed;
  }
  let current = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (current == null || typeof current !== "object")
      return false;
    current = current[part];
  }
  if (current && typeof current === "object") {
    const lastPart = parts[parts.length - 1];
    if (lastPart in current) {
      delete current[lastPart];
      return true;
    }
  }
  return false;
};
var cloneReportValue = (value) => JSON.parse(JSON.stringify(value));
var SmartReportService = class _SmartReportService {
  constructor(_httpClient) {
    this._httpClient = _httpClient;
    this.templates = signal([]);
    this._themeStarters = null;
    this._scoreProfiles = null;
    this.reports = signal([]);
    this.isLoading = signal(false);
    this._templateListEpoch = 0;
  }
  // ============================================
  // TEMPLATE METHODS
  // ============================================
  getTemplates(configId, team) {
    this.isLoading.set(true);
    const epoch = ++this._templateListEpoch;
    const params = {};
    if (configId) {
      params["batchConfiguration"] = configId;
    }
    if (team) {
      params["team"] = team;
    }
    return this._httpClient.get(`${environment.apiUrl}/v2/smart-report-templates`, { params }).pipe(map((res) => res.data), tap({
      next: (templates) => {
        if (epoch !== this._templateListEpoch)
          return;
        this.templates.set(templates);
        this.isLoading.set(false);
      },
      error: () => {
        if (epoch !== this._templateListEpoch)
          return;
        this.isLoading.set(false);
      }
    }));
  }
  getTemplate(id) {
    return this._httpClient.get(`${environment.apiUrl}/v2/smart-report-templates/${id}`).pipe(map((res) => res.data));
  }
  /** Prepared sample for one endpoint. Does not execute the Data API. */
  getSimulatedResponse(code, availability = "data", listSize) {
    return this._httpClient.get(`${environment.apiUrl}/v2/smart-report-templates/simulated-responses/${encodeURIComponent(code)}`, { params: { availability } }).pipe(map((res) => res.data));
  }
  createTemplate(template) {
    const payload = sanitizeTemplateForApi(template, "create");
    const execute = (body) => this._httpClient.post(`${environment.apiUrl}/v2/smart-report-templates`, body);
    return execute(payload).pipe(catchError((err) => {
      if (err?.status === 400 || err?.status === 409) {
        const disallowed = extractDisallowedFields(err);
        if (disallowed.length > 0) {
          const fallbackPayload = cloneReportValue(payload);
          let modified = false;
          for (const field of disallowed) {
            if (omitDisallowedPath(fallbackPayload, field)) {
              modified = true;
            }
          }
          if (modified) {
            return execute(fallbackPayload);
          }
        }
      }
      return throwError(() => err);
    }), map((res) => res.data), tap((newTemplate) => this._adoptTemplate(newTemplate)));
  }
  updateTemplate(id, template) {
    const payload = sanitizeTemplateForApi(template, "update");
    const execute = (body) => this._httpClient.put(`${environment.apiUrl}/v2/smart-report-templates/${id}`, body);
    return execute(payload).pipe(catchError((err) => {
      if (err?.status === 400 || err?.status === 409) {
        const disallowed = extractDisallowedFields(err);
        if (disallowed.length > 0) {
          const fallbackPayload = cloneReportValue(payload);
          let modified = false;
          for (const field of disallowed) {
            if (omitDisallowedPath(fallbackPayload, field)) {
              modified = true;
            }
          }
          if (modified) {
            return execute(fallbackPayload);
          }
        }
      }
      return throwError(() => err);
    }), map((res) => res.data), tap((updated) => this._adoptTemplate(__spreadProps(__spreadValues({}, updated), { _id: updated._id || id }))));
  }
  /** Keep a saved template in the list, ahead of any list request still in flight. */
  retainTemplate(template) {
    this._adoptTemplate(template);
  }
  _adoptTemplate(template) {
    this._templateListEpoch += 1;
    const id = template._id;
    this.templates.update((list) => {
      if (!id)
        return [template, ...list];
      const index = list.findIndex((item) => item._id === id);
      if (index < 0)
        return [template, ...list];
      const current = list[index];
      const next = __spreadProps(__spreadValues(__spreadValues({}, current), template), { name: template.name?.trim() || current.name });
      return list.map((item, itemIndex) => itemIndex === index ? next : item);
    });
    this.isLoading.set(false);
  }
  deleteTemplate(id) {
    return this._httpClient.delete(`${environment.apiUrl}/v2/smart-report-templates/${id}`).pipe(tap(() => {
      this.templates.update((list) => list.filter((t2) => t2._id !== id));
    }));
  }
  generateLayout(options) {
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-report-templates/generate-layout`, options).pipe(map((res) => res.data));
  }
  /**
   * Render the live preview through the same code path that produces the PDF.
   *
   * The template travels in the body so an unsaved draft can be previewed, and
   * the response is raw HTML for an iframe rather than a section view model.
   */
  previewHtml(template, sampleData, options) {
    const scoreSettings = template.scoreSettings ? __spreadProps(__spreadValues({}, template.scoreSettings), { format: template.scoreScale ?? template.scoreSettings.format }) : null;
    const clean = sanitizeTemplateForApi(template, "create");
    delete clean["scoreSettings"];
    const payload = __spreadValues(__spreadProps(__spreadValues(__spreadValues({}, clean), verificationRequestFields({
      theme: template.reportTheme,
      themeTokens: template.themeTokens,
      scoreSettings,
      structuredTheme: true
    })), {
      sampleData: ensureVerificationSample(sampleData, scoreSettings, extractReportThemeConfig(template.reportTheme, template.themeTokens, scoreSettings, template.scoreScale).tokens.locale)
    }), options?.preview === false ? { preview: false } : {});
    const execute = (body) => this._httpClient.post(`${environment.apiUrl}/v2/smart-report-templates/preview-html`, body);
    return execute(payload).pipe(catchError((err) => {
      if (err?.status === 400 || err?.status === 409) {
        const disallowed = extractDisallowedFields(err);
        if (disallowed.length > 0) {
          const fallbackPayload = cloneReportValue(payload);
          let modified = false;
          for (const field of disallowed) {
            if (omitDisallowedPath(fallbackPayload, field)) {
              modified = true;
            }
          }
          if (modified) {
            return execute(fallbackPayload);
          }
        }
      }
      return throwError(() => err);
    }), map((res) => res.data.html));
  }
  /**
   * Spanish starters for the four report themes.
   * `GET /v2/smart-report-templates/theme-starters` (PR 760).
   * An empty list means the route is not deployed yet; the builder uses its local starter.
   */
  getThemeStarters() {
    if (!this._themeStarters) {
      this._themeStarters = this._httpClient.get(`${environment.apiUrl}${THEME_STARTERS_PATH}`).pipe(map((body) => parseThemeStarters(body)), catchError(() => of([])), shareReplay(1));
    }
    return this._themeStarters;
  }
  /**
   * Profiles for the score dropdown. Falls back to `cabify_driver` when
   * `GET /v2/smart-report-templates/score-profiles` is missing or empty.
   */
  getScoreProfiles() {
    if (!this._scoreProfiles) {
      this._scoreProfiles = this._httpClient.get(`${environment.apiUrl}${SCORE_PROFILES_PATH}`).pipe(map((body) => {
        const parsed = parseScoreProfiles(body);
        return parsed.length ? parsed : FALLBACK_SCORE_PROFILES;
      }), catchError(() => of(FALLBACK_SCORE_PROFILES)), shareReplay(1));
    }
    return this._scoreProfiles;
  }
  /**
   * Describe a sample payload so the builder can offer a data palette instead of
   * asking the user to type dot paths.
   */
  introspect(sampleData) {
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-report-templates/introspect`, { sampleData }).pipe(map((res) => res.data));
  }
  sendTemplateSample(id, options) {
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-report-templates/${id}/send-sample`, __spreadValues({
      recipients: options.recipients,
      subject: options.subject,
      language: options.language,
      printHtml: options.printHtml,
      sampleData: ensureVerificationSample(options.sampleData, options.scoreSettings, extractReportThemeConfig(options.theme, options.themeTokens, options.scoreSettings).tokens.locale)
    }, verificationRequestFields(options)));
  }
  /**
   * Generate the same Puppeteer sample PDF as `sendTemplateSample` but receive
   * the file directly (no email) so the user can preview it locally.
   */
  downloadTemplateSample(id, body) {
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-report-templates/${id}/download-sample`, __spreadValues({
      printHtml: body.printHtml,
      sampleData: ensureVerificationSample(body.sampleData, body.scoreSettings, extractReportThemeConfig(body.theme, body.themeTokens, body.scoreSettings).tokens.locale)
    }, verificationRequestFields(body)), { responseType: "blob" });
  }
  // ============================================
  // REPORT METHODS
  // ============================================
  getReports(batchId) {
    let params = {};
    if (batchId) {
      params = { smartBatch: batchId };
    }
    return this._httpClient.get(`${environment.apiUrl}/v2/smart-reports`, { params }).pipe(map((res) => res.data), tap((reports) => this.reports.set(reports)));
  }
  /**
   * Reports generated from a template, newest first.
   *
   * Unlike `getReports`, this does not replace the shared `reports` signal: the
   * builder's Deliver step asks about one template while a batch view may be
   * showing another batch's reports.
   */
  getReportsByTemplate(templateId) {
    return this._httpClient.get(`${environment.apiUrl}/v2/smart-reports`, {
      params: { template: templateId, sort: "-createdAt", limit: 200 }
    }).pipe(map((res) => res.data ?? []));
  }
  getReport(id) {
    return this._httpClient.get(`${environment.apiUrl}/v2/smart-reports/${id}`).pipe(map((res) => res.data));
  }
  createReport(report) {
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-reports`, report).pipe(map((res) => res.data), tap((newReport) => {
      this.reports.update((list) => [newReport, ...list]);
    }));
  }
  generateReport(id, options) {
    const body = __spreadValues({}, verificationRequestFields(options ?? {}));
    if (options?.engine)
      body["engine"] = options.engine;
    if (options?.rowIndex != null)
      body["rowIndex"] = options.rowIndex;
    if (options?.printHtml)
      body["printHtml"] = options.printHtml;
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-reports/${id}/generate`, Object.keys(body).length ? body : {});
  }
  sendReportEmail(id, options) {
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-reports/${id}/send-email`, options);
  }
  getReportDownloadUrl(id) {
    return `${environment.apiUrl}/v2/smart-reports/${id}/download`;
  }
  /**
   * Download report PDF as blob (includes auth header).
   * Use this instead of getReportDownloadUrl + window.open for protected endpoints.
   */
  downloadReport(id, rowIndex) {
    return this._httpClient.get(`${environment.apiUrl}/v2/smart-reports/${id}/download`, __spreadValues({
      responseType: "blob"
    }, rowIndex != null ? { params: { rowIndex: String(rowIndex) } } : {}));
  }
  createSignedLink(id, options) {
    return this._httpClient.post(`${environment.apiUrl}/v2/smart-reports/${id}/signed-link`, options ?? {}).pipe(map((res) => res?.data));
  }
  static {
    this.\u0275fac = function SmartReportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartReportService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmartReportService, factory: _SmartReportService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartReportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  REPORT_THEME_IDS,
  THEME_FONT_OPTIONS,
  THEME_BLOCK_KINDS,
  THEME_SECTION_TYPE,
  normalizeReportThemeId,
  themeBlockKindFromType,
  defaultScoreSettings,
  normalizeScoreSettings,
  normalizeReportThemeLocale,
  defaultThemeTokens,
  extractReportThemeConfig,
  toBackendReportThemePayload,
  readThemeBlockConfig,
  themeBlockToggleSupport,
  fontStack,
  formatScore,
  formatScaleMax,
  formatWeight,
  formatDeduction,
  categoryShare,
  radarPoint,
  radarPolygon,
  radarLabelPoint,
  ensureVerificationSample,
  FALLBACK_SCORE_PROFILES,
  resolveScoreProfileId,
  templateLayerZ,
  sanitizeTemplateForApi,
  cloneReportValue,
  SmartReportService
};
//# sourceMappingURL=chunk-WMACEXRK.js.map
