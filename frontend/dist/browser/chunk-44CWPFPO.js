import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  ActivatedRoute
} from "./chunk-7WWERYGF.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  CommonModule,
  Component,
  DecimalPipe,
  ElementRef,
  HttpClient,
  Injectable,
  NgClass,
  NgForOf,
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-H6CGBOPK.js";
import "./chunk-F5M2C4EZ.js";

// src/app/modules/proposal/proposal-payment.util.ts
var roundUnitPrice = (value) => {
  if (value == null || Number.isNaN(value))
    return void 0;
  return Math.round(value * 100) / 100;
};
var unitPricesDiffer = (left, right) => {
  const a = roundUnitPrice(left);
  const b = roundUnitPrice(right);
  if (a == null && b == null)
    return false;
  if (a == null || b == null)
    return true;
  return a !== b;
};
var PAYMENT_OPTION_CATALOG = [
  { type: "monthly", monthsInPeriod: 1, monthsCharged: 1 },
  { type: "quarterly", monthsInPeriod: 3, monthsCharged: 3 },
  { type: "semi_annual", monthsInPeriod: 6, monthsCharged: 5 },
  { type: "annual", monthsInPeriod: 12, monthsCharged: 10 }
];
var getPromoDiscountAmount = (option) => {
  const freeMonths = (option.monthsInPeriod || 0) - (option.monthsCharged || 0);
  if (freeMonths <= 0 || !option.monthsCharged)
    return 0;
  const monthlyRate = option.totalAmount / option.monthsCharged;
  return Math.round(monthlyRate * freeMonths * 100) / 100;
};
var buildPaymentOptionsFromMonthlyTotal = (monthlyTotal, _monthlyVolume, enabledTypes = PAYMENT_OPTION_CATALOG.map((option) => option.type)) => {
  const total = Math.max(0, Number(monthlyTotal) || 0);
  return PAYMENT_OPTION_CATALOG.filter((option) => enabledTypes.includes(option.type)).map((option) => ({
    type: option.type,
    enabled: true,
    monthsInPeriod: option.monthsInPeriod,
    monthsCharged: option.monthsCharged,
    totalAmount: Math.round(total * option.monthsCharged * 100) / 100
  }));
};

// src/app/modules/proposal/proposal-display.util.ts
var ROMANO_PRICE_LANGUAGES = /* @__PURE__ */ new Set(["es", "pt"]);
var resolveProposalPriceLocale = (language) => {
  if (language && ROMANO_PRICE_LANGUAGES.has(language)) {
    return "es-CO";
  }
  return "en-US";
};
var formatProposalCurrency = (value, language) => {
  if (value == null)
    return "\u2014";
  const formatted = new Intl.NumberFormat(resolveProposalPriceLocale(language), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
  return `$${formatted}`;
};
var PROPOSAL_TIERS = [
  "starter",
  "basic",
  "plus",
  "business",
  "enterprise"
];
var resolveAutoViableTiers = (proposal, tiers = PROPOSAL_TIERS) => {
  const volume = proposal.monthlyVolume || 0;
  const viable = tiers.filter((tier) => {
    const limit = proposal.pricingSummary?.[tier]?.planQueryLimit;
    return limit != null && volume <= limit;
  });
  return viable.length ? viable : tiers;
};
var resolveClientDisplayTiers = (proposal, tiers = PROPOSAL_TIERS) => {
  const configured = (proposal.visibleTiers || []).filter((tier) => tiers.includes(tier));
  if (configured.length) {
    return tiers.filter((tier) => configured.includes(tier));
  }
  return resolveAutoViableTiers(proposal, tiers);
};
var resolveEffectiveTier = (proposal, tiers = PROPOSAL_TIERS) => {
  const preferred = proposal.salesOverrideTier || proposal.recommendedTier || "starter";
  const clientTiers = resolveClientDisplayTiers(proposal, tiers);
  if (clientTiers.includes(preferred)) {
    return preferred;
  }
  return clientTiers[0] || preferred;
};

// src/app/modules/proposal/proposal-pricing.util.ts
var resolveUsageUnitPrice = (prices, mode = "average") => {
  if (!prices.length) {
    return { usageUnitPrice: 0, avgUnitPrice: 0 };
  }
  const sum = prices.reduce((total, price) => total + price, 0);
  const avgUnitPrice = Math.round(sum / prices.length * 100) / 100;
  const usageUnitPrice = mode === "combo" ? Math.round(sum * 100) / 100 : avgUnitPrice;
  return { usageUnitPrice, avgUnitPrice };
};
var getEndpointVolume = (item) => {
  return Math.max(0, Number(item.monthlyVolume) || 0);
};
var formatPerEndpointUsageBreakdown = (items, tier, formatPrice) => {
  const parts = (items || []).filter((item) => item.selected !== false).map((item) => {
    const volume = getEndpointVolume(item);
    const price = roundUnitPrice(item.unitPrices?.[tier]);
    if (!volume || price == null)
      return null;
    return `(${volume.toLocaleString()} \xD7 ${formatPrice(price)})`;
  }).filter((part) => Boolean(part));
  if (!parts.length)
    return "";
  const total = (items || []).filter((item) => item.selected !== false).reduce((sum, item) => {
    const volume = getEndpointVolume(item);
    const price = roundUnitPrice(item.unitPrices?.[tier]) ?? 0;
    return sum + volume * price;
  }, 0);
  return `${parts.join(" + ")} = ${formatPrice(Math.round(total * 100) / 100)}`;
};
var getSelectedUnitPricesForTier = (items, tier) => {
  return (items || []).filter((item) => item.selected !== false).map((item) => roundUnitPrice(item.unitPrices?.[tier])).filter((price) => price != null && price > 0);
};
var formatUsageRateBreakdown = (prices, mode, formatPrice) => {
  if (!prices.length)
    return "";
  const { usageUnitPrice } = resolveUsageUnitPrice(prices, mode);
  const formattedPrices = prices.map(formatPrice);
  if (mode === "combo") {
    return `${formattedPrices.join(" + ")} = ${formatPrice(usageUnitPrice)}`;
  }
  return `(${formattedPrices.join(" + ")}) \xF7 ${prices.length} = ${formatPrice(usageUnitPrice)}`;
};
var formatUsageCellHint = (items, tier, volume, mode, formatPrice, volumeMode = "global") => {
  if (volumeMode === "perEndpoint") {
    return formatPerEndpointUsageBreakdown(items, tier, formatPrice);
  }
  const prices = getSelectedUnitPricesForTier(items, tier);
  if (!prices.length || !volume)
    return "";
  const breakdown = formatUsageRateBreakdown(prices, mode, formatPrice);
  return `${breakdown} \xD7 ${volume.toLocaleString()}`;
};
var DEFAULT_PAYMENT_TYPES = [
  "monthly",
  "quarterly",
  "semi_annual",
  "annual"
];
var getEffectiveTier = (proposal) => {
  return resolveEffectiveTier(proposal);
};
var sortLineItemsByOrder = (items) => {
  return [...items || []].sort((a, b) => {
    const orderA = Number(a.order);
    const orderB = Number(b.order);
    const hasOrderA = Number.isFinite(orderA);
    const hasOrderB = Number.isFinite(orderB);
    if (hasOrderA && hasOrderB && orderA !== orderB) {
      return orderA - orderB;
    }
    if (hasOrderA !== hasOrderB) {
      return hasOrderA ? -1 : 1;
    }
    return String(a.serviceName || "").localeCompare(String(b.serviceName || ""));
  });
};
var getSelectedLineItems = (proposal) => {
  const selected = (proposal.selectedLineItems || []).filter((item) => item.selected !== false);
  return sortLineItemsByOrder(selected);
};
var hasStoredPaymentTotals = (options) => {
  return Boolean(options?.some((option) => (option.totalAmount ?? 0) > 0));
};
var getOurOfferPaymentOptions = (proposal) => {
  if (hasStoredPaymentTotals(proposal.paymentOptions)) {
    return proposal.paymentOptions || [];
  }
  const tier = getEffectiveTier(proposal);
  const row = proposal.pricingSummary?.[tier];
  const monthlyTotal = row?.quotedMonthlyTotal ?? row?.totalMonthlyEstimate;
  if (monthlyTotal == null)
    return proposal.paymentOptions || [];
  return buildPaymentOptionsFromMonthlyTotal(monthlyTotal, proposal.monthlyVolume, proposal.enabledPaymentTypes || DEFAULT_PAYMENT_TYPES);
};
var hasCounterLineItemPrices = (proposal, tier) => {
  const lineItems = proposal.counterOffer?.lineItems || [];
  return lineItems.some((item) => {
    const clientPrice = roundUnitPrice(item.unitPrices?.[tier]);
    if (clientPrice == null)
      return false;
    const ourItem = getSelectedLineItems(proposal).find((row) => String(row.appFeature) === String(item.appFeature));
    const ourPrice = roundUnitPrice(ourItem?.unitPrices?.[tier]);
    return unitPricesDiffer(clientPrice, ourPrice);
  });
};
var computeCounterTierSummary = (proposal, tier) => {
  if (!hasCounterLineItemPrices(proposal, tier))
    return null;
  const volume = proposal.counterOffer?.monthlyVolume ?? proposal.monthlyVolume ?? 0;
  const planRow = proposal.pricingSummary?.[tier];
  if (!planRow || !volume)
    return null;
  const counterByFeature = new Map((proposal.counterOffer?.lineItems || []).map((item) => [
    String(item.appFeature),
    item.unitPrices
  ]));
  const prices = getSelectedLineItems(proposal).map((item) => {
    const clientPrices = counterByFeature.get(String(item.appFeature));
    const clientPrice = roundUnitPrice(clientPrices?.[tier]);
    if (clientPrice != null && clientPrice > 0)
      return clientPrice;
    return roundUnitPrice(item.unitPrices?.[tier]);
  }).filter((price) => price != null && price > 0);
  if (!prices.length)
    return null;
  const volumeMode = proposal.volumeMode === "perEndpoint" ? "perEndpoint" : "global";
  const mode = proposal.usagePricingMode === "combo" ? "combo" : "average";
  if (volumeMode === "perEndpoint") {
    const selected = getSelectedLineItems(proposal);
    let usageCost2 = 0;
    for (const item of selected) {
      const counterPrices = counterByFeature.get(String(item.appFeature));
      const clientPrice = roundUnitPrice(counterPrices?.[tier]);
      const price = clientPrice != null && clientPrice > 0 ? clientPrice : roundUnitPrice(item.unitPrices?.[tier]);
      if (price != null && price > 0) {
        usageCost2 += getEndpointVolume(item) * price;
      }
    }
    usageCost2 = Math.round(usageCost2 * 100) / 100;
    const usageUnitPrice2 = volume > 0 ? Math.round(usageCost2 / volume * 100) / 100 : 0;
    const avgUnitPrice2 = usageUnitPrice2;
    const quotedMonthlyTotal2 = Math.round(Math.max(planRow.planSubscriptionFee ?? 0, usageCost2) * 100) / 100;
    return {
      avgUnitPrice: avgUnitPrice2,
      usageUnitPrice: usageUnitPrice2,
      planSubscriptionFee: planRow.planSubscriptionFee,
      planQueryLimit: planRow.planQueryLimit,
      expectedQueries: volume,
      usageCost: usageCost2,
      quotedMonthlyTotal: quotedMonthlyTotal2,
      totalMonthlyEstimate: quotedMonthlyTotal2
    };
  }
  const { usageUnitPrice, avgUnitPrice } = resolveUsageUnitPrice(prices, mode);
  const usageCost = Math.round(volume * usageUnitPrice * 100) / 100;
  const quotedMonthlyTotal = Math.round(Math.max(planRow.planSubscriptionFee ?? 0, usageCost) * 100) / 100;
  return {
    avgUnitPrice,
    usageUnitPrice,
    planSubscriptionFee: planRow.planSubscriptionFee,
    planQueryLimit: planRow.planQueryLimit,
    expectedQueries: volume,
    usageCost,
    quotedMonthlyTotal,
    totalMonthlyEstimate: quotedMonthlyTotal
  };
};
var resolveCounterTierSummary = (proposal, tier) => {
  const stored = proposal.counterOffer?.pricingSummary?.[tier];
  const storedTotal = stored?.quotedMonthlyTotal ?? stored?.totalMonthlyEstimate;
  if (storedTotal != null && storedTotal > 0) {
    return stored;
  }
  const computed = computeCounterTierSummary(proposal, tier);
  if (computed)
    return computed;
  return stored ?? null;
};
var getCounterMonthlyTotal = (proposal) => {
  const tier = getEffectiveTier(proposal);
  const row = resolveCounterTierSummary(proposal, tier);
  if (!row)
    return void 0;
  return row.quotedMonthlyTotal ?? row.totalMonthlyEstimate;
};
var getCounterPaymentOptions = (proposal) => {
  const tier = getEffectiveTier(proposal);
  const monthlyTotal = getCounterMonthlyTotal(proposal);
  const monthlyVolume = proposal.counterOffer?.monthlyVolume ?? proposal.monthlyVolume;
  const enabledTypes = proposal.enabledPaymentTypes || DEFAULT_PAYMENT_TYPES;
  const stored = proposal.counterOffer?.paymentOptions;
  if (monthlyTotal != null && monthlyTotal > 0) {
    const computed = buildPaymentOptionsFromMonthlyTotal(monthlyTotal, monthlyVolume, enabledTypes);
    if (hasStoredPaymentTotals(stored)) {
      return stored || computed;
    }
    return computed;
  }
  if (stored?.length)
    return stored;
  const ourOfferTotal = proposal.pricingSummary?.[tier]?.quotedMonthlyTotal ?? proposal.pricingSummary?.[tier]?.totalMonthlyEstimate;
  if (ourOfferTotal != null && ourOfferTotal > 0) {
    return buildPaymentOptionsFromMonthlyTotal(ourOfferTotal, monthlyVolume, enabledTypes);
  }
  return getOurOfferPaymentOptions(proposal);
};
var getActivePaymentOptions = (proposal, options) => {
  if (options?.isCounterOffer) {
    return getCounterPaymentOptions(proposal);
  }
  return getOurOfferPaymentOptions(proposal);
};

// src/app/modules/proposal/proposal-document.util.ts
var buildScopeSummary = (proposal) => {
  const items = getSelectedLineItems(proposal);
  return {
    countries: [...new Set(items.map((item) => item.country?.trim()).filter(Boolean))].sort(),
    endpointCount: items.length,
    categories: [...new Set(items.map((item) => item.category?.trim()).filter(Boolean))].sort()
  };
};
var getRecipientCompany = (proposal) => {
  return proposal.prospect?.company?.trim() || "";
};
var getRecipientEmail = (proposal) => {
  return proposal.prospect?.email?.trim() || proposal.client?.email?.trim() || "";
};
var getDocumentSubject = (proposal, fallbackTitle) => {
  return proposal.subject?.trim() || fallbackTitle;
};
var showScopeSection = (proposal) => {
  return proposal.includeScopeSection !== false;
};
var showSlaSection = (proposal) => {
  return proposal.includeSlaSection !== false;
};
var showGeneralitiesSection = (proposal) => {
  return proposal.includeGeneralitiesSection !== false;
};
var showCommercialNotes = (proposal) => {
  return proposal.includeCommercialNotes !== false;
};
var getLatestRevisionDate = (proposal) => {
  const revisions = proposal.pricingRevisions || [];
  if (revisions.length) {
    return revisions[revisions.length - 1].revisedAt;
  }
  return proposal.createdAt;
};

// src/app/modules/proposal/proposal-revisions.util.ts
var diffDaysSince = (from, to) => {
  const start = new Date(from);
  const end = new Date(to);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()))
    return 0;
  return Math.max(0, Math.floor((end.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24)));
};
var buildRevisionTimeline = (createdAt, revisions = []) => {
  if (!createdAt)
    return [];
  return revisions.filter((revision) => revision.revisedAt).map((revision) => ({
    revisedAt: revision.revisedAt,
    daysSinceCreated: diffDaysSince(createdAt, revision.revisedAt)
  }));
};

