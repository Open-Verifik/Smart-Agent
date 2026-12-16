import {
  HttpWrapperService
} from "./chunk-VSMCVSAC.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  Directive,
  ElementRef,
  Injectable,
  Input,
  catchError,
  inject,
  map,
  setClassMetadata,
  throwError,
  ɵɵNgOnChangesFeature,
  ɵɵdefineDirective,
  ɵɵdefineInjectable
} from "./chunk-QFOMXKRG.js";

// src/app/modules/support-tickets/safe-html.directive.ts
var ALLOWED_ELEMENTS = /* @__PURE__ */ new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "code",
  "pre",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
  "span"
]);
var ALLOWED_ATTRS_BY_TAG = {
  a: /* @__PURE__ */ new Set(["href", "title", "target", "rel"])
};
var SAFE_URL_PROTOCOLS = /* @__PURE__ */ new Set(["https:", "http:", "mailto:"]);
function isSafeHref(rawHref) {
  const trimmed = String(rawHref || "").replace(/[\t\n\r]/g, "").trim();
  if (!trimmed)
    return false;
  if (/^[\/\\]{2}/.test(trimmed))
    return false;
  if (trimmed.startsWith("/"))
    return true;
  try {
    const parsed = new URL(trimmed, "https://app.verifik.co");
    return SAFE_URL_PROTOCOLS.has(parsed.protocol.toLowerCase());
  } catch {
    return false;
  }
}
function sanitizeHtmlToFragment(doc, rawHtml) {
  const fragment = doc.createDocumentFragment();
  const input = String(rawHtml || "");
  if (!input.trim())
    return fragment;
  const parser = new DOMParser();
  const parsed = parser.parseFromString(input, "text/html");
  const walk = (sourceNode, targetParent) => {
    if (sourceNode.nodeType === Node.TEXT_NODE) {
      targetParent.appendChild(doc.createTextNode(sourceNode.textContent || ""));
      return;
    }
    if (sourceNode.nodeType !== Node.ELEMENT_NODE) {
      return;
    }
    const sourceEl = sourceNode;
    const tag = sourceEl.tagName.toLowerCase();
    if (tag === "script" || tag === "style" || tag === "iframe" || tag === "object" || tag === "embed" || tag === "svg" || tag === "math" || tag === "template" || tag === "noscript") {
      return;
    }
    if (!ALLOWED_ELEMENTS.has(tag)) {
      if (tag === "div" || tag === "h1" || tag === "h2" || tag === "h3" || tag === "h4") {
        const p = doc.createElement("p");
        Array.from(sourceEl.childNodes).forEach((child) => walk(child, p));
        if (p.childNodes.length > 0)
          targetParent.appendChild(p);
        return;
      }
      Array.from(sourceEl.childNodes).forEach((child) => walk(child, targetParent));
      return;
    }
    const cleanEl = doc.createElement(tag);
    const allowedAttrs = ALLOWED_ATTRS_BY_TAG[tag];
    if (allowedAttrs) {
      for (const attr of Array.from(sourceEl.attributes)) {
        const name = attr.name.toLowerCase();
        if (!allowedAttrs.has(name))
          continue;
        if (name === "href") {
          if (!isSafeHref(attr.value))
            continue;
          cleanEl.setAttribute("href", attr.value.trim());
        } else if (name === "title") {
          cleanEl.setAttribute("title", attr.value);
        }
      }
    }
    if (tag === "a") {
      if (!cleanEl.hasAttribute("href")) {
        Array.from(sourceEl.childNodes).forEach((child) => walk(child, targetParent));
        return;
      }
      cleanEl.setAttribute("target", "_blank");
      cleanEl.setAttribute("rel", "noopener noreferrer");
    }
    Array.from(sourceEl.childNodes).forEach((child) => walk(child, cleanEl));
    targetParent.appendChild(cleanEl);
  };
  Array.from(parsed.body.childNodes).forEach((child) => walk(child, fragment));
  return fragment;
}
function formatSupportMarkdown(rawText) {
  const escaped = String(rawText || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lines = escaped.split("\n");
  const blocks = [];
  let listItems = [];
  const formatInline = (line) => line.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(`<ul>${listItems.join("")}</ul>`);
      listItems = [];
    }
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    const bulletMatch = line.match(/^[-*]\s+(.+)$/);
    const orderedMatch = line.match(/^\d+\.\s+(.+)$/);
    if (bulletMatch || orderedMatch) {
      listItems.push(`<li>${formatInline((bulletMatch || orderedMatch)[1])}</li>`);
    } else {
      flushList();
      blocks.push(`<p>${formatInline(line)}</p>`);
    }
  }
  flushList();
  return blocks.join("");
}
var SafeHtmlDirective = class _SafeHtmlDirective {
  constructor() {
    this._el = inject(ElementRef);
    this.html = "";
  }
  ngOnChanges() {
    const host = this._el.nativeElement;
    const value = String(this.html || "");
    if (!value.trim()) {
      host.textContent = "";
      return;
    }
    if (typeof host.setHTML === "function") {
      try {
        host.setHTML(value, {
          sanitizer: {
            elements: Array.from(ALLOWED_ELEMENTS),
            attributes: ["href", "title", "target", "rel"]
          }
        });
        host.querySelectorAll("a").forEach((anchor) => {
          const href = anchor.getAttribute("href");
          if (!isSafeHref(href)) {
            anchor.removeAttribute("href");
          } else {
            anchor.setAttribute("target", "_blank");
            anchor.setAttribute("rel", "noopener noreferrer");
          }
        });
        return;
      } catch {
      }
    }
    const fragment = sanitizeHtmlToFragment(host.ownerDocument, value);
    host.replaceChildren(fragment);
  }
  static {
    this.\u0275fac = function SafeHtmlDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SafeHtmlDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _SafeHtmlDirective, selectors: [["", "appSafeHtml", ""]], inputs: { html: [0, "appSafeHtml", "html"] }, features: [\u0275\u0275NgOnChangesFeature] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SafeHtmlDirective, [{
    type: Directive,
    args: [{
      selector: "[appSafeHtml]",
      standalone: true
    }]
  }], null, { html: [{
    type: Input,
    args: ["appSafeHtml"]
  }] });
})();

