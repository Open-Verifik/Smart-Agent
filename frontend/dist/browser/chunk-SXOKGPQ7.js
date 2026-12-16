// src/app/modules/smart-enroll/projects/unified-billing.util.ts
var UNIFIED_FLOW_COST_ESTIMATES = {
  smartEnroll: {
    flowLabel: "Core KYC flow (Scan Agent + HumanID Liveness + Face 1:1)",
    payg: 0.2,
    from: 0.105,
    rates: {
      payg: 0.2,
      basic: 0.175,
      plus: 0.15,
      business: 0.125,
      enterprise: 0.105
    },
    unit: "flow",
    pricingFocus: "smart-enroll"
  },
  smartAccess: {
    flowLabel: "Passkey / OIDC / Magic Link login",
    payg: 0.02,
    from: 5e-3,
    rates: {
      payg: 0.02,
      basic: 0.015,
      plus: 0.01,
      business: 8e-3,
      enterprise: 5e-3
    },
    unit: "MAU beyond free tier",
    note: "500\u201310,000 free MAU/mo by plan \xB7 waived for HumanID Active Users",
    pricingFocus: "smart-access"
  },
  humanId: {
    flowLabel: "HumanID check",
    payg: 0.08,
    from: 0.07,
    rates: {
      payg: 0.08,
      basic: 0.07,
      plus: 0.07,
      business: 0.07,
      enterprise: 0.07
    },
    unit: "check",
    pricingFocus: "human-id"
  },
  smartBusiness: {
    flowLabel: "KYB official registry lookup",
    payg: 0.3,
    from: 0.1,
    rates: {
      payg: 0.3,
      basic: 0.25,
      plus: 0.2,
      business: 0.15,
      enterprise: 0.1
    },
    unit: "lookup",
    pricingFocus: "smart-business"
  },
  smartFleet: {
    flowLabel: "Automated vehicle & driver registry check (billed at your Global Plan API rate)",
    payg: 0.4,
    from: 0.2,
    rates: {
      payg: 0.4,
      basic: 0.35,
      plus: 0.3,
      business: 0.25,
      enterprise: 0.2
    },
    unit: "check",
    note: "$0.00 monitoring fee \xB7 uses your Global Subscription Plan API rates",
    pricingFocus: "smart-fleet"
  }
};
var TIER_LABELS = {
  payg: "Pay-as-you-go",
  basic: "SmartBasic",
  plus: "SmartPlus",
  business: "SmartBusiness",
  enterprise: "SmartEnterprise"
};
var resolveUnifiedPlanTier = (user) => {
  const plan = user?.clientSubscriptionPlan;
  if (!plan || plan.active === false || plan.status === "canceled" || plan.status === "expired") {
    return { tier: "payg", label: TIER_LABELS.payg, isPaidPlan: false };
  }
  const raw = `${plan.code || ""} ${plan.name || ""} ${plan.subscriptionPlan?.code || ""} ${plan.subscriptionPlan?.name || ""}`.toLowerCase();
  if (raw.includes("enterprise")) {
    return { tier: "enterprise", label: TIER_LABELS.enterprise, isPaidPlan: true };
  }
  if (raw.includes("business")) {
    return { tier: "business", label: TIER_LABELS.business, isPaidPlan: true };
  }
  if (raw.includes("plus")) {
    return { tier: "plus", label: TIER_LABELS.plus, isPaidPlan: true };
  }
  if (raw.includes("basic") || raw.includes("starter")) {
    return { tier: "basic", label: TIER_LABELS.basic, isPaidPlan: true };
  }
  const customName = (plan.subscriptionPlan?.name || plan.name || "").trim();
  if (customName) {
    return { tier: "basic", label: customName, isPaidPlan: true };
  }
  return { tier: "payg", label: TIER_LABELS.payg, isPaidPlan: false };
};
var resolveProductUnitRate = (product, tier) => {
  const estimate = UNIFIED_FLOW_COST_ESTIMATES[product] ?? UNIFIED_FLOW_COST_ESTIMATES.smartEnroll;
  return estimate.rates[tier] ?? estimate.payg;
};
var isUnifiedCreditsBillingVersion = (settings) => settings?.billingVersion === "v2_unified_credits";
var hasActiveUnmigratedLegacyPlan = (settings, activeLegacyPlanCount) => activeLegacyPlanCount > 0 && !isUnifiedCreditsBillingVersion(settings);
var isZeroFaceStorageActive = (settings, options = {}) => {
  if (settings?.biometricStorageEnabled === true)
    return false;
  const now = options.now ?? /* @__PURE__ */ new Date();
  const grace = settings?.biometricStorageGraceEndsAt;
  if (grace && new Date(grace).getTime() > now.getTime())
    return false;
  if (options.hasActiveLegacySmartEnrollPlan && !isUnifiedCreditsBillingVersion(settings)) {
    return false;
  }
  return true;
};
var formatUsd = (value, fractionDigits = 2) => {
  const n = Number.isFinite(Number(value)) ? Number(value) : 0;
  return `$${n.toLocaleString("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  })}`;
};
var hasDepletedUnifiedCredits = (credits, sandboxMode) => {
  if (sandboxMode)
    return false;
  if (credits == null)
    return false;
  const numeric = Number(credits);
  return Number.isFinite(numeric) && numeric <= 0;
};
var extractBillingGuardError = (err) => {
  if (!err || typeof err !== "object")
    return null;
  const anyErr = err;
  const status = Number(anyErr.status);
  const rawCode = `${anyErr.error?.code ?? anyErr.error?.error ?? ""}`.trim();
  const rawMsg = `${anyErr.error?.message ?? anyErr.message ?? ""}`.trim();
  const combined = `${rawCode} ${rawMsg}`.toLowerCase();
  if (status !== 402 && status !== 403 && !combined.includes("insufficient_credits") && !combined.includes("budget_exceeded") && !combined.includes("billing_required_to_publish")) {
    return null;
  }
  if (combined.includes("insufficient_credits") || combined.includes("insufficient credits") || combined.includes("no_credits") || status === 402) {
    return { code: "INSUFFICIENT_CREDITS", message: rawMsg || void 0 };
  }
  if (combined.includes("budget_exceeded") || combined.includes("team_budget_exceeded") || combined.includes("team_feature_budget_exceeded")) {
    return { code: "BUDGET_EXCEEDED", message: rawMsg || void 0 };
  }
  if (combined.includes("billing_required_to_publish") || combined.includes("subscription_required") || combined.includes("plan_required") || combined.includes("no_active_plan") || combined.includes("smart_enroll_plan")) {
    return { code: "SUBSCRIPTION_REQUIRED", message: rawMsg || void 0 };
  }
  return null;
};

export {
  UNIFIED_FLOW_COST_ESTIMATES,
  resolveUnifiedPlanTier,
  resolveProductUnitRate,
  hasActiveUnmigratedLegacyPlan,
  isZeroFaceStorageActive,
  formatUsd,
  hasDepletedUnifiedCredits,
  extractBillingGuardError
};
//# sourceMappingURL=chunk-SXOKGPQ7.js.map