// src/app/modules/proposal/proposal.service.ts
var ProposalPublicService = class _ProposalPublicService {
  constructor(_http) {
    this._http = _http;
  }
  getByToken(token) {
    return this._http.get(`${environment.apiUrl}/v2/public/proposals/${token}`);
  }
  calculatePreview(token, lineItems) {
    return this._http.post(`${environment.apiUrl}/v2/public/proposals/${token}/calculate`, { lineItems });
  }
  respond(token, body) {
    return this._http.post(`${environment.apiUrl}/v2/public/proposals/${token}/respond`, body);
  }
  getPdfUrl(token, lang) {
    return `${environment.apiUrl}/v2/public/proposals/${token}/pdf?lang=${encodeURIComponent(lang)}`;
  }
  static {
    this.\u0275fac = function ProposalPublicService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProposalPublicService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProposalPublicService, factory: _ProposalPublicService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProposalPublicService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/modules/proposal/proposal-viewer.component.ts
var _c0 = (a0) => ({ date: a0 });
var _c1 = (a0, a1) => ({ days: a0, date: a1 });
var _c2 = (a0) => ({ "dark:bg-zinc-800": a0 });
var _c3 = (a0) => ({ "dark:bg-zinc-900/50": a0 });
var _c4 = (a0) => ({ volume: a0 });
var _c5 = (a0) => ({ tier: a0 });
var _c6 = (a0) => ({ count: a0 });
var _c7 = (a0) => ({ amount: a0 });
function ProposalViewerComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "proposal.loading"));
  }
}
function ProposalViewerComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "p", 8);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "proposal.error"));
  }
}
function ProposalViewerComponent_ng_container_4_option_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 67);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lang_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", lang_r3)("selected", lang_r3 === ctx_r1.activeLang);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.languageLabels[lang_r3], " ");
  }
}
function ProposalViewerComponent_ng_container_4_a_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 68);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_a_19_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.scrollToSection($event, "proposal-scope"));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "proposal.nav.scope"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_a_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 69);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_a_23_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.scrollToSection($event, "proposal-payment"));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "proposal.nav.payment"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_a_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 70);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_a_24_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.scrollToSection($event, "proposal-sla"));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "proposal.nav.sla"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_45_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "proposal.cover.version"), ": ", ctx_r1.proposal.documentVersion, " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_45_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "proposal.cover.revised"), ": ", ctx_r1.formatDateTime(ctx_r1.getLatestRevisionDateValue()), " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_45_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "proposal.cover.subject"), ": ", ctx_r1.getDocumentSubject(), " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_div_45_span_1_Template, 3, 4, "span", 5)(2, ProposalViewerComponent_ng_container_4_div_45_span_2_Template, 3, 4, "span", 5)(3, ProposalViewerComponent_ng_container_4_div_45_span_3_Template, 3, 4, "span", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.proposal.documentVersion);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getLatestRevisionDateValue());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getDocumentSubject());
  }
}
function ProposalViewerComponent_ng_container_4_section_46_div_1_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getRecipientCompany(), " ");
  }
}
function ProposalViewerComponent_ng_container_4_section_46_div_1_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 79);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getRecipientContactLine(), " ");
  }
}
function ProposalViewerComponent_ng_container_4_section_46_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 75)(1, "p", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProposalViewerComponent_ng_container_4_section_46_div_1_p_4_Template, 2, 1, "p", 76)(5, ProposalViewerComponent_ng_container_4_section_46_div_1_p_5_Template, 2, 1, "p", 77);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "proposal.preparedFor"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.getRecipientCompany());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getRecipientContactLine());
  }
}
function ProposalViewerComponent_ng_container_4_section_46_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 80);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("mt-5", ctx_r1.showAddresseeBlock());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCoverMessage(), " ");
  }
}
function ProposalViewerComponent_ng_container_4_section_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 72);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_46_div_1_Template, 6, 5, "div", 73)(2, ProposalViewerComponent_ng_container_4_section_46_p_2_Template, 2, 3, "p", 74);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showAddresseeBlock());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getCoverMessage());
  }
}
function ProposalViewerComponent_ng_container_4_section_47_li_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "proposal.revisions.createdOn", \u0275\u0275pureFunction1(4, _c0, ctx_r1.formatDateTime(ctx_r1.proposal.createdAt))), " ");
  }
}
function ProposalViewerComponent_ng_container_4_section_47_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const revision_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "proposal.revisions.updatedDaysLater", \u0275\u0275pureFunction2(4, _c1, revision_r7.daysSinceCreated, ctx_r1.formatDateTime(revision_r7.revisedAt))), " ");
  }
}
function ProposalViewerComponent_ng_container_4_section_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 81)(1, "h2", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 82);
    \u0275\u0275template(5, ProposalViewerComponent_ng_container_4_section_47_li_5_Template, 3, 6, "li", 5)(6, ProposalViewerComponent_ng_container_4_section_47_li_6_Template, 3, 7, "li", 83);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "proposal.revisions.title"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.proposal.createdAt);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.revisionTimeline);
  }
}
function ProposalViewerComponent_ng_container_4_div_48_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "proposal.banners.acceptedOn", \u0275\u0275pureFunction1(4, _c0, ctx_r1.formatDateTime(ctx_r1.proposal.acceptedAt))));
  }
}
function ProposalViewerComponent_ng_container_4_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 84)(1, "p", 85);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275template(4, ProposalViewerComponent_ng_container_4_div_48_span_4_Template, 3, 6, "span", 5);
    \u0275\u0275text(5, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 86);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 3, "proposal.banners.acceptedTitle"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.proposal.acceptedAt);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 5, "proposal.banners.acceptedHint"));
  }
}
function ProposalViewerComponent_ng_container_4_div_49_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "proposal.banners.counterOn", \u0275\u0275pureFunction1(4, _c0, ctx_r1.formatDateTime(ctx_r1.proposal.counterOffer == null ? null : ctx_r1.proposal.counterOffer.submittedAt))));
  }
}
function ProposalViewerComponent_ng_container_4_div_49_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.proposal.counterOffer == null ? null : ctx_r1.proposal.counterOffer.message);
  }
}
function ProposalViewerComponent_ng_container_4_div_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87)(1, "p", 85);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275template(4, ProposalViewerComponent_ng_container_4_div_49_span_4_Template, 3, 6, "span", 5);
    \u0275\u0275text(5, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ProposalViewerComponent_ng_container_4_div_49_p_6_Template, 2, 1, "p", 88);
    \u0275\u0275elementStart(7, "p", 89);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "proposal.banners.counterTitle"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.proposal.counterOffer == null ? null : ctx_r1.proposal.counterOffer.submittedAt);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.proposal.counterOffer == null ? null : ctx_r1.proposal.counterOffer.message);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 6, "proposal.banners.counterHint"));
  }
}
function ProposalViewerComponent_ng_container_4_section_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 91)(1, "p", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 92);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "h3", 93);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 94)(11, "div")(12, "p", 28);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 95);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div")(18, "p", 28);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 95);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div")(25, "p", 28);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 95);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 96)(31, "h4", 97);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 98);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "a", 99);
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const scope_r8 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 12, "proposal.sections.scope"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 14, "proposal.scope.intro"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 16, "proposal.scope.sampleTitle"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 18, "proposal.scope.countries"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(scope_r8.countries.join(", ") || "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 20, "proposal.scope.endpoints"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 22, scope_r8.endpointCount));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(27, 24, "proposal.scope.categories"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formattedScopeCategories);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 26, "proposal.scope.implementationTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getScopeImplementationBody());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(38, 28, "proposal.scope.docsLink"), " \u2192 ");
  }
}
function ProposalViewerComponent_ng_container_4_section_51_li_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const channel_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(channel_r10);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_th_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const header_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(header_r11);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_32_ng_container_1_th_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 143);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r12);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_32_ng_container_1_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 144);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r12);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_32_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_51_tr_32_ng_container_1_th_1_Template, 2, 1, "th", 141)(2, ProposalViewerComponent_ng_container_4_section_51_tr_32_ng_container_1_td_2_Template, 2, 1, "td", 142);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const isFirst_r13 = ctx.first;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", isFirst_r13);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !isFirst_r13);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 140);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_51_tr_32_ng_container_1_Template, 3, 2, "ng-container", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rowKey_r14 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.getSlaResponseRow(rowKey_r14));
  }
}
function ProposalViewerComponent_ng_container_4_section_51_th_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const header_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(header_r15);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_43_ng_container_1_th_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 143);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r16);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_43_ng_container_1_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 144);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r16 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r16);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_43_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_51_tr_43_ng_container_1_th_1_Template, 2, 1, "th", 141)(2, ProposalViewerComponent_ng_container_4_section_51_tr_43_ng_container_1_td_2_Template, 2, 1, "td", 142);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const isFirst_r17 = ctx.first;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", isFirst_r17);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !isFirst_r17);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 140);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_51_tr_43_ng_container_1_Template, 3, 2, "ng-container", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rowKey_r18 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.getSlaAvailabilityRow(rowKey_r18));
  }
}
function ProposalViewerComponent_ng_container_4_section_51_th_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const header_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(header_r19);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_57_td_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 144);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r20);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 140);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_51_tr_57_td_1_Template, 2, 1, "td", 145);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rowKey_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.getSlaBillingRow(rowKey_r21));
  }
}
function ProposalViewerComponent_ng_container_4_section_51_li_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const severity_r22 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(severity_r22);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_li_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const definition_r23 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(definition_r23);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_li_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const exclusion_r24 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(exclusion_r24);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_li_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const target_r25 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(target_r25);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_li_135_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r26);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_th_156_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 146);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const header_r27 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(header_r27);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_158_ng_container_1_th_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 149);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r28);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_158_ng_container_1_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 150);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cell_r28);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_158_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_51_tr_158_ng_container_1_th_1_Template, 2, 1, "th", 147)(2, ProposalViewerComponent_ng_container_4_section_51_tr_158_ng_container_1_td_2_Template, 2, 1, "td", 148);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const isFirst_r29 = ctx.first;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", isFirst_r29);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !isFirst_r29);
  }
}
function ProposalViewerComponent_ng_container_4_section_51_tr_158_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 140);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_section_51_tr_158_ng_container_1_Template, 3, 2, "ng-container", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rowKey_r30 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.getSlaCompensationRow(rowKey_r30));
  }
}
function ProposalViewerComponent_ng_container_4_section_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 100)(1, "p", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 101)(5, "div", 102)(6, "div", 103)(7, "h3", 104);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "ul", 105);
    \u0275\u0275template(11, ProposalViewerComponent_ng_container_4_section_51_li_11_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "a", 106);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 103)(16, "h3", 104);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 107);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "div")(23, "h3", 104);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 108)(27, "table", 109)(28, "thead", 110)(29, "tr");
    \u0275\u0275template(30, ProposalViewerComponent_ng_container_4_section_51_th_30_Template, 2, 1, "th", 111);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "tbody");
    \u0275\u0275template(32, ProposalViewerComponent_ng_container_4_section_51_tr_32_Template, 2, 1, "tr", 112);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(33, "div")(34, "h3", 104);
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 108)(38, "table", 109)(39, "thead", 110)(40, "tr");
    \u0275\u0275template(41, ProposalViewerComponent_ng_container_4_section_51_th_41_Template, 2, 1, "th", 111);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "tbody");
    \u0275\u0275template(43, ProposalViewerComponent_ng_container_4_section_51_tr_43_Template, 2, 1, "tr", 112);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(44, "div")(45, "h3", 104);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "p", 113);
    \u0275\u0275text(49);
    \u0275\u0275pipe(50, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 108)(52, "table", 109)(53, "thead", 110)(54, "tr");
    \u0275\u0275template(55, ProposalViewerComponent_ng_container_4_section_51_th_55_Template, 2, 1, "th", 111);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "tbody");
    \u0275\u0275template(57, ProposalViewerComponent_ng_container_4_section_51_tr_57_Template, 2, 1, "tr", 112);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(58, "div", 114)(59, "div", 115)(60, "button", 116);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_section_51_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleAllSlaDetails());
    });
    \u0275\u0275text(61);
    \u0275\u0275pipe(62, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "details", 117);
    \u0275\u0275listener("toggle", function ProposalViewerComponent_ng_container_4_section_51_Template_details_toggle_63_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSlaDetailsToggle());
    });
    \u0275\u0275elementStart(64, "summary", 118)(65, "span");
    \u0275\u0275text(66);
    \u0275\u0275pipe(67, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 119)(69, "div")(70, "p", 120);
    \u0275\u0275text(71);
    \u0275\u0275pipe(72, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "ul", 121);
    \u0275\u0275template(74, ProposalViewerComponent_ng_container_4_section_51_li_74_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div")(76, "p", 120);
    \u0275\u0275text(77);
    \u0275\u0275pipe(78, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "ul", 121);
    \u0275\u0275template(80, ProposalViewerComponent_ng_container_4_section_51_li_80_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "p", 122);
    \u0275\u0275text(82);
    \u0275\u0275pipe(83, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(84, "details", 117);
    \u0275\u0275listener("toggle", function ProposalViewerComponent_ng_container_4_section_51_Template_details_toggle_84_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSlaDetailsToggle());
    });
    \u0275\u0275elementStart(85, "summary", 118)(86, "span");
    \u0275\u0275text(87);
    \u0275\u0275pipe(88, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "div", 119)(90, "div")(91, "p", 120);
    \u0275\u0275text(92);
    \u0275\u0275pipe(93, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "ul", 121);
    \u0275\u0275template(95, ProposalViewerComponent_ng_container_4_section_51_li_95_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(96, "div")(97, "p", 120);
    \u0275\u0275text(98);
    \u0275\u0275pipe(99, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "p", 123);
    \u0275\u0275text(101);
    \u0275\u0275pipe(102, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "p", 124);
    \u0275\u0275text(104);
    \u0275\u0275pipe(105, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(106, "div")(107, "p", 120);
    \u0275\u0275text(108);
    \u0275\u0275pipe(109, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "ul", 121);
    \u0275\u0275template(111, ProposalViewerComponent_ng_container_4_section_51_li_111_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(112, "p", 125);
    \u0275\u0275text(113);
    \u0275\u0275pipe(114, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(115, "div")(116, "p", 120);
    \u0275\u0275text(117);
    \u0275\u0275pipe(118, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(119, "p", 124);
    \u0275\u0275text(120);
    \u0275\u0275pipe(121, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(122, "details", 117);
    \u0275\u0275listener("toggle", function ProposalViewerComponent_ng_container_4_section_51_Template_details_toggle_122_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSlaDetailsToggle());
    });
    \u0275\u0275elementStart(123, "summary", 118)(124, "span");
    \u0275\u0275text(125);
    \u0275\u0275pipe(126, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(127, "div", 126)(128, "p", 120);
    \u0275\u0275text(129);
    \u0275\u0275pipe(130, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(131, "p", 127);
    \u0275\u0275text(132);
    \u0275\u0275pipe(133, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(134, "ul", 128);
    \u0275\u0275template(135, ProposalViewerComponent_ng_container_4_section_51_li_135_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(136, "p", 129);
    \u0275\u0275text(137);
    \u0275\u0275pipe(138, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(139, "details", 117);
    \u0275\u0275listener("toggle", function ProposalViewerComponent_ng_container_4_section_51_Template_details_toggle_139_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSlaDetailsToggle());
    });
    \u0275\u0275elementStart(140, "summary", 118)(141, "span");
    \u0275\u0275text(142);
    \u0275\u0275pipe(143, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(144, "div", 119)(145, "div")(146, "p", 120);
    \u0275\u0275text(147);
    \u0275\u0275pipe(148, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(149, "p", 124);
    \u0275\u0275text(150);
    \u0275\u0275pipe(151, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(152, "div", 130)(153, "table", 109)(154, "thead", 110)(155, "tr");
    \u0275\u0275template(156, ProposalViewerComponent_ng_container_4_section_51_th_156_Template, 2, 1, "th", 131);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(157, "tbody");
    \u0275\u0275template(158, ProposalViewerComponent_ng_container_4_section_51_tr_158_Template, 2, 1, "tr", 112);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(159, "p", 132);
    \u0275\u0275text(160);
    \u0275\u0275pipe(161, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(162, "div")(163, "p", 120);
    \u0275\u0275text(164);
    \u0275\u0275pipe(165, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(166, "p", 133);
    \u0275\u0275text(167);
    \u0275\u0275pipe(168, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(169, "div")(170, "p", 120);
    \u0275\u0275text(171);
    \u0275\u0275pipe(172, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(173, "p", 133);
    \u0275\u0275text(174);
    \u0275\u0275pipe(175, "transloco");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(176, "div", 134)(177, "span", 135);
    \u0275\u0275text(178);
    \u0275\u0275pipe(179, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(180, "a", 136);
    \u0275\u0275text(181);
    \u0275\u0275pipe(182, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(183, "a", 137);
    \u0275\u0275text(184);
    \u0275\u0275pipe(185, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(186, "a", 138);
    \u0275\u0275text(187);
    \u0275\u0275pipe(188, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 54, "proposal.sections.sla"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 56, "proposal.sla.channelsTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.channels"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 58, "proposal.sla.supportCenterLabel"), " \u2192 ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 60, "proposal.sla.hoursTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 62, "proposal.sla.hours"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 64, "proposal.sla.responseTitle"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.responseHeaders"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.slaResponseRowKeys);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 66, "proposal.sla.availabilityTitle"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.availabilityHeaders"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.slaAvailabilityRowKeys);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(47, 68, "proposal.sla.billingTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(50, 70, "proposal.sla.billingIntro"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.billingHeaders"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.slaBillingRowKeys);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-expanded", ctx_r1.allSlaDetailsExpanded);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(62, 72, ctx_r1.allSlaDetailsExpanded ? "proposal.nav.collapseAllDetails" : "proposal.nav.expandAllDetails"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(67, 74, "proposal.sla.detailsConditionsSummary"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(72, 76, "proposal.sla.severityTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.severities"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(78, 78, "proposal.sla.definitionsTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.definitions"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(83, 80, "proposal.sla.responseNote"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(88, 82, "proposal.sla.detailsAvailabilitySummary"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(93, 84, "proposal.sla.exclusionsTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.exclusions"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(99, 86, "proposal.sla.measurementTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(102, 88, "proposal.sla.measurementFormula"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(105, 90, "proposal.sla.measurementBody"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(109, 92, "proposal.sla.latencyTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.latencyTargets"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(114, 94, "proposal.sla.latencyNote"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(118, 96, "proposal.sla.dynamicQueryTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(121, 98, "proposal.sla.dynamicQuery"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(126, 100, "proposal.sla.detailsBillingSummary"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(130, 102, "proposal.sla.colombia404Title"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(133, 104, "proposal.sla.colombia404Intro"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.colombia404Items"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(138, 106, "proposal.sla.colombia404Note"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(143, 108, "proposal.sla.detailsCompensationSummary"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(148, 110, "proposal.sla.compensationTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(151, 112, "proposal.sla.compensationIntro"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.sla.compensationHeaders"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.slaCompensationRowKeys);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(161, 114, "proposal.sla.compensationDisclaimer"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(165, 116, "proposal.sla.maintenanceTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(168, 118, "proposal.sla.maintenance"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(172, 120, "proposal.sla.adaptationsTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(175, 122, "proposal.sla.adaptations"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(179, 124, "proposal.sla.legalLinksTitle"), ":");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(182, 126, "proposal.sla.slaDocLink"), " \u2197 ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(185, 128, "proposal.sla.ansPolicyLink"), " \u2197 ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(188, 130, "proposal.sla.billingPolicyLink"), " \u2197 ");
  }
}
function ProposalViewerComponent_ng_container_4_th_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 151);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "proposal.table.endpointVolume"));
  }
}
function ProposalViewerComponent_ng_container_4_th_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 152);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tier_r31 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-stone-200", ctx_r1.isTierRecommended(tier_r31));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(4, _c2, ctx_r1.isTierRecommended(tier_r31)));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getTierLabel(tier_r31), " ");
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 158);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r32 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r32.url);
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_td_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 159);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r32 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, item_r32.monthlyVolume), " ");
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 162)(2, "span", 85);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 28)(7, "span", 85);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 163)(12, "span", 162);
    \u0275\u0275text(13, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 164);
    \u0275\u0275listener("blur", function ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_container_2_Template_input_blur_14_listener($event) {
      \u0275\u0275restoreView(_r33);
      const item_r32 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCounterPriceBlur(item_r32, $event.target.value));
    })("keydown.enter", function ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_container_2_Template_input_keydown_enter_14_listener($event) {
      \u0275\u0275restoreView(_r33);
      const item_r32 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCounterPriceBlur(item_r32, $event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "p", 165);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tier_r34 = \u0275\u0275nextContext().$implicit;
    const item_r32 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 6, "proposal.table.original"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPrice(ctx_r1.getOriginalPrice(item_r32, tier_r34)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(9, 8, "proposal.table.ourOffer"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPrice(ctx_r1.getOurOfferPrice(item_r32, tier_r34)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.getCounterInputValue(item_r32));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 10, "proposal.table.yourPrice"));
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_template_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 166);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 167);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 168);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tier_r34 = \u0275\u0275nextContext(2).$implicit;
    const item_r32 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPrice(ctx_r1.getClientCounterPrice(item_r32, tier_r34)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(5, 5, "proposal.table.original"), ": ", ctx_r1.formatPrice(ctx_r1.getOriginalPrice(item_r32, tier_r34)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(8, 7, "proposal.table.ourOffer"), ": ", ctx_r1.formatPrice(ctx_r1.getOurOfferPrice(item_r32, tier_r34)), " ");
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_template_3_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 169);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tier_r34 = \u0275\u0275nextContext(2).$implicit;
    const item_r32 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.getDisplayPrice(item_r32, tier_r34)));
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_template_3_ng_container_0_Template, 9, 9, "ng-container", 161)(1, ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_template_3_ng_template_1_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const simplePrice_r35 = \u0275\u0275reference(2);
    const tier_r34 = \u0275\u0275nextContext().$implicit;
    const item_r32 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngIf", ctx_r1.isCounterOfferSubmitted() && ctx_r1.isTierRecommended(tier_r34) && ctx_r1.hasClientCounterPriceChange(item_r32, tier_r34))("ngIfElse", simplePrice_r35);
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td", 160);
    \u0275\u0275template(2, ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_container_2_Template, 18, 12, "ng-container", 161)(3, ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_ng_template_3_Template, 3, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tier_r34 = ctx.$implicit;
    const readOnlyCell_r36 = \u0275\u0275reference(4);
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-stone-50", ctx_r1.isTierRecommended(tier_r34));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(5, _c3, ctx_r1.isTierRecommended(tier_r34)));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showCounterForm && ctx_r1.isTierRecommended(tier_r34))("ngIfElse", readOnlyCell_r36);
  }
}
function ProposalViewerComponent_ng_container_4_tr_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 153)(1, "th", 154)(2, "p", 155);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProposalViewerComponent_ng_container_4_tr_82_p_4_Template, 2, 1, "p", 156);
    \u0275\u0275elementStart(5, "p", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, ProposalViewerComponent_ng_container_4_tr_82_td_7_Template, 3, 3, "td", 157)(8, ProposalViewerComponent_ng_container_4_tr_82_ng_container_8_Template, 5, 7, "ng-container", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r32 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r32.serviceName);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r32.url);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.getCategoryLabel(item_r32.category), " \xB7 ", item_r32.country, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isPerEndpointVolume());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.displayTiers);
  }
}
function ProposalViewerComponent_ng_container_4_tfoot_83_tr_1_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td", 174);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tier_r37 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-stone-100", ctx_r1.isTierRecommended(tier_r37));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPrice(ctx_r1.getSummaryValue(tier_r37, "planSubscriptionFee")), " ");
  }
}
function ProposalViewerComponent_ng_container_4_tfoot_83_tr_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 171);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProposalViewerComponent_ng_container_4_tfoot_83_tr_1_ng_container_4_Template, 3, 3, "ng-container", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.isPerEndpointVolume() ? 2 : 1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "proposal.table.planMinimum"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.displayTiers);
  }
}
function ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_11_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 177);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tier_r38 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getUsageCellHint(tier_r38), " ");
  }
}
function ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_11_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 178);
    \u0275\u0275text(1, "\u2026");
    \u0275\u0275elementEnd();
  }
}
function ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td", 174)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_11_span_4_Template, 2, 1, "span", 175)(5, ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_11_span_5_Template, 2, 0, "span", 176);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tier_r38 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-stone-100", ctx_r1.isTierRecommended(tier_r38));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.getSummaryValue(tier_r38, "usageCost")));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getUsageCellHint(tier_r38));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.calculating && ctx_r1.isTierRecommended(tier_r38));
  }
}
function ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td", 179);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tier_r39 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-stone-200", ctx_r1.isTierRecommended(tier_r39));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(4, _c2, ctx_r1.isTierRecommended(tier_r39)));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPrice(ctx_r1.getSummaryValue(tier_r39, "quotedMonthlyTotal")), " ");
  }
}
function ProposalViewerComponent_ng_container_4_tfoot_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tfoot", 170);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_tfoot_83_tr_1_Template, 5, 5, "tr", 5);
    \u0275\u0275elementStart(2, "tr")(3, "th", 171)(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 172);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_11_Template, 6, 5, "ng-container", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "tr")(13, "th", 173)(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 172);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(20, ProposalViewerComponent_ng_container_4_tfoot_83_ng_container_20_Template, 3, 6, "ng-container", 83);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.proposal.includePlanMinimum !== false);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("colspan", ctx_r1.isPerEndpointVolume() ? 2 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 9, ctx_r1.getUsageCostLabelKey()));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 13, "proposal.table.usageCostVolumeHint", \u0275\u0275pureFunction1(20, _c4, \u0275\u0275pipeBind1(9, 11, ctx_r1.proposal.monthlyVolume) || "")));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.displayTiers);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("colspan", ctx_r1.isPerEndpointVolume() ? 2 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 16, "proposal.table.quotedTotal"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 18, "proposal.table.quotedTotalHint"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.displayTiers);
  }
}
function ProposalViewerComponent_ng_container_4_div_84_tr_26_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 192);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const discount_r40 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "proposal.paymentOptions.promoOff", \u0275\u0275pureFunction1(4, _c7, ctx_r1.formatPrice(discount_r40))), " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_84_tr_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 153)(1, "th", 187);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 188);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 189);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 190);
    \u0275\u0275template(10, ProposalViewerComponent_ng_container_4_div_84_tr_26_span_10_Template, 3, 6, "span", 191);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r41 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "proposal.paymentOptions.types." + option_r41.type), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(6, 6, "proposal.paymentOptions.months", \u0275\u0275pureFunction1(9, _c6, option_r41.monthsInPeriod)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPrice(option_r41.totalAmount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.getPromoDiscount(option_r41));
  }
}
function ProposalViewerComponent_ng_container_4_div_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 180)(1, "div", 181)(2, "h3", 97);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 182);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 183);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementStart(10, "table", 184)(11, "thead", 185)(12, "tr")(13, "th", 186);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 186);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 186);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th", 186);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "tbody");
    \u0275\u0275template(26, ProposalViewerComponent_ng_container_4_div_84_tr_26_Template, 11, 11, "tr", 55);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 8, "proposal.paymentOptions.title"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(7, 10, "proposal.paymentOptions.basedOnMonthly", \u0275\u0275pureFunction1(23, _c5, ctx_r1.getTierLabel(ctx_r1.getEffectiveTier()))), " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(9, 13, "proposal.nav.paymentTableLabel"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 15, "proposal.paymentOptions.plan"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 17, "proposal.paymentOptions.period"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 19, "proposal.paymentOptions.total"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 21, "proposal.paymentOptions.notes"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.activePaymentOptions);
  }
}
function ProposalViewerComponent_ng_container_4_div_85_li_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const note_r42 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(note_r42);
  }
}
function ProposalViewerComponent_ng_container_4_div_85_li_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const note_r43 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(note_r43);
  }
}
function ProposalViewerComponent_ng_container_4_div_85_li_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r44 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r44);
  }
}
function ProposalViewerComponent_ng_container_4_div_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 193)(1, "div")(2, "h3", 97);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 182);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "ul", 194);
    \u0275\u0275template(9, ProposalViewerComponent_ng_container_4_div_85_li_9_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div")(11, "h3", 97);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 182);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "ul", 194);
    \u0275\u0275template(18, ProposalViewerComponent_ng_container_4_div_85_li_18_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div")(20, "h3", 97);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "ul", 194);
    \u0275\u0275template(24, ProposalViewerComponent_ng_container_4_div_85_li_24_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 8, "proposal.commercial.monthlyOptionTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 10, "proposal.commercial.monthlySubtitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.commercial.monthlyNotes"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 12, "proposal.commercial.annualOptionTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 14, "proposal.commercial.annualSubtitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.commercial.annualNotes"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 16, "proposal.commercial.additionalsTitle"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.commercial.additionals"));
  }
}
function ProposalViewerComponent_ng_container_4_section_86_li_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r45 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r45);
  }
}
function ProposalViewerComponent_ng_container_4_section_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 195)(1, "p", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 196);
    \u0275\u0275template(5, ProposalViewerComponent_ng_container_4_section_86_li_5_Template, 2, 1, "li", 83);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "proposal.sections.generalities"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getTranslationArray("proposal.generalities.items"));
  }
}
function ProposalViewerComponent_ng_container_4_p_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 197);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(2, 2, "proposal.validitySection.until"), " ", ctx_r1.formatDateTime(ctx_r1.proposal.expiresAt), ". ");
  }
}
function ProposalViewerComponent_ng_container_4_p_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 197);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "proposal.validitySection.noExpiration"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_93_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 202);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_div_93_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.accept());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.responding);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "proposal.actions.accept"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_93_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 203);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_div_93_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r48);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.revokeAcceptance());
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r1.responding);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "proposal.actions.withdraw"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_div_93_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 198);
    \u0275\u0275template(1, ProposalViewerComponent_ng_container_4_div_93_button_1_Template, 3, 4, "button", 199)(2, ProposalViewerComponent_ng_container_4_div_93_button_2_Template, 3, 4, "button", 200);
    \u0275\u0275elementStart(3, "button", 201);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_div_93_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r46);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openCounterForm());
    });
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isAccepted() && !ctx_r1.isCounterOfferSubmitted());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isAccepted());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, ctx_r1.isCounterOfferSubmitted() ? "proposal.actions.reviseCounter" : "proposal.actions.sendCounter"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_form_94_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 204);
    \u0275\u0275listener("ngSubmit", function ProposalViewerComponent_ng_container_4_form_94_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.submitCounterOffer());
    });
    \u0275\u0275elementStart(1, "p", 205);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 182);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "textarea", 206);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementStart(9, "div", 207)(10, "button", 208);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_form_94_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r49);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeCounterForm());
    });
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 209);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroup", ctx_r1.counterForm);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 7, "proposal.counter.title"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 9, "proposal.counter.hint", \u0275\u0275pureFunction1(18, _c5, ctx_r1.getTierLabel(ctx_r1.getEffectiveTier()))));
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(8, 12, "proposal.counter.placeholder"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 14, "proposal.counter.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.responding || ctx_r1.counterForm.invalid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 16, "proposal.counter.submit"), " ");
  }
}
function ProposalViewerComponent_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "article", 9);
    \u0275\u0275element(2, "div", 10);
    \u0275\u0275elementStart(3, "div", 11)(4, "div", 12)(5, "button", 13);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.printPdf());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 14);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.downloadPdf());
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label", 15)(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "select", 16);
    \u0275\u0275listener("change", function ProposalViewerComponent_ng_container_4_Template_select_change_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setLanguage($event.target.value));
    });
    \u0275\u0275template(16, ProposalViewerComponent_ng_container_4_option_16_Template, 2, 3, "option", 17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "nav", 18);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275template(19, ProposalViewerComponent_ng_container_4_a_19_Template, 3, 3, "a", 19);
    \u0275\u0275elementStart(20, "a", 20);
    \u0275\u0275listener("click", function ProposalViewerComponent_ng_container_4_Template_a_click_20_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.scrollToSection($event, "proposal-pricing"));
    });
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, ProposalViewerComponent_ng_container_4_a_23_Template, 3, 3, "a", 21)(24, ProposalViewerComponent_ng_container_4_a_24_Template, 3, 3, "a", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 23);
    \u0275\u0275element(26, "div", 24);
    \u0275\u0275elementStart(27, "div", 25);
    \u0275\u0275element(28, "img", 26);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementStart(30, "p", 27);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 28);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "header", 29)(37, "a", 30);
    \u0275\u0275element(38, "img", 31);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275element(40, "img", 32);
    \u0275\u0275pipe(41, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "h1", 33);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(45, ProposalViewerComponent_ng_container_4_div_45_Template, 4, 3, "div", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275template(46, ProposalViewerComponent_ng_container_4_section_46_Template, 3, 2, "section", 35)(47, ProposalViewerComponent_ng_container_4_section_47_Template, 7, 5, "section", 36)(48, ProposalViewerComponent_ng_container_4_div_48_Template, 9, 7, "div", 37)(49, ProposalViewerComponent_ng_container_4_div_49_Template, 10, 8, "div", 38)(50, ProposalViewerComponent_ng_container_4_section_50_Template, 39, 30, "section", 39)(51, ProposalViewerComponent_ng_container_4_section_51_Template, 189, 132, "section", 40);
    \u0275\u0275elementStart(52, "section", 41)(53, "p", 42);
    \u0275\u0275text(54);
    \u0275\u0275pipe(55, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 43)(57, "div", 44)(58, "p", 28);
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "p", 45);
    \u0275\u0275text(62);
    \u0275\u0275pipe(63, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 46)(65, "p", 28);
    \u0275\u0275text(66);
    \u0275\u0275pipe(67, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "p", 47);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(70, "div", 48)(71, "div", 49);
    \u0275\u0275pipe(72, "transloco");
    \u0275\u0275elementStart(73, "table", 50)(74, "thead", 51)(75, "tr")(76, "th", 52);
    \u0275\u0275text(77);
    \u0275\u0275pipe(78, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(79, ProposalViewerComponent_ng_container_4_th_79_Template, 3, 3, "th", 53)(80, ProposalViewerComponent_ng_container_4_th_80_Template, 2, 6, "th", 54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(81, "tbody");
    \u0275\u0275template(82, ProposalViewerComponent_ng_container_4_tr_82_Template, 9, 6, "tr", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275template(83, ProposalViewerComponent_ng_container_4_tfoot_83_Template, 21, 22, "tfoot", 56);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(84, ProposalViewerComponent_ng_container_4_div_84_Template, 27, 25, "div", 57)(85, ProposalViewerComponent_ng_container_4_div_85_Template, 25, 18, "div", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275template(86, ProposalViewerComponent_ng_container_4_section_86_Template, 6, 4, "section", 59);
    \u0275\u0275elementStart(87, "section", 60)(88, "p", 61);
    \u0275\u0275text(89);
    \u0275\u0275pipe(90, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(91, ProposalViewerComponent_ng_container_4_p_91_Template, 3, 4, "p", 62)(92, ProposalViewerComponent_ng_container_4_p_92_Template, 3, 3, "p", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275template(93, ProposalViewerComponent_ng_container_4_div_93_Template, 6, 5, "div", 63)(94, ProposalViewerComponent_ng_container_4_form_94_Template, 16, 20, "form", 64);
    \u0275\u0275elementStart(95, "footer", 65)(96, "p");
    \u0275\u0275text(97);
    \u0275\u0275pipe(98, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "a", 66);
    \u0275\u0275text(100);
    \u0275\u0275pipe(101, "transloco");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 44, "proposal.actions.printPdf"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 46, "proposal.actions.downloadPdf"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 48, "proposal.language"));
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.activeLang);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.availableLanguages);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(18, 50, "proposal.nav.ariaLabel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.showScopeSection() && ctx_r1.scopeSummary);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 52, "proposal.nav.pricing"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.activePaymentOptions.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showSlaSection());
    \u0275\u0275advance(4);
    \u0275\u0275property("alt", \u0275\u0275pipeBind1(29, 54, "proposal.brand"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(32, 56, "proposal.footer.legalEntity"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 58, "proposal.footer.email"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("alt", \u0275\u0275pipeBind1(39, 60, "proposal.brand"));
    \u0275\u0275advance(2);
    \u0275\u0275property("alt", \u0275\u0275pipeBind1(41, 62, "proposal.brand"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 64, "proposal.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.proposal.documentVersion || ctx_r1.getLatestRevisionDateValue() || ctx_r1.getDocumentSubject());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showAddresseeBlock() || ctx_r1.getCoverMessage());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showRevisionHistory());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isAccepted());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isCounterOfferSubmitted() && !ctx_r1.showCounterForm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showScopeSection() && ctx_r1.scopeSummary);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showSlaSection());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(55, 66, "proposal.sections.commercial"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(60, 68, "proposal.volume"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(63, 70, ctx_r1.proposal.monthlyVolume));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(67, 72, "proposal.recommendedPlan"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getTierLabel(ctx_r1.getEffectiveTier()));
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(72, 74, "proposal.nav.pricingTableLabel"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(78, 76, "proposal.table.service"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isPerEndpointVolume());
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.displayTiers);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.getSelectedLineItems());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.activePricingSummary);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.activePaymentOptions.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showCommercialNotes());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showGeneralitiesSection());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(90, 78, "proposal.sections.validity"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasExpirationDate());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isForeverExpiration());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.canRespond() && !ctx_r1.showCounterForm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showCounterForm);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(98, 80, "proposal.footer.tagline"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(101, 82, "proposal.footer.website"), " ");
  }
}
var TIERS = ["starter", "basic", "plus", "business", "enterprise"];
var PROPOSAL_LANGUAGES = ["en", "es", "pt", "fr", "zh", "ja", "ko"];
var SLA_RESPONSE_ROW_KEYS = ["critical", "high", "low"];
var SLA_AVAILABILITY_ROW_KEYS = [
  "databases",
  "communication",
  "biometrics",
  "documentScanning"
];
var SLA_COMPENSATION_ROW_KEYS = [
  "databases",
  "communication",
  "biometrics",
  "documentScanning"
];
var SLA_BILLING_ROW_KEYS = ["codes"];
var ProposalViewerComponent = class _ProposalViewerComponent {
  constructor(_route, _proposalService, _fb, _translocoService, _hostRef) {
    this._route = _route;
    this._proposalService = _proposalService;
    this._fb = _fb;
    this._translocoService = _translocoService;
    this._hostRef = _hostRef;
    this.proposal = null;
    this.previewSummary = null;
    this.previewPaymentOptions = null;
    this.tiers = TIERS;
    this.loading = true;
    this.error = null;
    this.responding = false;
    this.calculating = false;
    this.showCounterForm = false;
    this.counterDraftPrices = {};
    this.activeLang = "en";
    this.shareToken = "";
    this.allSlaDetailsExpanded = false;
    this.availableLanguages = PROPOSAL_LANGUAGES;
    this.slaResponseRowKeys = SLA_RESPONSE_ROW_KEYS;
    this.slaAvailabilityRowKeys = SLA_AVAILABILITY_ROW_KEYS;
    this.slaCompensationRowKeys = SLA_COMPENSATION_ROW_KEYS;
    this.slaBillingRowKeys = SLA_BILLING_ROW_KEYS;
    this.flagCodes = {
      en: "us",
      es: "es",
      pt: "br",
      fr: "fr",
      zh: "cn",
      ja: "jp",
      ko: "kr"
    };
    this.languageLabels = {
      en: "English",
      es: "Espa\xF1ol",
      pt: "Portugu\xEAs",
      fr: "Fran\xE7ais",
      zh: "\u4E2D\u6587",
      ja: "\u65E5\u672C\u8A9E",
      ko: "\uD55C\uAD6D\uC5B4"
    };
    this._detailsForcedOpenForPrint = [];
    this._handleBeforePrint = () => {
      this._openAllDisclosuresForPrint();
    };
    this._handleAfterPrint = () => {
      this._restoreDisclosuresAfterPrint();
    };
    this.counterForm = this._fb.group({
      message: ["", Validators.required]
    });
  }
  ngOnInit() {
    if (typeof window !== "undefined") {
      window.addEventListener("beforeprint", this._handleBeforePrint);
      window.addEventListener("afterprint", this._handleAfterPrint);
    }
    this.shareToken = this._route.snapshot.paramMap.get("token") || "";
    if (!this.shareToken) {
      this.error = "invalid";
      this.loading = false;
      return;
    }
    this._loadProposal(this.shareToken);
  }
  getRecipientName() {
    if (!this.proposal)
      return "";
    if (this.proposal.client?.name)
      return this.proposal.client.name;
    return this.proposal.prospect?.name || this.proposal.prospect?.email || "";
  }
  get scopeSummary() {
    if (!this.proposal)
      return null;
    return buildScopeSummary(this.proposal);
  }
  getCategoryLabel(category) {
    if (!category?.trim())
      return "";
    const key = `proposal.categoryLabels.${category.trim()}`;
    const translated = this._translocoService.translate(key);
    return translated !== key ? translated : category;
  }
  get formattedScopeCategories() {
    const categories = this.scopeSummary?.categories || [];
    if (!categories.length)
      return "\u2014";
    return categories.map((category) => this.getCategoryLabel(category)).join(", ");
  }
  getRecipientCompany() {
    return this.proposal ? getRecipientCompany(this.proposal) : "";
  }
  getRecipientEmail() {
    return this.proposal ? getRecipientEmail(this.proposal) : "";
  }
  getDocumentSubject() {
    if (!this.proposal)
      return "";
    const fallback = this._translocoService.translate("proposal.title");
    return getDocumentSubject(this.proposal, fallback);
  }
  getCoverMessage() {
    if (!this.proposal)
      return "";
    if (this.proposal.coverMessage?.trim()) {
      return this.proposal.coverMessage.trim();
    }
    const company = getRecipientCompany(this.proposal);
    if (company) {
      return this._translocoService.translate("proposal.cover.defaultIntroGeneric");
    }
    const name = this.getRecipientName();
    if (name) {
      return this._translocoService.translate("proposal.cover.defaultIntro", { company: name });
    }
    return this._translocoService.translate("proposal.cover.defaultIntroGeneric");
  }
  showAddresseeBlock() {
    return Boolean(this.getRecipientCompany() || this.getRecipientName() || this.getRecipientEmail());
  }
  getRecipientContactLine() {
    const name = this.getRecipientName();
    const company = this.getRecipientCompany();
    const email = this.getRecipientEmail();
    const showName = Boolean(name && name !== company);
    const parts = [];
    if (showName) {
      parts.push(name);
    }
    if (email) {
      parts.push(email);
    }
    return parts.join(" \xB7 ");
  }
  getLatestRevisionDateValue() {
    if (!this.proposal)
      return "";
    return getLatestRevisionDate(this.proposal) || this.proposal.createdAt || "";
  }
  showScopeSection() {
    return this.proposal ? showScopeSection(this.proposal) : false;
  }
  showSlaSection() {
    return this.proposal ? showSlaSection(this.proposal) : false;
  }
  showGeneralitiesSection() {
    return this.proposal ? showGeneralitiesSection(this.proposal) : false;
  }
  showCommercialNotes() {
    return this.proposal ? showCommercialNotes(this.proposal) : false;
  }
  getTranslationArray(key) {
    const value = this._translocoService.translateObject(key);
    return Array.isArray(value) ? value : [];
  }
  getSlaResponseRow(key) {
    const value = this._translocoService.translateObject(`proposal.sla.responseRows.${key}`);
    return Array.isArray(value) ? value : [];
  }
  getSlaAvailabilityRow(key) {
    const value = this._translocoService.translateObject(`proposal.sla.availabilityRows.${key}`);
    return Array.isArray(value) ? value : [];
  }
  getSlaCompensationRow(key) {
    const value = this._translocoService.translateObject(`proposal.sla.compensationRows.${key}`);
    return Array.isArray(value) ? value : [];
  }
  getSlaBillingRow(key) {
    const value = this._translocoService.translateObject(`proposal.sla.billingRows.${key}`);
    return Array.isArray(value) ? value : [];
  }
  getScopeImplementationBody() {
    const company = this.getRecipientCompany() || this.getRecipientName() || "your organization";
    return this._translocoService.translate("proposal.scope.implementationBody", { company });
  }
  downloadPdf() {
    if (!this.shareToken)
      return;
    window.open(this._proposalService.getPdfUrl(this.shareToken, this.activeLang), "_blank", "noopener,noreferrer");
  }
  printPdf() {
    this._openAllDisclosuresForPrint();
    window.print();
  }
  scrollToSection(event, sectionId) {
    event.preventDefault();
    if (typeof document === "undefined")
      return;
    const target = document.getElementById(sectionId);
    if (!target)
      return;
    const reducedMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start"
    });
    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${sectionId}`);
    }
  }
  toggleAllSlaDetails() {
    const disclosures = this._getSlaDisclosures();
    const nextOpen = !this.allSlaDetailsExpanded;
    for (const el of disclosures) {
      el.open = nextOpen;
    }
    this.allSlaDetailsExpanded = nextOpen;
  }
  onSlaDetailsToggle() {
    const disclosures = this._getSlaDisclosures();
    this.allSlaDetailsExpanded = disclosures.length > 0 && disclosures.every((el) => el.open);
  }
  getEffectiveTier() {
    if (!this.proposal)
      return "starter";
    return resolveEffectiveTier(this.proposal);
  }
  getTierLabel(tier) {
    return this._translocoService.translate(`proposal.tiers.${tier}`);
  }
  isTierRecommended(tier) {
    return tier === this.getEffectiveTier();
  }
  get displayTiers() {
    if (!this.proposal?.pricingSummary) {
      return this.tiers;
    }
    return resolveClientDisplayTiers(this.proposal, this.tiers);
  }
  getSelectedLineItems() {
    if (!this.proposal) {
      return [];
    }
    return getSelectedLineItems(this.proposal);
  }
  get activePricingSummary() {
    return this.previewSummary || this.proposal?.pricingSummary || null;
  }
  get activePaymentOptions() {
    if (this.previewPaymentOptions?.length) {
      return this.previewPaymentOptions;
    }
    if (!this.proposal)
      return [];
    return getActivePaymentOptions(this.proposal, {
      isCounterOffer: this.isCounterOfferSubmitted()
    });
  }
  getPromoDiscount(option) {
    return getPromoDiscountAmount(option);
  }
  getSummaryValue(tier, field) {
    const row = this.activePricingSummary?.[tier];
    if (!row)
      return void 0;
    if (field === "quotedMonthlyTotal") {
      return row.quotedMonthlyTotal ?? row.totalMonthlyEstimate;
    }
    return row[field];
  }
  formatPrice(value) {
    return formatProposalCurrency(value, this.proposal?.language || this.activeLang);
  }
  getUsageCostLabelKey() {
    if (this.proposal?.volumeMode === "perEndpoint") {
      return "proposal.table.usageCostPerEndpoint";
    }
    return this.proposal?.usagePricingMode === "combo" ? "proposal.table.usageCostCombo" : "proposal.table.usageCostAverage";
  }
  isPerEndpointVolume() {
    return this.proposal?.volumeMode === "perEndpoint";
  }
  getUsageCellHint(tier) {
    if (!this.proposal)
      return "";
    return formatUsageCellHint(getSelectedLineItems(this.proposal), tier, this.proposal.monthlyVolume || 0, this.proposal.usagePricingMode === "combo" ? "combo" : "average", (price) => this.formatPrice(price) || "", this.proposal.volumeMode === "perEndpoint" ? "perEndpoint" : "global");
  }
  formatDateTime(value) {
    if (!value)
      return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime()))
      return "";
    const locale = this._translocoService.getActiveLang() || "en";
    return date.toLocaleString(locale);
  }
  hasExpirationDate() {
    return Boolean(this.proposal?.expiresAt);
  }
  isForeverExpiration() {
    return this.proposal?.expirationPreset === "never";
  }
  get revisionTimeline() {
    if (!this.proposal)
      return [];
    return buildRevisionTimeline(this.proposal.createdAt, this.proposal.pricingRevisions);
  }
  showRevisionHistory() {
    return Boolean(this.proposal?.createdAt || this.revisionTimeline.length);
  }
  setLanguage(lang) {
    void this._applyLanguage(lang, true);
  }
  ngOnDestroy() {
    this._pendingLangLoad?.unsubscribe();
    if (typeof window !== "undefined") {
      window.removeEventListener("beforeprint", this._handleBeforePrint);
      window.removeEventListener("afterprint", this._handleAfterPrint);
    }
  }
  _getSlaDisclosures() {
    const root = this._hostRef.nativeElement;
    return Array.from(root.querySelectorAll("details.proposal-disclosure"));
  }
  _openAllDisclosuresForPrint() {
    const closed = this._getSlaDisclosures().filter((el) => !el.open);
    if (!closed.length)
      return;
    for (const el of closed) {
      el.open = true;
    }
    this._detailsForcedOpenForPrint = [...this._detailsForcedOpenForPrint, ...closed];
  }
  _restoreDisclosuresAfterPrint() {
    if (!this._detailsForcedOpenForPrint.length)
      return;
    for (const el of this._detailsForcedOpenForPrint) {
      el.open = false;
    }
    this._detailsForcedOpenForPrint = [];
    this.onSlaDetailsToggle();
  }
  getOurOfferPrice(item, tier) {
    return roundUnitPrice(item.unitPrices?.[tier]);
  }
  getOriginalPrice(item, tier) {
    return roundUnitPrice(item.catalogUnitPrices?.[tier] ?? item.unitPrices?.[tier]);
  }
  getClientCounterPrice(item, tier) {
    const lineItems = this.proposal?.counterOffer?.lineItems || [];
    const match = lineItems.find((row) => String(row.appFeature) === String(item.appFeature));
    return roundUnitPrice(match?.unitPrices?.[tier]);
  }
  hasClientCounterPriceChange(item, tier) {
    const clientPrice = this.getClientCounterPrice(item, tier);
    if (clientPrice == null)
      return false;
    return unitPricesDiffer(clientPrice, this.getOurOfferPrice(item, tier));
  }
  getDisplayPrice(item, tier) {
    if (this.showCounterForm && this.isTierRecommended(tier)) {
      const draft = this.counterDraftPrices[this._itemKey(item)];
      if (draft != null)
        return roundUnitPrice(draft);
    }
    if (this.proposal?.status === "counter_offer" && this.isTierRecommended(tier)) {
      const clientPrice = this.getClientCounterPrice(item, tier);
      if (clientPrice != null && this.hasClientCounterPriceChange(item, tier))
        return clientPrice;
    }
    return this.getOurOfferPrice(item, tier);
  }
  canRespond() {
    if (!this.proposal)
      return false;
    return !["expired", "rejected"].includes(this.proposal.status);
  }
  isAccepted() {
    return this.proposal?.status === "accepted";
  }
  isCounterOfferSubmitted() {
    return this.proposal?.status === "counter_offer";
  }
  openCounterForm() {
    this.showCounterForm = true;
    this._seedCounterDraftPrices();
    this._recalculatePreview();
  }
  closeCounterForm() {
    this.showCounterForm = false;
    this.previewSummary = null;
    this.previewPaymentOptions = null;
  }
  accept() {
    if (!this.shareToken || this.responding)
      return;
    this.responding = true;
    this._proposalService.respond(this.shareToken, { action: "accept" }).subscribe({
      next: (res) => {
        if (this.proposal) {
          this.proposal.status = "accepted";
          this.proposal.acceptedAt = String(res.data?.acceptedAt || (/* @__PURE__ */ new Date()).toISOString());
        }
        this.showCounterForm = false;
        this.responding = false;
      },
      error: () => {
        this.responding = false;
      }
    });
  }
  revokeAcceptance() {
    if (!this.shareToken || this.responding)
      return;
    this.responding = true;
    this._proposalService.respond(this.shareToken, { action: "revoke_acceptance" }).subscribe({
      next: () => {
        if (this.proposal) {
          this.proposal.status = "viewed";
          this.proposal.acceptedAt = void 0;
        }
        this.responding = false;
      },
      error: () => {
        this.responding = false;
      }
    });
  }
  onCounterPriceBlur(item, raw) {
    const parsed = Number.parseFloat(raw);
    if (Number.isNaN(parsed) || parsed < 0)
      return;
    this.counterDraftPrices[this._itemKey(item)] = Math.round(parsed * 100) / 100;
    this._recalculatePreview();
  }
  getCounterInputValue(item) {
    const value = this.counterDraftPrices[this._itemKey(item)];
    return value != null ? String(value) : "";
  }
  submitCounterOffer() {
    if (this.counterForm.invalid)
      return;
    if (!this.shareToken)
      return;
    this.responding = true;
    const tier = this.getEffectiveTier();
    const lineItems = this._buildCounterLineItems(tier);
    this._proposalService.respond(this.shareToken, {
      action: "counter_offer",
      message: this.counterForm.value.message,
      lineItems
    }).subscribe({
      next: (res) => {
        if (this.proposal) {
          this.proposal.status = "counter_offer";
          this.proposal.acceptedAt = void 0;
          this.proposal.counterOffer = res.data?.counterOffer;
        }
        this.showCounterForm = false;
        this.previewSummary = null;
        this.previewPaymentOptions = null;
        this.responding = false;
      },
      error: () => {
        this.responding = false;
      }
    });
  }
  _loadProposal(token) {
    this._proposalService.getByToken(token).subscribe({
      next: (res) => {
        this.proposal = res.data;
        const lang = this._resolveInitialLanguage(token, res.data.language);
        void this._applyLanguage(lang).then(() => {
          this.loading = false;
        });
      },
      error: () => {
        this.error = "not_found";
        this.loading = false;
      }
    });
  }
  _applyLanguage(lang, persist = false) {
    if (!this._isSupportedLanguage(lang)) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      this._pendingLangLoad?.unsubscribe();
      this._pendingLangLoad = this._translocoService.load(lang).subscribe({
        next: () => {
          this._translocoService.setActiveLang(lang);
          this.activeLang = lang;
          if (persist && this.shareToken) {
            sessionStorage.setItem(this._sessionKey(this.shareToken), lang);
          }
          resolve();
        },
        error: () => resolve()
      });
    });
  }
  _resolveInitialLanguage(token, proposalLanguage) {
    const queryLang = this._route.snapshot.queryParamMap.get("lang");
    if (queryLang && this._isSupportedLanguage(queryLang)) {
      return queryLang;
    }
    const sessionLang = sessionStorage.getItem(this._sessionKey(token));
    if (sessionLang && this._isSupportedLanguage(sessionLang)) {
      return sessionLang;
    }
    if (proposalLanguage && this._isSupportedLanguage(proposalLanguage)) {
      return proposalLanguage;
    }
    return "en";
  }
  _sessionKey(token) {
    return `proposal.lang.${token}`;
  }
  _isSupportedLanguage(value) {
    return Boolean(value) && PROPOSAL_LANGUAGES.includes(value);
  }
  _itemKey(item) {
    return String(item.appFeature || item.serviceName || item.url || "");
  }
  _seedCounterDraftPrices() {
    const tier = this.getEffectiveTier();
    this.counterDraftPrices = {};
    for (const item of this.getSelectedLineItems()) {
      const existing = this.getClientCounterPrice(item, tier);
      const fallback = this.getOurOfferPrice(item, tier);
      if (existing != null) {
        this.counterDraftPrices[this._itemKey(item)] = existing;
      } else if (fallback != null) {
        this.counterDraftPrices[this._itemKey(item)] = fallback;
      }
    }
  }
  _buildCounterLineItems(tier) {
    return this.getSelectedLineItems().map((item) => {
      const price = this.counterDraftPrices[this._itemKey(item)];
      if (price == null || !item.appFeature)
        return null;
      if (!unitPricesDiffer(price, this.getOurOfferPrice(item, tier)))
        return null;
      return {
        appFeature: String(item.appFeature),
        unitPrices: { [tier]: price }
      };
    }).filter((item) => item !== null);
  }
  _recalculatePreview() {
    if (!this.shareToken || !this.showCounterForm)
      return;
    const tier = this.getEffectiveTier();
    const lineItems = this._buildCounterLineItems(tier);
    if (!lineItems.length)
      return;
    this.calculating = true;
    this._proposalService.calculatePreview(this.shareToken, lineItems).subscribe({
      next: (res) => {
        this.previewSummary = res.data.pricingSummary;
        this.previewPaymentOptions = res.data.paymentOptions || null;
        this.calculating = false;
      },
      error: () => {
        this.calculating = false;
      }
    });
  }
  static {
    this.\u0275fac = function ProposalViewerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProposalViewerComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ProposalPublicService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(TranslocoService), \u0275\u0275directiveInject(ElementRef));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProposalViewerComponent, selectors: [["app-proposal-viewer"]], decls: 5, vars: 3, consts: [["readOnlyCell", ""], ["simplePrice", ""], [1, "min-h-screen", "bg-stone-50", "px-4", "py-10", "print:m-0", "print:p-0", "dark:bg-zinc-950"], [1, "mx-auto", "max-w-5xl", "print:mx-0", "print:max-w-none"], ["class", "rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900/70", 4, "ngIf"], [4, "ngIf"], [1, "rounded-2xl", "border", "border-stone-200", "bg-white", "p-12", "text-center", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "text-sm", "text-stone-500"], [1, "text-sm", "text-stone-600"], [1, "proposal-letterhead", "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "print:overflow-visible", "print:rounded-none", "print:border-0", "print:shadow-none", "dark:border-zinc-800", "dark:bg-zinc-900/70"], ["aria-hidden", "true", 1, "proposal-letterhead__accent", "h-1", "bg-gradient-to-r", "from-verifikBrand-600", "to-verifikBrand-400", "print:hidden"], [1, "px-5", "py-6", "sm:px-8", "sm:py-8", "print:p-0"], [1, "proposal-letterhead__toolbar", "mb-6", "flex", "flex-wrap", "items-center", "justify-end", "gap-3", "print:hidden"], ["type", "button", 1, "rounded-lg", "border", "border-stone-200", "px-3", "py-1.5", "text-xs", "font-medium", "text-stone-700", "dark:border-zinc-700", "dark:text-zinc-200", 3, "click"], ["type", "button", 1, "rounded-lg", "bg-stone-950", "px-3", "py-1.5", "text-xs", "font-medium", "text-white", "dark:bg-white", "dark:text-zinc-950", 3, "click"], ["for", "proposal-language", 1, "flex", "items-center", "gap-2", "text-xs", "text-stone-500"], ["id", "proposal-language", 1, "rounded-lg", "border", "border-stone-200", "bg-white", "px-2", "py-1.5", "text-xs", "text-stone-700", "dark:border-zinc-700", "dark:bg-zinc-900/70", "dark:text-zinc-200", 3, "change", "value"], [3, "value", "selected", 4, "ngFor", "ngForOf"], [1, "proposal-jump-nav", "mb-6", "flex", "flex-wrap", "items-center", "justify-center", "gap-1.5", "print:hidden"], ["class", "proposal-jump-nav__link", "href", "#proposal-scope", 3, "click", 4, "ngIf"], ["href", "#proposal-pricing", 1, "proposal-jump-nav__link", 3, "click"], ["class", "proposal-jump-nav__link", "href", "#proposal-payment", 3, "click", 4, "ngIf"], ["class", "proposal-jump-nav__link", "href", "#proposal-sla", 3, "click", 4, "ngIf"], [1, "proposal-letterhead__print-banner", "hidden", "print:block"], ["aria-hidden", "true", 1, "proposal-letterhead__accent", "proposal-letterhead__accent--print", "h-1"], [1, "border-b", "border-stone-200", "pb-3", "pt-3", "text-center"], ["src", "/images/logo/logo_verifik_brand.svg", 1, "proposal-letterhead__print-logo", "mx-auto", "h-10", "w-auto", "max-w-[160px]", 3, "alt"], [1, "mt-1.5", "text-xs", "text-stone-500"], [1, "text-xs", "text-stone-500"], [1, "proposal-letterhead__header", "mb-8", "text-center", "print:mb-3", "print:pt-3"], ["href", "https://verifik.co", "target", "_blank", "rel", "noopener noreferrer", 1, "proposal-letterhead__logo", "inline-flex", "justify-center", "transition-opacity", "hover:opacity-80", "print:hidden"], ["src", "/images/logo/logo_verifik_brand.svg", 1, "proposal-letterhead__logo-light", "h-10", "w-auto", "max-w-[160px]", "dark:hidden", "print:block", 3, "alt"], ["src", "/images/logo/logo_verifik_brand_on_dark.svg", 1, "proposal-letterhead__logo-dark", "hidden", "h-10", "w-auto", "max-w-[160px]", "dark:block", "print:hidden", 3, "alt"], [1, "mt-5", "text-3xl", "font-semibold", "tracking-tight", "text-stone-900", "print:mt-2", "print:text-2xl", "dark:text-white"], ["class", "proposal-letterhead__metadata mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-stone-500", 4, "ngIf"], ["class", "proposal-letterhead__cover-letter mb-8 text-left print:mb-4", 4, "ngIf"], ["class", "proposal-letterhead__revisions mb-6 rounded-2xl border border-stone-200/90 bg-white p-4 text-sm print:hidden dark:border-zinc-800 dark:bg-zinc-900/70", 4, "ngIf"], ["class", "proposal-letterhead__banner mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 print:hidden dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200", 4, "ngIf"], ["class", "proposal-letterhead__banner mb-6 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-900 print:hidden dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-200", 4, "ngIf"], ["id", "proposal-scope", "class", "proposal-letterhead__section proposal-letterhead__scope proposal-letterhead__section--print proposal-scroll-target mb-6 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm print:mb-4 print:p-4 print:shadow-none dark:border-zinc-800 dark:bg-zinc-900/70", 4, "ngIf"], ["id", "proposal-sla", "class", "proposal-letterhead__section proposal-letterhead__sla proposal-letterhead__section--breakable proposal-scroll-target mb-6 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm print:mb-4 print:p-4 print:shadow-none dark:border-zinc-800 dark:bg-zinc-900/70", 4, "ngIf"], ["id", "proposal-pricing", 1, "proposal-letterhead__section", "proposal-letterhead__commercial", "proposal-scroll-target", "mb-6"], [1, "mb-4", "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-stone-500"], [1, "mb-6", "grid", "gap-4", "sm:grid-cols-2"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "text-2xl", "font-semibold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "ring-1", "ring-stone-300", "dark:border-zinc-800", "dark:bg-zinc-900/70", "dark:ring-zinc-600"], [1, "text-2xl", "font-semibold", "text-stone-900", "dark:text-white"], [1, "proposal-letterhead__pricing", "overflow-hidden", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "shadow-sm", "print:overflow-visible", "print:shadow-none", "dark:border-zinc-800", "dark:bg-zinc-900/70"], ["tabindex", "0", "role", "region", 1, "proposal-table-scroll"], [1, "proposal-pricing-table", "min-w-full", "text-left", "text-sm"], [1, "proposal-pricing-table__head", "text-xs", "uppercase", "text-stone-600", "dark:text-stone-300"], ["scope", "col", 1, "proposal-pricing-table__sticky-col", "proposal-pricing-table__sticky-corner", "px-4", "py-3", "text-left", "font-semibold"], ["scope", "col", "class", "px-4 py-3 font-semibold", 4, "ngIf"], ["scope", "col", "class", "px-4 py-3 font-semibold", 3, "bg-stone-200", "ngClass", 4, "ngFor", "ngForOf"], ["class", "border-b border-stone-100 dark:border-zinc-800", 4, "ngFor", "ngForOf"], ["class", "proposal-pricing-table__foot border-t bg-stone-50 text-xs dark:bg-zinc-900/40", 4, "ngIf"], ["id", "proposal-payment", "class", "proposal-letterhead__payment proposal-scroll-target mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/70", 4, "ngIf"], ["class", "proposal-letterhead__commercial-notes mt-6 space-y-6 text-sm text-stone-600 dark:text-stone-300", 4, "ngIf"], ["class", "proposal-letterhead__section proposal-letterhead__generalities mb-6 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70", 4, "ngIf"], [1, "proposal-letterhead__section", "proposal-letterhead__validity", "mb-6", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wide", "text-stone-500"], ["class", "mt-3 text-sm text-stone-600 dark:text-stone-300", 4, "ngIf"], ["class", "proposal-letterhead__actions mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center print:hidden", 4, "ngIf"], ["class", "proposal-letterhead__counter-form mt-6 rounded-2xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/70 print:hidden", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "proposal-letterhead__footer", "mt-10", "border-t", "border-stone-200", "pt-6", "text-center", "text-xs", "text-stone-500", "dark:border-zinc-800"], ["href", "https://verifik.co", "target", "_blank", "rel", "noopener noreferrer", 1, "mt-1", "inline-block", "font-medium", "text-verifikBrand-600", "hover:text-verifikBrand-700", "dark:text-verifikBrand-400", "dark:hover:text-verifikBrand-300"], [3, "value", "selected"], ["href", "#proposal-scope", 1, "proposal-jump-nav__link", 3, "click"], ["href", "#proposal-payment", 1, "proposal-jump-nav__link", 3, "click"], ["href", "#proposal-sla", 1, "proposal-jump-nav__link", 3, "click"], [1, "proposal-letterhead__metadata", "mt-4", "flex", "flex-wrap", "justify-center", "gap-x-4", "gap-y-1", "text-xs", "text-stone-500"], [1, "proposal-letterhead__cover-letter", "mb-8", "text-left", "print:mb-4"], ["class", "proposal-letterhead__addressee", 4, "ngIf"], ["class", "proposal-letterhead__cover-message text-sm leading-7 text-stone-600 dark:text-stone-300", 3, "mt-5", 4, "ngIf"], [1, "proposal-letterhead__addressee"], ["class", "mt-2 text-lg font-semibold leading-snug text-stone-900 dark:text-white", 4, "ngIf"], ["class", "mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300", 4, "ngIf"], [1, "mt-2", "text-lg", "font-semibold", "leading-snug", "text-stone-900", "dark:text-white"], [1, "mt-1", "text-sm", "leading-relaxed", "text-stone-600", "dark:text-stone-300"], [1, "proposal-letterhead__cover-message", "text-sm", "leading-7", "text-stone-600", "dark:text-stone-300"], [1, "proposal-letterhead__revisions", "mb-6", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-4", "text-sm", "print:hidden", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "mt-2", "space-y-1", "text-stone-600", "dark:text-stone-300"], [4, "ngFor", "ngForOf"], [1, "proposal-letterhead__banner", "mb-6", "rounded-2xl", "border", "border-emerald-200", "bg-emerald-50", "p-4", "text-sm", "text-emerald-900", "print:hidden", "dark:border-emerald-900", "dark:bg-emerald-950/40", "dark:text-emerald-200"], [1, "font-medium"], [1, "mt-1", "text-emerald-800", "dark:text-emerald-300"], [1, "proposal-letterhead__banner", "mb-6", "rounded-2xl", "border", "border-orange-200", "bg-orange-50", "p-4", "text-sm", "text-orange-900", "print:hidden", "dark:border-orange-900", "dark:bg-orange-950/40", "dark:text-orange-200"], ["class", "mt-2 text-orange-800 dark:text-orange-100", 4, "ngIf"], [1, "mt-2", "text-orange-800", "dark:text-orange-300"], [1, "mt-2", "text-orange-800", "dark:text-orange-100"], ["id", "proposal-scope", 1, "proposal-letterhead__section", "proposal-letterhead__scope", "proposal-letterhead__section--print", "proposal-scroll-target", "mb-6", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "print:mb-4", "print:p-4", "print:shadow-none", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "mt-3", "text-sm", "leading-relaxed", "text-stone-600", "dark:text-stone-300"], [1, "mt-4", "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-4", "grid", "gap-4", "sm:grid-cols-3"], [1, "mt-1", "text-sm", "font-medium", "text-stone-900", "dark:text-white"], [1, "mt-4"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-2", "text-sm", "leading-relaxed", "text-stone-600", "dark:text-stone-300"], ["href", "https://docs.verifik.co", "target", "_blank", "rel", "noopener noreferrer", 1, "mt-4", "inline-flex", "text-sm", "font-medium", "text-verifikBrand-600", "hover:text-verifikBrand-700", "print:hidden", "dark:text-verifikBrand-400"], ["id", "proposal-sla", 1, "proposal-letterhead__section", "proposal-letterhead__sla", "proposal-letterhead__section--breakable", "proposal-scroll-target", "mb-6", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "print:mb-4", "print:p-4", "print:shadow-none", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "mt-4", "space-y-6", "text-sm", "text-stone-600", "dark:text-stone-300"], [1, "grid", "gap-4", "sm:grid-cols-2"], [1, "rounded-xl", "border", "border-stone-200/80", "bg-stone-50/70", "p-4", "dark:border-zinc-800", "dark:bg-zinc-900/50"], [1, "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-2", "list-disc", "space-y-1.5", "pl-5", "text-xs", "leading-relaxed", "sm:text-sm"], ["href", "https://ai.verifik.co/support", "target", "_blank", "rel", "noopener noreferrer", 1, "mt-3", "inline-flex", "text-xs", "font-medium", "text-verifikBrand-600", "hover:text-verifikBrand-700", "print:hidden", "dark:text-verifikBrand-400"], [1, "mt-2", "text-xs", "leading-relaxed", "sm:text-sm"], [1, "proposal-letterhead__sla-table", "mt-3", "overflow-x-auto", "rounded-xl", "border", "border-stone-200/80", "dark:border-zinc-800"], [1, "min-w-full", "text-left", "text-xs"], [1, "border-b", "border-stone-200", "bg-stone-50", "text-stone-500", "dark:border-zinc-800", "dark:bg-zinc-900/40"], ["scope", "col", "class", "px-3 py-2.5 font-semibold", 4, "ngFor", "ngForOf"], ["class", "border-b border-stone-100 last:border-b-0 dark:border-zinc-800", 4, "ngFor", "ngForOf"], [1, "mt-2", "text-xs", "leading-relaxed", "text-stone-600", "sm:text-sm", "dark:text-stone-300"], [1, "proposal-disclosures", "space-y-2.5", "pt-1"], [1, "flex", "justify-end", "print:hidden"], ["type", "button", 1, "text-xs", "font-medium", "text-stone-500", "underline-offset-2", "hover:text-stone-900", "hover:underline", "dark:text-stone-400", "dark:hover:text-white", 3, "click"], [1, "proposal-disclosure", 3, "toggle"], [1, "proposal-disclosure__summary"], [1, "proposal-disclosure__body", "space-y-4"], [1, "text-xs", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1.5", "list-disc", "space-y-1", "pl-5", "text-xs", "leading-relaxed"], [1, "text-xs", "leading-relaxed", "text-stone-600", "dark:text-stone-300"], [1, "mt-1.5", "rounded-lg", "bg-stone-100", "px-3", "py-1.5", "font-mono", "text-xs", "text-stone-800", "dark:bg-zinc-800", "dark:text-zinc-200"], [1, "mt-1.5", "text-xs", "leading-relaxed"], [1, "mt-1.5", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"], [1, "proposal-disclosure__body", "space-y-3"], [1, "text-xs", "leading-relaxed"], [1, "list-disc", "space-y-1.5", "pl-5", "text-xs", "leading-relaxed"], [1, "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"], [1, "proposal-letterhead__sla-table", "mt-2.5", "overflow-x-auto", "rounded-lg", "border", "border-stone-200/80", "dark:border-zinc-800"], ["scope", "col", "class", "px-3 py-2 font-semibold", 4, "ngFor", "ngForOf"], [1, "mt-2", "text-xs", "leading-relaxed", "text-stone-500", "dark:text-stone-400"], [1, "mt-1", "text-xs", "leading-relaxed"], [1, "flex", "flex-wrap", "items-center", "gap-x-4", "gap-y-1.5", "border-t", "border-stone-200/80", "pt-4", "text-xs", "dark:border-zinc-800"], [1, "font-medium", "text-stone-500"], ["href", "https://docs.verifik.co/legal/service-level-agreement", "target", "_blank", "rel", "noopener noreferrer", 1, "font-medium", "text-verifikBrand-600", "hover:text-verifikBrand-700", "hover:underline", "dark:text-verifikBrand-400"], ["href", "https://docs.verifik.co/resources/sla-ans-policy", "target", "_blank", "rel", "noopener noreferrer", 1, "font-medium", "text-verifikBrand-600", "hover:text-verifikBrand-700", "hover:underline", "dark:text-verifikBrand-400"], ["href", "https://docs.verifik.co/legal/billing-policy", "target", "_blank", "rel", "noopener noreferrer", 1, "font-medium", "text-verifikBrand-600", "hover:text-verifikBrand-700", "hover:underline", "dark:text-verifikBrand-400"], ["scope", "col", 1, "px-3", "py-2.5", "font-semibold"], [1, "border-b", "border-stone-100", "last:border-b-0", "dark:border-zinc-800"], ["scope", "row", "class", "px-3 py-2.5 font-semibold text-stone-900 dark:text-white", 4, "ngIf"], ["class", "px-3 py-2.5 tabular-nums", 4, "ngIf"], ["scope", "row", 1, "px-3", "py-2.5", "font-semibold", "text-stone-900", "dark:text-white"], [1, "px-3", "py-2.5", "tabular-nums"], ["class", "px-3 py-2.5 tabular-nums", 4, "ngFor", "ngForOf"], ["scope", "col", 1, "px-3", "py-2", "font-semibold"], ["scope", "row", "class", "px-3 py-2 font-medium text-stone-900 dark:text-white", 4, "ngIf"], ["class", "px-3 py-2 tabular-nums", 4, "ngIf"], ["scope", "row", 1, "px-3", "py-2", "font-medium", "text-stone-900", "dark:text-white"], [1, "px-3", "py-2", "tabular-nums"], ["scope", "col", 1, "px-4", "py-3", "font-semibold"], ["scope", "col", 1, "px-4", "py-3", "font-semibold", 3, "ngClass"], [1, "border-b", "border-stone-100", "dark:border-zinc-800"], ["scope", "row", 1, "proposal-pricing-table__sticky-col", "px-4", "py-3", "text-left", "font-normal"], [1, "font-medium", "text-stone-900", "dark:text-white"], ["class", "mt-0.5 max-w-[240px] truncate font-mono text-xs text-stone-400", 4, "ngIf"], ["class", "px-4 py-3 tabular-nums text-stone-500", 4, "ngIf"], [1, "mt-0.5", "max-w-[240px]", "truncate", "font-mono", "text-xs", "text-stone-400"], [1, "px-4", "py-3", "tabular-nums", "text-stone-500"], [1, "px-4", "py-3", "tabular-nums", 3, "ngClass"], [4, "ngIf", "ngIfElse"], [1, "text-xs", "text-stone-400"], [1, "mt-1", "flex", "items-center", "gap-0.5"], ["type", "number", "min", "0", "step", "0.01", 1, "w-20", "rounded-lg", "border", "border-stone-200", "px-2", "py-1", "text-sm", "tabular-nums", "dark:border-zinc-700", "dark:bg-zinc-900/50", 3, "blur", "keydown.enter", "value"], [1, "mt-0.5", "text-xs", "text-stone-400"], [1, "tabular-nums", "font-semibold", "text-orange-700", "dark:text-orange-300"], [1, "text-xs", "text-stone-400", "line-through"], [1, "text-xs", "text-stone-500", "line-through"], [1, "tabular-nums"], [1, "proposal-pricing-table__foot", "border-t", "bg-stone-50", "text-xs", "dark:bg-zinc-900/40"], ["scope", "row", 1, "proposal-pricing-table__sticky-col", "proposal-pricing-table__sticky-col--foot", "px-4", "py-2", "text-left", "font-medium", "text-stone-500"], [1, "mt-0.5", "block", "font-normal", "text-stone-400"], ["scope", "row", 1, "proposal-pricing-table__sticky-col", "proposal-pricing-table__sticky-col--foot", "px-4", "py-2", "text-left", "font-medium", "text-stone-900", "dark:text-white"], [1, "px-4", "py-2", "tabular-nums", "text-stone-500"], ["class", "mt-0.5 block font-normal normal-case tracking-normal text-stone-400", 4, "ngIf"], ["class", "ml-1 text-stone-400", 4, "ngIf"], [1, "mt-0.5", "block", "font-normal", "normal-case", "tracking-normal", "text-stone-400"], [1, "ml-1", "text-stone-400"], [1, "px-4", "py-2", "text-sm", "font-semibold", "tabular-nums", 3, "ngClass"], ["id", "proposal-payment", 1, "proposal-letterhead__payment", "proposal-scroll-target", "mt-6", "overflow-hidden", "rounded-2xl", "border", "border-stone-200", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "border-b", "border-stone-200", "px-5", "py-4", "dark:border-zinc-800"], [1, "mt-1", "text-xs", "text-stone-500"], ["tabindex", "0", "role", "region", 1, "overflow-x-auto"], [1, "min-w-full", "text-left", "text-sm"], [1, "border-b", "border-stone-200", "bg-stone-50", "text-xs", "uppercase", "text-stone-500", "dark:border-zinc-800", "dark:bg-zinc-900/40"], ["scope", "col", 1, "px-4", "py-3"], ["scope", "row", 1, "px-4", "py-3", "text-left", "font-medium", "text-stone-900", "dark:text-white"], [1, "px-4", "py-3", "tabular-nums", "text-stone-600", "dark:text-stone-300"], [1, "px-4", "py-3", "font-semibold", "tabular-nums", "text-stone-900", "dark:text-white"], [1, "px-4", "py-3", "text-xs", "text-stone-500", "dark:text-stone-400"], ["class", "inline-flex rounded-full bg-emerald-50 px-2 py-1 font-medium tabular-nums text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200", 4, "ngIf"], [1, "inline-flex", "rounded-full", "bg-emerald-50", "px-2", "py-1", "font-medium", "tabular-nums", "text-emerald-800", "dark:bg-emerald-950", "dark:text-emerald-200"], [1, "proposal-letterhead__commercial-notes", "mt-6", "space-y-6", "text-sm", "text-stone-600", "dark:text-stone-300"], [1, "mt-3", "list-disc", "space-y-2", "pl-5"], [1, "proposal-letterhead__section", "proposal-letterhead__generalities", "mb-6", "rounded-2xl", "border", "border-stone-200/90", "bg-white", "p-5", "shadow-sm", "dark:border-zinc-800", "dark:bg-zinc-900/70"], [1, "mt-3", "list-disc", "space-y-2", "pl-5", "text-sm", "text-stone-600", "dark:text-stone-300"], [1, "mt-3", "text-sm", "text-stone-600", "dark:text-stone-300"], [1, "proposal-letterhead__actions", "mt-8", "flex", "flex-col", "items-center", "gap-4", "sm:flex-row", "sm:justify-center", "print:hidden"], ["type", "button", "class", "min-w-[160px] rounded-xl bg-stone-950 px-6 py-3 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-950", 3, "disabled", "click", 4, "ngIf"], ["type", "button", "class", "min-w-[160px] rounded-xl border border-stone-300 px-6 py-3 text-sm font-medium text-stone-800 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-200", 3, "disabled", "click", 4, "ngIf"], ["type", "button", 1, "min-w-[160px]", "rounded-xl", "border", "border-stone-300", "px-6", "py-3", "text-sm", "font-medium", "text-stone-800", "dark:border-zinc-600", "dark:text-zinc-200", 3, "click"], ["type", "button", 1, "min-w-[160px]", "rounded-xl", "bg-stone-950", "px-6", "py-3", "text-sm", "font-medium", "text-white", "disabled:opacity-50", "dark:bg-white", "dark:text-zinc-950", 3, "click", "disabled"], ["type", "button", 1, "min-w-[160px]", "rounded-xl", "border", "border-stone-300", "px-6", "py-3", "text-sm", "font-medium", "text-stone-800", "disabled:opacity-50", "dark:border-zinc-600", "dark:text-zinc-200", 3, "click", "disabled"], [1, "proposal-letterhead__counter-form", "mt-6", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "dark:border-zinc-800", "dark:bg-zinc-900/70", "print:hidden", 3, "ngSubmit", "formGroup"], [1, "text-sm", "font-medium", "text-stone-900", "dark:text-white"], ["formControlName", "message", "rows", "4", 1, "mt-3", "w-full", "rounded-xl", "border", "border-stone-200", "px-4", "py-2.5", "text-sm", "dark:border-zinc-700", "dark:bg-zinc-900/50", 3, "placeholder"], [1, "mt-4", "flex", "justify-end", "gap-2"], ["type", "button", 1, "rounded-xl", "border", "border-stone-300", "px-4", "py-2", "text-sm", "text-stone-700", "dark:border-zinc-600", "dark:text-zinc-200", 3, "click"], ["type", "submit", 1, "rounded-xl", "bg-stone-950", "px-4", "py-2", "text-sm", "text-white", "disabled:opacity-50", "dark:bg-white", "dark:text-zinc-950", 3, "disabled"]], template: function ProposalViewerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
        \u0275\u0275template(2, ProposalViewerComponent_div_2_Template, 4, 3, "div", 4)(3, ProposalViewerComponent_div_3_Template, 4, 3, "div", 4)(4, ProposalViewerComponent_ng_container_4_Template, 102, 84, "ng-container", 5);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error && !ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.proposal && !ctx.loading);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, TranslocoModule, TranslocoPipe], styles: [`