// src/app/modules/support-tickets/support-rag.service.ts
function parseSmartAgentRouteContext(rawUrl) {
  const path = String(rawUrl || "").split("?")[0].toLowerCase();
  if (/^\/settings\/api_key/.test(path) || /^\/developers/.test(path)) {
    return {
      contextKey: "api_keys",
      ticketCategory: "integration",
      suggestedPromptsEn: [
        "How do I get my Bearer API token?",
        "Why am I getting 401 or 403?",
        "Sandbox vs Production mode?"
      ],
      suggestedPromptsEs: [
        "\xBFC\xF3mo obtengo mi token Bearer?",
        "\xBFPor qu\xE9 recibo error 401 o 403?",
        "\xBFDiferencia entre Sandbox y Producci\xF3n?"
      ]
    };
  }
  if (/^\/(postman|chat|check-list|history)/.test(path)) {
    return {
      contextKey: "smart_check",
      ticketCategory: "smartCheck",
      suggestedPromptsEn: [
        "How much is the Colombia c\xE9dula endpoint?",
        "Where are RUNT & SIMIT vehicle endpoints?",
        "What do 404, 409, and 429 errors mean?"
      ],
      suggestedPromptsEs: [
        "\xBFCu\xE1nto cuesta el endpoint de c\xE9dula Colombia?",
        "\xBFD\xF3nde est\xE1n los endpoints de RUNT y SIMIT?",
        "\xBFQu\xE9 significan los errores 404, 409 y 429?"
      ]
    };
  }
  if (/^\/(add-credits|subscription-plans|billing|settings\/(billing_details|payment_history|usage_history|usage_report|cost_centers))/.test(path)) {
    return {
      contextKey: "billing",
      ticketCategory: "billing",
      suggestedPromptsEn: [
        "Compare Pay-as-you-go credits vs monthly plans",
        "What are the SmartEnroll & SmartAccess plans and benefits?",
        "How do I add credits with Stripe or Colombian PSE?"
      ],
      suggestedPromptsEs: [
        "Compara cr\xE9ditos Pay-as-you-go vs planes mensuales",
        "\xBFQu\xE9 planes y beneficios tienen SmartEnroll y SmartAccess?",
        "\xBFC\xF3mo recargo cr\xE9ditos con tarjeta o PSE?"
      ]
    };
  }
  if (/^\/(smart-enroll|smart-business)/.test(path)) {
    return {
      contextKey: "smart_enroll",
      ticketCategory: "smartEnroll",
      suggestedPromptsEn: [
        "Compare SmartEnroll plans, prices & included checks",
        "How do I set up a KYC flow in SmartEnroll?",
        "Why is facial liveness or camera failing?"
      ],
      suggestedPromptsEs: [
        "Compara planes, precios y cuotas de SmartEnroll",
        "\xBFC\xF3mo creo un flujo KYC en SmartEnroll?",
        "\xBFPor qu\xE9 falla el liveness o la c\xE1mara?"
      ]
    };
  }
  if (/^\/(smart-access|human-authn|zelf-id)/.test(path)) {
    return {
      contextKey: "smart_access",
      ticketCategory: "smartAccess",
      suggestedPromptsEn: [
        "Compare SmartAccess plans, prices & OTP/biometric limits",
        "How do I set up passwordless OTP login?",
        "How do redirect URLs work in SmartAccess?"
      ],
      suggestedPromptsEs: [
        "Compara planes, precios y l\xEDmites de SmartAccess",
        "\xBFC\xF3mo configuro login sin contrase\xF1a (OTP)?",
        "\xBFC\xF3mo funcionan las URLs de redirecci\xF3n?"
      ]
    };
  }
  if (/^\/settings\/team/.test(path)) {
    return {
      contextKey: "team",
      ticketCategory: "other",
      suggestedPromptsEn: [
        "How do staff roles and permissions (RBAC) work?",
        "Why can a teammate not see all tickets?",
        "How do I escalate a ticket to 1h SLA?"
      ],
      suggestedPromptsEs: [
        "\xBFC\xF3mo funcionan los roles y permisos (RBAC)?",
        "\xBFQui\xE9n puede ver los tickets del equipo?",
        "\xBFC\xF3mo escalo un ticket a Urgente (1h SLA)?"
      ]
    };
  }
  return {
    contextKey: "general",
    ticketCategory: "other",
    suggestedPromptsEn: [
      "Compare Verifik plans, prices & benefits",
      "How much do Colombia C\xE9dula & RUNT endpoints cost?",
      "How do I get my Bearer API token?",
      "How does Urgent 1h SLA escalation work?"
    ],
    suggestedPromptsEs: [
      "Compara planes, precios y beneficios de Verifik",
      "\xBFCu\xE1nto cuestan los endpoints de C\xE9dula y RUNT?",
      "\xBFC\xF3mo obtengo mi token Bearer de API?",
      "\xBFC\xF3mo funciona el SLA urgente de 1 hora?"
    ]
  };
}
var SupportRagService = class _SupportRagService {
  constructor() {
    this._http = inject(HttpWrapperService);
  }
  get _base() {
    return `${environment.apiUrl}/v2/support-tickets`;
  }
  getKnowledgeBase(params = {}) {
    const cleanParams = {};
    if (params.query?.trim())
      cleanParams["query"] = params.query.trim();
    if (params.category?.trim() && params.category !== "all")
      cleanParams["category"] = params.category.trim();
    if (params.lang?.trim())
      cleanParams["lang"] = params.lang.trim();
    if (typeof params.limit === "number" && params.limit > 0)
      cleanParams["limit"] = params.limit;
    return this._http.sendRequest("get", `${this._base}/kb`, cleanParams).pipe(map((res) => "data" in res && res.data ? res.data : res), catchError((err) => throwError(() => err)));
  }
  getKnowledgeBaseArticle(articleId, lang = "en") {
    return this._http.sendRequest("get", `${this._base}/kb/${encodeURIComponent(articleId)}`, { lang }).pipe(map((res) => "data" in res && res.data ? res.data : res), catchError((err) => throwError(() => err)));
  }
  askAssistant(payload) {
    return this._http.sendRequest("post", `${this._base}/ask`, payload).pipe(map((res) => "data" in res && res.data ? res.data : res), catchError((err) => throwError(() => err)));
  }
  static {
    this.\u0275fac = function SupportRagService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupportRagService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SupportRagService, factory: _SupportRagService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupportRagService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  formatSupportMarkdown,
  SafeHtmlDirective,
  parseSmartAgentRouteContext,
  SupportRagService
};
//# sourceMappingURL=chunk-DMQ7V7Q2.js.map