.proposal-scroll-target[_ngcontent-%COMP%], 
[_ngcontent-%COMP%]:target {
  scroll-margin-top: 4.5rem;
}
.proposal-jump-nav[_ngcontent-%COMP%] {
  position: sticky;
  top: 0.75rem;
  z-index: 20;
  margin-inline: auto;
  width: fit-content;
  max-width: 100%;
  padding: 0.25rem;
  border-radius: 9999px;
  border: 1px solid rgba(214, 211, 209, 0.85);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 10px rgba(28, 25, 23, 0.06);
}
.dark[_nghost-%COMP%]   .proposal-jump-nav[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-jump-nav[_ngcontent-%COMP%] {
  border-color: rgba(63, 63, 70, 0.9);
  background: rgba(24, 24, 27, 0.9);
}
.proposal-jump-nav__link[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.2;
  color: #57534e;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.proposal-jump-nav__link[_ngcontent-%COMP%]:hover, 
.proposal-jump-nav__link[_ngcontent-%COMP%]:focus-visible {
  background-color: #f5f5f4;
  color: #1c1917;
}
.proposal-jump-nav__link[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid #2b3af0;
  outline-offset: 2px;
}
.dark[_nghost-%COMP%]   .proposal-jump-nav__link[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-jump-nav__link[_ngcontent-%COMP%] {
  color: #d4d4d8;
}
.dark[_nghost-%COMP%]   .proposal-jump-nav__link[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .proposal-jump-nav__link[_ngcontent-%COMP%]:hover, 
.dark[_nghost-%COMP%]   .proposal-jump-nav__link[_ngcontent-%COMP%]:focus-visible, .dark   [_nghost-%COMP%]   .proposal-jump-nav__link[_ngcontent-%COMP%]:focus-visible {
  background-color: #27272a;
  color: #ffffff;
}
.proposal-table-scroll[_ngcontent-%COMP%] {
  overflow: auto;
  max-inline-size: 100%;
  max-block-size: min(640px, 75vh);
  container-type: inline-size;
}
.proposal-table-scroll[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid #2b3af0;
  outline-offset: -2px;
}
.proposal-pricing-table[_ngcontent-%COMP%] {
  border-collapse: separate;
  border-spacing: 0;
}
.proposal-pricing-table__head[_ngcontent-%COMP%] {
  position: sticky;
  inset-block-start: 0;
  z-index: 2;
}
.proposal-pricing-table__head[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
  background-color: #f5f5f4;
  border-bottom: 1px solid #e7e5e4;
  white-space: nowrap;
}
.dark[_nghost-%COMP%]   .proposal-pricing-table__head[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-pricing-table__head[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
  background-color: #18181b;
  border-bottom-color: #27272a;
}
.proposal-pricing-table__sticky-col[_ngcontent-%COMP%] {
  position: sticky;
  inset-inline-start: 0;
  z-index: 1;
  min-inline-size: 12rem;
  background-color: #ffffff;
  box-shadow: inset -1px 0 0 #e7e5e4;
}
.dark[_nghost-%COMP%]   .proposal-pricing-table__sticky-col[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-pricing-table__sticky-col[_ngcontent-%COMP%] {
  background-color: #18181b;
  box-shadow: inset -1px 0 0 #27272a;
}
.proposal-pricing-table__sticky-corner[_ngcontent-%COMP%] {
  z-index: 3;
  background-color: #f5f5f4;
}
.dark[_nghost-%COMP%]   .proposal-pricing-table__sticky-corner[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-pricing-table__sticky-corner[_ngcontent-%COMP%] {
  background-color: #18181b;
}
.proposal-pricing-table__sticky-col--foot[_ngcontent-%COMP%] {
  background-color: #fafaf9;
}
.dark[_nghost-%COMP%]   .proposal-pricing-table__sticky-col--foot[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-pricing-table__sticky-col--foot[_ngcontent-%COMP%] {
  background-color: #18181b;
}
.proposal-disclosure[_ngcontent-%COMP%] {
  border: 1px solid #e7e5e4;
  border-radius: 0.75rem;
  background-color: #fafaf9;
  overflow: hidden;
}
.dark[_nghost-%COMP%]   .proposal-disclosure[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-disclosure[_ngcontent-%COMP%] {
  border-color: #27272a;
  background-color: rgba(24, 24, 27, 0.6);
}
.proposal-disclosure__summary[_ngcontent-%COMP%] {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #292524;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
}
.proposal-disclosure__summary[_ngcontent-%COMP%]::-webkit-details-marker {
  display: none;
}
.proposal-disclosure__summary[_ngcontent-%COMP%]::before {
  content: "";
  inline-size: 0.95em;
  block-size: 0.95em;
  flex-shrink: 0;
  background-color: currentColor;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'%3E%3Cpath fill-rule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z' clip-rule='evenodd'/%3E%3C/svg%3E") no-repeat center/contain;
  rotate: -90deg;
}
.proposal-disclosure__summary[_ngcontent-%COMP%]:hover {
  background-color: rgba(231, 229, 228, 0.55);
}
.proposal-disclosure__summary[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid #2b3af0;
  outline-offset: -2px;
}
.dark[_nghost-%COMP%]   .proposal-disclosure__summary[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-disclosure__summary[_ngcontent-%COMP%] {
  color: #f4f4f5;
}
.dark[_nghost-%COMP%]   .proposal-disclosure__summary[_ngcontent-%COMP%]:hover, .dark   [_nghost-%COMP%]   .proposal-disclosure__summary[_ngcontent-%COMP%]:hover {
  background-color: rgba(39, 39, 42, 0.85);
}
.proposal-disclosure[open][_ngcontent-%COMP%]    > .proposal-disclosure__summary[_ngcontent-%COMP%]::before {
  rotate: 0deg;
}
.proposal-disclosure__body[_ngcontent-%COMP%] {
  padding: 0 1rem 1rem 1rem;
  border-top: 1px solid #e7e5e4;
  padding-top: 0.875rem;
  color: #57534e;
}
.dark[_nghost-%COMP%]   .proposal-disclosure__body[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .proposal-disclosure__body[_ngcontent-%COMP%] {
  border-top-color: #27272a;
  color: #d4d4d8;
}
.proposal-disclosure[_ngcontent-%COMP%]::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  contain: layout;
}
.proposal-disclosure[_ngcontent-%COMP%]:not([open])::details-content {
  block-size: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .proposal-disclosure__summary[_ngcontent-%COMP%]::before {
    transition: rotate 0.2s ease;
  }
  .proposal-disclosure[_ngcontent-%COMP%]::details-content {
    transition:
      block-size 0.25s ease,
      content-visibility 0.25s ease,
      display 0.25s ease;
    transition-behavior: allow-discrete;
  }
}
.proposal-letterhead__scope[_ngcontent-%COMP%], 
.proposal-letterhead__validity[_ngcontent-%COMP%], 
.proposal-letterhead__generalities[_ngcontent-%COMP%], 
.proposal-letterhead__commercial-notes[_ngcontent-%COMP%] {
  break-inside: avoid;
  page-break-inside: avoid;
}
.proposal-letterhead__sla[_ngcontent-%COMP%], 
.proposal-letterhead__section--breakable[_ngcontent-%COMP%] {
  break-inside: auto;
  page-break-inside: auto;
}
.proposal-letterhead__sla-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], 
.proposal-letterhead__pricing[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], 
.proposal-letterhead__payment[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {
  break-inside: avoid;
  page-break-inside: avoid;
}
.proposal-letterhead__print-banner[_ngcontent-%COMP%] {
  display: none;
}
.proposal-letterhead__accent[_ngcontent-%COMP%] {
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.proposal-letterhead__cover-letter[_ngcontent-%COMP%] {
  break-inside: avoid;
  page-break-inside: avoid;
}
@media print {
  @page {
    margin: 0 10mm 10mm;
    size: auto;
  }
  [_nghost-%COMP%] {
    display: block;
    margin: 0 !important;
    padding: 0 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .min-h-screen[_ngcontent-%COMP%], 
   .mx-auto.max-w-5xl[_ngcontent-%COMP%] {
    min-height: auto !important;
    max-width: none !important;
    background: #fff !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  .proposal-letterhead[_ngcontent-%COMP%] {
    border: none !important;
    box-shadow: none !important;
    background: #fff !important;
    border-radius: 0 !important;
    overflow: visible !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  .proposal-letterhead__accent--print[_ngcontent-%COMP%] {
    display: block !important;
    height: 4px !important;
    margin: 0 !important;
    background:
      linear-gradient(
        to right,
        #2b3af0,
        #5b69ff) !important;
  }
  .proposal-letterhead__print-banner[_ngcontent-%COMP%] {
    display: block !important;
    margin: 0 !important;
    padding: 0 !important;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }
  .proposal-letterhead__print-logo[_ngcontent-%COMP%] {
    display: block !important;
  }
  .proposal-letterhead__logo-dark[_ngcontent-%COMP%] {
    display: none !important;
  }
  .proposal-letterhead__logo-light[_ngcontent-%COMP%] {
    display: none !important;
  }
  .proposal-letterhead__header[_ngcontent-%COMP%] {
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
    padding-top: 0 !important;
  }
  .proposal-letterhead__metadata[_ngcontent-%COMP%] {
    margin-top: 0.5rem !important;
  }
  .proposal-letterhead__cover-letter[_ngcontent-%COMP%] {
    margin-top: 0.75rem !important;
    margin-bottom: 0.75rem !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .proposal-letterhead__section--print[_ngcontent-%COMP%], 
   .proposal-letterhead__scope[_ngcontent-%COMP%], 
   .proposal-letterhead__validity[_ngcontent-%COMP%], 
   .proposal-letterhead__generalities[_ngcontent-%COMP%], 
   .proposal-letterhead__commercial-notes[_ngcontent-%COMP%] {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .proposal-letterhead__sla[_ngcontent-%COMP%], 
   .proposal-letterhead__section--breakable[_ngcontent-%COMP%], 
   .proposal-letterhead__commercial[_ngcontent-%COMP%] {
    break-inside: auto !important;
    page-break-inside: auto !important;
  }
  .proposal-letterhead__sla-table[_ngcontent-%COMP%], 
   .proposal-letterhead__pricing[_ngcontent-%COMP%], 
   .proposal-letterhead__payment[_ngcontent-%COMP%] {
    break-inside: auto !important;
    page-break-inside: auto !important;
    overflow: visible !important;
  }
  .proposal-letterhead__sla-table[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], 
   .proposal-letterhead__section[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:first-child {
    break-after: avoid;
    page-break-after: avoid;
  }
  .proposal-letterhead__sla-table[_ngcontent-%COMP%]   table[_ngcontent-%COMP%], 
   .proposal-letterhead__pricing[_ngcontent-%COMP%]   table[_ngcontent-%COMP%], 
   .proposal-letterhead__payment[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {
    width: 100%;
    border-collapse: collapse;
    font-size: 10px;
  }
  .proposal-letterhead__sla-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%], 
   .proposal-letterhead__pricing[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%], 
   .proposal-letterhead__payment[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {
    display: table-header-group;
  }
  .proposal-letterhead__sla-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], 
   .proposal-letterhead__pricing[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], 
   .proposal-letterhead__payment[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .proposal-letterhead__sla[_ngcontent-%COMP%]   .space-y-6[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {
    break-inside: auto;
    page-break-inside: auto;
  }
  .overflow-x-auto[_ngcontent-%COMP%], 
   .proposal-table-scroll[_ngcontent-%COMP%] {
    overflow: visible !important;
    max-block-size: none !important;
    container-type: normal !important;
  }
  .proposal-pricing-table__head[_ngcontent-%COMP%], 
   .proposal-pricing-table__sticky-col[_ngcontent-%COMP%], 
   .proposal-pricing-table__sticky-corner[_ngcontent-%COMP%] {
    position: static !important;
    box-shadow: none !important;
  }
  .proposal-jump-nav[_ngcontent-%COMP%] {
    display: none !important;
  }
  .proposal-disclosure[_ngcontent-%COMP%] {
    break-inside: auto !important;
    page-break-inside: auto !important;
    background: #fff !important;
    border-color: #e7e5e4 !important;
  }
  .proposal-disclosure[_ngcontent-%COMP%]::details-content, 
   .proposal-disclosure[_ngcontent-%COMP%]:not([open])::details-content {
    display: block !important;
    content-visibility: visible !important;
    block-size: auto !important;
    overflow: visible !important;
  }
  .proposal-disclosure__summary[_ngcontent-%COMP%]::before {
    display: none !important;
  }
  .proposal-disclosure__body[_ngcontent-%COMP%] {
    display: block !important;
  }
  .dark\\:bg-zinc-900\\/70[_ngcontent-%COMP%], 
   .dark\\:bg-zinc-900[_ngcontent-%COMP%], 
   .dark\\:bg-zinc-950[_ngcontent-%COMP%], 
   .dark\\:text-white[_ngcontent-%COMP%], 
   .dark\\:text-stone-300[_ngcontent-%COMP%], 
   .dark\\:border-zinc-800[_ngcontent-%COMP%] {
    background: #fff !important;
    color: #1c1917 !important;
    border-color: #e7e5e4 !important;
  }
  .print\\:hidden[_ngcontent-%COMP%] {
    display: none !important;
  }
  .hidden.print\\:block[_ngcontent-%COMP%] {
    display: block !important;
  }
}
/*# sourceMappingURL=proposal-viewer.component.css.map */`] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProposalViewerComponent, [{
    type: Component,
    args: [{ selector: "app-proposal-viewer", standalone: true, imports: [CommonModule, ReactiveFormsModule, TranslocoModule], template: `<div class="min-h-screen bg-stone-50 px-4 py-10 print:m-0 print:p-0 dark:bg-zinc-950">
    <div class="mx-auto max-w-5xl print:mx-0 print:max-w-none">
        <div *ngIf="loading" class="rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900/70">
            <p class="text-sm text-stone-500">{{ 'proposal.loading' | transloco }}</p>
        </div>

        <div *ngIf="error && !loading" class="rounded-2xl border border-stone-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900/70">
            <p class="text-sm text-stone-600">{{ 'proposal.error' | transloco }}</p>
        </div>

        <ng-container *ngIf="proposal && !loading">
            <article class="proposal-letterhead overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none dark:border-zinc-800 dark:bg-zinc-900/70">
                <div class="proposal-letterhead__accent h-1 bg-gradient-to-r from-verifikBrand-600 to-verifikBrand-400 print:hidden" aria-hidden="true"></div>

                <div class="px-5 py-6 sm:px-8 sm:py-8 print:p-0">
                    <div class="proposal-letterhead__toolbar mb-6 flex flex-wrap items-center justify-end gap-3 print:hidden">
                        <button
                            type="button"
                            class="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 dark:border-zinc-700 dark:text-zinc-200"
                            (click)="printPdf()"
                        >
                            {{ 'proposal.actions.printPdf' | transloco }}
                        </button>
                        <button
                            type="button"
                            class="rounded-lg bg-stone-950 px-3 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-zinc-950"
                            (click)="downloadPdf()"
                        >
                            {{ 'proposal.actions.downloadPdf' | transloco }}
                        </button>
                        <label class="flex items-center gap-2 text-xs text-stone-500" for="proposal-language">
                            <span>{{ 'proposal.language' | transloco }}</span>
                            <select
                                id="proposal-language"
                                class="rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-xs text-stone-700 dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-200"
                                [value]="activeLang"
                                (change)="setLanguage($any($event.target).value)"
                            >
                                <option
                                    *ngFor="let lang of availableLanguages"
                                    [value]="lang"
                                    [selected]="lang === activeLang"
                                >
                                    {{ languageLabels[lang] }}
                                </option>
                            </select>
                        </label>
                    </div>

                    <nav
                        class="proposal-jump-nav mb-6 flex flex-wrap items-center justify-center gap-1.5 print:hidden"
                        [attr.aria-label]="'proposal.nav.ariaLabel' | transloco"
                    >
                        <a
                            *ngIf="showScopeSection() && scopeSummary"
                            class="proposal-jump-nav__link"
                            href="#proposal-scope"
                            (click)="scrollToSection($event, 'proposal-scope')"
                        >
                            {{ 'proposal.nav.scope' | transloco }}
                        </a>
                        <a
                            class="proposal-jump-nav__link"
                            href="#proposal-pricing"
                            (click)="scrollToSection($event, 'proposal-pricing')"
                        >
                            {{ 'proposal.nav.pricing' | transloco }}
                        </a>
                        <a
                            *ngIf="activePaymentOptions.length"
                            class="proposal-jump-nav__link"
                            href="#proposal-payment"
                            (click)="scrollToSection($event, 'proposal-payment')"
                        >
                            {{ 'proposal.nav.payment' | transloco }}
                        </a>
                        <a
                            *ngIf="showSlaSection()"
                            class="proposal-jump-nav__link"
                            href="#proposal-sla"
                            (click)="scrollToSection($event, 'proposal-sla')"
                        >
                            {{ 'proposal.nav.sla' | transloco }}
                        </a>
                    </nav>

                    <div class="proposal-letterhead__print-banner hidden print:block">
                        <div class="proposal-letterhead__accent proposal-letterhead__accent--print h-1" aria-hidden="true"></div>
                        <div class="border-b border-stone-200 pb-3 pt-3 text-center">
                            <img
                                class="proposal-letterhead__print-logo mx-auto h-10 w-auto max-w-[160px]"
                                src="/images/logo/logo_verifik_brand.svg"
                                [alt]="'proposal.brand' | transloco"
                            />
                            <p class="mt-1.5 text-xs text-stone-500">
                                {{ 'proposal.footer.legalEntity' | transloco }}
                            </p>
                            <p class="text-xs text-stone-500">
                                {{ 'proposal.footer.email' | transloco }}
                            </p>
                        </div>
                    </div>

                    <header class="proposal-letterhead__header mb-8 text-center print:mb-3 print:pt-3">
                        <a
                            class="proposal-letterhead__logo inline-flex justify-center transition-opacity hover:opacity-80 print:hidden"
                            href="https://verifik.co"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                class="proposal-letterhead__logo-light h-10 w-auto max-w-[160px] dark:hidden print:block"
                                src="/images/logo/logo_verifik_brand.svg"
                                [alt]="'proposal.brand' | transloco"
                            />
                            <img
                                class="proposal-letterhead__logo-dark hidden h-10 w-auto max-w-[160px] dark:block print:hidden"
                                src="/images/logo/logo_verifik_brand_on_dark.svg"
                                [alt]="'proposal.brand' | transloco"
                            />
                        </a>
                        <h1 class="mt-5 text-3xl font-semibold tracking-tight text-stone-900 print:mt-2 print:text-2xl dark:text-white">
                            {{ 'proposal.title' | transloco }}
                        </h1>

                        <div
                            *ngIf="proposal.documentVersion || getLatestRevisionDateValue() || getDocumentSubject()"
                            class="proposal-letterhead__metadata mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-stone-500"
                        >
                            <span *ngIf="proposal.documentVersion">
                                {{ 'proposal.cover.version' | transloco }}: {{ proposal.documentVersion }}
                            </span>
                            <span *ngIf="getLatestRevisionDateValue()">
                                {{ 'proposal.cover.revised' | transloco }}: {{ formatDateTime(getLatestRevisionDateValue()) }}
                            </span>
                            <span *ngIf="getDocumentSubject()">
                                {{ 'proposal.cover.subject' | transloco }}: {{ getDocumentSubject() }}
                            </span>
                        </div>
                    </header>

                    <section
                        *ngIf="showAddresseeBlock() || getCoverMessage()"
                        class="proposal-letterhead__cover-letter mb-8 text-left print:mb-4"
                    >
                        <div *ngIf="showAddresseeBlock()" class="proposal-letterhead__addressee">
                            <p class="text-xs font-semibold uppercase tracking-wide text-stone-500">
                                {{ 'proposal.preparedFor' | transloco }}
                            </p>
                            <p
                                *ngIf="getRecipientCompany()"
                                class="mt-2 text-lg font-semibold leading-snug text-stone-900 dark:text-white"
                            >
                                {{ getRecipientCompany() }}
                            </p>
                            <p
                                *ngIf="getRecipientContactLine()"
                                class="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300"
                            >
                                {{ getRecipientContactLine() }}
                            </p>
                        </div>

                        <p
                            *ngIf="getCoverMessage()"
                            class="proposal-letterhead__cover-message text-sm leading-7 text-stone-600 dark:text-stone-300"
                            [class.mt-5]="showAddresseeBlock()"
                        >
                            {{ getCoverMessage() }}
                        </p>
                    </section>

            <section *ngIf="showRevisionHistory()" class="proposal-letterhead__revisions mb-6 rounded-2xl border border-stone-200/90 bg-white p-4 text-sm print:hidden dark:border-zinc-800 dark:bg-zinc-900/70">
                <h2 class="text-xs font-semibold uppercase tracking-wide text-stone-500">{{ 'proposal.revisions.title' | transloco }}</h2>
                <ul class="mt-2 space-y-1 text-stone-600 dark:text-stone-300">
                    <li *ngIf="proposal.createdAt">
                        {{ 'proposal.revisions.createdOn' | transloco: { date: formatDateTime(proposal.createdAt) } }}
                    </li>
                    <li *ngFor="let revision of revisionTimeline">
                        {{ 'proposal.revisions.updatedDaysLater' | transloco: {
                            days: revision.daysSinceCreated,
                            date: formatDateTime(revision.revisedAt)
                        } }}
                    </li>
                </ul>
            </section>

            <div *ngIf="isAccepted()" class="proposal-letterhead__banner mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 print:hidden dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                <p class="font-medium">
                    {{ 'proposal.banners.acceptedTitle' | transloco }}<span *ngIf="proposal.acceptedAt">{{ 'proposal.banners.acceptedOn' | transloco: { date: formatDateTime(proposal.acceptedAt) } }}</span>.
                </p>
                <p class="mt-1 text-emerald-800 dark:text-emerald-300">{{ 'proposal.banners.acceptedHint' | transloco }}</p>
            </div>

            <div *ngIf="isCounterOfferSubmitted() && !showCounterForm" class="proposal-letterhead__banner mb-6 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-900 print:hidden dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-200">
                <p class="font-medium">
                    {{ 'proposal.banners.counterTitle' | transloco }}<span *ngIf="proposal.counterOffer?.submittedAt">{{ 'proposal.banners.counterOn' | transloco: { date: formatDateTime(proposal.counterOffer?.submittedAt) } }}</span>.
                </p>
                <p *ngIf="proposal.counterOffer?.message" class="mt-2 text-orange-800 dark:text-orange-100">{{ proposal.counterOffer?.message }}</p>
                <p class="mt-2 text-orange-800 dark:text-orange-300">{{ 'proposal.banners.counterHint' | transloco }}</p>
            </div>

            <section
                id="proposal-scope"
                *ngIf="showScopeSection() && scopeSummary as scope"
                class="proposal-letterhead__section proposal-letterhead__scope proposal-letterhead__section--print proposal-scroll-target mb-6 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm print:mb-4 print:p-4 print:shadow-none dark:border-zinc-800 dark:bg-zinc-900/70"
            >
                <p class="text-xs font-semibold uppercase tracking-wide text-stone-500">{{ 'proposal.sections.scope' | transloco }}</p>
                <p class="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{{ 'proposal.scope.intro' | transloco }}</p>
                <h3 class="mt-4 text-sm font-semibold text-stone-900 dark:text-white">{{ 'proposal.scope.sampleTitle' | transloco }}</h3>
                <div class="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                        <p class="text-xs text-stone-500">{{ 'proposal.scope.countries' | transloco }}</p>
                        <p class="mt-1 text-sm font-medium text-stone-900 dark:text-white">{{ scope.countries.join(', ') || '\u2014' }}</p>
                    </div>
                    <div>
                        <p class="text-xs text-stone-500">{{ 'proposal.scope.endpoints' | transloco }}</p>
                        <p class="mt-1 text-sm font-medium text-stone-900 dark:text-white">{{ scope.endpointCount | number }}</p>
                    </div>
                    <div>
                        <p class="text-xs text-stone-500">{{ 'proposal.scope.categories' | transloco }}</p>
                        <p class="mt-1 text-sm font-medium text-stone-900 dark:text-white">{{ formattedScopeCategories }}</p>
                    </div>
                </div>
                <div class="mt-4">
                    <h4 class="text-sm font-semibold text-stone-900 dark:text-white">{{ 'proposal.scope.implementationTitle' | transloco }}</h4>
                    <p class="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">{{ getScopeImplementationBody() }}</p>
                </div>
                <a
                    class="mt-4 inline-flex text-sm font-medium text-verifikBrand-600 hover:text-verifikBrand-700 print:hidden dark:text-verifikBrand-400"
                    href="https://docs.verifik.co"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {{ 'proposal.scope.docsLink' | transloco }} \u2192
                </a>
            </section>

            <section
                id="proposal-sla"
                *ngIf="showSlaSection()"
                class="proposal-letterhead__section proposal-letterhead__sla proposal-letterhead__section--breakable proposal-scroll-target mb-6 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm print:mb-4 print:p-4 print:shadow-none dark:border-zinc-800 dark:bg-zinc-900/70"
            >
                <p class="text-xs font-semibold uppercase tracking-wide text-stone-500">{{ 'proposal.sections.sla' | transloco }}</p>

                <div class="mt-4 space-y-6 text-sm text-stone-600 dark:text-stone-300">
                    <div class="grid gap-4 sm:grid-cols-2">
                        <div class="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                            <h3 class="font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.channelsTitle' | transloco }}</h3>
                            <ul class="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm">
                                <li *ngFor="let channel of getTranslationArray('proposal.sla.channels')">{{ channel }}</li>
                            </ul>
                            <a
                                class="mt-3 inline-flex text-xs font-medium text-verifikBrand-600 hover:text-verifikBrand-700 print:hidden dark:text-verifikBrand-400"
                                href="https://ai.verifik.co/support"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {{ 'proposal.sla.supportCenterLabel' | transloco }} \u2192
                            </a>
                        </div>

                        <div class="rounded-xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                            <h3 class="font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.hoursTitle' | transloco }}</h3>
                            <p class="mt-2 text-xs leading-relaxed sm:text-sm">{{ 'proposal.sla.hours' | transloco }}</p>
                        </div>
                    </div>

                    <div>
                        <h3 class="font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.responseTitle' | transloco }}</h3>
                        <div class="proposal-letterhead__sla-table mt-3 overflow-x-auto rounded-xl border border-stone-200/80 dark:border-zinc-800">
                            <table class="min-w-full text-left text-xs">
                                <thead class="border-b border-stone-200 bg-stone-50 text-stone-500 dark:border-zinc-800 dark:bg-zinc-900/40">
                                    <tr>
                                        <th *ngFor="let header of getTranslationArray('proposal.sla.responseHeaders')" scope="col" class="px-3 py-2.5 font-semibold">{{ header }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr *ngFor="let rowKey of slaResponseRowKeys" class="border-b border-stone-100 last:border-b-0 dark:border-zinc-800">
                                        <ng-container *ngFor="let cell of getSlaResponseRow(rowKey); let isFirst = first">
                                            <th *ngIf="isFirst" scope="row" class="px-3 py-2.5 font-semibold text-stone-900 dark:text-white">{{ cell }}</th>
                                            <td *ngIf="!isFirst" class="px-3 py-2.5 tabular-nums">{{ cell }}</td>
                                        </ng-container>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h3 class="font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.availabilityTitle' | transloco }}</h3>
                        <div class="proposal-letterhead__sla-table mt-3 overflow-x-auto rounded-xl border border-stone-200/80 dark:border-zinc-800">
                            <table class="min-w-full text-left text-xs">
                                <thead class="border-b border-stone-200 bg-stone-50 text-stone-500 dark:border-zinc-800 dark:bg-zinc-900/40">
                                    <tr>
                                        <th *ngFor="let header of getTranslationArray('proposal.sla.availabilityHeaders')" scope="col" class="px-3 py-2.5 font-semibold">{{ header }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr *ngFor="let rowKey of slaAvailabilityRowKeys" class="border-b border-stone-100 last:border-b-0 dark:border-zinc-800">
                                        <ng-container *ngFor="let cell of getSlaAvailabilityRow(rowKey); let isFirst = first">
                                            <th *ngIf="isFirst" scope="row" class="px-3 py-2.5 font-semibold text-stone-900 dark:text-white">{{ cell }}</th>
                                            <td *ngIf="!isFirst" class="px-3 py-2.5 tabular-nums">{{ cell }}</td>
                                        </ng-container>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h3 class="font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.billingTitle' | transloco }}</h3>
                        <p class="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm dark:text-stone-300">{{ 'proposal.sla.billingIntro' | transloco }}</p>
                        <div class="proposal-letterhead__sla-table mt-3 overflow-x-auto rounded-xl border border-stone-200/80 dark:border-zinc-800">
                            <table class="min-w-full text-left text-xs">
                                <thead class="border-b border-stone-200 bg-stone-50 text-stone-500 dark:border-zinc-800 dark:bg-zinc-900/40">
                                    <tr>
                                        <th *ngFor="let header of getTranslationArray('proposal.sla.billingHeaders')" scope="col" class="px-3 py-2.5 font-semibold">{{ header }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr *ngFor="let rowKey of slaBillingRowKeys" class="border-b border-stone-100 last:border-b-0 dark:border-zinc-800">
                                        <td *ngFor="let cell of getSlaBillingRow(rowKey)" class="px-3 py-2.5 tabular-nums">{{ cell }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="proposal-disclosures space-y-2.5 pt-1">
                        <div class="flex justify-end print:hidden">
                            <button
                                type="button"
                                class="text-xs font-medium text-stone-500 underline-offset-2 hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-white"
                                [attr.aria-expanded]="allSlaDetailsExpanded"
                                (click)="toggleAllSlaDetails()"
                            >
                                {{ (allSlaDetailsExpanded ? 'proposal.nav.collapseAllDetails' : 'proposal.nav.expandAllDetails') | transloco }}
                            </button>
                        </div>

                        <details class="proposal-disclosure" (toggle)="onSlaDetailsToggle()">
                            <summary class="proposal-disclosure__summary">
                                <span>{{ 'proposal.sla.detailsConditionsSummary' | transloco }}</span>
                            </summary>
                            <div class="proposal-disclosure__body space-y-4">
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.severityTitle' | transloco }}</p>
                                    <ul class="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed">
                                        <li *ngFor="let severity of getTranslationArray('proposal.sla.severities')">{{ severity }}</li>
                                    </ul>
                                </div>
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.definitionsTitle' | transloco }}</p>
                                    <ul class="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed">
                                        <li *ngFor="let definition of getTranslationArray('proposal.sla.definitions')">{{ definition }}</li>
                                    </ul>
                                </div>
                                <p class="text-xs leading-relaxed text-stone-600 dark:text-stone-300">{{ 'proposal.sla.responseNote' | transloco }}</p>
                            </div>
                        </details>

                        <details class="proposal-disclosure" (toggle)="onSlaDetailsToggle()">
                            <summary class="proposal-disclosure__summary">
                                <span>{{ 'proposal.sla.detailsAvailabilitySummary' | transloco }}</span>
                            </summary>
                            <div class="proposal-disclosure__body space-y-4">
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.exclusionsTitle' | transloco }}</p>
                                    <ul class="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed">
                                        <li *ngFor="let exclusion of getTranslationArray('proposal.sla.exclusions')">{{ exclusion }}</li>
                                    </ul>
                                </div>
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.measurementTitle' | transloco }}</p>
                                    <p class="mt-1.5 rounded-lg bg-stone-100 px-3 py-1.5 font-mono text-xs text-stone-800 dark:bg-zinc-800 dark:text-zinc-200">{{ 'proposal.sla.measurementFormula' | transloco }}</p>
                                    <p class="mt-1.5 text-xs leading-relaxed">{{ 'proposal.sla.measurementBody' | transloco }}</p>
                                </div>
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.latencyTitle' | transloco }}</p>
                                    <ul class="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed">
                                        <li *ngFor="let target of getTranslationArray('proposal.sla.latencyTargets')">{{ target }}</li>
                                    </ul>
                                    <p class="mt-1.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">{{ 'proposal.sla.latencyNote' | transloco }}</p>
                                </div>
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.dynamicQueryTitle' | transloco }}</p>
                                    <p class="mt-1.5 text-xs leading-relaxed">{{ 'proposal.sla.dynamicQuery' | transloco }}</p>
                                </div>
                            </div>
                        </details>

                        <details class="proposal-disclosure" (toggle)="onSlaDetailsToggle()">
                            <summary class="proposal-disclosure__summary">
                                <span>{{ 'proposal.sla.detailsBillingSummary' | transloco }}</span>
                            </summary>
                            <div class="proposal-disclosure__body space-y-3">
                                <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.colombia404Title' | transloco }}</p>
                                <p class="text-xs leading-relaxed">{{ 'proposal.sla.colombia404Intro' | transloco }}</p>
                                <ul class="list-disc space-y-1.5 pl-5 text-xs leading-relaxed">
                                    <li *ngFor="let item of getTranslationArray('proposal.sla.colombia404Items')">{{ item }}</li>
                                </ul>
                                <p class="text-xs leading-relaxed text-stone-500 dark:text-stone-400">{{ 'proposal.sla.colombia404Note' | transloco }}</p>
                            </div>
                        </details>

                        <details class="proposal-disclosure" (toggle)="onSlaDetailsToggle()">
                            <summary class="proposal-disclosure__summary">
                                <span>{{ 'proposal.sla.detailsCompensationSummary' | transloco }}</span>
                            </summary>
                            <div class="proposal-disclosure__body space-y-4">
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.compensationTitle' | transloco }}</p>
                                    <p class="mt-1.5 text-xs leading-relaxed">{{ 'proposal.sla.compensationIntro' | transloco }}</p>
                                    <div class="proposal-letterhead__sla-table mt-2.5 overflow-x-auto rounded-lg border border-stone-200/80 dark:border-zinc-800">
                                        <table class="min-w-full text-left text-xs">
                                            <thead class="border-b border-stone-200 bg-stone-50 text-stone-500 dark:border-zinc-800 dark:bg-zinc-900/40">
                                                <tr>
                                                    <th *ngFor="let header of getTranslationArray('proposal.sla.compensationHeaders')" scope="col" class="px-3 py-2 font-semibold">{{ header }}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr *ngFor="let rowKey of slaCompensationRowKeys" class="border-b border-stone-100 last:border-b-0 dark:border-zinc-800">
                                                    <ng-container *ngFor="let cell of getSlaCompensationRow(rowKey); let isFirst = first">
                                                        <th *ngIf="isFirst" scope="row" class="px-3 py-2 font-medium text-stone-900 dark:text-white">{{ cell }}</th>
                                                        <td *ngIf="!isFirst" class="px-3 py-2 tabular-nums">{{ cell }}</td>
                                                    </ng-container>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <p class="mt-2 text-xs leading-relaxed text-stone-500 dark:text-stone-400">{{ 'proposal.sla.compensationDisclaimer' | transloco }}</p>
                                </div>
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.maintenanceTitle' | transloco }}</p>
                                    <p class="mt-1 text-xs leading-relaxed">{{ 'proposal.sla.maintenance' | transloco }}</p>
                                </div>
                                <div>
                                    <p class="text-xs font-semibold text-stone-900 dark:text-white">{{ 'proposal.sla.adaptationsTitle' | transloco }}</p>
                                    <p class="mt-1 text-xs leading-relaxed">{{ 'proposal.sla.adaptations' | transloco }}</p>
                                </div>
                            </div>
                        </details>
                    </div>

                    <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-stone-200/80 pt-4 text-xs dark:border-zinc-800">
                        <span class="font-medium text-stone-500">{{ 'proposal.sla.legalLinksTitle' | transloco }}:</span>
                        <a
                            class="font-medium text-verifikBrand-600 hover:text-verifikBrand-700 hover:underline dark:text-verifikBrand-400"
                            href="https://docs.verifik.co/legal/service-level-agreement"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {{ 'proposal.sla.slaDocLink' | transloco }} \u2197
                        </a>
                        <a
                            class="font-medium text-verifikBrand-600 hover:text-verifikBrand-700 hover:underline dark:text-verifikBrand-400"
                            href="https://docs.verifik.co/resources/sla-ans-policy"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {{ 'proposal.sla.ansPolicyLink' | transloco }} \u2197
                        </a>
                        <a
                            class="font-medium text-verifikBrand-600 hover:text-verifikBrand-700 hover:underline dark:text-verifikBrand-400"
                            href="https://docs.verifik.co/legal/billing-policy"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {{ 'proposal.sla.billingPolicyLink' | transloco }} \u2197
                        </a>
                    </div>
                </div>
            </section>

            <section id="proposal-pricing" class="proposal-letterhead__section proposal-letterhead__commercial proposal-scroll-target mb-6">
                <p class="mb-4 text-xs font-semibold uppercase tracking-wide text-stone-500">{{ 'proposal.sections.commercial' | transloco }}</p>

            <div class="mb-6 grid gap-4 sm:grid-cols-2">
                <div class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
                    <p class="text-xs text-stone-500">{{ 'proposal.volume' | transloco }}</p>
                    <p class="text-2xl font-semibold tabular-nums text-stone-900 dark:text-white">{{ proposal.monthlyVolume | number }}</p>
                </div>
                <div class="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm ring-1 ring-stone-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:ring-zinc-600">
                    <p class="text-xs text-stone-500">{{ 'proposal.recommendedPlan' | transloco }}</p>
                    <p class="text-2xl font-semibold text-stone-900 dark:text-white">{{ getTierLabel(getEffectiveTier()) }}</p>
                </div>
            </div>

            <div class="proposal-letterhead__pricing overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm print:overflow-visible print:shadow-none dark:border-zinc-800 dark:bg-zinc-900/70">
                <div
                    class="proposal-table-scroll"
                    tabindex="0"
                    role="region"
                    [attr.aria-label]="'proposal.nav.pricingTableLabel' | transloco"
                >
                    <table class="proposal-pricing-table min-w-full text-left text-sm">
                        <thead class="proposal-pricing-table__head text-xs uppercase text-stone-600 dark:text-stone-300">
                            <tr>
                                <th scope="col" class="proposal-pricing-table__sticky-col proposal-pricing-table__sticky-corner px-4 py-3 text-left font-semibold">{{ 'proposal.table.service' | transloco }}</th>
                                <th *ngIf="isPerEndpointVolume()" scope="col" class="px-4 py-3 font-semibold">{{ 'proposal.table.endpointVolume' | transloco }}</th>
                                <th scope="col" class="px-4 py-3 font-semibold" *ngFor="let tier of displayTiers" [class.bg-stone-200]="isTierRecommended(tier)" [ngClass]="{'dark:bg-zinc-800': isTierRecommended(tier)}">
                                    {{ getTierLabel(tier) }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr *ngFor="let item of getSelectedLineItems()" class="border-b border-stone-100 dark:border-zinc-800">
                                <th scope="row" class="proposal-pricing-table__sticky-col px-4 py-3 text-left font-normal">
                                    <p class="font-medium text-stone-900 dark:text-white">{{ item.serviceName }}</p>
                                    <p *ngIf="item.url" class="mt-0.5 max-w-[240px] truncate font-mono text-xs text-stone-400">{{ item.url }}</p>
                                    <p class="text-xs text-stone-500">{{ getCategoryLabel(item.category) }} \xB7 {{ item.country }}</p>
                                </th>
                                <td *ngIf="isPerEndpointVolume()" class="px-4 py-3 tabular-nums text-stone-500">
                                    {{ item.monthlyVolume | number }}
                                </td>
                                <ng-container *ngFor="let tier of displayTiers">
                                    <td class="px-4 py-3 tabular-nums" [class.bg-stone-50]="isTierRecommended(tier)" [ngClass]="{'dark:bg-zinc-900/50': isTierRecommended(tier)}">
                                        <ng-container *ngIf="showCounterForm && isTierRecommended(tier); else readOnlyCell">
                                            <p class="text-xs text-stone-400">
                                                <span class="font-medium">{{ 'proposal.table.original' | transloco }}:</span>
                                                {{ formatPrice(getOriginalPrice(item, tier)) }}
                                            </p>
                                            <p class="text-xs text-stone-500">
                                                <span class="font-medium">{{ 'proposal.table.ourOffer' | transloco }}:</span>
                                                {{ formatPrice(getOurOfferPrice(item, tier)) }}
                                            </p>
                                            <div class="mt-1 flex items-center gap-0.5">
                                                <span class="text-xs text-stone-400">$</span>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    class="w-20 rounded-lg border border-stone-200 px-2 py-1 text-sm tabular-nums dark:border-zinc-700 dark:bg-zinc-900/50"
                                                    [value]="getCounterInputValue(item)"
                                                    (blur)="onCounterPriceBlur(item, $any($event.target).value)"
                                                    (keydown.enter)="onCounterPriceBlur(item, $any($event.target).value)"
                                                />
                                            </div>
                                            <p class="mt-0.5 text-xs text-stone-400">{{ 'proposal.table.yourPrice' | transloco }}</p>
                                        </ng-container>
                                        <ng-template #readOnlyCell>
                                            <ng-container *ngIf="isCounterOfferSubmitted() && isTierRecommended(tier) && hasClientCounterPriceChange(item, tier); else simplePrice">
                                                <p class="tabular-nums font-semibold text-orange-700 dark:text-orange-300">
                                                    {{ formatPrice(getClientCounterPrice(item, tier)) }}
                                                </p>
                                                <p class="text-xs text-stone-400 line-through">
                                                    {{ 'proposal.table.original' | transloco }}: {{ formatPrice(getOriginalPrice(item, tier)) }}
                                                </p>
                                                <p class="text-xs text-stone-500 line-through">
                                                    {{ 'proposal.table.ourOffer' | transloco }}: {{ formatPrice(getOurOfferPrice(item, tier)) }}
                                                </p>
                                            </ng-container>
                                            <ng-template #simplePrice>
                                                <p class="tabular-nums">{{ formatPrice(getDisplayPrice(item, tier)) }}</p>
                                            </ng-template>
                                        </ng-template>
                                    </td>
                                </ng-container>
                            </tr>
                        </tbody>
                        <tfoot *ngIf="activePricingSummary" class="proposal-pricing-table__foot border-t bg-stone-50 text-xs dark:bg-zinc-900/40">
                            <tr *ngIf="proposal.includePlanMinimum !== false">
                                <th scope="row" [attr.colspan]="isPerEndpointVolume() ? 2 : 1" class="proposal-pricing-table__sticky-col proposal-pricing-table__sticky-col--foot px-4 py-2 text-left font-medium text-stone-500">{{ 'proposal.table.planMinimum' | transloco }}</th>
                                <ng-container *ngFor="let tier of displayTiers">
                                    <td class="px-4 py-2 tabular-nums text-stone-500" [class.bg-stone-100]="isTierRecommended(tier)">
                                        {{ formatPrice(getSummaryValue(tier, 'planSubscriptionFee')) }}
                                    </td>
                                </ng-container>
                            </tr>
                            <tr>
                                <th scope="row" [attr.colspan]="isPerEndpointVolume() ? 2 : 1" class="proposal-pricing-table__sticky-col proposal-pricing-table__sticky-col--foot px-4 py-2 text-left font-medium text-stone-500">
                                    <span>{{ getUsageCostLabelKey() | transloco }}</span>
                                    <span class="mt-0.5 block font-normal text-stone-400">{{
                                        'proposal.table.usageCostVolumeHint' | transloco: { volume: (proposal.monthlyVolume | number) || '' }
                                    }}</span>
                                </th>
                                <ng-container *ngFor="let tier of displayTiers">
                                    <td class="px-4 py-2 tabular-nums text-stone-500" [class.bg-stone-100]="isTierRecommended(tier)">
                                        <span>{{ formatPrice(getSummaryValue(tier, 'usageCost')) }}</span>
                                        <span *ngIf="getUsageCellHint(tier)" class="mt-0.5 block font-normal normal-case tracking-normal text-stone-400">
                                            {{ getUsageCellHint(tier) }}
                                        </span>
                                        <span *ngIf="calculating && isTierRecommended(tier)" class="ml-1 text-stone-400">\u2026</span>
                                    </td>
                                </ng-container>
                            </tr>
                            <tr>
                                <th scope="row" [attr.colspan]="isPerEndpointVolume() ? 2 : 1" class="proposal-pricing-table__sticky-col proposal-pricing-table__sticky-col--foot px-4 py-2 text-left font-medium text-stone-900 dark:text-white">
                                    <span>{{ 'proposal.table.quotedTotal' | transloco }}</span>
                                    <span class="mt-0.5 block font-normal text-stone-400">{{ 'proposal.table.quotedTotalHint' | transloco }}</span>
                                </th>
                                <ng-container *ngFor="let tier of displayTiers">
                                    <td class="px-4 py-2 text-sm font-semibold tabular-nums" [class.bg-stone-200]="isTierRecommended(tier)" [ngClass]="{'dark:bg-zinc-800': isTierRecommended(tier)}">
                                        {{ formatPrice(getSummaryValue(tier, 'quotedMonthlyTotal')) }}
                                    </td>
                                </ng-container>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

            <div
                id="proposal-payment"
                *ngIf="activePaymentOptions.length"
                class="proposal-letterhead__payment proposal-scroll-target mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/70"
            >
                <div class="border-b border-stone-200 px-5 py-4 dark:border-zinc-800">
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">
                        {{ 'proposal.paymentOptions.title' | transloco }}
                    </h3>
                    <p class="mt-1 text-xs text-stone-500">
                        {{ 'proposal.paymentOptions.basedOnMonthly' | transloco: { tier: getTierLabel(getEffectiveTier()) } }}
                    </p>
                </div>
                <div
                    class="overflow-x-auto"
                    tabindex="0"
                    role="region"
                    [attr.aria-label]="'proposal.nav.paymentTableLabel' | transloco"
                >
                    <table class="min-w-full text-left text-sm">
                        <thead class="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500 dark:border-zinc-800 dark:bg-zinc-900/40">
                            <tr>
                                <th scope="col" class="px-4 py-3">{{ 'proposal.paymentOptions.plan' | transloco }}</th>
                                <th scope="col" class="px-4 py-3">{{ 'proposal.paymentOptions.period' | transloco }}</th>
                                <th scope="col" class="px-4 py-3">{{ 'proposal.paymentOptions.total' | transloco }}</th>
                                <th scope="col" class="px-4 py-3">{{ 'proposal.paymentOptions.notes' | transloco }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr *ngFor="let option of activePaymentOptions" class="border-b border-stone-100 dark:border-zinc-800">
                                <th scope="row" class="px-4 py-3 text-left font-medium text-stone-900 dark:text-white">
                                    {{ ('proposal.paymentOptions.types.' + option.type) | transloco }}
                                </th>
                                <td class="px-4 py-3 tabular-nums text-stone-600 dark:text-stone-300">
                                    {{ 'proposal.paymentOptions.months' | transloco: { count: option.monthsInPeriod } }}
                                </td>
                                <td class="px-4 py-3 font-semibold tabular-nums text-stone-900 dark:text-white">
                                    {{ formatPrice(option.totalAmount) }}
                                </td>
                                <td class="px-4 py-3 text-xs text-stone-500 dark:text-stone-400">
                                    <span
                                        *ngIf="getPromoDiscount(option) as discount"
                                        class="inline-flex rounded-full bg-emerald-50 px-2 py-1 font-medium tabular-nums text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                                    >
                                        {{ 'proposal.paymentOptions.promoOff' | transloco: { amount: formatPrice(discount) } }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div
                *ngIf="showCommercialNotes()"
                class="proposal-letterhead__commercial-notes mt-6 space-y-6 text-sm text-stone-600 dark:text-stone-300"
            >
                <div>
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">{{ 'proposal.commercial.monthlyOptionTitle' | transloco }}</h3>
                    <p class="mt-1 text-xs text-stone-500">{{ 'proposal.commercial.monthlySubtitle' | transloco }}</p>
                    <ul class="mt-3 list-disc space-y-2 pl-5">
                        <li *ngFor="let note of getTranslationArray('proposal.commercial.monthlyNotes')">{{ note }}</li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">{{ 'proposal.commercial.annualOptionTitle' | transloco }}</h3>
                    <p class="mt-1 text-xs text-stone-500">{{ 'proposal.commercial.annualSubtitle' | transloco }}</p>
                    <ul class="mt-3 list-disc space-y-2 pl-5">
                        <li *ngFor="let note of getTranslationArray('proposal.commercial.annualNotes')">{{ note }}</li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-sm font-semibold text-stone-900 dark:text-white">{{ 'proposal.commercial.additionalsTitle' | transloco }}</h3>
                    <ul class="mt-3 list-disc space-y-2 pl-5">
                        <li *ngFor="let item of getTranslationArray('proposal.commercial.additionals')">{{ item }}</li>
                    </ul>
                </div>
            </div>
            </section>

            <section
                *ngIf="showGeneralitiesSection()"
                class="proposal-letterhead__section proposal-letterhead__generalities mb-6 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70"
            >
                <p class="text-xs font-semibold uppercase tracking-wide text-stone-500">{{ 'proposal.sections.generalities' | transloco }}</p>
                <ul class="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-600 dark:text-stone-300">
                    <li *ngFor="let item of getTranslationArray('proposal.generalities.items')">{{ item }}</li>
                </ul>
            </section>

            <section
                class="proposal-letterhead__section proposal-letterhead__validity mb-6 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70"
            >
                <p class="text-xs font-semibold uppercase tracking-wide text-stone-500">{{ 'proposal.sections.validity' | transloco }}</p>
                <p *ngIf="hasExpirationDate()" class="mt-3 text-sm text-stone-600 dark:text-stone-300">
                    {{ 'proposal.validitySection.until' | transloco }} {{ formatDateTime(proposal.expiresAt!) }}.
                </p>
                <p *ngIf="isForeverExpiration()" class="mt-3 text-sm text-stone-600 dark:text-stone-300">
                    {{ 'proposal.validitySection.noExpiration' | transloco }}
                </p>
            </section>

            <div *ngIf="canRespond() && !showCounterForm" class="proposal-letterhead__actions mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center print:hidden">
                <button
                    *ngIf="!isAccepted() && !isCounterOfferSubmitted()"
                    type="button"
                    class="min-w-[160px] rounded-xl bg-stone-950 px-6 py-3 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-zinc-950"
                    [disabled]="responding"
                    (click)="accept()"
                >
                    {{ 'proposal.actions.accept' | transloco }}
                </button>
                <button
                    *ngIf="isAccepted()"
                    type="button"
                    class="min-w-[160px] rounded-xl border border-stone-300 px-6 py-3 text-sm font-medium text-stone-800 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-200"
                    [disabled]="responding"
                    (click)="revokeAcceptance()"
                >
                    {{ 'proposal.actions.withdraw' | transloco }}
                </button>
                <button
                    type="button"
                    class="min-w-[160px] rounded-xl border border-stone-300 px-6 py-3 text-sm font-medium text-stone-800 dark:border-zinc-600 dark:text-zinc-200"
                    (click)="openCounterForm()"
                >
                    {{ (isCounterOfferSubmitted() ? 'proposal.actions.reviseCounter' : 'proposal.actions.sendCounter') | transloco }}
                </button>
            </div>

            <form *ngIf="showCounterForm" [formGroup]="counterForm" class="proposal-letterhead__counter-form mt-6 rounded-2xl border border-stone-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/70 print:hidden" (ngSubmit)="submitCounterOffer()">
                <p class="text-sm font-medium text-stone-900 dark:text-white">{{ 'proposal.counter.title' | transloco }}</p>
                <p class="mt-1 text-xs text-stone-500">{{ 'proposal.counter.hint' | transloco: { tier: getTierLabel(getEffectiveTier()) } }}</p>
                <textarea formControlName="message" rows="4" class="mt-3 w-full rounded-xl border border-stone-200 px-4 py-2.5 text-sm dark:border-zinc-700 dark:bg-zinc-900/50" [placeholder]="'proposal.counter.placeholder' | transloco"></textarea>
                <div class="mt-4 flex justify-end gap-2">
                    <button type="button" class="rounded-xl border border-stone-300 px-4 py-2 text-sm text-stone-700 dark:border-zinc-600 dark:text-zinc-200" (click)="closeCounterForm()">
                        {{ 'proposal.counter.cancel' | transloco }}
                    </button>
                    <button type="submit" class="rounded-xl bg-stone-950 px-4 py-2 text-sm text-white disabled:opacity-50 dark:bg-white dark:text-zinc-950" [disabled]="responding || counterForm.invalid">
                        {{ 'proposal.counter.submit' | transloco }}
                    </button>
                </div>
            </form>

                    <footer class="proposal-letterhead__footer mt-10 border-t border-stone-200 pt-6 text-center text-xs text-stone-500 dark:border-zinc-800">
                        <p>{{ 'proposal.footer.tagline' | transloco }}</p>
                        <a
                            class="mt-1 inline-block font-medium text-verifikBrand-600 hover:text-verifikBrand-700 dark:text-verifikBrand-400 dark:hover:text-verifikBrand-300"
                            href="https://verifik.co"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {{ 'proposal.footer.website' | transloco }}
                        </a>
                    </footer>
                </div>
            </article>
        </ng-container>
    </div>
</div>
`, styles: [`/* src/app/modules/proposal/proposal-viewer.component.scss */
.proposal-scroll-target,
:target {
  scroll-margin-top: 4.5rem;
}
.proposal-jump-nav {
  position: sticky;
  top: 0.75rem;
  z-index: 20;
  margin-inline: auto;
  width: fit-content;
  max-width: 100%;
  padding: 0.25rem;
  border-radius: 9999px;
  border: 1px solid rgba(214, 211, 209, 0.85);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 10px rgba(28, 25, 23, 0.06);
}
:host-context(.dark) .proposal-jump-nav {
  border-color: rgba(63, 63, 70, 0.9);
  background: rgba(24, 24, 27, 0.9);
}
.proposal-jump-nav__link {
  display: inline-flex;
  align-items: center;
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.2;
  color: #57534e;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.proposal-jump-nav__link:hover,
.proposal-jump-nav__link:focus-visible {
  background-color: #f5f5f4;
  color: #1c1917;
}
.proposal-jump-nav__link:focus-visible {
  outline: 2px solid #2b3af0;
  outline-offset: 2px;
}
:host-context(.dark) .proposal-jump-nav__link {
  color: #d4d4d8;
}
:host-context(.dark) .proposal-jump-nav__link:hover,
:host-context(.dark) .proposal-jump-nav__link:focus-visible {
  background-color: #27272a;
  color: #ffffff;
}
.proposal-table-scroll {
  overflow: auto;
  max-inline-size: 100%;
  max-block-size: min(640px, 75vh);
  container-type: inline-size;
}
.proposal-table-scroll:focus-visible {
  outline: 2px solid #2b3af0;
  outline-offset: -2px;
}
.proposal-pricing-table {
  border-collapse: separate;
  border-spacing: 0;
}
.proposal-pricing-table__head {
  position: sticky;
  inset-block-start: 0;
  z-index: 2;
}
.proposal-pricing-table__head th {
  background-color: #f5f5f4;
  border-bottom: 1px solid #e7e5e4;
  white-space: nowrap;
}
:host-context(.dark) .proposal-pricing-table__head th {
  background-color: #18181b;
  border-bottom-color: #27272a;
}
.proposal-pricing-table__sticky-col {
  position: sticky;
  inset-inline-start: 0;
  z-index: 1;
  min-inline-size: 12rem;
  background-color: #ffffff;
  box-shadow: inset -1px 0 0 #e7e5e4;
}
:host-context(.dark) .proposal-pricing-table__sticky-col {
  background-color: #18181b;
  box-shadow: inset -1px 0 0 #27272a;
}
.proposal-pricing-table__sticky-corner {
  z-index: 3;
  background-color: #f5f5f4;
}
:host-context(.dark) .proposal-pricing-table__sticky-corner {
  background-color: #18181b;
}
.proposal-pricing-table__sticky-col--foot {
  background-color: #fafaf9;
}
:host-context(.dark) .proposal-pricing-table__sticky-col--foot {
  background-color: #18181b;
}
.proposal-disclosure {
  border: 1px solid #e7e5e4;
  border-radius: 0.75rem;
  background-color: #fafaf9;
  overflow: hidden;
}
:host-context(.dark) .proposal-disclosure {
  border-color: #27272a;
  background-color: rgba(24, 24, 27, 0.6);
}
.proposal-disclosure__summary {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #292524;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
}
.proposal-disclosure__summary::-webkit-details-marker {
  display: none;
}
.proposal-disclosure__summary::before {
  content: "";
  inline-size: 0.95em;
  block-size: 0.95em;
  flex-shrink: 0;
  background-color: currentColor;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'%3E%3Cpath fill-rule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z' clip-rule='evenodd'/%3E%3C/svg%3E") no-repeat center/contain;
  rotate: -90deg;
}
.proposal-disclosure__summary:hover {
  background-color: rgba(231, 229, 228, 0.55);
}
.proposal-disclosure__summary:focus-visible {
  outline: 2px solid #2b3af0;
  outline-offset: -2px;
}
:host-context(.dark) .proposal-disclosure__summary {
  color: #f4f4f5;
}
:host-context(.dark) .proposal-disclosure__summary:hover {
  background-color: rgba(39, 39, 42, 0.85);
}
.proposal-disclosure[open] > .proposal-disclosure__summary::before {
  rotate: 0deg;
}
.proposal-disclosure__body {
  padding: 0 1rem 1rem 1rem;
  border-top: 1px solid #e7e5e4;
  padding-top: 0.875rem;
  color: #57534e;
}
:host-context(.dark) .proposal-disclosure__body {
  border-top-color: #27272a;
  color: #d4d4d8;
}
.proposal-disclosure::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  contain: layout;
}
.proposal-disclosure:not([open])::details-content {
  block-size: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .proposal-disclosure__summary::before {
    transition: rotate 0.2s ease;
  }
  .proposal-disclosure::details-content {
    transition:
      block-size 0.25s ease,
      content-visibility 0.25s ease,
      display 0.25s ease;
    transition-behavior: allow-discrete;
  }
}
.proposal-letterhead__scope,
.proposal-letterhead__validity,
.proposal-letterhead__generalities,
.proposal-letterhead__commercial-notes {
  break-inside: avoid;
  page-break-inside: avoid;
}
.proposal-letterhead__sla,
.proposal-letterhead__section--breakable {
  break-inside: auto;
  page-break-inside: auto;
}
.proposal-letterhead__sla-table tr,
.proposal-letterhead__pricing tr,
.proposal-letterhead__payment tr {
  break-inside: avoid;
  page-break-inside: avoid;
}
.proposal-letterhead__print-banner {
  display: none;
}
.proposal-letterhead__accent {
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.proposal-letterhead__cover-letter {
  break-inside: avoid;
  page-break-inside: avoid;
}
@media print {
  @page {
    margin: 0 10mm 10mm;
    size: auto;
  }
  :host {
    display: block;
    margin: 0 !important;
    padding: 0 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .min-h-screen,
  .mx-auto.max-w-5xl {
    min-height: auto !important;
    max-width: none !important;
    background: #fff !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  .proposal-letterhead {
    border: none !important;
    box-shadow: none !important;
    background: #fff !important;
    border-radius: 0 !important;
    overflow: visible !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  .proposal-letterhead__accent--print {
    display: block !important;
    height: 4px !important;
    margin: 0 !important;
    background:
      linear-gradient(
        to right,
        #2b3af0,
        #5b69ff) !important;
  }
  .proposal-letterhead__print-banner {
    display: block !important;
    margin: 0 !important;
    padding: 0 !important;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
  }
  .proposal-letterhead__print-logo {
    display: block !important;
  }
  .proposal-letterhead__logo-dark {
    display: none !important;
  }
  .proposal-letterhead__logo-light {
    display: none !important;
  }
  .proposal-letterhead__header {
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: avoid;
    page-break-after: avoid;
    padding-top: 0 !important;
  }
  .proposal-letterhead__metadata {
    margin-top: 0.5rem !important;
  }
  .proposal-letterhead__cover-letter {
    margin-top: 0.75rem !important;
    margin-bottom: 0.75rem !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .proposal-letterhead__section--print,
  .proposal-letterhead__scope,
  .proposal-letterhead__validity,
  .proposal-letterhead__generalities,
  .proposal-letterhead__commercial-notes {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .proposal-letterhead__sla,
  .proposal-letterhead__section--breakable,
  .proposal-letterhead__commercial {
    break-inside: auto !important;
    page-break-inside: auto !important;
  }
  .proposal-letterhead__sla-table,
  .proposal-letterhead__pricing,
  .proposal-letterhead__payment {
    break-inside: auto !important;
    page-break-inside: auto !important;
    overflow: visible !important;
  }
  .proposal-letterhead__sla-table h3,
  .proposal-letterhead__section > p:first-child {
    break-after: avoid;
    page-break-after: avoid;
  }
  .proposal-letterhead__sla-table table,
  .proposal-letterhead__pricing table,
  .proposal-letterhead__payment table {
    width: 100%;
    border-collapse: collapse;
    font-size: 10px;
  }
  .proposal-letterhead__sla-table thead,
  .proposal-letterhead__pricing thead,
  .proposal-letterhead__payment thead {
    display: table-header-group;
  }
  .proposal-letterhead__sla-table tr,
  .proposal-letterhead__pricing tr,
  .proposal-letterhead__payment tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .proposal-letterhead__sla .space-y-6 > div {
    break-inside: auto;
    page-break-inside: auto;
  }
  .overflow-x-auto,
  .proposal-table-scroll {
    overflow: visible !important;
    max-block-size: none !important;
    container-type: normal !important;
  }
  .proposal-pricing-table__head,
  .proposal-pricing-table__sticky-col,
  .proposal-pricing-table__sticky-corner {
    position: static !important;
    box-shadow: none !important;
  }
  .proposal-jump-nav {
    display: none !important;
  }
  .proposal-disclosure {
    break-inside: auto !important;
    page-break-inside: auto !important;
    background: #fff !important;
    border-color: #e7e5e4 !important;
  }
  .proposal-disclosure::details-content,
  .proposal-disclosure:not([open])::details-content {
    display: block !important;
    content-visibility: visible !important;
    block-size: auto !important;
    overflow: visible !important;
  }
  .proposal-disclosure__summary::before {
    display: none !important;
  }
  .proposal-disclosure__body {
    display: block !important;
  }
  .dark\\:bg-zinc-900\\/70,
  .dark\\:bg-zinc-900,
  .dark\\:bg-zinc-950,
  .dark\\:text-white,
  .dark\\:text-stone-300,
  .dark\\:border-zinc-800 {
    background: #fff !important;
    color: #1c1917 !important;
    border-color: #e7e5e4 !important;
  }
  .print\\:hidden {
    display: none !important;
  }
  .hidden.print\\:block {
    display: block !important;
  }
}
/*# sourceMappingURL=proposal-viewer.component.css.map */
`] }]
  }], () => [{ type: ActivatedRoute }, { type: ProposalPublicService }, { type: FormBuilder }, { type: TranslocoService }, { type: ElementRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProposalViewerComponent, { className: "ProposalViewerComponent", filePath: "src/app/modules/proposal/proposal-viewer.component.ts", lineNumber: 67 });
})();
export {
  ProposalViewerComponent
};
//# sourceMappingURL=chunk-44CWPFPO.js.map
