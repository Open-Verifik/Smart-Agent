import {
  chunkLayoutSheetItems,
  collectLayoutSheetItems,
  displayParamLabel,
  formatReportCellValue,
  humanizeParamKey,
  isAutoOmittedParamKey,
  resolveReportBlocksSection,
  tableColumnPath,
  tableDataName,
  valueAtDataPath
} from "./chunk-CFJ43S7U.js";
import {
  categoryShare,
  extractReportThemeConfig,
  fontStack,
  formatDeduction,
  formatScaleMax,
  formatScore,
  formatWeight,
  normalizeReportThemeId,
  normalizeReportThemeLocale,
  radarLabelPoint,
  radarPoint,
  radarPolygon,
  readThemeBlockConfig,
  templateLayerZ,
  themeBlockKindFromType
} from "./chunk-WMACEXRK.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService,
  toSignal
} from "./chunk-6OLU52GS.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  DomSanitizer,
  ElementRef,
  EventEmitter,
  NgClass,
  NgStyle,
  NgTemplateOutlet,
  Output,
  ViewChild,
  ViewChildren,
  computed,
  effect,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/report-autolink.util.ts
var REPORT_LINK_COLOR = "#2563eb";
var HTML_ESCAPE = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
var FILE_TLDS = /* @__PURE__ */ new Set([
  "txt",
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "svg",
  "pdf",
  "csv",
  "json",
  "xml",
  "zip",
  "mp4",
  "html",
  "htm",
  "js",
  "css",
  "ts",
  "map"
]);
var EMAIL_RE = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+/;
var URL_RE = /https?:\/\/[^\s<>"'()]+|www\.[^\s<>"'()]+|(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(?:\/[^\s<>"'()]*)?/;
var TOKEN_RE = new RegExp(`(?:${EMAIL_RE.source})|(?:${URL_RE.source})`, "gi");
var escapeReportHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => HTML_ESCAPE[character] ?? character);
var splitTrailingPunct = (raw) => {
  const match = raw.match(/^(.*?)([.,;:!?]+)$/);
  if (!match || !match[1])
    return { core: raw, tail: "" };
  return { core: match[1], tail: match[2] };
};
var hrefForAutolink = (raw) => {
  const value = raw.trim();
  if (!value)
    return null;
  const lower = value.toLowerCase();
  if (lower.startsWith("javascript:") || lower.startsWith("data:"))
    return null;
  if (value.includes("@") && !/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) {
    return `mailto:${value}`;
  }
  if (/^https?:\/\//i.test(value))
    return value;
  if (/^www\./i.test(value))
    return `https://${value}`;
  const host = value.split(/[/?#]/)[0] ?? value;
  const tld = host.split(".").pop()?.toLowerCase() ?? "";
  if (FILE_TLDS.has(tld))
    return null;
  if (/^\d+(?:\.\d+)+$/.test(host))
    return null;
  return `https://${value}`;
};
var linkPaint = (color) => {
  const value = String(color ?? "").trim();
  return /^#[0-9a-f]{3,8}$/i.test(value) ? value : REPORT_LINK_COLOR;
};
var wrapLink = (label, href, color) => `<a class="report-autolink" href="${escapeReportHtml(href)}" target="_blank" rel="noopener noreferrer" style="color:${linkPaint(color)}!important;text-decoration:none!important;text-decoration-line:none!important;text-decoration-color:transparent!important">${escapeReportHtml(label)}</a>`;
var autolinkHtml = (text, linkColor) => {
  const source = String(text ?? "");
  if (!source)
    return "";
  TOKEN_RE.lastIndex = 0;
  let out = "";
  let last = 0;
  let match;
  while (match = TOKEN_RE.exec(source)) {
    const raw = match[0];
    const start = match.index;
    const { core, tail } = splitTrailingPunct(raw);
    out += escapeReportHtml(source.slice(last, start));
    const href = hrefForAutolink(core);
    out += href ? `${wrapLink(core, href, linkColor)}${escapeReportHtml(tail)}` : escapeReportHtml(raw);
    last = start + raw.length;
  }
  out += escapeReportHtml(source.slice(last));
  return out.replace(/\r\n|\n|\r|\u2028|\u2029/g, "<br>");
};

// src/app/modules/smart-batch/report-paste-table.util.ts
var TABLE_MARK = /<\s*table\b/i;
var ALLOWED_TAGS = /* @__PURE__ */ new Set([
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "colgroup",
  "col",
  "caption",
  "p",
  "br",
  "div",
  "span",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "s",
  "sub",
  "sup",
  "ul",
  "ol",
  "li",
  "a"
]);
var ALLOWED_ATTRS = {
  table: /* @__PURE__ */ new Set(["border", "cellpadding", "cellspacing", "align", "style"]),
  thead: /* @__PURE__ */ new Set(["style", "align"]),
  tbody: /* @__PURE__ */ new Set(["style", "align"]),
  tfoot: /* @__PURE__ */ new Set(["style", "align"]),
  tr: /* @__PURE__ */ new Set(["style", "align", "valign", "bgcolor"]),
  th: /* @__PURE__ */ new Set(["colspan", "rowspan", "align", "valign", "bgcolor", "style", "scope"]),
  td: /* @__PURE__ */ new Set(["colspan", "rowspan", "align", "valign", "bgcolor", "style"]),
  col: /* @__PURE__ */ new Set(["span", "style"]),
  colgroup: /* @__PURE__ */ new Set(["span", "style"]),
  caption: /* @__PURE__ */ new Set(["style", "align"]),
  p: /* @__PURE__ */ new Set(["align", "style"]),
  div: /* @__PURE__ */ new Set(["align", "style"]),
  span: /* @__PURE__ */ new Set(["style"]),
  a: /* @__PURE__ */ new Set(["href", "target", "rel", "style"]),
  ol: /* @__PURE__ */ new Set(["style"]),
  ul: /* @__PURE__ */ new Set(["style"]),
  li: /* @__PURE__ */ new Set(["style"])
};
var STYLE_KEYS = /* @__PURE__ */ new Set([
  "color",
  "background",
  "background-color",
  "text-align",
  "vertical-align",
  "font-weight",
  "font-style",
  "text-decoration",
  "border",
  "border-color",
  "border-width",
  "border-style",
  "border-collapse",
  "padding",
  "padding-left",
  "padding-right",
  "padding-top",
  "padding-bottom",
  "white-space",
  "word-break",
  "overflow-wrap"
]);
var TABLE_CHROME_STYLE_KEYS = /* @__PURE__ */ new Set([
  "color",
  "background",
  "background-color",
  "border",
  "border-color",
  "border-width",
  "border-style",
  "border-collapse"
]);
var TABLE_CHROME_TAGS = /* @__PURE__ */ new Set(["table", "thead", "tbody", "tfoot", "tr", "th", "td", "col", "colgroup"]);
var SAFE_HREF = /^(https?:|mailto:)/i;
var UNSAFE_CSS = /expression|javascript:|url\s*\(|@import|behavior/i;
var SPAN_INT = /^[1-9]\d{0,2}$/;
var hasPastedTable = (value) => TABLE_MARK.test(String(value ?? ""));
var pasteTablesFromClipboard = (html, plain) => {
  const fromHtml = extractAndSanitizeClipboardHtml(html || "");
  if (fromHtml && hasPastedTable(fromHtml))
    return fromHtml;
  return plainGridToTable(plain || "") || markdownTableToHtml(plain || "");
};
var insertHtmlAtPlainSelection = (source, start, end, fragment) => {
  const from = Math.max(0, Math.min(start, source.length));
  const to = Math.max(from, Math.min(end, source.length));
  const before = source.slice(0, from);
  const after = source.slice(to);
  if (hasPastedTable(source))
    return `${before}${fragment}${after}`;
  return `${plainToHtml(before)}${fragment}${plainToHtml(after)}`;
};
var sanitizePastedHtml = (html) => {
  if (typeof DOMParser === "undefined")
    return stripUnsafeTags(html);
  const parsed = new DOMParser().parseFromString(wrapFragment(html), "text/html");
  stripDanger(parsed);
  const host = document.createElement("div");
  for (const child of Array.from(parsed.body.childNodes)) {
    const clean = sanitizeNode(child, false);
    if (clean)
      host.appendChild(clean);
  }
  return host.innerHTML.trim();
};
var extractAndSanitizeClipboardHtml = (html) => {
  if (!html.trim() || typeof DOMParser === "undefined")
    return "";
  const parsed = new DOMParser().parseFromString(html, "text/html");
  stripDanger(parsed);
  const host = document.createElement("div");
  const root = parsed.body || parsed.documentElement;
  for (const child of Array.from(root.childNodes)) {
    const clean = sanitizeNode(child, false);
    if (clean)
      host.appendChild(clean);
  }
  return host.innerHTML.trim();
};
var plainGridToTable = (plain) => {
  const lines = splitNonEmptyLines(plain);
  if (lines.length < 2)
    return null;
  const tabbed = lines.filter((line) => line.includes("	"));
  if (tabbed.length < 2 || tabbed.length < lines.length * 0.5)
    return null;
  const rows = lines.map((line) => line.split("	"));
  return rowsToTable(rows, true);
};
var markdownTableToHtml = (plain) => {
  const lines = splitNonEmptyLines(plain);
  if (lines.length < 2 || !lines[0].includes("|"))
    return null;
  if (!/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[1]))
    return null;
  const rows = lines.filter((_, index) => index !== 1).map((line) => line.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map((cell) => cell.trim()));
  if (rows.some((row) => row.length < 2))
    return null;
  return rowsToTable(rows, true);
};
var wrapFragment = (html) => /<html[\s>]/i.test(html) ? html : `<!DOCTYPE html><html><body>${html}</body></html>`;
var splitNonEmptyLines = (plain) => String(plain ?? "").replace(/\r\n/g, "\n").split("\n").map((line) => line.replace(/\s+$/, "")).filter((line, index, all) => line.length > 0 || index > 0 && index < all.length - 1);
var rowsToTable = (rows, header) => {
  if (!rows.length)
    return "";
  const width = Math.max(...rows.map((row) => row.length));
  const pad = (row) => Array.from({ length: width }, (_, i) => row[i] ?? "");
  const head = header ? pad(rows[0]) : null;
  const body = (head ? rows.slice(1) : rows).map(pad);
  const headHtml = head ? `<thead><tr>${head.map((cell) => `<th>${escapeReportHtml(cell)}</th>`).join("")}</tr></thead>` : "";
  const bodyHtml = `<tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${escapeReportHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>`;
  return `<table class="report-rich-table">${headHtml}${bodyHtml}</table>`;
};
var plainToHtml = (text) => {
  if (!text)
    return "";
  return escapeReportHtml(text).replace(/\r\n/g, "\n").replace(/\n/g, "<br>");
};
var stripDanger = (doc) => {
  doc.querySelectorAll("script,style,link,meta,iframe,object,embed,form,input,button,textarea,svg").forEach((node) => node.remove());
};
var sanitizeNode = (node, inTable) => {
  if (node.nodeType === Node.TEXT_NODE)
    return document.createTextNode(node.textContent || "");
  if (node.nodeType !== Node.ELEMENT_NODE)
    return null;
  const el = node;
  const tag = el.tagName.toLowerCase();
  if (tag === "script" || tag === "style" || tag === "iframe")
    return null;
  const nestedTable = inTable || tag === "table";
  if (!ALLOWED_TAGS.has(tag)) {
    const frag = document.createDocumentFragment();
    for (const child of Array.from(el.childNodes)) {
      const clean = sanitizeNode(child, nestedTable);
      if (clean)
        frag.appendChild(clean);
    }
    return frag.childNodes.length ? frag : null;
  }
  const out = document.createElement(tag);
  copyAttrs(el, out, tag, nestedTable);
  for (const child of Array.from(el.childNodes)) {
    const clean = sanitizeNode(child, nestedTable);
    if (clean)
      out.appendChild(clean);
  }
  if (tag === "table")
    out.classList.add("report-rich-table");
  if (tag === "a") {
    const href = out.getAttribute("href") || "";
    if (!SAFE_HREF.test(href))
      out.removeAttribute("href");
    out.setAttribute("rel", "noopener noreferrer");
    if (out.getAttribute("target") === "_blank" || out.getAttribute("href"))
      out.setAttribute("target", "_blank");
  }
  return out;
};
var copyAttrs = (from, to, tag, inTable) => {
  const allowed = ALLOWED_ATTRS[tag];
  if (!allowed)
    return;
  const dropPaint = inTable || TABLE_CHROME_TAGS.has(tag);
  for (const attr of Array.from(from.attributes)) {
    const name = attr.name.toLowerCase();
    if (name.startsWith("on") || name === "srcdoc")
      continue;
    if (!allowed.has(name))
      continue;
    const value = attr.value.trim();
    if (name === "style") {
      const css = filterCss(value, dropPaint);
      if (css)
        to.setAttribute("style", css);
      continue;
    }
    if ((name === "colspan" || name === "rowspan" || name === "span") && !SPAN_INT.test(value))
      continue;
    if (name === "href" && !SAFE_HREF.test(value))
      continue;
    if (name === "bgcolor" || name === "color")
      continue;
    to.setAttribute(name, value);
  }
};
var filterCss = (raw, dropPaint = false) => raw.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
  const idx = part.indexOf(":");
  if (idx <= 0)
    return "";
  const key = part.slice(0, idx).trim().toLowerCase();
  const value = part.slice(idx + 1).trim();
  if (!STYLE_KEYS.has(key) || UNSAFE_CSS.test(value))
    return "";
  if (dropPaint && TABLE_CHROME_STYLE_KEYS.has(key))
    return "";
  return `${key}:${value}`;
}).filter(Boolean).join(";");
var stripUnsafeTags = (html) => html.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "").replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
var REPORT_TABLE_CHROME = {
  borderColor: "#d6d3d1",
  borderWidth: 1,
  headerBackground: "#f5f5f4",
  headerColor: "#1c1917",
  cellBackground: "#ffffff",
  cellColor: "#1c1917"
};
var paint = (value, fallback) => {
  const next = String(value ?? "").trim();
  return /^#([0-9a-f]{3,8})$/i.test(next) ? next : fallback;
};
var resolveTableChrome = (style) => {
  const width = Number(style?.tableBorderWidth);
  return {
    borderColor: paint(style?.tableBorderColor, REPORT_TABLE_CHROME.borderColor),
    borderWidth: Number.isFinite(width) ? Math.max(0, Math.min(8, Math.round(width))) : REPORT_TABLE_CHROME.borderWidth,
    headerBackground: paint(style?.tableHeaderBackground, REPORT_TABLE_CHROME.headerBackground),
    headerColor: paint(style?.tableHeaderColor, REPORT_TABLE_CHROME.headerColor),
    cellBackground: paint(style?.tableCellBackground, REPORT_TABLE_CHROME.cellBackground),
    cellColor: paint(style?.tableCellColor, REPORT_TABLE_CHROME.cellColor)
  };
};
var withTableChromeDefaults = (style) => {
  const chrome = resolveTableChrome(style);
  return __spreadProps(__spreadValues({}, style ?? {}), {
    tableBorderColor: style?.tableBorderColor || chrome.borderColor,
    tableBorderWidth: style?.tableBorderWidth ?? chrome.borderWidth,
    tableHeaderBackground: style?.tableHeaderBackground || chrome.headerBackground,
    tableHeaderColor: style?.tableHeaderColor || chrome.headerColor,
    tableCellBackground: style?.tableCellBackground || chrome.cellBackground,
    tableCellColor: style?.tableCellColor || chrome.cellColor
  });
};

// src/app/modules/smart-batch/report-date-stamp.util.ts
var REPORT_DATE_STAMP_PATHS = {
  consultedAt: "consultedAt",
  generatedAt: "generatedAt"
};
var STAMP_PATHS = /* @__PURE__ */ new Set(["consultedAt", "generatedAt", "meta.consultedAt", "meta.generatedAt"]);
var formatReportStamp = (value, locale = "es") => {
  const date = value instanceof Date ? value : value == null || value === "" ? null : new Date(typeof value === "number" || typeof value === "string" ? value : String(value));
  if (!date || Number.isNaN(date.getTime()))
    return "";
  try {
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
};
var consultedRaw = (data) => data?.["consultedAt"] ?? data?.["processedAt"] ?? data?.["startedAt"] ?? data?.["createdAt"] ?? (data?.["meta"] && typeof data.meta === "object" ? data.meta["consultedAt"] : void 0);
var generatedRaw = (data) => data?.["generatedAt"] ?? data?.["generated_at"] ?? (data?.["meta"] && typeof data.meta === "object" ? data.meta["generatedAt"] : void 0);
var reportDateStampForPath = (path, data, locale = "es") => {
  const key = String(path || "").trim();
  if (!STAMP_PATHS.has(key))
    return null;
  if (key === "generatedAt" || key === "meta.generatedAt") {
    return formatReportStamp(generatedRaw(data) || /* @__PURE__ */ new Date(), locale);
  }
  return formatReportStamp(consultedRaw(data) || /* @__PURE__ */ new Date(), locale);
};
var substituteReportPlaceholders = (text, data, locale = "es") => {
  if (!text || !text.includes("{"))
    return text;
  return text.replace(/\{([^}]+)\}/g, (match, rawPath) => {
    const path = rawPath.trim();
    const stamp = reportDateStampForPath(path, data, locale);
    if (stamp)
      return stamp;
    const value = valueAtDataPath(data, path);
    if (value == null || value === "")
      return match;
    return String(value);
  });
};

// src/app/modules/smart-batch/report-jump.util.ts
var LAYOUT_JUMP_URL_VALUE = "__url__";
var reportJumpAnchorId = (sectionId) => {
  const safe = String(sectionId || "").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  return `rpt-${safe || "block"}`;
};
var reportJumpHref = (sectionId) => {
  if (!sectionId)
    return null;
  return `#${reportJumpAnchorId(sectionId)}`;
};
var sanitizeReportLinkUrl = (raw) => {
  const href = hrefForAutolink(String(raw ?? ""));
  if (!href)
    return null;
  if (/^(https?:|mailto:)/i.test(href))
    return href;
  return null;
};
var isExternalReportHref = (href) => Boolean(href) && !String(href).startsWith("#");
var reportClickHref = (item) => {
  const external = sanitizeReportLinkUrl(item?.linkUrl);
  if (external)
    return external;
  return reportJumpHref(item?.linkToSectionId);
};

// src/app/modules/smart-batch/header-logos.util.ts
var HEADER_LOGO_INSET = 32;
var HEADER_LOGO_BAND_TOP = 16;
var HEADER_LOGO_GAP = 8;
var HEADER_LOGO_DEFAULT_WIDTH = 140;
var HEADER_LOGO_DEFAULT_HEIGHT = 44;
var HEADER_LOGO_MIN_WIDTH = 48;
var HEADER_LOGO_MAX_WIDTH = 280;
var HEADER_LOGO_MIN_HEIGHT = 24;
var HEADER_LOGO_MAX_HEIGHT = 88;
var HEADER_LOGO_BAND_HEIGHT = HEADER_LOGO_DEFAULT_HEIGHT + 16;
var alignOf = (align) => align === "center" || align === "right" ? align : "left";
function companyLogoBand(logo) {
  return logo?.band === "footer" ? "footer" : "header";
}
function fitHeaderLogoSize(width, height, targetHeight) {
  const baseW = Math.max(1, Number(width) || HEADER_LOGO_DEFAULT_WIDTH);
  const baseH = Math.max(1, Number(height) || HEADER_LOGO_DEFAULT_HEIGHT);
  const ratio = baseW / baseH;
  let nextHeight = targetHeight == null ? baseH : Number(targetHeight);
  if (!Number.isFinite(nextHeight))
    nextHeight = baseH;
  nextHeight = Math.min(HEADER_LOGO_MAX_HEIGHT, Math.max(HEADER_LOGO_MIN_HEIGHT, nextHeight));
  let nextWidth = nextHeight * ratio;
  if (nextWidth > HEADER_LOGO_MAX_WIDTH) {
    nextWidth = HEADER_LOGO_MAX_WIDTH;
    nextHeight = Math.max(HEADER_LOGO_MIN_HEIGHT, nextWidth / ratio);
  } else if (nextWidth < HEADER_LOGO_MIN_WIDTH) {
    nextWidth = HEADER_LOGO_MIN_WIDTH;
    nextHeight = Math.min(HEADER_LOGO_MAX_HEIGHT, nextWidth / ratio);
  }
  return {
    width: Math.round(nextWidth),
    height: Math.round(Math.min(HEADER_LOGO_MAX_HEIGHT, nextHeight))
  };
}
function headerLogoBandHeight(logos) {
  let tallest = HEADER_LOGO_DEFAULT_HEIGHT;
  for (const logo of logos) {
    if (!logo?.src)
      continue;
    tallest = Math.max(tallest, fitHeaderLogoSize(logo.width, logo.height).height);
  }
  return tallest + 16;
}
function placeHeaderLogos(logos, pageWidth, band = "header") {
  const width = Number(pageWidth);
  if (!Number.isFinite(width) || width <= HEADER_LOGO_INSET * 2)
    return [];
  const usable = width - HEADER_LOGO_INSET * 2;
  const groups = { left: [], center: [], right: [] };
  for (const logo of logos) {
    if (!logo?.src || companyLogoBand(logo) !== band)
      continue;
    groups[alignOf(logo.align)].push(logo);
  }
  const placed = [];
  const bandHeight = headerLogoBandHeight(logos.filter((logo) => companyLogoBand(logo) === band));
  for (const align of ["left", "center", "right"]) {
    const group = groups[align];
    if (!group.length)
      continue;
    const fitted = group.map((logo) => __spreadValues(__spreadValues({}, logo), fitHeaderLogoSize(logo.width, logo.height)));
    const natural = fitted.reduce((sum, logo) => sum + logo.width, 0) + HEADER_LOGO_GAP * (fitted.length - 1);
    const scale = natural > usable ? usable / natural : 1;
    const widths = fitted.map((logo) => logo.width * scale);
    const heights = fitted.map((logo) => logo.height * scale);
    const total = widths.reduce((sum, item) => sum + item, 0) + HEADER_LOGO_GAP * (fitted.length - 1);
    let x = HEADER_LOGO_INSET;
    if (align === "right")
      x = width - HEADER_LOGO_INSET - total;
    if (align === "center")
      x = HEADER_LOGO_INSET + (usable - total) / 2;
    fitted.forEach((logo, index) => {
      const height = heights[index];
      placed.push(__spreadProps(__spreadValues({}, logo), {
        align,
        width: widths[index],
        height,
        x,
        y: HEADER_LOGO_BAND_TOP + Math.max(0, (bandHeight - height) / 2)
      }));
      x += widths[index] + HEADER_LOGO_GAP;
    });
  }
  return placed;
}
function placeCompanyLogos(logos, pageWidth, pageHeight) {
  const header = placeHeaderLogos(logos, pageWidth, "header");
  const footerSource = logos.filter((logo) => companyLogoBand(logo) === "footer");
  const footerBand = headerLogoBandHeight(footerSource);
  const footer = placeHeaderLogos(logos, pageWidth, "footer").map((logo) => __spreadProps(__spreadValues({}, logo), {
    y: pageHeight - HEADER_LOGO_BAND_TOP - footerBand + (logo.y - HEADER_LOGO_BAND_TOP)
  }));
  return [...header, ...footer];
}
function headerLogoAlignAt(centerX, pageWidth) {
  if (centerX < pageWidth / 3)
    return "left";
  if (centerX > pageWidth * 2 / 3)
    return "right";
  return "center";
}

// src/app/modules/smart-batch/report-row-line.util.ts
var ROW_LINE_WIDTH_MIN = 1;
var ROW_LINE_WIDTH_MAX = 12;
var ROW_LINE_WIDTH_DEFAULT = 3;
var ROW_LINE_MARK_MIN = 2;
var ROW_LINE_MARK_MAX = 32;
function clampRowLineWidth(value, fallback = ROW_LINE_WIDTH_DEFAULT) {
  const n = Number(value);
  if (!Number.isFinite(n))
    return fallback;
  return Math.max(ROW_LINE_WIDTH_MIN, Math.min(ROW_LINE_WIDTH_MAX, Math.round(n)));
}
function defaultRowLineMark(style) {
  return style === "dotted" ? 2 : 8;
}
function clampRowLineMark(value, style, fallback) {
  const n = Number(value);
  const base = fallback ?? defaultRowLineMark(style);
  if (!Number.isFinite(n))
    return base;
  return Math.max(ROW_LINE_MARK_MIN, Math.min(ROW_LINE_MARK_MAX, Math.round(n)));
}
function rowLinePaint(style, color, width, mark) {
  const thickness = clampRowLineWidth(width);
  const size = `100% ${thickness}px`;
  if (style === "dotted") {
    const on = clampRowLineMark(mark, "dotted");
    const gap = on * 2;
    return {
      image: `repeating-linear-gradient(to right, ${color} 0 ${on}px, transparent ${on}px ${on + gap}px)`,
      size
    };
  }
  if (style === "dashed") {
    const on = clampRowLineMark(mark, "dashed");
    const gap = Math.max(4, Math.round(on * 0.75));
    return {
      image: `repeating-linear-gradient(to right, ${color} 0 ${on}px, transparent ${on}px ${on + gap}px)`,
      size
    };
  }
  return { image: `linear-gradient(${color}, ${color})`, size };
}

// src/app/modules/smart-batch/report-fonts.util.ts
var REPORT_FONT_STACKS = [
  { value: "Inter, system-ui, sans-serif", labelKey: "smartReport.fontSans" },
  { value: 'Georgia, "Times New Roman", serif', labelKey: "smartReport.fontSerif" },
  { value: '"Times New Roman", Times, serif', labelKey: "smartReport.fontTimes" },
  { value: "Arial, Helvetica, sans-serif", labelKey: "smartReport.fontArial" },
  { value: "Verdana, Geneva, sans-serif", labelKey: "smartReport.fontVerdana" },
  { value: '"Courier New", Courier, monospace', labelKey: "smartReport.fontMono" }
];
var REPORT_TEXT_ALIGNS = ["left", "center", "right", "justify"];
var REPORT_FONT_WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800, 900];
var MAX_CUSTOM_FONTS = 6;
var MAX_FONT_FILE_BYTES = 1e6;
var FONT_FILE_ACCEPT = ".woff2,.woff,.ttf,.otf";
var FAMILY_PATTERN = /^[\p{L}\p{N} _-]{1,60}$/u;
var HTTPS_URL_PATTERN = /^https:\/\/[^\s"'()<>\\]+$/;
var DATA_FONT_PATTERN = /^data:(?:font\/[a-z0-9.+-]+|application\/(?:font-woff2?|x-font-[a-z0-9]+|octet-stream|vnd\.ms-fontobject));base64,[A-Za-z0-9+/=]+$/;
var FONT_FILE_PATTERN = /\.(woff2?|ttf|otf)(?:[?#]|$)/i;
var isValidFontFamily = (family) => FAMILY_PATTERN.test(family.trim());
var isValidFontUrl = (url) => HTTPS_URL_PATTERN.test(url) || DATA_FONT_PATTERN.test(url);
var googleFontUrl = (family) => `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family.trim()).replace(/%20/g, "+")}:ital,wght@0,400;0,700;1,400;1,700&display=swap`;
var googleFontWeightUrl = (family, weights) => {
  const encoded = encodeURIComponent(family.trim()).replace(/%20/g, "+");
  const list = uniqueFontWeights(weights);
  return `https://fonts.googleapis.com/css2?family=${encoded}:wght@${list.join(";")}&display=swap`;
};
var BUILTIN_FONT_WEIGHTS = {
  // Segoe UI / system-ui: light, regular, semibold, bold. Named web fonts only ship regular and bold.
  "Inter, system-ui, sans-serif": [300, 400, 600, 700],
  'Georgia, "Times New Roman", serif': [400, 700],
  '"Times New Roman", Times, serif': [400, 700],
  "Arial, Helvetica, sans-serif": [400, 700],
  "Verdana, Geneva, sans-serif": [400, 700],
  '"Courier New", Courier, monospace': [400, 700]
};
var fontWeightCatalog = signal({});
var isFontWeightStep = (value) => typeof value === "number" && REPORT_FONT_WEIGHTS.includes(value);
var isReportFontWeight = (value) => value === "normal" || value === "bold" || isFontWeightStep(value);
var fontWeightStep = (weight) => {
  if (weight === "bold")
    return 700;
  if (weight === "normal")
    return 400;
  const n = Number(weight);
  return isFontWeightStep(n) ? n : 400;
};
var storedFontWeight = (step) => {
  if (step === 400)
    return "normal";
  if (step === 700)
    return "bold";
  return isFontWeightStep(step) ? step : 400;
};
var nearestFontWeight = (weights, target) => {
  const list = uniqueFontWeights(weights);
  return list.reduce((best, step) => Math.abs(step - target) < Math.abs(best - target) ? step : best);
};
var regularFontWeight = (weights) => {
  const list = uniqueFontWeights(weights);
  if (list.includes(400))
    return 400;
  const light = list.filter((step) => step < 600);
  return light.length ? light[light.length - 1] : list[0];
};
var boldFontWeight = (weights) => {
  const list = uniqueFontWeights(weights);
  if (list.includes(700))
    return 700;
  const heavy = list.filter((step) => step >= 600);
  return heavy.length ? heavy[heavy.length - 1] : list[list.length - 1];
};
var familyFromStack = (stack) => {
  const quoted = /^"([^"]+)"/.exec(stack.trim());
  if (quoted)
    return quoted[1];
  return stack.split(",")[0]?.replace(/["']/g, "").trim() || stack;
};
var availableFontWeights = (stack, fonts = []) => {
  const builtin = BUILTIN_FONT_WEIGHTS[stack];
  if (builtin)
    return [...builtin];
  const family = familyFromStack(stack).toLowerCase();
  const custom = fonts.find((font) => font.family.toLowerCase() === family);
  if (custom?.weights?.length)
    return uniqueFontWeights(custom.weights);
  const cached = fontWeightCatalog()[family];
  if (cached?.length)
    return [...cached];
  return [400, 700];
};
var weightFromFontName = (name) => {
  const base = name.replace(/\.[a-z0-9]+$/i, "");
  const rules = [
    [/extra[-_ ]?light|ultra[-_ ]?light/i, 200],
    [/semi[-_ ]?bold|demi[-_ ]?bold/i, 600],
    [/extra[-_ ]?bold|ultra[-_ ]?bold/i, 800],
    [/thin|hairline/i, 100],
    [/light/i, 300],
    [/medium/i, 500],
    [/black|heavy/i, 900],
    [/bold/i, 700],
    [/regular|normal|book|roman/i, 400]
  ];
  for (const [pattern, weight] of rules) {
    if (pattern.test(base))
      return weight;
  }
  return 400;
};
var fontNeedsWeightProbe = (font) => !font.weights?.length && (font.source === "google" || font.source === "url" && !FONT_FILE_PATTERN.test(font.url));
var discoverGoogleFontWeights = (family) => __async(null, null, function* () {
  const found = [];
  yield Promise.all(REPORT_FONT_WEIGHTS.map((weight) => __async(null, null, function* () {
    try {
      const response = yield fetch(googleFontWeightUrl(family, [weight]));
      if (response.ok)
        found.push(weight);
    } catch {
    }
  })));
  found.sort((left, right) => left - right);
  return found.length ? found : [400, 700];
});
var discoverStylesheetWeights = (url) => __async(null, null, function* () {
  try {
    const response = yield fetch(url);
    if (!response.ok)
      return [400, 700];
    const css = yield response.text();
    const found = /* @__PURE__ */ new Set();
    for (const match of css.matchAll(/font-weight:\s*(\d+)(?:\s+(\d+))?/g)) {
      const start = Number(match[1]);
      const end = match[2] ? Number(match[2]) : start;
      for (const step of REPORT_FONT_WEIGHTS) {
        if (step >= Math.min(start, end) && step <= Math.max(start, end))
          found.add(step);
      }
    }
    const list = [...found].sort((left, right) => left - right);
    return list.length ? list : [400, 700];
  } catch {
    return [400, 700];
  }
});
var uniqueFontWeights = (weights) => {
  const found = weights.filter(isFontWeightStep);
  const list = found.length ? found : [400, 700];
  return [...new Set(list)].sort((left, right) => left - right);
};
var customFontStack = (family) => `"${family}", system-ui, sans-serif`;
var familyFromFontUrl = (url) => {
  const match = /[?&]family=([^:&]+)/.exec(url);
  if (match)
    return decodeURIComponent(match[1].replace(/\+/g, " ")).trim();
  const file = url.split(/[?#]/)[0].split("/").pop() ?? "";
  return familyFromFileName(file);
};
var familyFromFileName = (name) => name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_](regular|bold|italic|light|medium|semibold|black|thin|variable.*|vf)$/i, "").replace(/[^\p{L}\p{N} _-]/gu, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim().slice(0, 60);
var readFontFile = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const ext = (file.name.split(".").pop() ?? "").toLowerCase();
    const mime = ext === "woff2" ? "font/woff2" : ext === "woff" ? "font/woff" : ext === "otf" ? "font/otf" : "font/ttf";
    const base64 = String(reader.result ?? "").split(",")[1] ?? "";
    resolve(`data:${mime};base64,${base64}`);
  };
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});
var sanitizeCustomFonts = (fonts) => {
  if (!Array.isArray(fonts))
    return [];
  const seen = /* @__PURE__ */ new Set();
  const clean = [];
  for (const raw of fonts) {
    const family = typeof raw?.family === "string" ? raw.family.trim() : "";
    if (!isValidFontFamily(family) || seen.has(family.toLowerCase()))
      continue;
    const source = raw.source === "google" || raw.source === "file" ? raw.source : "url";
    const url = source === "google" ? googleFontUrl(family) : String(raw.url ?? "");
    if (!isValidFontUrl(url))
      continue;
    seen.add(family.toLowerCase());
    const weights = uniqueFontWeights(Array.isArray(raw.weights) ? raw.weights.map((step) => Number(step)) : []);
    const declared = Array.isArray(raw.weights) && weights.length ? weights : void 0;
    clean.push(__spreadValues({ family, source, url }, declared ? { weights: declared } : {}));
    if (clean.length >= MAX_CUSTOM_FONTS)
      break;
  }
  return clean;
};
var isStylesheetFont = (font) => font.source === "google" || font.source === "url" && !FONT_FILE_PATTERN.test(font.url);
var fontFaceRule = (font) => {
  const weight = font.weights?.[0] ?? 400;
  return `@font-face{font-family:"${font.family}";src:url("${font.url}");font-weight:${weight};font-style:normal;font-display:block}`;
};
var stylesheetHrefs = (font, catalog) => {
  const hrefs = [font.url];
  if (font.source !== "google")
    return hrefs;
  const weights = font.weights?.length ? font.weights : catalog[font.family.toLowerCase()];
  if (weights?.some((step) => step !== 400 && step !== 700))
    hrefs.push(googleFontWeightUrl(font.family, weights));
  return hrefs;
};
var fontHeadMarkup = (fonts) => {
  const clean = sanitizeCustomFonts(fonts);
  if (!clean.length)
    return "";
  const catalog = fontWeightCatalog();
  const links = clean.filter(isStylesheetFont).flatMap((font) => stylesheetHrefs(font, catalog).map((href) => `<link rel="stylesheet" href="${href.replace(/&/g, "&amp;")}" />`)).join("");
  const faces = clean.filter((font) => !isStylesheetFont(font)).map(fontFaceRule).join("");
  return links + (faces ? `<style data-report-fonts>${faces}</style>` : "");
};
var registerReportFonts = (fonts) => {
  if (typeof document === "undefined")
    return;
  const catalog = fontWeightCatalog();
  for (const font of sanitizeCustomFonts(fonts)) {
    if (isStylesheetFont(font)) {
      for (const href of stylesheetHrefs(font, catalog)) {
        const key2 = `${font.family}|${href.length}|${href.slice(-48)}`;
        if (document.head.querySelector(`[data-report-font="${CSS.escape(key2)}"]`))
          continue;
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.setAttribute("data-report-font", key2);
        document.head.appendChild(link);
      }
      continue;
    }
    const key = `${font.family}|${font.url.length}|${font.url.slice(-48)}|${font.weights?.[0] ?? 400}`;
    if (document.head.querySelector(`[data-report-font="${CSS.escape(key)}"]`))
      continue;
    const node = document.createElement("style");
    node.textContent = fontFaceRule(font);
    node.setAttribute("data-report-font", key);
    document.head.appendChild(node);
  }
};

// src/app/modules/smart-batch/report-text-case.util.ts
var REPORT_TEXT_CASES = ["none", "sentence", "title", "upper", "lower"];
var MINOR_WORDS = /* @__PURE__ */ new Set([
  "a",
  "al",
  "con",
  "de",
  "del",
  "e",
  "el",
  "en",
  "la",
  "las",
  "lo",
  "los",
  "o",
  "por",
  "para",
  "sin",
  "u",
  "un",
  "una",
  "y",
  "and",
  "at",
  "by",
  "for",
  "in",
  "of",
  "on",
  "or",
  "the",
  "to"
]);
var LOCALE = "es";
var isReportTextCase = (value) => typeof value === "string" && REPORT_TEXT_CASES.includes(value);
var capitalizeFirst = (word) => word.replace(new RegExp("\\p{L}", "u"), (letter) => letter.toLocaleUpperCase(LOCALE));
var applyTextCase = (text, mode) => {
  if (!text || !mode || mode === "none")
    return text;
  if (mode === "upper")
    return text.toLocaleUpperCase(LOCALE);
  if (mode === "lower")
    return text.toLocaleLowerCase(LOCALE);
  let sentenceStart = true;
  let firstWord = true;
  return text.replace(/\S+/g, (token) => {
    if (!new RegExp("\\p{L}", "u").test(token))
      return token;
    const atSentenceStart = sentenceStart;
    const isFirst = firstWord;
    sentenceStart = /[.!?]["')\]»]*$/.test(token);
    firstWord = false;
    if (/[\d@]/.test(token))
      return token;
    const lower = token.toLocaleLowerCase(LOCALE);
    if (mode === "sentence")
      return atSentenceStart ? capitalizeFirst(lower) : lower;
    const bare = lower.replace(/[^\p{L}]/gu, "");
    return !isFirst && !atSentenceStart && MINOR_WORDS.has(bare) ? lower : capitalizeFirst(lower);
  });
};

// src/app/modules/smart-batch/report-text-role.util.ts
var DEFAULT_FAMILY = REPORT_FONT_STACKS[0].value;
var nestedForRole = (style, role) => {
  if (!style)
    return void 0;
  if (role === "title")
    return style.titleStyle;
  if (role === "label")
    return style.labelStyle;
  return style.valueStyle;
};
var resolveTextRole = (section, role, primaryColor, key) => {
  const style = section.style;
  const keyed = key && role !== "title" ? section.keyOverrides?.[key] : void 0;
  const nested = __spreadValues(__spreadValues({}, nestedForRole(style, role)), role === "label" ? keyed?.labelStyle : role === "value" ? keyed?.valueStyle : void 0);
  const isHeader = section.type === "header";
  const defaultSize = role === "title" ? isHeader ? 22 : 13 : role === "label" ? 10 : 12;
  const defaultWeight = role === "title" || isHeader ? "bold" : "normal";
  const defaultAlign = isHeader && role === "title" ? "center" : "left";
  const defaultColor = role === "title" ? primaryColor : role === "label" ? "#6B7280" : "#111827";
  const fallbackColor = role === "title" ? style?.color : role === "label" ? style?.labelColor || style?.color : style?.valueColor || style?.color;
  const size = Number(nested?.fontSize ?? (role === "title" ? style?.fontSize : void 0));
  const align = nested?.textAlign ?? (role === "title" ? style?.textAlign : void 0);
  const rawWeight = nested?.fontWeight || (role === "title" ? style?.fontWeight : void 0) || defaultWeight;
  return {
    fontFamily: nested?.fontFamily || (role === "title" ? style?.fontFamily : void 0) || DEFAULT_FAMILY,
    fontSize: Number.isFinite(size) && size > 0 ? size : defaultSize,
    fontWeight: isReportFontWeight(rawWeight) ? rawWeight : defaultWeight,
    fontStyle: nested?.fontStyle || (role === "title" ? style?.fontStyle : void 0) || "normal",
    textDecoration: (nested?.textDecoration ?? (role === "title" ? style?.textDecoration : void 0)) === "underline" ? "underline" : "none",
    textAlign: align === "left" || align === "center" || align === "right" || align === "justify" ? align : defaultAlign,
    color: nested?.color || fallbackColor || defaultColor,
    linkColor: nested?.linkColor || (role === "title" ? style?.linkColor : void 0) || REPORT_LINK_COLOR,
    textCase: isReportTextCase(nested?.textCase) ? nested.textCase : "none"
  };
};
var roleStyle = (resolved) => __spreadValues({
  fontFamily: resolved.fontFamily,
  fontSize: resolved.fontSize,
  fontWeight: resolved.fontWeight,
  fontStyle: resolved.fontStyle,
  textDecoration: resolved.textDecoration,
  textAlign: resolved.textAlign,
  color: resolved.color,
  linkColor: resolved.linkColor
}, resolved.textCase !== "none" ? { textCase: resolved.textCase } : {});
var TITLE_MIRROR_TYPES = /* @__PURE__ */ new Set([
  "header",
  "text",
  "keyValueGrid",
  "card",
  "table",
  "dataTable",
  "badge",
  "repeater",
  "reportBlocks"
]);
var ROW_LINE_TYPES = /* @__PURE__ */ new Set([
  "keyValueGrid",
  "card",
  "table",
  "dataTable",
  "field"
]);
var NESTED_TABLE_HOSTS = /* @__PURE__ */ new Set(["keyValueGrid", "card", "table"]);
var DEFAULT_TABLE_FILL = "#fffbeb";
var mixWithBlack = (hex, colorShare) => {
  const raw = hex.trim().replace("#", "");
  const full = raw.length === 3 ? raw.split("").map((part) => part + part).join("") : raw;
  const parsed = /^[0-9a-fA-F]{6}$/.test(full) ? [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)] : [255, 251, 235];
  const channel = (value) => Math.max(0, Math.min(255, Math.round(value * colorShare))).toString(16).padStart(2, "0");
  return `#${channel(parsed[0])}${channel(parsed[1])}${channel(parsed[2])}`;
};
var stampNestedTables = (section, primaryColor, sampleRoot) => {
  const source = section.keyOverrides ?? {};
  const tableKeys = /* @__PURE__ */ new Set();
  if (NESTED_TABLE_HOSTS.has(section.type)) {
    const data = valueAtDataPath(sampleRoot, section.dataPath);
    for (const item of collectLayoutSheetItems(data, {
      hiddenKeys: section.hiddenKeys,
      keyOrder: section.keyOrder
    })) {
      if (item.kind === "table")
        tableKeys.add(item.key);
    }
  }
  const keys = /* @__PURE__ */ new Set([...Object.keys(source), ...tableKeys]);
  if (!keys.size)
    return section.keyOverrides;
  const next = {};
  for (const key of keys) {
    const current = source[key] ?? {};
    const override = __spreadValues({}, current);
    if (tableKeys.has(key)) {
      const fill = override.backgroundColor || DEFAULT_TABLE_FILL;
      const width = Number(override.borderWidth);
      const radius = Number(override.borderRadius);
      override.backgroundColor = fill;
      override.borderWidth = width > 0 ? Math.round(width) : 1;
      override.borderColor = override.borderColor || mixWithBlack(fill, 0.62);
      override.borderRadius = Number.isFinite(radius) && radius >= 0 ? radius : 8;
      override.showTableBadge = override.showTableBadge !== false;
    }
    next[key] = override;
  }
  return next;
};
var materializeSectionTypography = (section, primaryColor, sampleRoot) => {
  const title = resolveTextRole(section, "title", primaryColor);
  const label = resolveTextRole(section, "label", primaryColor);
  const value = resolveTextRole(section, "value", primaryColor);
  const style = __spreadProps(__spreadValues({}, section.style ?? {}), {
    titleStyle: roleStyle(title),
    labelStyle: roleStyle(label),
    valueStyle: roleStyle(value)
  });
  if (TITLE_MIRROR_TYPES.has(section.type)) {
    if (!style.fontFamily)
      style.fontFamily = title.fontFamily;
    if (!style.fontSize)
      style.fontSize = title.fontSize;
    if (!style.textAlign)
      style.textAlign = title.textAlign;
    if (!style.color)
      style.color = title.color;
    if (!style.fontStyle)
      style.fontStyle = title.fontStyle;
    if (style.textDecoration !== "underline")
      style.textDecoration = title.textDecoration;
    if (style.fontWeight !== "normal" && style.fontWeight !== "bold")
      style.fontWeight = title.fontWeight;
    style.labelColor = style.labelColor || label.color;
    style.valueColor = style.valueColor || value.color;
  }
  if (section.type === "field") {
    style.labelColor = style.labelColor || label.color;
    style.valueColor = style.valueColor || value.color;
    if (!style.fontFamily)
      style.fontFamily = label.fontFamily;
  }
  if (section.type === "header" || section.type === "text") {
    style.fontWeight = title.fontWeight;
    style.fontStyle = title.fontStyle;
    style.textDecoration = title.textDecoration;
    style.fontFamily = title.fontFamily;
    style.fontSize = title.fontSize;
    style.textAlign = title.textAlign;
    style.color = title.color;
  }
  if (section.type === "divider" && !style.color)
    style.color = "#E5E7EB";
  if (section.type === "spacer" && !style.padding)
    style.padding = "16";
  if (section.type === "shape" && !style.color && !style.backgroundColor)
    style.color = primaryColor;
  if ((section.type === "card" || section.type === "badge") && !style.variant)
    style.variant = "neutral";
  const next = __spreadValues(__spreadProps(__spreadValues({}, section), {
    style
  }), section.type === "shape" && !section.shape ? { shape: "rectangle" } : {});
  if (sampleRoot !== void 0) {
    const keyOverrides = stampNestedTables(section, primaryColor, sampleRoot);
    if (keyOverrides)
      next.keyOverrides = keyOverrides;
  } else if (section.keyOverrides) {
    const keyOverrides = stampNestedTables(section, primaryColor, void 0);
    if (keyOverrides)
      next.keyOverrides = keyOverrides;
  }
  if (ROW_LINE_TYPES.has(section.type)) {
    if (next.showRowLines == null)
      next.showRowLines = true;
    if (!next.rowLineStyle)
      next.rowLineStyle = "solid";
    if (!next.rowLineColor)
      next.rowLineColor = "#d6d3d1";
    if (next.rowLineWidth == null)
      next.rowLineWidth = 3;
    if ((next.rowLineStyle === "dotted" || next.rowLineStyle === "dashed") && next.rowLineMark == null) {
      next.rowLineMark = defaultRowLineMark(next.rowLineStyle);
    }
  }
  if (section.type === "keyValueGrid" && !next.columnsPerRow)
    next.columnsPerRow = 2;
  if (next.keyOverrides)
    next.keyOverrides = withoutFixedValues(next.keyOverrides);
  return next;
};
var withoutFixedValues = (overrides) => {
  const next = {};
  for (const [key, override] of Object.entries(overrides)) {
    if (!override || !("value" in override)) {
      next[key] = override;
      continue;
    }
    const _a = override, { value: _fixed } = _a, rest = __objRest(_a, ["value"]);
    if (Object.keys(rest).length)
      next[key] = rest;
  }
  return next;
};

// src/app/modules/smart-batch/report-icon.util.ts
var REPORT_ICON_SETS = [
  { id: "mat_solid", labelKey: "reportIcons.setMaterialSolid", url: "icons/material-solid.svg" },
  { id: "mat_outline", labelKey: "reportIcons.setMaterialOutline", url: "icons/material-outline.svg" },
  { id: "heroicons_outline", labelKey: "reportIcons.setHeroOutline", url: "icons/heroicons-outline.svg" },
  { id: "heroicons_solid", labelKey: "reportIcons.setHeroSolid", url: "icons/heroicons-solid.svg" },
  { id: "feather", labelKey: "reportIcons.setFeather", url: "icons/feather.svg" }
];
var ICONIFY_API = "https://api.iconify.design";
var REPORT_ICON_MAX_LENGTH = 6e4;
var SVG_NS = "http://www.w3.org/2000/svg";
var ALLOWED_SVG_TAGS = /* @__PURE__ */ new Set([
  "svg",
  "g",
  "path",
  "circle",
  "ellipse",
  "rect",
  "line",
  "polyline",
  "polygon",
  "defs",
  "clippath",
  "mask",
  "lineargradient",
  "radialgradient",
  "stop",
  "symbol",
  "use",
  "title",
  "desc",
  "style",
  "pattern",
  "filter",
  "fegaussianblur",
  "feoffset",
  "feblend",
  "fecolormatrix",
  "fecomposite",
  "feflood",
  "femerge",
  "femergenode",
  "fedropshadow",
  "text",
  "tspan"
]);
var ALLOWED_SVG_ATTRS = /* @__PURE__ */ new Set([
  "viewbox",
  "xmlns",
  "xmlns:xlink",
  "width",
  "height",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "dx",
  "dy",
  "d",
  "points",
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-opacity",
  "opacity",
  "transform",
  "preserveaspectratio",
  "clip-path",
  "clip-rule",
  "mask",
  "id",
  "class",
  "style",
  "offset",
  "stop-color",
  "stop-opacity",
  "gradientunits",
  "gradienttransform",
  "spreadmethod",
  "fx",
  "fy",
  "fr",
  "href",
  "xlink:href",
  "color",
  "vector-effect",
  "paint-order",
  "shape-rendering",
  "filter",
  "stddeviation",
  "in",
  "in2",
  "result",
  "mode",
  "operator",
  "type",
  "values",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-weight",
  "text-anchor",
  "dominant-baseline",
  "letter-spacing",
  "role",
  "aria-label",
  "aria-hidden",
  "focusable",
  "patternunits",
  "patterntransform",
  "maskunits",
  "clippathunits"
]);
var COLOR_PATTERN = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\)|[a-z]{3,20})$/i;
function safeIconColor(value, fallback = "#111827") {
  const color = String(value ?? "").trim();
  return COLOR_PATTERN.test(color) ? color : fallback;
}
var _isSafeHref = (value) => {
  const href = value.trim().toLowerCase();
  return /^#[a-z0-9_-]+$/i.test(href);
};
var _cleanStyleText = (value) => value.replace(/@import[^;]*;?/gi, "").replace(/expression\s*\(/gi, "").replace(/javascript\s*:/gi, "").replace(/vbscript\s*:/gi, "").replace(/url\(\s*(['"]?)(?!#)[^)]*\1\s*\)/gi, "none");
function sanitizeIconSvg(raw) {
  if (!raw || typeof DOMParser === "undefined")
    return null;
  const doc = new DOMParser().parseFromString(raw, "image/svg+xml");
  const root = doc.documentElement;
  if (!root || root.nodeName.toLowerCase() !== "svg" || doc.getElementsByTagName("parsererror").length) {
    return null;
  }
  const prefix = `i${Math.random().toString(36).slice(2, 8)}-`;
  const walk = (element) => {
    for (const child of Array.from(element.children)) {
      if (!ALLOWED_SVG_TAGS.has(child.nodeName.toLowerCase())) {
        child.remove();
        continue;
      }
      walk(child);
    }
    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.name.toLowerCase();
      if (name.startsWith("on") || !ALLOWED_SVG_ATTRS.has(name)) {
        element.removeAttribute(attribute.name);
        continue;
      }
      if ((name === "href" || name === "xlink:href") && !_isSafeHref(attribute.value)) {
        element.removeAttribute(attribute.name);
        continue;
      }
      if (name === "style") {
        element.setAttribute("style", _cleanStyleText(attribute.value));
      }
    }
    if (element.nodeName.toLowerCase() === "style") {
      element.textContent = _cleanStyleText(element.textContent ?? "");
    }
  };
  walk(root);
  let markup = new XMLSerializer().serializeToString(_standalone(root));
  markup = _prefixReferences(markup, prefix);
  return markup.length <= REPORT_ICON_MAX_LENGTH ? markup : null;
}
function _standalone(root) {
  const svg = root.cloneNode(true);
  if (!svg.getAttribute("viewBox")) {
    const width = parseFloat(svg.getAttribute("width") ?? "");
    const height = parseFloat(svg.getAttribute("height") ?? "");
    svg.setAttribute("viewBox", `0 0 ${width > 0 ? width : 24} ${height > 0 ? height : 24}`);
  }
  for (const name of ["width", "height", "x", "y", "id", "class", "style", "aria-hidden"]) {
    svg.removeAttribute(name);
  }
  svg.setAttribute("xmlns", SVG_NS);
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  return svg;
}
function _prefixReferences(markup, prefix) {
  return markup.replace(/\sid="([^"]+)"/g, (_m, id) => ` id="${prefix}${id}"`).replace(/url\(\s*#([^)\s]+)\s*\)/g, (_m, id) => `url(#${prefix}${id})`).replace(/(\s(?:xlink:)?href)="#([^"]+)"/g, (_m, attr, id) => `${attr}="#${prefix}${id}"`).replace(/\sclass="([^"]+)"/g, (_m, names) => ` class="${names.split(/\s+/).filter(Boolean).map((name) => `${prefix}${name}`).join(" ")}"`).replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_m, open, css, close) => `${open}${css.replace(/\.(-?[_a-zA-Z][\w-]*)/g, `.${prefix}$1`)}${close}`);
}
function colorIconSvg(svg, color, keepColors = false) {
  if (!svg || keepColors)
    return svg;
  const paint2 = safeIconColor(color);
  const unpainted = (value) => /^(none|transparent)$/i.test(value.trim());
  return svg.replace(/(\s(?:fill|stroke))\s*=\s*"([^"]*)"/gi, (match, attr, value) => unpainted(value) ? match : `${attr}="${paint2}"`).replace(/((?:^|[;{\s"])(?:fill|stroke))\s*:\s*([^;"}]+)/gi, (match, prop, value) => unpainted(value) ? match : `${prop}:${paint2}`).replace(/<svg\b([^>]*)>/i, (match, attrs) => /\sfill\s*=/.test(attrs) ? match : `<svg${attrs} fill="${paint2}">`);
}
var _spriteCache = /* @__PURE__ */ new Map();
function _loadSprite(set) {
  let pending = _spriteCache.get(set.id);
  if (!pending) {
    pending = fetch(set.url).then((response) => {
      if (!response.ok)
        throw new Error(`icons ${response.status}`);
      return response.text();
    }).then((text) => new DOMParser().parseFromString(text, "image/svg+xml"));
    pending.catch(() => _spriteCache.delete(set.id));
    _spriteCache.set(set.id, pending);
  }
  return pending;
}
function listSpriteIcons(set) {
  return __async(this, null, function* () {
    const doc = yield _loadSprite(set);
    return Array.from(doc.querySelectorAll("symbol[id], defs > svg[id]")).map((node) => node.getAttribute("id") || "").filter(Boolean);
  });
}
function spriteIconSvg(set, id) {
  return __async(this, null, function* () {
    const doc = yield _loadSprite(set);
    const node = Array.from(doc.querySelectorAll("symbol[id], defs > svg[id]")).find((item) => item.getAttribute("id") === id);
    if (!node)
      return null;
    const svg = doc.createElementNS(SVG_NS, "svg");
    for (const attribute of Array.from(node.attributes)) {
      if (attribute.name !== "id")
        svg.setAttribute(attribute.name, attribute.value);
    }
    svg.innerHTML = node.innerHTML;
    return new XMLSerializer().serializeToString(svg);
  });
}
function searchIconify(query, limit = 96, prefixes) {
  return __async(this, null, function* () {
    const term = query.trim();
    if (!term)
      return [];
    const scope = prefixes ? `&prefixes=${encodeURIComponent(prefixes)}` : "";
    const response = yield fetch(`${ICONIFY_API}/search?query=${encodeURIComponent(term)}&limit=${limit}${scope}`);
    if (!response.ok)
      throw new Error(`iconify ${response.status}`);
    const body = yield response.json();
    return Array.isArray(body.icons) ? body.icons : [];
  });
}
function iconifyPreviewUrl(id) {
  const [prefix, name] = id.split(":");
  return `${ICONIFY_API}/${encodeURIComponent(prefix)}/${encodeURIComponent(name)}.svg`;
}
function iconifySvg(id) {
  return __async(this, null, function* () {
    const response = yield fetch(iconifyPreviewUrl(id));
    return response.ok ? response.text() : null;
  });
}

// src/app/modules/smart-batch/report-image.util.ts
var SVG_DATA_URL = /^data:image\/svg\+xml(;[^,]*)?,/i;
function decodeSvgDataUrl(src) {
  const match = SVG_DATA_URL.exec(src);
  if (!match)
    return null;
  const body = src.slice(match[0].length);
  try {
    if ((match[1] ?? "").toLowerCase().includes(";base64")) {
      const bytes = Uint8Array.from(atob(body), (char) => char.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }
    return decodeURIComponent(body);
  } catch {
    return null;
  }
}
function encodeSvgDataUrl(markup) {
  const bytes = new TextEncoder().encode(markup);
  let binary = "";
  bytes.forEach((byte) => binary += String.fromCharCode(byte));
  return `data:image/svg+xml;base64,${btoa(binary)}`;
}
function svgLength(value) {
  if (!value || value.trim().endsWith("%"))
    return 0;
  const number = parseFloat(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}
function iconSvgToReportImageUrl(raw, options) {
  let markup = sanitizeIconSvg(raw);
  if (!markup || markup.length > REPORT_ICON_MAX_LENGTH)
    return null;
  if (!options?.keepColors) {
    markup = colorIconSvg(markup, options?.color || "#111827", false) ?? markup;
  }
  return encodeSvgDataUrl(markup);
}
function scalableImageSrc(src) {
  const markup = decodeSvgDataUrl(src);
  if (!markup)
    return src;
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const root = doc.documentElement;
  if (root.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror"))
    return src;
  let changed = false;
  if (!root.getAttribute("viewBox")) {
    const width = svgLength(root.getAttribute("width"));
    const height = svgLength(root.getAttribute("height"));
    if (!width || !height)
      return src;
    root.setAttribute("viewBox", `0 0 ${width} ${height}`);
    changed = true;
  }
  if (root.getAttribute("preserveAspectRatio") === "none") {
    root.removeAttribute("preserveAspectRatio");
    changed = true;
  }
  return changed ? encodeSvgDataUrl(new XMLSerializer().serializeToString(root)) : src;
}
function imageAspectRatio(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image.naturalWidth > 0 && image.naturalHeight > 0 ? image.naturalWidth / image.naturalHeight : null);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

// src/app/modules/smart-batch/report-value-rules.util.ts
var REPORT_RULE_OPERATORS = [
  "contains",
  "notContains",
  "equals",
  "notEquals",
  "startsWith",
  "isEmpty",
  "notEmpty",
  "gt",
  "gte",
  "lt",
  "lte",
  "between",
  "isTrue",
  "isFalse",
  "datePast",
  "dateFuture",
  "dateWithinDays",
  "dateOlderThanDays"
];
var REPORT_RULE_BADGES = ["check", "cross", "warning", "info", "dot", "clock", "up", "down"];
var isSafeReportImageUrl = (url) => typeof url === "string" && /^(https?:\/\/|data:image\/(png|jpe?g|gif|webp|svg\+xml)(;[^,]*)?,)/i.test(url.trim());
var RULE_OPERATOR_GROUPS = [
  { group: "text", operators: ["contains", "notContains", "equals", "notEquals", "startsWith"] },
  { group: "number", operators: ["gt", "gte", "lt", "lte", "between"] },
  { group: "date", operators: ["datePast", "dateFuture", "dateWithinDays", "dateOlderThanDays"] },
  { group: "other", operators: ["isEmpty", "notEmpty", "isTrue", "isFalse"] }
];
var RULE_OPERATORS_WITHOUT_VALUE = /* @__PURE__ */ new Set([
  "isEmpty",
  "notEmpty",
  "isTrue",
  "isFalse",
  "datePast",
  "dateFuture"
]);
var MAX_VALUE_RULES = 12;
var EMPTY_MARKERS = /* @__PURE__ */ new Set(["", "-", "--", "---", "\u2014", "n/a", "na", "null", "undefined", "sin dato", "sin informacion"]);
var TRUE_MARKERS = /* @__PURE__ */ new Set(["true", "si", "yes", "1", "verdadero", "x"]);
var FALSE_MARKERS = /* @__PURE__ */ new Set(["false", "no", "0", "falso"]);
var MONTHS = {
  ene: 0,
  enero: 0,
  jan: 0,
  january: 0,
  feb: 1,
  febrero: 1,
  february: 1,
  mar: 2,
  marzo: 2,
  march: 2,
  abr: 3,
  abril: 3,
  apr: 3,
  april: 3,
  may: 4,
  mayo: 4,
  jun: 5,
  junio: 5,
  june: 5,
  jul: 6,
  julio: 6,
  july: 6,
  ago: 7,
  agosto: 7,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  septiembre: 8,
  setiembre: 8,
  september: 8,
  oct: 9,
  octubre: 9,
  october: 9,
  nov: 10,
  noviembre: 10,
  november: 10,
  dic: 11,
  diciembre: 11,
  dec: 11,
  december: 11
};
var normalizeRuleText = (value) => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
var ruleTokens = (value) => String(value ?? "").split(/[,;|]/).map(normalizeRuleText).filter(Boolean);
var parseRuleNumber = (raw) => {
  if (typeof raw === "number")
    return raw;
  if (typeof raw === "boolean" || raw == null)
    return NaN;
  let text = String(raw).trim();
  if (!text)
    return NaN;
  const negative = /^\(.*\)$/.test(text) || /^-/.test(text.replace(/^[^\d-]+/, ""));
  text = text.replace(/[^\d.,]/g, "");
  if (!text || !/\d/.test(text))
    return NaN;
  const lastDot = text.lastIndexOf(".");
  const lastComma = text.lastIndexOf(",");
  if (lastDot >= 0 && lastComma >= 0) {
    const decimal = lastDot > lastComma ? "." : ",";
    const thousands = decimal === "." ? "," : ".";
    text = text.split(thousands).join("").replace(decimal, ".");
  } else if (lastComma >= 0) {
    const parts = text.split(",");
    text = parts.length === 2 && parts[1].length <= 2 ? parts.join(".") : parts.join("");
  } else if (lastDot >= 0) {
    const parts = text.split(".");
    text = parts.length > 2 || parts.length === 2 && parts[1].length === 3 && parts[0].length <= 3 ? parts.join("") : text;
  }
  const value = Number(text);
  if (!Number.isFinite(value))
    return NaN;
  return negative ? -Math.abs(value) : value;
};
var dayStart = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
var validDate = (year, month, day) => {
  if (year < 1e3 || month < 0 || month > 11 || day < 1 || day > 31)
    return null;
  const date = new Date(year, month, day);
  return date.getMonth() === month ? date : null;
};
var parseRuleDate = (raw) => {
  if (raw instanceof Date)
    return Number.isNaN(raw.getTime()) ? null : raw;
  if (raw == null || typeof raw === "boolean" || typeof raw === "number")
    return null;
  const text = String(raw).trim();
  let match = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(text);
  if (match)
    return validDate(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  match = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/.exec(text);
  if (match)
    return validDate(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
  match = /^(\d{1,2})\s*(?:de\s+)?([a-z\u00e1\u00e9\u00ed\u00f3\u00fa]+)\.?\s*(?:de\s+|del\s+)?(\d{4})/i.exec(normalizeRuleText(text));
  if (match && MONTHS[match[2]] !== void 0)
    return validDate(Number(match[3]), MONTHS[match[2]], Number(match[1]));
  return null;
};
var isEmptyValue = (raw) => {
  if (raw == null)
    return true;
  if (Array.isArray(raw))
    return raw.length === 0;
  if (typeof raw === "object")
    return Object.keys(raw).length === 0;
  return EMPTY_MARKERS.has(normalizeRuleText(raw));
};
var ruleMatches = (rule, raw, today = /* @__PURE__ */ new Date()) => {
  const text = normalizeRuleText(raw);
  const tokens = ruleTokens(rule.value);
  switch (rule.operator) {
    case "contains":
      return tokens.length > 0 && tokens.some((token) => text.includes(token));
    case "notContains":
      return tokens.length > 0 && !tokens.some((token) => text.includes(token));
    case "equals":
      return tokens.some((token) => text === token);
    case "notEquals":
      return tokens.length > 0 && !tokens.some((token) => text === token);
    case "startsWith":
      return tokens.some((token) => text.startsWith(token));
    case "isEmpty":
      return isEmptyValue(raw);
    case "notEmpty":
      return !isEmptyValue(raw);
    case "isTrue":
      return raw === true || TRUE_MARKERS.has(text);
    case "isFalse":
      return raw === false || FALSE_MARKERS.has(text);
    case "gt":
    case "gte":
    case "lt":
    case "lte":
    case "between": {
      const value = parseRuleNumber(raw);
      const target = parseRuleNumber(rule.value);
      if (!Number.isFinite(value) || !Number.isFinite(target))
        return false;
      if (rule.operator === "gt")
        return value > target;
      if (rule.operator === "gte")
        return value >= target;
      if (rule.operator === "lt")
        return value < target;
      if (rule.operator === "lte")
        return value <= target;
      const upper = parseRuleNumber(rule.value2);
      if (!Number.isFinite(upper))
        return false;
      return value >= Math.min(target, upper) && value <= Math.max(target, upper);
    }
    case "datePast":
    case "dateFuture":
    case "dateWithinDays":
    case "dateOlderThanDays": {
      const date = parseRuleDate(raw);
      if (!date)
        return false;
      const day = dayStart(date);
      const now = dayStart(today);
      const msDay = 864e5;
      if (rule.operator === "datePast")
        return day < now;
      if (rule.operator === "dateFuture")
        return day >= now;
      const days = Math.max(0, Math.round(parseRuleNumber(rule.value)));
      if (!Number.isFinite(days))
        return false;
      if (rule.operator === "dateWithinDays")
        return day >= now && day <= now + days * msDay;
      return day < now - days * msDay;
    }
    default:
      return false;
  }
};
var matchValueRule = (rules, raw, today) => {
  if (!Array.isArray(rules) || !rules.length)
    return null;
  return rules.find((rule) => rule && ruleMatches(rule, raw, today)) ?? null;
};
var keyValueRules = (section, key) => {
  let current = key;
  while (current) {
    const rules = section.keyOverrides?.[current]?.rules;
    if (rules?.length)
      return rules;
    const dot = current.lastIndexOf(".");
    current = dot > 0 ? current.slice(0, dot) : "";
  }
  return section.valueRules ?? [];
};
var BADGE_ART = {
  check: (c) => `<circle cx="12" cy="12" r="10" fill="${c}"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: (c) => `<circle cx="12" cy="12" r="10" fill="${c}"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
  warning: (c) => `<path d="M12 2.8L22.2 20.5H1.8z" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 9v5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.3" fill="#fff"/>`,
  info: (c) => `<circle cx="12" cy="12" r="10" fill="${c}"/><path d="M12 11v6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.4" fill="#fff"/>`,
  dot: (c) => `<circle cx="12" cy="12" r="6" fill="${c}"/>`,
  clock: (c) => `<circle cx="12" cy="12" r="10" fill="${c}"/><path d="M12 7v5.5l3.5 2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  up: (c) => `<path d="M12 3.5l7.5 8.5h-4.75v8.5h-5.5V12H4.5z" fill="${c}"/>`,
  down: (c) => `<path d="M12 20.5l7.5-8.5h-4.75V3.5h-5.5V12H4.5z" fill="${c}"/>`
};
var ruleBadgeSvg = (badge, color) => {
  const art = badge ? BADGE_ART[badge] : null;
  if (!art)
    return "";
  return `<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="display:inline-block;vertical-align:-0.14em;margin-right:0.3em;flex-shrink:0">${art(safeIconColor(color, "#374151"))}</svg>`;
};
var _cleanIcons = /* @__PURE__ */ new Map();
var _cleanRuleIcon = (raw) => {
  let clean = _cleanIcons.get(raw);
  if (clean === void 0) {
    if (_cleanIcons.size > 100)
      _cleanIcons.clear();
    clean = sanitizeIconSvg(raw) ?? "";
    _cleanIcons.set(raw, clean);
  }
  return clean;
};
var ruleIconMarkup = (rule) => {
  if (rule.iconSvg) {
    const clean = _cleanRuleIcon(rule.iconSvg);
    if (clean) {
      const art = colorIconSvg(clean, safeIconColor(rule.color, "#374151"), Boolean(rule.iconKeepColors));
      return `<span aria-hidden="true" style="display:inline-block;width:1em;height:1em;line-height:0;vertical-align:-0.14em;margin-right:0.3em;flex-shrink:0">${art}</span>`;
    }
  }
  return ruleBadgeSvg(rule.badge, rule.color);
};
var RED = { color: "#b91c1c", backgroundColor: "#fee2e2" };
var AMBER = { color: "#b45309", backgroundColor: "#fef3c7" };
var GREEN = { color: "#15803d", backgroundColor: "#dcfce7" };
var ruleSeq = 0;
var newRuleId = () => `regla-${Date.now().toString(36)}-${(ruleSeq++).toString(36)}`;
var REPORT_RULE_PRESETS = [
  {
    id: "status",
    icon: "traffic",
    build: () => [
      __spreadProps(__spreadValues({
        id: newRuleId(),
        operator: "contains",
        value: "no vigente, vencid, inactiv, cancelad, suspendid, revocad, rechazad, bloquead, embargad, negativ, invalid, con deuda, moroso, expired, revoked, rejected"
      }, RED), {
        bold: true,
        badge: "cross"
      }),
      __spreadProps(__spreadValues({
        id: newRuleId(),
        operator: "contains",
        value: "pendiente, en tramite, por vencer, en revision, en proceso, pending"
      }, AMBER), {
        bold: true,
        badge: "warning"
      }),
      __spreadProps(__spreadValues({
        id: newRuleId(),
        operator: "contains",
        value: "vigente, activ, aprobad, valid, positiv, al dia, paz y salvo, sin deuda, approved"
      }, GREEN), {
        bold: true,
        badge: "check"
      })
    ]
  },
  {
    id: "dates",
    icon: "event",
    build: () => [
      __spreadProps(__spreadValues({ id: newRuleId(), operator: "datePast" }, RED), { bold: true, badge: "cross" }),
      __spreadProps(__spreadValues({ id: newRuleId(), operator: "dateWithinDays", value: "30" }, AMBER), { bold: true, badge: "clock" }),
      __spreadProps(__spreadValues({ id: newRuleId(), operator: "dateFuture" }, GREEN), { badge: "check" })
    ]
  },
  {
    id: "numbers",
    icon: "exposure",
    build: () => [
      { id: newRuleId(), operator: "lt", value: "0", color: "#b91c1c", bold: true, badge: "down" },
      { id: newRuleId(), operator: "gt", value: "0", color: "#15803d", badge: "up" }
    ]
  },
  {
    id: "yesNo",
    icon: "rule",
    build: () => [
      __spreadProps(__spreadValues({ id: newRuleId(), operator: "isTrue" }, GREEN), { badge: "check", text: "S\xED" }),
      __spreadProps(__spreadValues({ id: newRuleId(), operator: "isFalse" }, RED), { badge: "cross", text: "No" })
    ]
  },
  {
    id: "empty",
    icon: "block",
    build: () => [{ id: newRuleId(), operator: "isEmpty", color: "#9ca3af", badge: "dot", text: "Sin informaci\xF3n" }]
  }
];
var HEX = /^#[0-9a-f]{3,8}$/i;
var sanitizeValueRules = (rules) => {
  if (!Array.isArray(rules))
    return [];
  return rules.filter((rule) => Boolean(rule) && REPORT_RULE_OPERATORS.includes(rule.operator)).slice(0, MAX_VALUE_RULES).map((rule) => {
    const clean = { id: String(rule.id || newRuleId()).slice(0, 60), operator: rule.operator };
    if (rule.value != null && rule.value !== "")
      clean.value = String(rule.value).slice(0, 500);
    if (rule.value2 != null && rule.value2 !== "")
      clean.value2 = String(rule.value2).slice(0, 60);
    if (rule.color && HEX.test(rule.color))
      clean.color = rule.color;
    if (rule.backgroundColor && HEX.test(rule.backgroundColor))
      clean.backgroundColor = rule.backgroundColor;
    if (rule.bold)
      clean.bold = true;
    if (typeof rule.iconSvg === "string" && rule.iconSvg && rule.iconSvg.length <= REPORT_ICON_MAX_LENGTH) {
      clean.iconSvg = rule.iconSvg;
      if (rule.iconName)
        clean.iconName = String(rule.iconName).slice(0, 200);
      if (rule.iconKeepColors)
        clean.iconKeepColors = true;
    } else if (rule.badge && REPORT_RULE_BADGES.includes(rule.badge)) {
      clean.badge = rule.badge;
    }
    if (rule.text)
      clean.text = String(rule.text).slice(0, 120);
    if (isSafeReportImageUrl(rule.imageUrl))
      clean.imageUrl = String(rule.imageUrl).trim().slice(0, 2048);
    return clean;
  });
};

// src/app/modules/smart-batch/report-shape-rules.util.ts
var MIXED = "__mixed__";
var recordsAtPath = (root, path) => {
  const value = valueAtDataPath(root, path);
  if (Array.isArray(value)) {
    return value.filter((entry) => Boolean(entry) && typeof entry === "object" && !Array.isArray(entry));
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return [value];
  }
  return [];
};
var columnShortKey = (columnStoreKey) => {
  const dot = columnStoreKey.lastIndexOf(".");
  return dot >= 0 ? columnStoreKey.slice(dot + 1) : columnStoreKey;
};
var cellRaw = (row, columnStoreKey) => {
  const short = columnShortKey(columnStoreKey);
  if (Object.prototype.hasOwnProperty.call(row, short))
    return row[short];
  if (Object.prototype.hasOwnProperty.call(row, columnStoreKey))
    return row[columnStoreKey];
  return valueAtDataPath(row, columnStoreKey);
};
var effectiveTableCellText = (hostSection, columnStoreKey, raw) => {
  const formatted = formatReportCellValue(raw);
  const rules = hostSection ? keyValueRules(hostSection, columnStoreKey) : [];
  const matched = matchValueRule(rules, formatted) ?? matchValueRule(rules, raw);
  const text = matched?.text?.trim();
  return text || formatted;
};
var resolveShapeRuleValue = (section, data, sections) => {
  if (!section.ruleField)
    return void 0;
  if (section.ruleColumnKey) {
    const host = (section.ruleRulesSectionId ? sections.find((item) => item.id === section.ruleRulesSectionId) : void 0) ?? sections.find((item) => item.dataPath && section.ruleField.startsWith(item.dataPath) && item.type !== "shape");
    const rows = recordsAtPath(data, section.ruleField);
    const effective = rows.map((row) => effectiveTableCellText(host, section.ruleColumnKey, cellRaw(row, section.ruleColumnKey)));
    if (!effective.length)
      return void 0;
    const mode = section.ruleTableMode === "any" ? "any" : "all";
    if (mode === "all") {
      const first = effective[0];
      return effective.every((text) => text === first) ? first : MIXED;
    }
    return [...new Set(effective)].join(" | ");
  }
  return valueAtDataPath(data, section.ruleField);
};
var ruleBindingAsSection = (binding) => __spreadProps(__spreadValues({}, binding), {
  type: "image",
  id: "",
  order: 0
});
var resolveRuleImageSource = (section, data, sections, fallback) => {
  const base = fallback?.trim() || void 0;
  const host = "type" in section && section.type ? section : ruleBindingAsSection(section);
  if (!host.ruleField || !host.valueRules?.length)
    return base;
  const value = resolveShapeRuleValue(host, data, sections);
  const rule = matchValueRule(host.valueRules, value);
  const fromRule = rule?.imageUrl?.trim();
  return isSafeReportImageUrl(fromRule) ? fromRule : base;
};
var shapeRuleTestSamples = (section, data, sections) => {
  const value = resolveShapeRuleValue(__spreadProps(__spreadValues({}, section), { type: "shape", id: "", order: 0 }), data, sections);
  if (value == null || value === "")
    return [];
  if (value === MIXED)
    return [MIXED];
  return String(value).split("|").map((part) => part.trim()).filter(Boolean).slice(0, 8);
};

// src/app/modules/smart-batch/report-design-z-index.constants.ts
var REPORT_SHEET_Z_MAX = 9e3;
var REPORT_SHEET_Z_DRAG = 9200;
var REPORT_SHEET_Z_PEEK = 9100;
var REPORT_UI_Z_BACKDROP = 1e6;
var REPORT_UI_Z_PANEL = 1001e3;
var REPORT_UI_Z_TOOLBAR = 1002e3;
var REPORT_UI_Z_MENU = 1004e3;
var REPORT_UI_Z_CDK_OVERLAY = 1006e3;
var REPORT_UI_Z_MARQUEE = 1008e3;
var REPORT_DESIGN_BODY_CLASS = "report-design-active";
function clampReportSheetZ(value) {
  if (!Number.isFinite(value))
    return 40;
  return Math.min(Math.max(0, Math.round(value)), REPORT_SHEET_Z_MAX);
}

// src/app/modules/smart-batch/report-chart.util.ts
var DEFAULT_CONSULT_CHART_KEYS = ["successful", "failed", "skipped", "empty"];
var DEFAULT_CONSULT_CATEGORY_CHART_KEYS = ["citizen", "vehicle", "company", "other"];
var COLOR_BY_KEY = {
  total: "#4f46e5",
  successful: "#16a34a",
  found: "#2563eb",
  failed: "#dc2626",
  skipped: "#d97706",
  empty: "#64748b",
  successPercent: "#16a34a",
  foundPercent: "#2563eb",
  failedPercent: "#dc2626",
  citizen: "#2563eb",
  vehicle: "#0ea5e9",
  company: "#8b5cf6",
  other: "#64748b"
};
var FALLBACK_HUES = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#14b8a6", "#f97316"];
var isReportChartKind = (value) => value === "none" || value === "pie" || value === "bar";
var chartNumeric = (value) => {
  if (typeof value === "number" && Number.isFinite(value))
    return value;
  const match = String(value ?? "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  if (!match)
    return 0;
  const next = Number(match[0]);
  return Number.isFinite(next) ? next : 0;
};
var clampByte = (value) => Math.max(0, Math.min(255, Math.round(value)));
var hexRgb = (hex) => {
  const raw = hex.replace("#", "").trim();
  const full = raw.length === 3 ? raw.split("").map((part) => part + part).join("") : raw.padEnd(6, "0").slice(0, 6);
  return [parseInt(full.slice(0, 2), 16) || 0, parseInt(full.slice(2, 4), 16) || 0, parseInt(full.slice(4, 6), 16) || 0];
};
var rgbHex = (rgb) => `#${rgb.map((part) => clampByte(part).toString(16).padStart(2, "0")).join("")}`;
var mixHex = (from, to, amount) => {
  const t = Math.max(0, Math.min(1, amount));
  const a = hexRgb(from);
  const b = hexRgb(to);
  return rgbHex([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
};
var chartHex = (raw) => {
  let value = String(raw ?? "").trim();
  if (!value)
    return null;
  if (value[0] !== "#")
    value = `#${value}`;
  if (/^#([0-9a-f]{3})$/i.test(value)) {
    const short = value.slice(1);
    value = `#${short[0]}${short[0]}${short[1]}${short[1]}${short[2]}${short[2]}`;
  }
  if (/^#[0-9a-f]{8}$/i.test(value))
    value = value.slice(0, 7);
  if (!/^#[0-9a-f]{6}$/i.test(value))
    return null;
  return value.toLowerCase();
};
var chartColorForKey = (key, index, count, palette, primaryColor, custom) => {
  const override = chartHex(custom);
  if (override)
    return override;
  if (palette === "mono") {
    const t = count <= 1 ? 0.12 : index / Math.max(1, count - 1) * 0.72;
    return mixHex(primaryColor || "#4F46E5", "#ffffff", t);
  }
  return COLOR_BY_KEY[key] || FALLBACK_HUES[index % FALLBACK_HUES.length];
};
var resolvedChartKeys = (keys, breakdown) => {
  if (Array.isArray(keys) && keys.length)
    return keys.filter(Boolean);
  return breakdown === "category" ? [...DEFAULT_CONSULT_CATEGORY_CHART_KEYS] : [...DEFAULT_CONSULT_CHART_KEYS];
};
var buildChartSlices = (options) => {
  const record = options.data && typeof options.data === "object" && !Array.isArray(options.data) ? options.data : {};
  const keys = resolvedChartKeys(options.keys, options.breakdown);
  const palette = options.palette === "mono" ? "mono" : "color";
  const primary = options.primaryColor || "#4F46E5";
  return keys.map((key, index) => ({
    key,
    label: options.labels?.[key] || key,
    value: Math.max(0, chartNumeric(record[key])),
    color: chartColorForKey(key, index, keys.length, palette, primary, options.colors?.[key])
  }));
};
var polar = (cx, cy, radius, angle) => [
  cx + radius * Math.cos(angle),
  cy + radius * Math.sin(angle)
];
var wedgePath = (cx, cy, radius, start, end) => {
  const [x1, y1] = polar(cx, cy, radius, start);
  const [x2, y2] = polar(cx, cy, radius, end);
  const large = end - start > Math.PI ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`;
};
var pieArcs = (slices, cx, cy, radius) => {
  const total = slices.reduce((sum, slice) => sum + Math.max(0, slice.value), 0);
  if (total <= 0) {
    return slices.map((slice) => __spreadProps(__spreadValues({}, slice), { d: "", percent: 0 }));
  }
  let angle = -Math.PI / 2;
  return slices.map((slice) => {
    const value = Math.max(0, slice.value);
    const delta = value / total * Math.PI * 2;
    const start = angle;
    angle += delta;
    const full = delta >= Math.PI * 2 - 1e-6;
    const d = value <= 0 ? "" : full ? `M ${cx - radius} ${cy} A ${radius} ${radius} 0 1 1 ${cx + radius} ${cy} A ${radius} ${radius} 0 1 1 ${cx - radius} ${cy} Z` : wedgePath(cx, cy, radius, start, angle);
    return __spreadProps(__spreadValues({}, slice), { d, percent: Math.round(value / total * 100) });
  });
};
var barRects = (slices, width, height) => {
  const n = Math.max(1, slices.length);
  const gap = 10;
  const axis = 18;
  const barWidth = Math.max(10, (width - gap * (n + 1)) / n);
  const max = Math.max(1, ...slices.map((slice) => slice.value));
  const plot = Math.max(8, height - axis - 8);
  return slices.map((slice, index) => {
    const barHeight = slice.value / max * plot;
    return __spreadProps(__spreadValues({}, slice), {
      x: gap + index * (barWidth + gap),
      y: 8 + plot - barHeight,
      width: barWidth,
      height: barHeight
    });
  });
};

// src/app/modules/smart-batch/report-theme/report-theme-block.component.ts
var _c0 = (a0) => ({ score: a0 });
var _c1 = (a0) => ({ number: a0 });
var _c2 = () => [0, 1, 2, 3];
var _c3 = (a0) => ({ max: a0 });
var _c4 = (a0, a1) => ({ profile: a0, version: a1 });
var _c5 = (a0) => ({ label: "reportTheme.sample.coverage", value: a0, hint: "reportTheme.sample.documentMatches" });
var _c6 = (a0) => ({ label: "reportTheme.sample.confidence", value: a0, hint: "reportTheme.sample.documentMatches" });
var _c7 = (a0) => ({ count: a0 });
var _c8 = (a0, a1) => ({ label: "reportTheme.sample.checks", value: a0, hint: "reportTheme.sample.checksReview", hintParams: a1 });
var _c9 = (a0, a1) => ({ average: a0, score: a1 });
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.title || $item.titleKey;
var _forTrack3 = ($index, $item) => $item.label || $item.labelKey;
var _forTrack4 = ($index, $item) => $item.name || $item.nameKey;
function ReportThemeBlockComponent_Conditional_1_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 13);
  }
  if (rf & 2) {
    const score_r1 = \u0275\u0275nextContext();
    \u0275\u0275nextContext();
    const cover_r2 = \u0275\u0275reference(10);
    \u0275\u0275property("ngTemplateOutlet", cover_r2)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, score_r1));
  }
}
function ReportThemeBlockComponent_Conditional_1_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 13);
  }
  if (rf & 2) {
    const score_r1 = \u0275\u0275nextContext();
    \u0275\u0275nextContext();
    const gauge_r3 = \u0275\u0275reference(12);
    \u0275\u0275property("ngTemplateOutlet", gauge_r3)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, score_r1));
  }
}
function ReportThemeBlockComponent_Conditional_1_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 13);
  }
  if (rf & 2) {
    const score_r1 = \u0275\u0275nextContext();
    \u0275\u0275nextContext();
    const categories_r4 = \u0275\u0275reference(18);
    \u0275\u0275property("ngTemplateOutlet", categories_r4)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, score_r1));
  }
}
function ReportThemeBlockComponent_Conditional_1_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 13);
  }
  if (rf & 2) {
    const score_r1 = \u0275\u0275nextContext();
    \u0275\u0275nextContext();
    const checks_r5 = \u0275\u0275reference(22);
    \u0275\u0275property("ngTemplateOutlet", checks_r5)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, score_r1));
  }
}
function ReportThemeBlockComponent_Conditional_1_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 13);
  }
  if (rf & 2) {
    const score_r1 = \u0275\u0275nextContext();
    \u0275\u0275nextContext();
    const findings_r6 = \u0275\u0275reference(20);
    \u0275\u0275property("ngTemplateOutlet", findings_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, score_r1));
  }
}
function ReportThemeBlockComponent_Conditional_1_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 13);
  }
  if (rf & 2) {
    const score_r1 = \u0275\u0275nextContext();
    \u0275\u0275nextContext();
    const sources_r7 = \u0275\u0275reference(24);
    \u0275\u0275property("ngTemplateOutlet", sources_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, score_r1));
  }
}
function ReportThemeBlockComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportThemeBlockComponent_Conditional_1_Case_0_Template, 1, 4, "ng-container", 13)(1, ReportThemeBlockComponent_Conditional_1_Case_1_Template, 1, 4, "ng-container", 13)(2, ReportThemeBlockComponent_Conditional_1_Case_2_Template, 1, 4, "ng-container", 13)(3, ReportThemeBlockComponent_Conditional_1_Case_3_Template, 1, 4, "ng-container", 13)(4, ReportThemeBlockComponent_Conditional_1_Case_4_Template, 1, 4, "ng-container", 13)(5, ReportThemeBlockComponent_Conditional_1_Case_5_Template, 1, 4, "ng-container", 13);
  }
  if (rf & 2) {
    let tmp_13_0;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_13_0 = ctx_r7.kind()) === "coverPage" ? 0 : tmp_13_0 === "scoreGauge" ? 1 : tmp_13_0 === "categoryBreakdown" ? 2 : tmp_13_0 === "checkTable" ? 3 : tmp_13_0 === "findings" ? 4 : tmp_13_0 === "sources" ? 5 : -1);
  }
}
function ReportThemeBlockComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("border-color", ctx_r7.tokens().line)("color", ctx_r7.tokens().muted)("background", ctx_r7.tokens().card);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 7, "reportTheme.scoreOff"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 15);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r7.tokens().logo, \u0275\u0275sanitizeUrl);
  }
}
function ReportThemeBlockComponent_ng_template_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 18);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_3_Conditional_1_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_3_Conditional_1_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_3_Conditional_1_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_3_Conditional_1_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_3_Conditional_1_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_3_Conditional_2_Template_span_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("logoText", ctx_r7.tokens().logoText || "verifik", $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().brand)("font-family", ctx_r7.displayFont());
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar marca" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.tokens().logoText || "verifik");
  }
}
function ReportThemeBlockComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportThemeBlockComponent_ng_template_3_Conditional_0_Template, 1, 1, "img", 15)(1, ReportThemeBlockComponent_ng_template_3_Conditional_1_Template, 1, 1, "input", 16)(2, ReportThemeBlockComponent_ng_template_3_Conditional_2_Template, 2, 8, "span", 17);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r7.tokens().logo ? 0 : ctx_r7.editingField() === "logoText" ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, "reportTheme.sample.verifiedWith"));
  }
}
function ReportThemeBlockComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportThemeBlockComponent_ng_template_5_Conditional_0_Template, 3, 5, "span", 20);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r7.tokens().showVerifiedBadge !== false ? 0 : -1);
  }
}
function ReportThemeBlockComponent_ng_template_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 27);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_7_Conditional_1_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_7_Conditional_1_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_7_Conditional_1_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_7_Conditional_1_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_7_Conditional_1_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_7_Conditional_2_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("legalNote", ctx_r7.translateOrCustom(ctx_r7.tokens().legalNote, "reportTheme.sample.bands"), $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar nota legal" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(((tmp_16_0 = ctx_r7.tokens().legalNote) == null ? null : tmp_16_0.trim()) || \u0275\u0275pipeBind1(2, 4, "reportTheme.sample.bands"));
  }
}
function ReportThemeBlockComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_7_Conditional_1_Template, 1, 1, "input", 23)(2, ReportThemeBlockComponent_ng_template_7_Conditional_2_Template, 3, 6, "p", 24);
    \u0275\u0275elementStart(3, "p", 25);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "span", 26);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const score_r13 = ctx.score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.editingField() === "legalNote" ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 7, "reportTheme.sample.code"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.effectiveInk());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(score_r13.verificationCode);
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 35);
    \u0275\u0275elementContainer(1, 32);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    const verified_r14 = \u0275\u0275reference(6);
    \u0275\u0275styleProp("background", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", verified_r14);
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const score_r15 = \u0275\u0275nextContext(2).score;
    \u0275\u0275textInterpolate1(" \xB7 ", score_r15.plate, " ");
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1);
    \u0275\u0275template(2, ReportThemeBlockComponent_ng_template_9_Conditional_11_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r15 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r7.tokens().ink);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", score_r15.subjectName, " \xB7 ", score_r15.documentLabel, " ", score_r15.documentMasked, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(score_r15.plate && score_r15.plate !== "\u2014" ? 2 : -1);
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_12_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const score_r15 = \u0275\u0275nextContext(2).score;
    \u0275\u0275textInterpolate2(" \xB7 ", \u0275\u0275pipeBind1(1, 2, "reportTheme.sample.fieldPlate"), " ", score_r15.plate, " ");
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "h1", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 39);
    \u0275\u0275text(5);
    \u0275\u0275template(6, ReportThemeBlockComponent_ng_template_9_Conditional_12_Conditional_6_Template, 2, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "div", 40);
  }
  if (rf & 2) {
    const score_r15 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r7.eyebrowLabel(score_r15, "reportTheme.sample.eyebrowChile"), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r7.displayFont());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", score_r15.subjectName, " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", score_r15.documentLabel, " ", score_r15.documentMasked, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(score_r15.plate && score_r15.plate !== "\u2014" ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.tokens().ink);
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 46);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_0_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_0_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_0_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_0_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_0_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 47);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_1_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r17);
      const score_r15 = \u0275\u0275nextContext(2).score;
      const ctx_r7 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("eyebrow", ctx_r7.eyebrowLabel(score_r15, "reportTheme.sample.eyebrowChile"), $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r15 = \u0275\u0275nextContext(2).score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar antet\xEDtulo" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r7.eyebrowLabel(score_r15, "reportTheme.sample.eyebrowChile"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 48);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_2_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_2_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_2_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_2_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_2_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h1", 49);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_3_Template_h1_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const score_r15 = \u0275\u0275nextContext(2).score;
      const ctx_r7 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("coverTitle", ctx_r7.coverHeadingLabel(score_r15), $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r15 = \u0275\u0275nextContext(2).score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("font-family", ctx_r7.displayFont())("color", ctx_r7.effectiveInk());
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar t\xEDtulo" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r7.coverHeadingLabel(score_r15), " ");
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r15 = \u0275\u0275nextContext(2).score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r7.tokens().brand);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", score_r15.subjectName, " ");
  }
}
function ReportThemeBlockComponent_ng_template_9_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_0_Template, 1, 1, "input", 41)(1, ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_1_Template, 2, 6, "p", 42)(2, ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_2_Template, 1, 1, "input", 43)(3, ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_3_Template, 2, 8, "h1", 44)(4, ReportThemeBlockComponent_ng_template_9_Conditional_13_Conditional_4_Template, 2, 3, "p", 45);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r7.editingField() === "eyebrow" ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.editingField() === "coverTitle" ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.theme() === "premium_dark" ? 4 : -1);
  }
}
function ReportThemeBlockComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 30)(2, "div", 31);
    \u0275\u0275elementContainer(3, 32);
    \u0275\u0275template(4, ReportThemeBlockComponent_ng_template_9_Conditional_4_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 33)(6, "div");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ReportThemeBlockComponent_ng_template_9_Conditional_11_Template, 3, 6, "div", 34);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, ReportThemeBlockComponent_ng_template_9_Conditional_12_Template, 8, 13)(13, ReportThemeBlockComponent_ng_template_9_Conditional_13_Template, 5, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r15 = ctx.score;
    const ctx_r7 = \u0275\u0275nextContext();
    const wordmark_r20 = \u0275\u0275reference(4);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", wordmark_r20);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.theme() !== "editorial" && ctx_r7.tokens().showVerifiedBadge !== false ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 8, "reportTheme.sample.reportNo", \u0275\u0275pureFunction1(11, _c1, score_r15.reportNumber)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(score_r15.issuedLabel);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.theme() === "dashboard" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.theme() === "editorial" ? 12 : ctx_r7.theme() === "dashboard" || ctx_r7.theme() === "premium_dark" ? 13 : -1);
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 71);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("background", ctx_r7.tokens().success);
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 72);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_5_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_5_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_5_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_5_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_5_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const score_r23 = \u0275\u0275nextContext(3).score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r7.eyebrowLabel(score_r23, "reportTheme.sample.completed"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 73);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_6_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("blockEyebrow", ctx_r7.translateOrCustom(ctx_r7.config().eyebrow, "reportTheme.sample.completed"), $event));
    });
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_6_Conditional_1_Template, 1, 1)(2, ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_6_Conditional_2_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar antet\xEDtulo" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 48);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_7_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_7_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_7_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_7_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_7_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r24);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h2", 74);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_8_Template_h2_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r25);
      const score_r23 = \u0275\u0275nextContext(2).score;
      const ctx_r7 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("headline", ctx_r7.headlineLabel(score_r23), $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r23 = \u0275\u0275nextContext(2).score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("font-family", ctx_r7.displayFont())("color", ctx_r7.effectiveInk());
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar titular" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r7.headlineLabel(score_r23), " ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_For_24_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 82);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("stroke", ctx_r7.tokens().success);
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_For_24_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 77);
    \u0275\u0275element(1, "path", 83);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("stroke", ctx_r7.tokens().warning);
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 75)(1, "span", 76);
    \u0275\u0275template(2, ReportThemeBlockComponent_ng_template_11_Conditional_0_For_24_Conditional_2_Template, 2, 1, ":svg:svg", 77)(3, ReportThemeBlockComponent_ng_template_11_Conditional_0_For_24_Conditional_3_Template, 2, 1, ":svg:svg", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 78)(5, "span", 79);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 80);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 81);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r26 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("background", ctx_r7.tokens().card);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.tokens().surface);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r26.ok ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r26.label);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.effectiveInk());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r26.value);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.toneColor(row_r26.ok ? "clear" : "review"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 14, row_r26.ok ? "reportTheme.sample.statusClear" : "reportTheme.sample.statusReview"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div")(2, "div", 55);
    \u0275\u0275repeaterCreate(3, ReportThemeBlockComponent_ng_template_11_Conditional_0_For_4_Template, 1, 2, "span", 56, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_5_Template, 1, 1, "input", 57)(6, ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_6_Template, 3, 6, "p", 58)(7, ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_7_Template, 1, 1, "input", 43)(8, ReportThemeBlockComponent_ng_template_11_Conditional_0_Conditional_8_Template, 2, 8, "h2", 59);
    \u0275\u0275elementStart(9, "p", 60);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 61)(12, "div", 62);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(13, "svg", 63);
    \u0275\u0275element(14, "path", 64)(15, "path", 64);
    \u0275\u0275elementStart(16, "text", 65);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "text", 66);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(20, "span", 67);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 68);
    \u0275\u0275repeaterCreate(23, ReportThemeBlockComponent_ng_template_11_Conditional_0_For_24_Template, 12, 16, "div", 69, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 70);
    \u0275\u0275elementContainer(26, 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const score_r23 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    const stats_r27 = \u0275\u0275reference(14);
    \u0275\u0275styleProp("background", ctx_r7.effectiveSurface())("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(23, _c2));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.editingField() === "blockEyebrow" ? 5 : 6);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.editingField() === "headline" ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r7.summaryLabel(score_r23), " ");
    \u0275\u0275advance(4);
    \u0275\u0275attribute("stroke", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275attribute("stroke", ctx_r7.toneColor(score_r23.decision))("stroke-dasharray", ctx_r7.semiDash(score_r23.value));
    \u0275\u0275advance();
    \u0275\u0275attribute("fill", ctx_r7.effectiveInk());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.points(score_r23.value));
    \u0275\u0275advance();
    \u0275\u0275attribute("fill", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("VERIFICATION SCORE", ctx_r7.format() === "unit" ? " / " + ctx_r7.scaleMax() : "", "");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.toneColor(score_r23.decision));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.shortVerdictLabel(score_r23.decision));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r7.enrollRows(score_r23));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("border-color", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", stats_r27)("ngTemplateOutletContext", \u0275\u0275pureFunction1(24, _c0, score_r23));
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "text", 89);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("fill", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 2, "reportTheme.sample.ofScale", \u0275\u0275pureFunction1(5, _c3, ctx_r7.scaleMax())));
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " VERIFICATION SCORE ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 84);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 85);
    \u0275\u0275element(3, "circle", 86)(4, "circle", 87);
    \u0275\u0275elementStart(5, "text", 88);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, ReportThemeBlockComponent_ng_template_11_Conditional_1_Conditional_7_Template, 3, 7, ":svg:text", 89);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(8, "div", 78)(9, "p", 90);
    \u0275\u0275template(10, ReportThemeBlockComponent_ng_template_11_Conditional_1_Conditional_10_Template, 1, 1)(11, ReportThemeBlockComponent_ng_template_11_Conditional_1_Conditional_11_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "h2", 91);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 92);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainer(16, 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const score_r23 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    const stats_r27 = \u0275\u0275reference(14);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("stroke", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275attribute("stroke", ctx_r7.toneColor(score_r23.decision))("stroke-dasharray", ctx_r7.ringDash(score_r23.value, 46));
    \u0275\u0275advance();
    \u0275\u0275attribute("fill", ctx_r7.tokens().ink);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.points(score_r23.value));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.format() === "unit" ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 10 : 11);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.toneColor(score_r23.decision))("font-family", ctx_r7.displayFont());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r7.headlineLabel(score_r23), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.summaryLabel(score_r23));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", stats_r27)("ngTemplateOutletContext", \u0275\u0275pureFunction1(19, _c0, score_r23));
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "text", 98);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("fill", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("/", ctx_r7.scaleMax(), "");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 105);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_9_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_9_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_9_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_9_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r28);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_9_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r28);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " VERIFICATION SCORE ");
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 106);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_10_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r29);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("blockEyebrow", ctx_r7.usesCustomEyebrow() ? ctx_r7.config().eyebrow : "VERIFICATION SCORE", $event));
    });
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_10_Conditional_1_Template, 1, 1)(2, ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_10_Conditional_2_Template, 1, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar encabezado" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 107);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_11_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_11_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_11_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_11_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r30);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_11_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r30);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_12_Template_span_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r31);
      const score_r23 = \u0275\u0275nextContext(2).score;
      const ctx_r7 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("headline", ctx_r7.headlineLabel(score_r23), $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r23 = \u0275\u0275nextContext(2).score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r7.toneColor(score_r23.decision));
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar titular de decisi\xF3n" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.headlineLabel(score_r23));
  }
}
function ReportThemeBlockComponent_ng_template_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 93);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 94);
    \u0275\u0275element(3, "circle", 95)(4, "circle", 96);
    \u0275\u0275elementStart(5, "text", 97);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_7_Template, 2, 2, ":svg:text", 98);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(8, "div", 99);
    \u0275\u0275template(9, ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_9_Template, 1, 1, "input", 100)(10, ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_10_Template, 3, 6, "p", 101)(11, ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_11_Template, 1, 1, "input", 102)(12, ReportThemeBlockComponent_ng_template_11_Conditional_2_Conditional_12_Template, 2, 6, "span", 103);
    \u0275\u0275elementStart(13, "p", 104);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainer(16, 13)(17, 13);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementContainer(19, 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r23 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    const kpi_r32 = \u0275\u0275reference(16);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.effectiveSurface())("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("stroke", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275attribute("stroke", ctx_r7.toneColor(score_r23.decision))("stroke-dasharray", ctx_r7.ringDash(score_r23.value, 42));
    \u0275\u0275advance();
    \u0275\u0275attribute("fill", ctx_r7.effectiveInk());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.points(score_r23.value));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.format() === "unit" ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.editingField() === "blockEyebrow" ? 9 : 10);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.editingField() === "headline" ? 11 : 12);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(15, 21, "reportTheme.sample.profileRules", \u0275\u0275pureFunction2(26, _c4, score_r23.profile, score_r23.rulesVersion)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", kpi_r32)("ngTemplateOutletContext", \u0275\u0275pureFunction1(29, _c5, ctx_r7.weight(score_r23.coverage)));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", kpi_r32)("ngTemplateOutletContext", \u0275\u0275pureFunction1(31, _c6, \u0275\u0275pipeBind1(18, 24, "reportTheme.sample.confidenceHigh")));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", kpi_r32)("ngTemplateOutletContext", \u0275\u0275pureFunction2(35, _c8, "" + score_r23.checkCount, \u0275\u0275pureFunction1(33, _c7, score_r23.reviewCount)));
  }
}
function ReportThemeBlockComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportThemeBlockComponent_ng_template_11_Conditional_0_Template, 27, 26, "div", 51)(1, ReportThemeBlockComponent_ng_template_11_Conditional_1_Template, 17, 21, "div", 52)(2, ReportThemeBlockComponent_ng_template_11_Conditional_2_Template, 20, 38, "div", 53);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r7.theme() === "light_cards" ? 0 : ctx_r7.theme() === "editorial" ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 109)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementStart(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const score_r33 = ctx.score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(3, 14, "reportTheme.sample.coverage"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().ink);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.weight(score_r33.coverage));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(8, 16, "reportTheme.sample.confidence"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().ink);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 18, "reportTheme.sample.confidenceHigh"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(14, 20, "reportTheme.sample.checks"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().ink);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(score_r33.checkCount);
  }
}
function ReportThemeBlockComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 110)(1, "div", 111);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 112);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "div", 113);
    \u0275\u0275elementStart(7, "div", 114);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const label_r34 = ctx.label;
    const value_r35 = ctx.value;
    const hint_r36 = ctx.hint;
    const hintParams_r37 = ctx.hintParams;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r7.effectiveSurface())("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 15, label_r34));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("font-family", ctx_r7.displayFont());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(value_r35);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 17, hint_r36, hintParams_r37));
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "reportTheme.sample.categoryEyebrow"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_0_For_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r38 = \u0275\u0275nextContext().$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 4, "reportTheme.sample.weight"), " ", ctx_r7.weight(category_r38.weight), "");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_0_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 119)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "span", 120);
    \u0275\u0275template(5, ReportThemeBlockComponent_ng_template_17_Conditional_0_For_6_Conditional_5_Template, 3, 6, "span", 20);
    \u0275\u0275elementStart(6, "span", 121);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r38 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(category_r38.label || \u0275\u0275pipeBind1(3, 5, category_r38.labelKey));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("border-color", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.config().showWeights && ctx_r7.tokens().showWeights !== false ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r7.points(category_r38.score));
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "p", 90);
    \u0275\u0275template(2, ReportThemeBlockComponent_ng_template_17_Conditional_0_Conditional_2_Template, 1, 1)(3, ReportThemeBlockComponent_ng_template_17_Conditional_0_Conditional_3_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 118);
    \u0275\u0275repeaterCreate(5, ReportThemeBlockComponent_ng_template_17_Conditional_0_For_6_Template, 8, 7, "div", 119, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const score_r39 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(score_r39.categories);
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_1_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 131);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r40 = \u0275\u0275nextContext().$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 4, "reportTheme.sample.weight"), " ", ctx_r7.weight(category_r40.weight), "");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124)(1, "div", 125)(2, "span", 126);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 127);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 128);
    \u0275\u0275element(8, "div", 129);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ReportThemeBlockComponent_ng_template_17_Conditional_1_For_2_Conditional_9_Template, 3, 6, "div", 130);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r40 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("background", ctx_r7.effectiveSurface())("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(category_r40.label || \u0275\u0275pipeBind1(4, 13, category_r40.labelKey));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r7.points(category_r40.score));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", category_r40.score * 100, "%")("background", ctx_r7.toneColor(category_r40.score >= 0.9 ? "success" : "warning"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.config().showWeights && ctx_r7.tokens().showWeights !== false ? 9 : -1);
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 122);
    \u0275\u0275repeaterCreate(1, ReportThemeBlockComponent_ng_template_17_Conditional_1_For_2_Template, 10, 15, "div", 123, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r39 = \u0275\u0275nextContext().score;
    \u0275\u0275classProp("grid-cols-2", score_r39.categories.length <= 4)("grid-cols-3", score_r39.categories.length > 4);
    \u0275\u0275advance();
    \u0275\u0275repeater(score_r39.categories);
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "reportTheme.sample.howScore"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_2_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div");
  }
  if (rf & 2) {
    const category_r41 = ctx.$implicit;
    const \u0275$index_408_r42 = ctx.$index;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("width", ctx_r7.sharePercent(category_r41.score, category_r41.weight), "%")("background", ctx_r7.segmentColor(\u0275$index_408_r42));
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_2_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 138);
    \u0275\u0275element(1, "span", 149);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r43 = ctx.$implicit;
    const \u0275$index_415_r44 = ctx.$index;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.segmentColor(\u0275$index_415_r44));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", category_r43.label || \u0275\u0275pipeBind1(3, 4, category_r43.labelKey), " ", ctx_r7.sharePercent(category_r43.score, category_r43.weight), " ");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_2_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 143)(1, "span", 150);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "div", 151);
    \u0275\u0275elementStart(4, "span", 152);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r45 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r7.points(category_r45.score));
    \u0275\u0275advance();
    \u0275\u0275styleProp("height", ctx_r7.barHeight(category_r45.score), "%")("background", ctx_r7.toneColor(category_r45.score >= 0.9 ? "success" : "warning"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(category_r45.label || \u0275\u0275pipeBind1(6, 8, category_r45.labelKey));
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_2_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line", 153);
    \u0275\u0275elementStart(1, "text", 154);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r46 = ctx.$implicit;
    const \u0275$index_466_r47 = ctx.$index;
    const score_r39 = \u0275\u0275nextContext(2).score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x2", ctx_r7.axisEnd(\u0275$index_466_r47, score_r39.categories.length).x)("y2", ctx_r7.axisEnd(\u0275$index_466_r47, score_r39.categories.length).y)("stroke", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", ctx_r7.labelPoint(\u0275$index_466_r47, score_r39.categories.length).x)("y", ctx_r7.labelPoint(\u0275$index_466_r47, score_r39.categories.length).y)("fill", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(category_r46.label || \u0275\u0275pipeBind1(3, 7, category_r46.labelKey));
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 116)(1, "div", 132)(2, "p", 133);
    \u0275\u0275template(3, ReportThemeBlockComponent_ng_template_17_Conditional_2_Conditional_3_Template, 1, 1)(4, ReportThemeBlockComponent_ng_template_17_Conditional_2_Conditional_4_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 134);
    \u0275\u0275repeaterCreate(6, ReportThemeBlockComponent_ng_template_17_Conditional_2_For_7_Template, 1, 4, "div", 135, _forTrack1);
    \u0275\u0275element(8, "div", 136);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 137);
    \u0275\u0275repeaterCreate(10, ReportThemeBlockComponent_ng_template_17_Conditional_2_For_11_Template, 4, 6, "span", 138, _forTrack1);
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "p", 139);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 140)(19, "div", 141)(20, "p", 133);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 142);
    \u0275\u0275repeaterCreate(24, ReportThemeBlockComponent_ng_template_17_Conditional_2_For_25_Template, 7, 10, "div", 143, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 144)(27, "p", 145);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(30, "svg", 146);
    \u0275\u0275element(31, "polygon", 147)(32, "polygon", 147)(33, "polygon", 148);
    \u0275\u0275repeaterCreate(34, ReportThemeBlockComponent_ng_template_17_Conditional_2_For_35_Template, 4, 9, null, null, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const score_r39 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.tokens().surface);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(score_r39.categories);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275repeater(score_r39.categories);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(14, 31, "reportTheme.sample.deductions"), " ", ctx_r7.points(score_r39.deductions), "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.toneColor(score_r39.decision));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(17, 33, "reportTheme.sample.weightedNote", \u0275\u0275pureFunction2(40, _c9, ctx_r7.points(score_r39.weightedAverage), ctx_r7.points(score_r39.value))), " ");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background", ctx_r7.tokens().surface);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 36, "reportTheme.sample.categoryEyebrow"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(score_r39.categories);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r7.tokens().surface);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 38, "reportTheme.sample.riskProfile"));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("points", ctx_r7.radarRing(1))("stroke", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275attribute("points", ctx_r7.radarRing(0.5))("stroke", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275attribute("points", ctx_r7.radarShape(ctx_r7.categoryScores(score_r39)))("fill", ctx_r7.tokens().accent)("stroke", ctx_r7.tokens().accent);
    \u0275\u0275advance();
    \u0275\u0275repeater(score_r39.categories);
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 105);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_1_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_1_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_1_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_1_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_1_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "reportTheme.sample.categoryEyebrow"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 106);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_2_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r49);
      const ctx_r7 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("blockEyebrow", ctx_r7.translateOrCustom(ctx_r7.config().eyebrow, "reportTheme.sample.categoryEyebrow"), $event));
    });
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_2_Conditional_1_Template, 1, 1)(2, ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_2_Conditional_2_Template, 2, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar t\xEDtulo" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_3_For_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r50 = \u0275\u0275nextContext().$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 4, "reportTheme.sample.weight"), " ", ctx_r7.weight(category_r50.weight), "");
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_3_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 156)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 157);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 158);
    \u0275\u0275element(8, "div", 129);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ReportThemeBlockComponent_ng_template_17_Conditional_3_For_5_Conditional_9_Template, 3, 6, "div", 159);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r50 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(category_r50.label || \u0275\u0275pipeBind1(4, 9, category_r50.labelKey));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r7.points(category_r50.score));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275styleProp("width", category_r50.score * 100, "%")("background", ctx_r7.toneColor(category_r50.score >= 0.9 ? "success" : "warning"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.config().showWeights && ctx_r7.tokens().showWeights !== false ? 9 : -1);
  }
}
function ReportThemeBlockComponent_ng_template_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 155);
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_1_Template, 1, 1, "input", 100)(2, ReportThemeBlockComponent_ng_template_17_Conditional_3_Conditional_2_Template, 3, 6, "p", 101);
    \u0275\u0275elementStart(3, "div", 118);
    \u0275\u0275repeaterCreate(4, ReportThemeBlockComponent_ng_template_17_Conditional_3_For_5_Template, 10, 11, "div", null, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const score_r39 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r7.effectiveSurface())("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.editingField() === "blockEyebrow" ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(score_r39.categories);
  }
}
function ReportThemeBlockComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportThemeBlockComponent_ng_template_17_Conditional_0_Template, 7, 3, "div", 29)(1, ReportThemeBlockComponent_ng_template_17_Conditional_1_Template, 3, 4, "div", 115)(2, ReportThemeBlockComponent_ng_template_17_Conditional_2_Template, 36, 43, "div", 116)(3, ReportThemeBlockComponent_ng_template_17_Conditional_3_Template, 6, 5, "div", 117);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r7.theme() === "editorial" ? 0 : ctx_r7.theme() === "light_cards" ? 1 : ctx_r7.theme() === "dashboard" ? 2 : 3);
  }
}
function ReportThemeBlockComponent_ng_template_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 164);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_19_Conditional_1_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r51);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_19_Conditional_1_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r51);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_19_Conditional_1_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r51);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_19_Conditional_1_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r51);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_19_Conditional_1_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r51);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_19_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_19_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, ctx_r7.theme() === "light_cards" ? "reportTheme.sample.findingsImportant" : "reportTheme.sample.findingsKey"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r52 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 73);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_19_Conditional_2_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r52);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("blockEyebrow", ctx_r7.translateOrCustom(ctx_r7.config().eyebrow, ctx_r7.theme() === "light_cards" ? "reportTheme.sample.findingsImportant" : "reportTheme.sample.findingsKey"), $event));
    });
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_19_Conditional_2_Conditional_1_Template, 1, 1)(2, ReportThemeBlockComponent_ng_template_19_Conditional_2_Conditional_2_Template, 2, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar t\xEDtulo" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_19_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 165);
    \u0275\u0275element(1, "span", 166);
    \u0275\u0275elementStart(2, "p", 167)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const finding_r53 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("background", ctx_r7.effectiveSurface())("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r7.toneColor(finding_r53.tone));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(finding_r53.title || \u0275\u0275pipeBind1(5, 10, finding_r53.titleKey));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2014 ", finding_r53.detail || \u0275\u0275pipeBind1(8, 12, finding_r53.detailKey), "");
  }
}
function ReportThemeBlockComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_19_Conditional_1_Template, 1, 1, "input", 161)(2, ReportThemeBlockComponent_ng_template_19_Conditional_2_Template, 3, 6, "p", 58);
    \u0275\u0275elementStart(3, "div", 162);
    \u0275\u0275repeaterCreate(4, ReportThemeBlockComponent_ng_template_19_For_5_Template, 9, 14, "div", 163, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainer(6, 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r54 = ctx.score;
    const ctx_r7 = \u0275\u0275nextContext();
    const bands_r55 = \u0275\u0275reference(8);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.editingField() === "blockEyebrow" ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(score_r54.findings);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", bands_r55)("ngTemplateOutletContext", \u0275\u0275pureFunction1(3, _c0, score_r54));
  }
}
function ReportThemeBlockComponent_ng_template_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r56 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 180);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_21_Conditional_2_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r56);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_21_Conditional_2_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r56);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_21_Conditional_2_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r56);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_21_Conditional_2_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r56);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_21_Conditional_2_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r56);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_21_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_21_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "reportTheme.sample.checksTitle"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 181);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_21_Conditional_3_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r57);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("blockEyebrow", ctx_r7.translateOrCustom(ctx_r7.config().eyebrow, "reportTheme.sample.checksTitle"), $event));
    });
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_21_Conditional_3_Conditional_1_Template, 1, 1)(2, ReportThemeBlockComponent_ng_template_21_Conditional_3_Conditional_2_Template, 2, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar t\xEDtulo" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_21_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 176);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "reportTheme.sample.colDetails"));
  }
}
function ReportThemeBlockComponent_ng_template_21_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 178);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "reportTheme.sample.colDeduction"));
  }
}
function ReportThemeBlockComponent_ng_template_21_For_24_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 189)(1, "span", 190);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r58 = ctx.$implicit;
    const ctx_r7 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.tokens().ink);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", field_r58.label || \u0275\u0275pipeBind1(3, 4, field_r58.labelKey), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", field_r58.value, "");
  }
}
function ReportThemeBlockComponent_ng_template_21_For_24_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 184);
    \u0275\u0275repeaterCreate(1, ReportThemeBlockComponent_ng_template_21_For_24_Conditional_8_For_2_Template, 5, 6, "span", 189, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r59 = \u0275\u0275nextContext().$implicit;
    const score_r60 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275classProp("py-1", score_r60.checks.length > 8)("py-1", score_r60.checks.length <= 8);
    \u0275\u0275advance();
    \u0275\u0275repeater(check_r59.fields);
  }
}
function ReportThemeBlockComponent_ng_template_21_For_24_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 191);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r59 = \u0275\u0275nextContext().$implicit;
    const score_r60 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", check_r59.deduction ? ctx_r7.tokens().warning : ctx_r7.tokens().muted);
    \u0275\u0275classProp("py-1", score_r60.checks.length > 8)("py-1", score_r60.checks.length <= 8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", check_r59.deduction ? ctx_r7.deduction(check_r59.deduction) : "\u2014", " ");
  }
}
function ReportThemeBlockComponent_ng_template_21_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 182)(1, "td", 183);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 184)(5, "span", 185);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, ReportThemeBlockComponent_ng_template_21_For_24_Conditional_8_Template, 3, 6, "td", 186);
    \u0275\u0275elementStart(9, "td", 187);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ReportThemeBlockComponent_ng_template_21_For_24_Conditional_11_Template, 2, 7, "td", 188);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const check_r59 = ctx.$implicit;
    const score_r60 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("border-top", "1px solid " + ctx_r7.tokens().line);
    \u0275\u0275advance();
    \u0275\u0275classProp("py-1", score_r60.checks.length > 8)("py-1", score_r60.checks.length <= 8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(check_r59.label || \u0275\u0275pipeBind1(3, 23, check_r59.labelKey));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("py-1", score_r60.checks.length > 8)("py-1", score_r60.checks.length <= 8);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r7.toneColor(check_r59.status))("background", ctx_r7.tokens().card);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 25, ctx_r7.statusKey(check_r59.status)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.config().showFields && ctx_r7.tokens().showFields !== false ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("py-1", score_r60.checks.length > 8)("py-1", score_r60.checks.length <= 8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r7.points(check_r59.score));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.config().showDeductions && ctx_r7.tokens().showDeductions !== false ? 11 : -1);
  }
}
function ReportThemeBlockComponent_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 168)(1, "div", 169);
    \u0275\u0275template(2, ReportThemeBlockComponent_ng_template_21_Conditional_2_Template, 1, 1, "input", 170)(3, ReportThemeBlockComponent_ng_template_21_Conditional_3_Template, 3, 6, "p", 171);
    \u0275\u0275elementStart(4, "p", 172);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 173)(8, "table", 174)(9, "thead")(10, "tr")(11, "th", 175);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 176);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, ReportThemeBlockComponent_ng_template_21_Conditional_17_Template, 3, 3, "th", 176);
    \u0275\u0275elementStart(18, "th", 177);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, ReportThemeBlockComponent_ng_template_21_Conditional_21_Template, 3, 3, "th", 178);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275repeaterCreate(23, ReportThemeBlockComponent_ng_template_21_For_24_Template, 12, 27, "tr", 179, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const score_r60 = ctx.score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r7.effectiveSurface())("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.editingField() === "blockEyebrow" ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 19, "reportTheme.sample.checksNote", \u0275\u0275pureFunction1(28, _c7, score_r60.checkCount)));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("text-[10px]", score_r60.checks.length > 8)("text-[11px]", score_r60.checks.length <= 8);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 22, "reportTheme.sample.colCheck"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 24, "reportTheme.sample.colStatus"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.config().showFields && ctx_r7.tokens().showFields !== false ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 26, "reportTheme.sample.colScore"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r7.config().showDeductions && ctx_r7.tokens().showDeductions !== false ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(score_r60.checks);
  }
}
function ReportThemeBlockComponent_ng_template_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r61 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 180);
    \u0275\u0275listener("input", function ReportThemeBlockComponent_ng_template_23_Conditional_1_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r61);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineInput($event));
    })("blur", function ReportThemeBlockComponent_ng_template_23_Conditional_1_Template_input_blur_0_listener($event) {
      \u0275\u0275restoreView(_r61);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.commitInlineEdit($event));
    })("keydown", function ReportThemeBlockComponent_ng_template_23_Conditional_1_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r61);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onInlineKeydown($event));
    })("pointerdown", function ReportThemeBlockComponent_ng_template_23_Conditional_1_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r61);
      return \u0275\u0275resetView($event.stopPropagation());
    })("click", function ReportThemeBlockComponent_ng_template_23_Conditional_1_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r61);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", ctx_r7.editingDraft());
  }
}
function ReportThemeBlockComponent_ng_template_23_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(3);
    \u0275\u0275textInterpolate1(" ", ctx_r7.config().eyebrow, " ");
  }
}
function ReportThemeBlockComponent_ng_template_23_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "reportTheme.sample.sourcesTitle"), " ");
  }
}
function ReportThemeBlockComponent_ng_template_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r62 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 181);
    \u0275\u0275listener("dblclick", function ReportThemeBlockComponent_ng_template_23_Conditional_2_Template_p_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r62);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.startInlineEdit("blockEyebrow", ctx_r7.translateOrCustom(ctx_r7.config().eyebrow, "reportTheme.sample.sourcesTitle"), $event));
    });
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_23_Conditional_2_Conditional_1_Template, 1, 1)(2, ReportThemeBlockComponent_ng_template_23_Conditional_2_Conditional_2_Template, 2, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().accent);
    \u0275\u0275classProp("rt-editable", ctx_r7.editable());
    \u0275\u0275attribute("title", ctx_r7.editable() ? "Doble clic para editar t\xEDtulo" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.usesCustomEyebrow() ? 1 : 2);
  }
}
function ReportThemeBlockComponent_ng_template_23_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 195)(1, "span", 196);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 197);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 198);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const source_r63 = ctx.$implicit;
    const score_r64 = \u0275\u0275nextContext().score;
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("border-color", ctx_r7.tokens().line);
    \u0275\u0275classProp("text-[10", score_r64.sources.length > 7)("text-[12px]", score_r64.sources.length <= 7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(source_r63.name || \u0275\u0275pipeBind1(3, 13, source_r63.nameKey));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", source_r63.status === "ok" ? ctx_r7.tokens().success : source_r63.status === "error" ? ctx_r7.tokens().danger : ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 15, "reportTheme.sample.source" + (source_r63.status === "ok" ? "Ok" : source_r63.status === "error" ? "Error" : "Empty")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r7.tokens().muted);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(source_r63.consultedAt);
  }
}
function ReportThemeBlockComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 192);
    \u0275\u0275template(1, ReportThemeBlockComponent_ng_template_23_Conditional_1_Template, 1, 1, "input", 170)(2, ReportThemeBlockComponent_ng_template_23_Conditional_2_Template, 3, 6, "p", 171);
    \u0275\u0275elementStart(3, "div", 193);
    \u0275\u0275repeaterCreate(4, ReportThemeBlockComponent_ng_template_23_For_5_Template, 9, 17, "div", 194, _forTrack4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainer(6, 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const score_r64 = ctx.score;
    const ctx_r7 = \u0275\u0275nextContext();
    const bands_r55 = \u0275\u0275reference(8);
    \u0275\u0275styleProp("background", ctx_r7.theme() === "premium_dark" ? ctx_r7.effectiveSurface() : "transparent")("border-radius", ctx_r7.effectiveRadiusPx(), "px");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r7.editingField() === "blockEyebrow" ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("grid", score_r64.sources.length > 7)("grid-cols-2", score_r64.sources.length > 7)("gap-x-5", score_r64.sources.length > 7)("content-start", score_r64.sources.length > 7)("flex", score_r64.sources.length <= 7)("flex-col", score_r64.sources.length <= 7)("justify-between", score_r64.sources.length <= 7);
    \u0275\u0275advance();
    \u0275\u0275repeater(score_r64.sources);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", bands_r55)("ngTemplateOutletContext", \u0275\u0275pureFunction1(21, _c0, score_r64));
  }
}
var SEGMENT_COLORS = ["#2457d6", "#7c5cff", "#14b8a6", "#f0a202", "#3b82f6", "#ec4899"];
var ReportThemeBlockComponent = class _ReportThemeBlockComponent {
  constructor() {
    this._transloco = inject(TranslocoService);
    this.section = input.required();
    this.theme = input.required();
    this.tokens = input.required();
    this.score = input(null);
    this.format = input("percent");
    this.enabled = input(true);
    this.editable = input(false);
    this.inlineEdit = output();
    this.editingField = signal(null);
    this.editingDraft = signal("");
    this.kind = computed(() => themeBlockKindFromType(this.section().type));
    this.config = computed(() => readThemeBlockConfig(this.section().config));
    this.sectionStyle = computed(() => this.section().style ?? {});
    this.bodyFont = computed(() => this.sectionStyle().fontFamily || fontStack(this.tokens().bodyFont));
    this.displayFont = computed(() => this.sectionStyle().fontFamily || fontStack(this.tokens().displayFont));
    this.effectiveInk = computed(() => this.sectionStyle().color || this.tokens().ink);
    this.effectiveSurface = computed(() => {
      const bg = this.sectionStyle().backgroundColor;
      return bg && bg !== "transparent" ? bg : this.tokens().surface;
    });
    this.effectiveRadiusPx = computed(() => {
      const r = this.sectionStyle().borderRadius;
      return typeof r === "number" && Number.isFinite(r) ? r : null;
    });
    this.effectiveTextAlign = computed(() => this.sectionStyle().textAlign || null);
    this.effectiveFontWeight = computed(() => this.sectionStyle().fontWeight || null);
    this.effectiveFontStyle = computed(() => this.sectionStyle().fontStyle || null);
    this.effectiveTextDecoration = computed(() => this.sectionStyle().textDecoration || null);
    this.effectiveFontSizePx = computed(() => {
      const s = this.sectionStyle().fontSize;
      return typeof s === "number" && Number.isFinite(s) && s > 0 ? s : null;
    });
    this.shown = computed(() => this.enabled() ? this.score() : null);
  }
  translateOrCustom(custom, fallbackKey) {
    return custom?.trim() || this._transloco.translate(fallbackKey);
  }
  startInlineEdit(field, currentValue, event) {
    if (!this.editable())
      return;
    event.stopPropagation();
    event.preventDefault();
    this.editingField.set(field);
    this.editingDraft.set(currentValue);
    queueMicrotask(() => {
      const el = document.querySelector("[data-rt-inline-input]");
      el?.focus();
      el?.select();
    });
  }
  onInlineInput(event) {
    const target = event.target;
    this.editingDraft.set(target?.value ?? "");
  }
  commitInlineEdit(event) {
    event?.stopPropagation();
    const field = this.editingField();
    if (!field)
      return;
    const value = this.editingDraft().trim();
    this.editingField.set(null);
    this.inlineEdit.emit({ sectionId: this.section().id, field, value });
  }
  cancelInlineEdit(event) {
    event?.stopPropagation();
    this.editingField.set(null);
  }
  onInlineKeydown(event) {
    event.stopPropagation();
    if (event.key === "Enter") {
      event.preventDefault();
      this.commitInlineEdit(event);
    } else if (event.key === "Escape") {
      event.preventDefault();
      this.cancelInlineEdit(event);
    }
  }
  usesCustomEyebrow() {
    return this.config().eyebrow.trim().length > 0;
  }
  points(value) {
    return formatScore(value, this.format());
  }
  scaleMax() {
    return formatScaleMax(this.format());
  }
  weight(value) {
    return formatWeight(value);
  }
  deduction(value) {
    return formatDeduction(value, this.format());
  }
  statusKey(status) {
    if (status === "clear")
      return "reportTheme.sample.statusClear";
    if (status === "fail")
      return "reportTheme.sample.statusFail";
    return "reportTheme.sample.statusReview";
  }
  categoryScores(score) {
    return score.categories.map((category) => category.score);
  }
  enrollRows(score) {
    if (score.subjectRows?.length)
      return score.subjectRows;
    const driving = score.checks.find((check) => check.id === "driving");
    const vehicle = score.checks.find((check) => check.id === "vehicle");
    return [
      { label: this._transloco.translate("reportTheme.sample.person"), value: score.subjectName, ok: true },
      { label: score.documentLabel, value: score.documentMasked, ok: true },
      {
        label: this._transloco.translate("reportTheme.sample.license"),
        value: this._transloco.translate("reportTheme.sample.licenseShort", { klass: score.licenseClass }),
        ok: driving?.status === "clear"
      },
      {
        label: this._transloco.translate("reportTheme.sample.vehicle"),
        value: score.plate,
        ok: vehicle?.status === "clear"
      }
    ];
  }
  headlineLabel(score) {
    const t = this.tokens();
    if (score.decision === "approve" && t.headlineApprove?.trim())
      return t.headlineApprove.trim();
    if (score.decision === "review" && t.headlineReview?.trim())
      return t.headlineReview.trim();
    if (score.decision === "reject" && t.headlineReject?.trim())
      return t.headlineReject.trim();
    if (score.headlineText?.trim())
      return score.headlineText.trim();
    return this._transloco.translate(this.decisionKey(score.decision));
  }
  eyebrowLabel(score, fallbackKey) {
    if (this.usesCustomEyebrow())
      return this.config().eyebrow;
    if (this.tokens().eyebrow?.trim())
      return this.tokens().eyebrow.trim();
    if (score.eyebrowText?.trim())
      return score.eyebrowText.trim();
    return this._transloco.translate(fallbackKey);
  }
  coverHeadingLabel(score) {
    if (this.usesCustomEyebrow())
      return this.config().eyebrow;
    if (this.tokens().coverTitle?.trim())
      return this.tokens().coverTitle.trim();
    if (score.coverTitleText?.trim())
      return score.coverTitleText.trim();
    return this._transloco.translate("reportTheme.sample.titleDriver");
  }
  summaryLabel(score) {
    if (score.summaryText?.trim())
      return score.summaryText.trim();
    return this._transloco.translate(this.summaryKey(score.decision));
  }
  toneColor(tone) {
    const tokens = this.tokens();
    if (tone === "success" || tone === "clear" || tone === "approve")
      return tokens.success;
    if (tone === "danger" || tone === "fail" || tone === "reject")
      return tokens.danger;
    if (tone === "info")
      return tokens.accent;
    return tokens.warning;
  }
  decisionKey(decision) {
    if (decision === "approve")
      return "reportTheme.sample.headlineApprove";
    if (decision === "reject")
      return "reportTheme.sample.headlineReject";
    return "reportTheme.sample.headlineReview";
  }
  shortVerdictLabel(decision) {
    const locale = normalizeReportThemeLocale(this.tokens().locale);
    if (locale === "en") {
      if (decision === "approve")
        return "Approved";
      if (decision === "reject")
        return "Rejected";
      return "Manual review";
    }
    if (locale === "pt") {
      if (decision === "approve")
        return "Aprovado";
      if (decision === "reject")
        return "Rejeitado";
      return "Revis\xE3o manual";
    }
    if (decision === "approve")
      return "Aprobado";
    if (decision === "reject")
      return "Rechazado";
    return "Revisi\xF3n manual";
  }
  summaryKey(decision) {
    return decision === "approve" ? "reportTheme.sample.summaryApprove" : "reportTheme.sample.summaryReview";
  }
  semiDash(value) {
    const length = Math.PI * 84;
    const filled = length * Math.max(0, Math.min(1, value));
    return `${filled} ${length}`;
  }
  ringDash(value, radius) {
    const length = 2 * Math.PI * radius;
    const filled = length * Math.max(0, Math.min(1, value));
    return `${filled} ${length}`;
  }
  sharePercent(score, weight) {
    return Math.round(categoryShare({ score, weight }) * 1e3) / 10;
  }
  segmentColor(index) {
    return SEGMENT_COLORS[index % SEGMENT_COLORS.length];
  }
  barHeight(score) {
    return Math.max(8, Math.round(Math.max(0, Math.min(1, score)) * 100));
  }
  radarShape(scores) {
    return radarPolygon(scores, 80, 78, 52);
  }
  radarRing(scale) {
    return radarPolygon(scoresOf(scale), 80, 78, 52);
  }
  labelPoint(index, count) {
    return radarLabelPoint(index, count, 80, 78, 68);
  }
  axisEnd(index, count) {
    return radarPoint(index, count, 1, 80, 78, 52);
  }
  static {
    this.\u0275fac = function ReportThemeBlockComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportThemeBlockComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportThemeBlockComponent, selectors: [["report-theme-block"]], inputs: { section: [1, "section"], theme: [1, "theme"], tokens: [1, "tokens"], score: [1, "score"], format: [1, "format"], enabled: [1, "enabled"], editable: [1, "editable"] }, outputs: { inlineEdit: "inlineEdit" }, decls: 25, vars: 15, consts: [["wordmark", ""], ["verified", ""], ["bands", ""], ["cover", ""], ["gauge", ""], ["stats", ""], ["kpi", ""], ["categories", ""], ["findings", ""], ["checks", ""], ["sources", ""], [1, "box-border", "flex", "h-full", "min-h-0", "flex-col", "overflow-hidden"], [1, "flex", "h-full", "items-center", "justify-center", "rounded-2xl", "border", "border-dashed", "px-4", "text-center", "text-[12px]", 3, "border-color", "color", "background"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "flex", "h-full", "items-center", "justify-center", "rounded-2xl", "border", "border-dashed", "px-4", "text-center", "text-[12px]"], ["alt", "", 1, "h-7", "max-w-[140px]", "object-contain", "object-left", 3, "src"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[180px]", "text-[18px]", "font-extrabold", 3, "value"], [1, "text-[22px]", "font-extrabold", "leading-none", "tracking-[-0.04em]", 3, "rt-editable", "color", "font-family"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[180px]", "text-[18px]", "font-extrabold", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "text-[22px]", "font-extrabold", "leading-none", "tracking-[-0.04em]", 3, "dblclick"], [1, "text-[11px]", 3, "color"], [1, "text-[11px]"], [1, "mt-auto", "flex", "items-end", "justify-between", "gap-4", "pt-2", "text-[9px]", "leading-snug"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[70%]", "text-[10px]", 3, "value"], [1, "m-0", "max-w-[70%]", 3, "rt-editable"], [1, "m-0", "text-right"], [1, "font-semibold"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[70%]", "text-[10px]", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "m-0", "max-w-[70%]", 3, "dblclick"], [1, "flex", "h-full", "flex-col"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-center", "gap-2"], [3, "ngTemplateOutlet"], [1, "text-right", "text-[10px]", "leading-tight"], [1, "mt-0.5", "font-medium", 3, "color"], [1, "h-4", "w-px"], [1, "mt-0.5", "font-medium"], [1, "mb-1", "mt-6", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.16em]"], [1, "m-0", "text-[40px]", "font-extrabold", "leading-[0.95]", "tracking-[-0.04em]"], [1, "mb-0", "mt-3", "text-[13px]"], [1, "mt-4", "h-px", "w-full"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "mt-2", "text-[10px]", "font-semibold", "uppercase", 3, "value"], [1, "m-0", "mt-2", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.12em]", 3, "rt-editable", "color"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "mt-1", "text-[24px]", "font-extrabold", 3, "value"], [1, "m-0", "mt-1", "text-[26px]", "font-extrabold", "leading-tight", "tracking-[-0.03em]", 3, "rt-editable", "font-family", "color"], [1, "m-0", "mt-1", "text-[13px]", "font-semibold", "uppercase", "tracking-[0.08em]", 3, "color"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "mt-2", "text-[10px]", "font-semibold", "uppercase", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "m-0", "mt-2", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.12em]", 3, "dblclick"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "mt-1", "text-[24px]", "font-extrabold", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "m-0", "mt-1", "text-[26px]", "font-extrabold", "leading-tight", "tracking-[-0.03em]", 3, "dblclick"], [1, "m-0", "mt-1", "text-[13px]", "font-semibold", "uppercase", "tracking-[0.08em]"], [1, "flex", "h-full", "flex-col", "justify-between", "rounded-[22px]", "px-5", "py-4", 3, "background", "border-radius"], [1, "flex", "h-full", "items-center", "gap-5"], [1, "grid", "h-full", "grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.7fr))]", "gap-2"], [1, "flex", "h-full", "flex-col", "justify-between", "rounded-[22px]", "px-5", "py-4"], [1, "mb-2.5", "flex", "gap-1.5"], [1, "h-1", "flex-1", "rounded-full", 3, "background"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[320px]", "text-[11px]", "font-semibold", 3, "value"], [1, "m-0", "text-[11px]", "font-semibold", 3, "rt-editable", "color"], [1, "m-0", "mt-1", "text-[28px]", "font-extrabold", "leading-tight", "tracking-[-0.04em]", 3, "rt-editable", "font-family", "color"], [1, "m-0", "mt-1", "line-clamp-2", "text-[12px]", "leading-snug"], [1, "my-3", "grid", "grid-cols-[190px_minmax(0,1fr)]", "items-center", "gap-4"], [1, "flex", "flex-col", "items-center"], ["viewBox", "0 0 200 118", 1, "h-[118px]", "w-[184px]"], ["d", "M16 100 A84 84 0 0 1 184 100", "fill", "none", "stroke-width", "14", "stroke-linecap", "round"], ["x", "100", "y", "86", "text-anchor", "middle", "font-size", "36", "font-weight", "800"], ["x", "100", "y", "104", "text-anchor", "middle", "font-size", "8"], [1, "mt-1", "rounded-full", "px-4", "py-1", "text-[12px]", "font-bold", "text-white"], [1, "flex", "flex-col", "gap-2"], [1, "flex", "items-center", "gap-2.5", "rounded-xl", "px-3", "py-2", 3, "background"], [1, "border-t", "pt-2"], [1, "h-1", "flex-1", "rounded-full"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[320px]", "text-[11px]", "font-semibold", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "m-0", "text-[11px]", "font-semibold", 3, "dblclick"], [1, "m-0", "mt-1", "text-[28px]", "font-extrabold", "leading-tight", "tracking-[-0.04em]", 3, "dblclick"], [1, "flex", "items-center", "gap-2.5", "rounded-xl", "px-3", "py-2"], [1, "flex", "h-6", "w-6", "shrink-0", "items-center", "justify-center", "rounded-full"], ["viewBox", "0 0 20 20", "fill", "none", "stroke-width", "2.4", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "h-3.5", "w-3.5"], [1, "min-w-0", "flex-1"], [1, "block", "text-[9px]", "font-semibold", "uppercase", "tracking-wide"], [1, "block", "truncate", "text-[12px]", "font-semibold"], [1, "shrink-0", "whitespace-nowrap", "text-[10px]", "font-semibold"], ["d", "M4.5 10.5l3.5 3.5 7.5-8"], ["d", "M10 6v4.5M10 14h.01"], [1, "relative", "h-[150px]", "w-[150px]", "shrink-0"], ["viewBox", "0 0 120 120", 1, "h-full", "w-full"], ["cx", "60", "cy", "60", "r", "46", "fill", "none", "stroke-width", "4"], ["cx", "60", "cy", "60", "r", "46", "fill", "none", "stroke-width", "4", "stroke-linecap", "round", "transform", "rotate(-90 60 60)"], ["x", "60", "y", "58", "text-anchor", "middle", "font-size", "32", "font-weight", "800"], ["x", "60", "y", "76", "text-anchor", "middle", "font-size", "8"], [1, "m-0", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]"], [1, "m-0", "mt-1", "text-[28px]", "font-semibold", "leading-none"], [1, "m-0", "mt-2", "text-[12px]", "leading-snug"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "px-3"], ["viewBox", "0 0 120 120", 1, "h-[120px]", "w-[120px]", "shrink-0"], ["cx", "60", "cy", "60", "r", "42", "fill", "none", "stroke-width", "10"], ["cx", "60", "cy", "60", "r", "42", "fill", "none", "stroke-width", "10", "stroke-linecap", "round", "transform", "rotate(-90 60 60)"], ["x", "60", "y", "58", "text-anchor", "middle", "font-size", "26", "font-weight", "800"], ["x", "60", "y", "74", "text-anchor", "middle", "font-size", "8"], [1, "min-w-0"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "text-[10px]", "font-semibold", "uppercase", 3, "value"], [1, "m-0", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.12em]", 3, "rt-editable", "color"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "mt-1", "text-[11px]", "font-bold", 3, "value"], [1, "mt-1", "inline-flex", "rounded-full", "px-2.5", "py-1", "text-[11px]", "font-bold", "text-white", 3, "rt-editable", "background"], [1, "m-0", "mt-1", "text-[10px]", "leading-snug"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "text-[10px]", "font-semibold", "uppercase", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "m-0", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.12em]", 3, "dblclick"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "mt-1", "text-[11px]", "font-bold", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "mt-1", "inline-flex", "rounded-full", "px-2.5", "py-1", "text-[11px]", "font-bold", "text-white", 3, "dblclick"], [1, "mt-2", "flex", "flex-wrap", "gap-x-4", "gap-y-1", "text-[11px]"], [1, "flex", "flex-col", "justify-center", "rounded-2xl", "px-3"], [1, "text-[9px]", "font-semibold", "uppercase", "tracking-[0.12em]"], [1, "text-[22px]", "font-extrabold", "leading-none"], [1, "mt-1", "h-1", "w-10", "rounded-full"], [1, "mt-1", "text-[9px]", "leading-tight"], [1, "grid", "h-full", "gap-2.5", 3, "grid-cols-2", "grid-cols-3"], [1, "flex", "h-full", "flex-col", "gap-2"], [1, "flex", "h-full", "flex-col", "rounded-2xl", "px-3", "py-2", 3, "background", "border-radius"], [1, "mt-2", "flex", "min-h-0", "flex-1", "flex-col", "justify-between"], [1, "grid", "grid-cols-[140px_minmax(0,1fr)_auto_auto]", "items-baseline", "gap-3", "text-[13px]"], [1, "border-b", "border-dotted"], [1, "font-semibold", "tabular-nums"], [1, "grid", "h-full", "gap-2.5"], [1, "flex", "flex-col", "justify-center", "rounded-2xl", "px-4", "py-3", 3, "background", "border-radius"], [1, "flex", "flex-col", "justify-center", "rounded-2xl", "px-4", "py-3"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "truncate", "text-[12px]", "font-semibold"], [1, "text-[16px]", "font-extrabold", "tabular-nums"], [1, "mt-2", "h-1.5", "overflow-hidden", "rounded-full"], [1, "h-full", "rounded-full"], [1, "mt-1.5", "text-[10px]", 3, "color"], [1, "mt-1.5", "text-[10px]"], [1, "rounded-2xl", "px-3", "py-2"], [1, "m-0", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.12em]"], [1, "mt-2", "flex", "h-3", "overflow-hidden", "rounded-full"], [3, "width", "background"], [1, "min-w-[8px]", "flex-1"], [1, "mt-1.5", "flex", "flex-wrap", "gap-x-3", "gap-y-1", "text-[9px]"], [1, "inline-flex", "items-center", "gap-1"], [1, "m-0", "mt-1", "text-[10px]", "font-medium"], [1, "grid", "min-h-0", "flex-1", "grid-cols-2", "gap-2"], [1, "flex", "flex-col", "rounded-2xl", "px-3", "py-2"], [1, "mt-2", "flex", "min-h-0", "flex-1", "items-end", "gap-2"], [1, "flex", "min-w-0", "flex-1", "flex-col", "items-center", "justify-end", "gap-1"], [1, "rounded-2xl", "px-2", "py-2"], [1, "m-0", "px-1", "text-[10px]", "font-semibold", "uppercase", "tracking-[0.12em]"], ["viewBox", "0 0 160 156", 1, "mx-auto", "h-[150px]", "w-full"], ["fill", "none", "stroke-width", "1"], ["fill-opacity", "0.25", "stroke-width", "1.5"], [1, "h-1.5", "w-1.5", "rounded-full"], [1, "text-[10px]", "font-bold", "tabular-nums"], [1, "w-full", "rounded-t-md"], [1, "line-clamp-2", "text-center", "text-[8px]", "leading-tight"], ["x1", "80", "y1", "78"], ["text-anchor", "middle", "font-size", "7"], [1, "flex", "h-full", "flex-col", "rounded-2xl", "px-3", "py-2"], [1, "flex", "items-baseline", "justify-between", "text-[12px]"], [1, "font-bold", "tabular-nums"], [1, "mt-1", "h-1.5", "overflow-hidden", "rounded-full"], [1, "text-[9px]", 3, "color"], [1, "text-[9px]"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "text-[11px]", "font-semibold", 3, "value"], [1, "mt-1.5", "flex", "min-h-0", "flex-1", "flex-col", "gap-1.5"], [1, "flex", "items-start", "gap-2", "rounded-xl", "px-2.5", "py-1.5", 3, "background", "border-radius"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "text-[11px]", "font-semibold", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "flex", "items-start", "gap-2", "rounded-xl", "px-2.5", "py-1.5"], [1, "mt-1", "h-2", "w-2", "shrink-0", "rounded-full"], [1, "m-0", "text-[11px]", "leading-snug"], [1, "flex", "h-full", "flex-col", "overflow-hidden", "rounded-2xl"], [1, "flex", "items-center", "justify-between", "px-3", "py-2"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[240px]", "text-[11px]", "font-semibold", "uppercase", 3, "value"], [1, "m-0", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.12em]", 3, "rt-editable", "color"], [1, "m-0", "text-[10px]"], [1, "min-h-0", "flex-1", "overflow-auto"], [1, "w-full", "border-collapse", "text-left"], [1, "px-3", "py-1", "font-medium"], [1, "px-2", "py-1", "font-medium"], [1, "px-2", "py-1", "text-right", "font-medium"], [1, "px-3", "py-1", "text-right", "font-medium"], [1, "align-top", 3, "border-top"], ["type", "text", "data-rt-inline-input", "", 1, "rt-inline-input", "max-w-[240px]", "text-[11px]", "font-semibold", "uppercase", 3, "input", "blur", "keydown", "pointerdown", "click", "value"], [1, "m-0", "text-[11px]", "font-semibold", "uppercase", "tracking-[0.12em]", 3, "dblclick"], [1, "align-top"], [1, "px-3", "font-semibold"], [1, "px-2"], [1, "inline-flex", "rounded-full", "px-2", "py-0.5", "text-[10px]", "font-semibold"], [1, "px-2", 3, "py-1", "color"], [1, "px-2", "text-right", "font-semibold", "tabular-nums"], [1, "px-3", "text-right", "tabular-nums", 3, "py-1", "color"], [1, "mr-2", "inline-block"], [1, "font-medium"], [1, "px-3", "text-right", "tabular-nums"], [1, "flex", "h-full", "flex-col", "rounded-2xl", "px-3", "py-2.5"], [1, "mt-2", "min-h-0", "flex-1", "overflow-auto"], [1, "grid", "grid-cols-[minmax(0,1fr)_auto_auto]", "items-center", "gap-2", "border-b", "py-1", 3, "text-[10", "text-[12px]", "border-color"], [1, "grid", "grid-cols-[minmax(0,1fr)_auto_auto]", "items-center", "gap-2", "border-b", "py-1"], [1, "truncate", "font-medium"], [1, "whitespace-nowrap", "text-[10px]", "font-semibold"], [1, "tabular-nums", "text-[10px]"]], template: function ReportThemeBlockComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 11);
        \u0275\u0275template(1, ReportThemeBlockComponent_Conditional_1_Template, 6, 1)(2, ReportThemeBlockComponent_Conditional_2_Template, 3, 9, "div", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275template(3, ReportThemeBlockComponent_ng_template_3_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(5, ReportThemeBlockComponent_ng_template_5_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(7, ReportThemeBlockComponent_ng_template_7_Template, 8, 9, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(9, ReportThemeBlockComponent_ng_template_9_Template, 14, 13, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(11, ReportThemeBlockComponent_ng_template_11_Template, 3, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(13, ReportThemeBlockComponent_ng_template_13_Template, 17, 22, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(15, ReportThemeBlockComponent_ng_template_15_Template, 10, 20, "ng-template", null, 6, \u0275\u0275templateRefExtractor)(17, ReportThemeBlockComponent_ng_template_17_Template, 4, 1, "ng-template", null, 7, \u0275\u0275templateRefExtractor)(19, ReportThemeBlockComponent_ng_template_19_Template, 7, 5, "ng-template", null, 8, \u0275\u0275templateRefExtractor)(21, ReportThemeBlockComponent_ng_template_21_Template, 25, 30, "ng-template", null, 9, \u0275\u0275templateRefExtractor)(23, ReportThemeBlockComponent_ng_template_23_Template, 7, 23, "ng-template", null, 10, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_18_0;
        \u0275\u0275styleProp("color", ctx.effectiveInk())("font-family", ctx.bodyFont())("text-align", ctx.effectiveTextAlign())("font-weight", ctx.effectiveFontWeight())("font-style", ctx.effectiveFontStyle())("text-decoration", ctx.effectiveTextDecoration())("font-size", ctx.effectiveFontSizePx(), "px");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_18_0 = ctx.shown()) ? 1 : 2, tmp_18_0);
      }
    }, dependencies: [CommonModule, NgTemplateOutlet, TranslocoModule, TranslocoPipe], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n  min-height: 0;\n  box-sizing: border-box;\n}\n.rt-editable[_ngcontent-%COMP%] {\n  cursor: text;\n  border-radius: 4px;\n  transition: outline-color 120ms ease, background-color 120ms ease;\n}\n.rt-editable[_ngcontent-%COMP%]:hover {\n  outline: 1px dashed rgba(129, 140, 248, 0.8);\n  outline-offset: 2px;\n}\n.rt-inline-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 80px;\n  background: rgba(15, 23, 42, 0.85);\n  color: #ffffff;\n  border: 1px solid #818cf8;\n  border-radius: 6px;\n  padding: 2px 6px;\n  font: inherit;\n  line-height: inherit;\n  letter-spacing: inherit;\n  outline: none;\n}\n/*# sourceMappingURL=report-theme-block.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportThemeBlockComponent, [{
    type: Component,
    args: [{ selector: "report-theme-block", standalone: true, imports: [CommonModule, TranslocoModule], template: `<div
    class="box-border flex h-full min-h-0 flex-col overflow-hidden"
    [style.color]="effectiveInk()"
    [style.font-family]="bodyFont()"
    [style.text-align]="effectiveTextAlign()"
    [style.font-weight]="effectiveFontWeight()"
    [style.font-style]="effectiveFontStyle()"
    [style.text-decoration]="effectiveTextDecoration()"
    [style.font-size.px]="effectiveFontSizePx()"
>
    @if (shown(); as score) {
        @switch (kind()) {
            @case ('coverPage') {
                <ng-container [ngTemplateOutlet]="cover" [ngTemplateOutletContext]="{ score: score }" />
            }
            @case ('scoreGauge') {
                <ng-container [ngTemplateOutlet]="gauge" [ngTemplateOutletContext]="{ score: score }" />
            }
            @case ('categoryBreakdown') {
                <ng-container [ngTemplateOutlet]="categories" [ngTemplateOutletContext]="{ score: score }" />
            }
            @case ('checkTable') {
                <ng-container [ngTemplateOutlet]="checks" [ngTemplateOutletContext]="{ score: score }" />
            }
            @case ('findings') {
                <ng-container [ngTemplateOutlet]="findings" [ngTemplateOutletContext]="{ score: score }" />
            }
            @case ('sources') {
                <ng-container [ngTemplateOutlet]="sources" [ngTemplateOutletContext]="{ score: score }" />
            }
        }
    } @else {
        <div
            class="flex h-full items-center justify-center rounded-2xl border border-dashed px-4 text-center text-[12px]"
            [style.border-color]="tokens().line"
            [style.color]="tokens().muted"
            [style.background]="tokens().card"
        >
            {{ 'reportTheme.scoreOff' | transloco }}
        </div>
    }
</div>

<ng-template #wordmark>
    @if (tokens().logo) {
        <img [src]="tokens().logo" alt="" class="h-7 max-w-[140px] object-contain object-left" />
    } @else if (editingField() === 'logoText') {
        <input
            type="text"
            data-rt-inline-input
            class="rt-inline-input max-w-[180px] text-[18px] font-extrabold"
            [value]="editingDraft()"
            (input)="onInlineInput($event)"
            (blur)="commitInlineEdit($event)"
            (keydown)="onInlineKeydown($event)"
            (pointerdown)="$event.stopPropagation()"
            (click)="$event.stopPropagation()"
        />
    } @else {
        <span
            class="text-[22px] font-extrabold leading-none tracking-[-0.04em]"
            [class.rt-editable]="editable()"
            [attr.title]="editable() ? 'Doble clic para editar marca' : null"
            [style.color]="tokens().brand"
            [style.font-family]="displayFont()"
            (dblclick)="startInlineEdit('logoText', tokens().logoText || 'verifik', $event)"
        >{{ tokens().logoText || 'verifik' }}</span>
    }
</ng-template>

<ng-template #verified>
    @if (tokens().showVerifiedBadge !== false) {
        <span class="text-[11px]" [style.color]="tokens().muted">{{ 'reportTheme.sample.verifiedWith' | transloco }}</span>
    }
</ng-template>

<ng-template #bands let-score="score">
    <div class="mt-auto flex items-end justify-between gap-4 pt-2 text-[9px] leading-snug" [style.color]="tokens().muted">
        @if (editingField() === 'legalNote') {
            <input
                type="text"
                data-rt-inline-input
                class="rt-inline-input max-w-[70%] text-[10px]"
                [value]="editingDraft()"
                (input)="onInlineInput($event)"
                (blur)="commitInlineEdit($event)"
                (keydown)="onInlineKeydown($event)"
                (pointerdown)="$event.stopPropagation()"
                (click)="$event.stopPropagation()"
            />
        } @else {
            <p
                class="m-0 max-w-[70%]"
                [class.rt-editable]="editable()"
                [attr.title]="editable() ? 'Doble clic para editar nota legal' : null"
                (dblclick)="startInlineEdit('legalNote', translateOrCustom(tokens().legalNote, 'reportTheme.sample.bands'), $event)"
            >{{ tokens().legalNote?.trim() || ('reportTheme.sample.bands' | transloco) }}</p>
        }
        <p class="m-0 text-right">
            {{ 'reportTheme.sample.code' | transloco }}
            <span class="font-semibold" [style.color]="effectiveInk()">{{ score.verificationCode }}</span>
        </p>
    </div>
</ng-template>

<ng-template #cover let-score="score">
    <div class="flex h-full flex-col">
        <div class="flex items-start justify-between gap-3">
            <div class="flex min-w-0 items-center gap-2">
                <ng-container [ngTemplateOutlet]="wordmark" />
                @if (theme() !== 'editorial' && tokens().showVerifiedBadge !== false) {
                    <span class="h-4 w-px" [style.background]="tokens().line"></span>
                    <ng-container [ngTemplateOutlet]="verified" />
                }
            </div>
            <div class="text-right text-[10px] leading-tight" [style.color]="tokens().muted">
                <div>{{ 'reportTheme.sample.reportNo' | transloco: { number: score.reportNumber } }}</div>
                <div>{{ score.issuedLabel }}</div>
                @if (theme() === 'dashboard') {
                    <div class="mt-0.5 font-medium" [style.color]="tokens().ink">
                        {{ score.subjectName }} \xB7 {{ score.documentLabel }} {{ score.documentMasked }}@if (score.plate && score.plate !== '\u2014') { \xB7 {{ score.plate }} }
                    </div>
                }
            </div>
        </div>

        @if (theme() === 'editorial') {
            <p class="mb-1 mt-6 text-[11px] font-semibold uppercase tracking-[0.16em]" [style.color]="tokens().accent">
                {{ eyebrowLabel(score, 'reportTheme.sample.eyebrowChile') }}
            </p>
            <h1 class="m-0 text-[40px] font-extrabold leading-[0.95] tracking-[-0.04em]" [style.font-family]="displayFont()">
                {{ score.subjectName }}
            </h1>
            <p class="mb-0 mt-3 text-[13px]" [style.color]="tokens().muted">
                {{ score.documentLabel }} {{ score.documentMasked }}@if (score.plate && score.plate !== '\u2014') { \xB7 {{ 'reportTheme.sample.fieldPlate' | transloco }} {{ score.plate }} }
            </p>
            <div class="mt-4 h-px w-full" [style.background]="tokens().ink"></div>
        } @else if (theme() === 'dashboard' || theme() === 'premium_dark') {
            @if (editingField() === 'eyebrow') {
                <input
                    type="text"
                    data-rt-inline-input
                    class="rt-inline-input mt-2 text-[10px] font-semibold uppercase"
                    [value]="editingDraft()"
                    (input)="onInlineInput($event)"
                    (blur)="commitInlineEdit($event)"
                    (keydown)="onInlineKeydown($event)"
                    (pointerdown)="$event.stopPropagation()"
                    (click)="$event.stopPropagation()"
                />
            } @else {
                <p
                    class="m-0 mt-2 text-[10px] font-semibold uppercase tracking-[0.12em]"
                    [class.rt-editable]="editable()"
                    [attr.title]="editable() ? 'Doble clic para editar antet\xEDtulo' : null"
                    [style.color]="tokens().accent"
                    (dblclick)="startInlineEdit('eyebrow', eyebrowLabel(score, 'reportTheme.sample.eyebrowChile'), $event)"
                >
                    {{ eyebrowLabel(score, 'reportTheme.sample.eyebrowChile') }}
                </p>
            }
            @if (editingField() === 'coverTitle') {
                <input
                    type="text"
                    data-rt-inline-input
                    class="rt-inline-input mt-1 text-[24px] font-extrabold"
                    [value]="editingDraft()"
                    (input)="onInlineInput($event)"
                    (blur)="commitInlineEdit($event)"
                    (keydown)="onInlineKeydown($event)"
                    (pointerdown)="$event.stopPropagation()"
                    (click)="$event.stopPropagation()"
                />
            } @else {
                <h1
                    class="m-0 mt-1 text-[26px] font-extrabold leading-tight tracking-[-0.03em]"
                    [class.rt-editable]="editable()"
                    [attr.title]="editable() ? 'Doble clic para editar t\xEDtulo' : null"
                    [style.font-family]="displayFont()"
                    [style.color]="effectiveInk()"
                    (dblclick)="startInlineEdit('coverTitle', coverHeadingLabel(score), $event)"
                >
                    {{ coverHeadingLabel(score) }}
                </h1>
            }
            @if (theme() === 'premium_dark') {
                <p class="m-0 mt-1 text-[13px] font-semibold uppercase tracking-[0.08em]" [style.color]="tokens().brand">
                    {{ score.subjectName }}
                </p>
            }
        }
    </div>
</ng-template>

<ng-template #gauge let-score="score">
    @if (theme() === 'light_cards') {
        <div
            class="flex h-full flex-col justify-between rounded-[22px] px-5 py-4"
            [style.background]="effectiveSurface()"
            [style.border-radius.px]="effectiveRadiusPx()"
        >
            <div>
                <div class="mb-2.5 flex gap-1.5">
                    @for (tick of [0, 1, 2, 3]; track tick) {
                        <span class="h-1 flex-1 rounded-full" [style.background]="tokens().success"></span>
                    }
                </div>
                @if (editingField() === 'blockEyebrow') {
                    <input
                        type="text"
                        data-rt-inline-input
                        class="rt-inline-input max-w-[320px] text-[11px] font-semibold"
                        [value]="editingDraft()"
                        (input)="onInlineInput($event)"
                        (blur)="commitInlineEdit($event)"
                        (keydown)="onInlineKeydown($event)"
                        (pointerdown)="$event.stopPropagation()"
                        (click)="$event.stopPropagation()"
                    />
                } @else {
                    <p
                        class="m-0 text-[11px] font-semibold"
                        [class.rt-editable]="editable()"
                        [attr.title]="editable() ? 'Doble clic para editar antet\xEDtulo' : null"
                        [style.color]="tokens().accent"
                        (dblclick)="startInlineEdit('blockEyebrow', translateOrCustom(config().eyebrow, 'reportTheme.sample.completed'), $event)"
                    >
                        @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { {{ eyebrowLabel(score, 'reportTheme.sample.completed') }} }
                    </p>
                }
                @if (editingField() === 'headline') {
                    <input
                        type="text"
                        data-rt-inline-input
                        class="rt-inline-input mt-1 text-[24px] font-extrabold"
                        [value]="editingDraft()"
                        (input)="onInlineInput($event)"
                        (blur)="commitInlineEdit($event)"
                        (keydown)="onInlineKeydown($event)"
                        (pointerdown)="$event.stopPropagation()"
                        (click)="$event.stopPropagation()"
                    />
                } @else {
                    <h2
                        class="m-0 mt-1 text-[28px] font-extrabold leading-tight tracking-[-0.04em]"
                        [class.rt-editable]="editable()"
                        [attr.title]="editable() ? 'Doble clic para editar titular' : null"
                        [style.font-family]="displayFont()"
                        [style.color]="effectiveInk()"
                        (dblclick)="startInlineEdit('headline', headlineLabel(score), $event)"
                    >
                        {{ headlineLabel(score) }}
                    </h2>
                }
                <p class="m-0 mt-1 line-clamp-2 text-[12px] leading-snug" [style.color]="tokens().muted">
                    {{ summaryLabel(score) }}
                </p>
            </div>
            <div class="my-3 grid grid-cols-[190px_minmax(0,1fr)] items-center gap-4">
                <div class="flex flex-col items-center">
                    <svg viewBox="0 0 200 118" class="h-[118px] w-[184px]">
                        <path d="M16 100 A84 84 0 0 1 184 100" fill="none" [attr.stroke]="tokens().line" stroke-width="14" stroke-linecap="round" />
                        <path
                            d="M16 100 A84 84 0 0 1 184 100"
                            fill="none"
                            [attr.stroke]="toneColor(score.decision)"
                            stroke-width="14"
                            stroke-linecap="round"
                            [attr.stroke-dasharray]="semiDash(score.value)"
                        />
                        <text x="100" y="86" text-anchor="middle" [attr.fill]="effectiveInk()" font-size="36" font-weight="800">{{ points(score.value) }}</text>
                        <text x="100" y="104" text-anchor="middle" [attr.fill]="tokens().muted" font-size="8">VERIFICATION SCORE{{ format() === 'unit' ? ' / ' + scaleMax() : '' }}</text>
                    </svg>
                    <span
                        class="mt-1 rounded-full px-4 py-1 text-[12px] font-bold text-white"
                        [style.background]="toneColor(score.decision)"
                    >{{ shortVerdictLabel(score.decision) }}</span>
                </div>
                <div class="flex flex-col gap-2">
                    @for (row of enrollRows(score); track row.label) {
                        <div class="flex items-center gap-2.5 rounded-xl px-3 py-2" [style.background]="tokens().card">
                            <span
                                class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                                [style.background]="tokens().surface"
                            >
                                @if (row.ok) {
                                    <svg viewBox="0 0 20 20" class="h-3.5 w-3.5" fill="none" [attr.stroke]="tokens().success" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                                    </svg>
                                } @else {
                                    <svg viewBox="0 0 20 20" class="h-3.5 w-3.5" fill="none" [attr.stroke]="tokens().warning" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M10 6v4.5M10 14h.01" />
                                    </svg>
                                }
                            </span>
                            <span class="min-w-0 flex-1">
                                <span class="block text-[9px] font-semibold uppercase tracking-wide" [style.color]="tokens().muted">{{ row.label }}</span>
                                <span class="block truncate text-[12px] font-semibold" [style.color]="effectiveInk()">{{ row.value }}</span>
                            </span>
                            <span class="shrink-0 whitespace-nowrap text-[10px] font-semibold" [style.color]="toneColor(row.ok ? 'clear' : 'review')">
                                {{ (row.ok ? 'reportTheme.sample.statusClear' : 'reportTheme.sample.statusReview') | transloco }}
                            </span>
                        </div>
                    }
                </div>
            </div>
            <div class="border-t pt-2" [style.border-color]="tokens().line">
                <ng-container [ngTemplateOutlet]="stats" [ngTemplateOutletContext]="{ score: score }" />
            </div>
        </div>
    } @else if (theme() === 'editorial') {
        <div class="flex h-full items-center gap-5">
            <div class="relative h-[150px] w-[150px] shrink-0">
                <svg viewBox="0 0 120 120" class="h-full w-full">
                    <circle cx="60" cy="60" r="46" fill="none" [attr.stroke]="tokens().line" stroke-width="4" />
                    <circle
                        cx="60"
                        cy="60"
                        r="46"
                        fill="none"
                        [attr.stroke]="toneColor(score.decision)"
                        stroke-width="4"
                        stroke-linecap="round"
                        [attr.stroke-dasharray]="ringDash(score.value, 46)"
                        transform="rotate(-90 60 60)"
                    />
                    <text x="60" y="58" text-anchor="middle" [attr.fill]="tokens().ink" font-size="32" font-weight="800">{{ points(score.value) }}</text>
                    @if (format() === 'unit') {
                        <text x="60" y="76" text-anchor="middle" [attr.fill]="tokens().muted" font-size="8">{{ 'reportTheme.sample.ofScale' | transloco: { max: scaleMax() } }}</text>
                    }
                </svg>
            </div>
            <div class="min-w-0 flex-1">
                <p class="m-0 text-[11px] font-semibold uppercase tracking-[0.14em]" [style.color]="tokens().accent">
                    @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { VERIFICATION SCORE }
                </p>
                <h2 class="m-0 mt-1 text-[28px] font-semibold leading-none" [style.color]="toneColor(score.decision)" [style.font-family]="displayFont()">
                    {{ headlineLabel(score) }}
                </h2>
                <p class="m-0 mt-2 text-[12px] leading-snug" [style.color]="tokens().muted">{{ summaryLabel(score) }}</p>
                <ng-container [ngTemplateOutlet]="stats" [ngTemplateOutletContext]="{ score: score }" />
            </div>
        </div>
    } @else {
        <div class="grid h-full grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.7fr))] gap-2">
            <div class="flex items-center gap-3 rounded-2xl px-3" [style.background]="effectiveSurface()" [style.border-radius.px]="effectiveRadiusPx()">
                <svg viewBox="0 0 120 120" class="h-[120px] w-[120px] shrink-0">
                    <circle cx="60" cy="60" r="42" fill="none" [attr.stroke]="tokens().line" stroke-width="10" />
                    <circle
                        cx="60"
                        cy="60"
                        r="42"
                        fill="none"
                        [attr.stroke]="toneColor(score.decision)"
                        stroke-width="10"
                        stroke-linecap="round"
                        [attr.stroke-dasharray]="ringDash(score.value, 42)"
                        transform="rotate(-90 60 60)"
                    />
                    <text x="60" y="58" text-anchor="middle" [attr.fill]="effectiveInk()" font-size="26" font-weight="800">{{ points(score.value) }}</text>
                    @if (format() === 'unit') {
                        <text x="60" y="74" text-anchor="middle" [attr.fill]="tokens().muted" font-size="8">/{{ scaleMax() }}</text>
                    }
                </svg>
                <div class="min-w-0">
                    @if (editingField() === 'blockEyebrow') {
                        <input
                            type="text"
                            data-rt-inline-input
                            class="rt-inline-input text-[10px] font-semibold uppercase"
                            [value]="editingDraft()"
                            (input)="onInlineInput($event)"
                            (blur)="commitInlineEdit($event)"
                            (keydown)="onInlineKeydown($event)"
                            (pointerdown)="$event.stopPropagation()"
                            (click)="$event.stopPropagation()"
                        />
                    } @else {
                        <p
                            class="m-0 text-[10px] font-semibold uppercase tracking-[0.12em]"
                            [class.rt-editable]="editable()"
                            [attr.title]="editable() ? 'Doble clic para editar encabezado' : null"
                            [style.color]="tokens().accent"
                            (dblclick)="startInlineEdit('blockEyebrow', usesCustomEyebrow() ? config().eyebrow : 'VERIFICATION SCORE', $event)"
                        >
                            @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { VERIFICATION SCORE }
                        </p>
                    }
                    @if (editingField() === 'headline') {
                        <input
                            type="text"
                            data-rt-inline-input
                            class="rt-inline-input mt-1 text-[11px] font-bold"
                            [value]="editingDraft()"
                            (input)="onInlineInput($event)"
                            (blur)="commitInlineEdit($event)"
                            (keydown)="onInlineKeydown($event)"
                            (pointerdown)="$event.stopPropagation()"
                            (click)="$event.stopPropagation()"
                        />
                    } @else {
                        <span
                            class="mt-1 inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold text-white"
                            [class.rt-editable]="editable()"
                            [attr.title]="editable() ? 'Doble clic para editar titular de decisi\xF3n' : null"
                            [style.background]="toneColor(score.decision)"
                            (dblclick)="startInlineEdit('headline', headlineLabel(score), $event)"
                        >{{ headlineLabel(score) }}</span>
                    }
                    <p class="m-0 mt-1 text-[10px] leading-snug" [style.color]="tokens().muted">
                        {{ 'reportTheme.sample.profileRules' | transloco: { profile: score.profile, version: score.rulesVersion } }}
                    </p>
                </div>
            </div>
            <ng-container [ngTemplateOutlet]="kpi" [ngTemplateOutletContext]="{ label: 'reportTheme.sample.coverage', value: weight(score.coverage), hint: 'reportTheme.sample.documentMatches' }" />
            <ng-container [ngTemplateOutlet]="kpi" [ngTemplateOutletContext]="{ label: 'reportTheme.sample.confidence', value: ('reportTheme.sample.confidenceHigh' | transloco), hint: 'reportTheme.sample.documentMatches' }" />
            <ng-container [ngTemplateOutlet]="kpi" [ngTemplateOutletContext]="{ label: 'reportTheme.sample.checks', value: '' + score.checkCount, hint: 'reportTheme.sample.checksReview', hintParams: { count: score.reviewCount } }" />
        </div>
    }
</ng-template>

<ng-template #stats let-score="score">
    <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px]" [style.color]="tokens().muted">
        <span>{{ 'reportTheme.sample.coverage' | transloco }} <strong [style.color]="tokens().ink">{{ weight(score.coverage) }}</strong></span>
        <span>{{ 'reportTheme.sample.confidence' | transloco }} <strong [style.color]="tokens().ink">{{ 'reportTheme.sample.confidenceHigh' | transloco }}</strong></span>
        <span>{{ 'reportTheme.sample.checks' | transloco }} <strong [style.color]="tokens().ink">{{ score.checkCount }}</strong></span>
    </div>
</ng-template>

<ng-template #kpi let-label="label" let-value="value" let-hint="hint" let-hintParams="hintParams">
    <div class="flex flex-col justify-center rounded-2xl px-3" [style.background]="effectiveSurface()" [style.border-radius.px]="effectiveRadiusPx()">
        <div class="text-[9px] font-semibold uppercase tracking-[0.12em]" [style.color]="tokens().muted">{{ label | transloco }}</div>
        <div class="text-[22px] font-extrabold leading-none" [style.font-family]="displayFont()">{{ value }}</div>
        <div class="mt-1 h-1 w-10 rounded-full" [style.background]="tokens().accent"></div>
        <div class="mt-1 text-[9px] leading-tight" [style.color]="tokens().muted">{{ hint | transloco: hintParams }}</div>
    </div>
</ng-template>

<ng-template #categories let-score="score">
    @if (theme() === 'editorial') {
        <div class="flex h-full flex-col">
            <p class="m-0 text-[11px] font-semibold uppercase tracking-[0.14em]" [style.color]="tokens().accent">
                @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { {{ 'reportTheme.sample.categoryEyebrow' | transloco }} }
            </p>
            <div class="mt-2 flex min-h-0 flex-1 flex-col justify-between">
                @for (category of score.categories; track category.id) {
                    <div class="grid grid-cols-[140px_minmax(0,1fr)_auto_auto] items-baseline gap-3 text-[13px]">
                        <span>{{ category.label || (category.labelKey | transloco) }}</span>
                        <span class="border-b border-dotted" [style.border-color]="tokens().line"></span>
                        @if (config().showWeights && tokens().showWeights !== false) {
                            <span class="text-[11px]" [style.color]="tokens().muted">{{ 'reportTheme.sample.weight' | transloco }} {{ weight(category.weight) }}</span>
                        }
                        <span class="font-semibold tabular-nums">{{ points(category.score) }}</span>
                    </div>
                }
            </div>
        </div>
    } @else if (theme() === 'light_cards') {
        <div
            class="grid h-full gap-2.5"
            [class.grid-cols-2]="score.categories.length <= 4"
            [class.grid-cols-3]="score.categories.length > 4"
        >
            @for (category of score.categories; track category.id) {
                <div
                    class="flex flex-col justify-center rounded-2xl px-4 py-3"
                    [style.background]="effectiveSurface()"
                    [style.border-radius.px]="effectiveRadiusPx()"
                >
                    <div class="flex items-center justify-between gap-2">
                        <span class="truncate text-[12px] font-semibold">{{ category.label || (category.labelKey | transloco) }}</span>
                        <span class="text-[16px] font-extrabold tabular-nums">{{ points(category.score) }}</span>
                    </div>
                    <div class="mt-2 h-1.5 overflow-hidden rounded-full" [style.background]="tokens().line">
                        <div class="h-full rounded-full" [style.width.%]="category.score * 100" [style.background]="toneColor(category.score >= 0.9 ? 'success' : 'warning')"></div>
                    </div>
                    @if (config().showWeights && tokens().showWeights !== false) {
                        <div class="mt-1.5 text-[10px]" [style.color]="tokens().muted">{{ 'reportTheme.sample.weight' | transloco }} {{ weight(category.weight) }}</div>
                    }
                </div>
            }
        </div>
    } @else if (theme() === 'dashboard') {
        <div class="flex h-full flex-col gap-2">
            <div class="rounded-2xl px-3 py-2" [style.background]="tokens().surface">
                <p class="m-0 text-[10px] font-semibold uppercase tracking-[0.12em]" [style.color]="tokens().accent">
                    @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { {{ 'reportTheme.sample.howScore' | transloco }} }
                </p>
                <div class="mt-2 flex h-3 overflow-hidden rounded-full">
                    @for (category of score.categories; track category.id; let index = $index) {
                        <div [style.width.%]="sharePercent(category.score, category.weight)" [style.background]="segmentColor(index)"></div>
                    }
                    <div class="min-w-[8px] flex-1" [style.background]="tokens().line"></div>
                </div>
                <div class="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[9px]" [style.color]="tokens().muted">
                    @for (category of score.categories; track category.id; let index = $index) {
                        <span class="inline-flex items-center gap-1">
                            <span class="h-1.5 w-1.5 rounded-full" [style.background]="segmentColor(index)"></span>
                            {{ category.label || (category.labelKey | transloco) }} {{ sharePercent(category.score, category.weight) }}
                        </span>
                    }
                    <span>{{ 'reportTheme.sample.deductions' | transloco }} {{ points(score.deductions) }}</span>
                </div>
                <p class="m-0 mt-1 text-[10px] font-medium" [style.color]="toneColor(score.decision)">
                    {{ 'reportTheme.sample.weightedNote' | transloco: { average: points(score.weightedAverage), score: points(score.value) } }}
                </p>
            </div>
            <div class="grid min-h-0 flex-1 grid-cols-2 gap-2">
                <div class="flex flex-col rounded-2xl px-3 py-2" [style.background]="tokens().surface">
                    <p class="m-0 text-[10px] font-semibold uppercase tracking-[0.12em]" [style.color]="tokens().accent">{{ 'reportTheme.sample.categoryEyebrow' | transloco }}</p>
                    <div class="mt-2 flex min-h-0 flex-1 items-end gap-2">
                        @for (category of score.categories; track category.id) {
                            <div class="flex min-w-0 flex-1 flex-col items-center justify-end gap-1">
                                <span class="text-[10px] font-bold tabular-nums">{{ points(category.score) }}</span>
                                <div
                                    class="w-full rounded-t-md"
                                    [style.height.%]="barHeight(category.score)"
                                    [style.background]="toneColor(category.score >= 0.9 ? 'success' : 'warning')"
                                ></div>
                                <span class="line-clamp-2 text-center text-[8px] leading-tight" [style.color]="tokens().muted">{{ category.label || (category.labelKey | transloco) }}</span>
                            </div>
                        }
                    </div>
                </div>
                <div class="rounded-2xl px-2 py-2" [style.background]="tokens().surface">
                    <p class="m-0 px-1 text-[10px] font-semibold uppercase tracking-[0.12em]" [style.color]="tokens().accent">{{ 'reportTheme.sample.riskProfile' | transloco }}</p>
                    <svg viewBox="0 0 160 156" class="mx-auto h-[150px] w-full">
                        <polygon [attr.points]="radarRing(1)" fill="none" [attr.stroke]="tokens().line" stroke-width="1" />
                        <polygon [attr.points]="radarRing(0.5)" fill="none" [attr.stroke]="tokens().line" stroke-width="1" />
                        <polygon [attr.points]="radarShape(categoryScores(score))" [attr.fill]="tokens().accent" fill-opacity="0.25" [attr.stroke]="tokens().accent" stroke-width="1.5" />
                        @for (category of score.categories; track category.id; let index = $index) {
                            <line x1="80" y1="78" [attr.x2]="axisEnd(index, score.categories.length).x" [attr.y2]="axisEnd(index, score.categories.length).y" [attr.stroke]="tokens().line" />
                            <text
                                [attr.x]="labelPoint(index, score.categories.length).x"
                                [attr.y]="labelPoint(index, score.categories.length).y"
                                text-anchor="middle"
                                [attr.fill]="tokens().muted"
                                font-size="7"
                            >{{ category.label || (category.labelKey | transloco) }}</text>
                        }
                    </svg>
                </div>
            </div>
        </div>
    } @else {
        <div class="flex h-full flex-col rounded-2xl px-3 py-2" [style.background]="effectiveSurface()" [style.border-radius.px]="effectiveRadiusPx()">
            @if (editingField() === 'blockEyebrow') {
                <input
                    type="text"
                    data-rt-inline-input
                    class="rt-inline-input text-[10px] font-semibold uppercase"
                    [value]="editingDraft()"
                    (input)="onInlineInput($event)"
                    (blur)="commitInlineEdit($event)"
                    (keydown)="onInlineKeydown($event)"
                    (pointerdown)="$event.stopPropagation()"
                    (click)="$event.stopPropagation()"
                />
            } @else {
                <p
                    class="m-0 text-[10px] font-semibold uppercase tracking-[0.12em]"
                    [class.rt-editable]="editable()"
                    [attr.title]="editable() ? 'Doble clic para editar t\xEDtulo' : null"
                    [style.color]="tokens().accent"
                    (dblclick)="startInlineEdit('blockEyebrow', translateOrCustom(config().eyebrow, 'reportTheme.sample.categoryEyebrow'), $event)"
                >
                    @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { {{ 'reportTheme.sample.categoryEyebrow' | transloco }} }
                </p>
            }
            <div class="mt-2 flex min-h-0 flex-1 flex-col justify-between">
                @for (category of score.categories; track category.id) {
                    <div>
                        <div class="flex items-baseline justify-between text-[12px]">
                            <span>{{ category.label || (category.labelKey | transloco) }}</span>
                            <span class="font-bold tabular-nums">{{ points(category.score) }}</span>
                        </div>
                        <div class="mt-1 h-1.5 overflow-hidden rounded-full" [style.background]="tokens().line">
                            <div class="h-full rounded-full" [style.width.%]="category.score * 100" [style.background]="toneColor(category.score >= 0.9 ? 'success' : 'warning')"></div>
                        </div>
                        @if (config().showWeights && tokens().showWeights !== false) {
                            <div class="text-[9px]" [style.color]="tokens().muted">{{ 'reportTheme.sample.weight' | transloco }} {{ weight(category.weight) }}</div>
                        }
                    </div>
                }
            </div>
        </div>
    }
</ng-template>

<ng-template #findings let-score="score">
    <div class="flex h-full flex-col">
        @if (editingField() === 'blockEyebrow') {
            <input
                type="text"
                data-rt-inline-input
                class="rt-inline-input text-[11px] font-semibold"
                [value]="editingDraft()"
                (input)="onInlineInput($event)"
                (blur)="commitInlineEdit($event)"
                (keydown)="onInlineKeydown($event)"
                (pointerdown)="$event.stopPropagation()"
                (click)="$event.stopPropagation()"
            />
        } @else {
            <p
                class="m-0 text-[11px] font-semibold"
                [class.rt-editable]="editable()"
                [attr.title]="editable() ? 'Doble clic para editar t\xEDtulo' : null"
                [style.color]="tokens().accent"
                (dblclick)="startInlineEdit('blockEyebrow', translateOrCustom(config().eyebrow, theme() === 'light_cards' ? 'reportTheme.sample.findingsImportant' : 'reportTheme.sample.findingsKey'), $event)"
            >
                @if (usesCustomEyebrow()) {
                    {{ config().eyebrow }}
                } @else {
                    {{ (theme() === 'light_cards' ? 'reportTheme.sample.findingsImportant' : 'reportTheme.sample.findingsKey') | transloco }}
                }
            </p>
        }
        <div class="mt-1.5 flex min-h-0 flex-1 flex-col gap-1.5">
            @for (finding of score.findings; track finding.title || finding.titleKey) {
                <div class="flex items-start gap-2 rounded-xl px-2.5 py-1.5" [style.background]="effectiveSurface()" [style.border-radius.px]="effectiveRadiusPx()">
                    <span class="mt-1 h-2 w-2 shrink-0 rounded-full" [style.background]="toneColor(finding.tone)"></span>
                    <p class="m-0 text-[11px] leading-snug">
                        <strong>{{ finding.title || (finding.titleKey | transloco) }}</strong>
                        <span [style.color]="tokens().muted"> \u2014 {{ finding.detail || (finding.detailKey | transloco) }}</span>
                    </p>
                </div>
            }
        </div>
        <ng-container [ngTemplateOutlet]="bands" [ngTemplateOutletContext]="{ score: score }" />
    </div>
</ng-template>

<ng-template #checks let-score="score">
    <div class="flex h-full flex-col overflow-hidden rounded-2xl" [style.background]="effectiveSurface()" [style.border-radius.px]="effectiveRadiusPx()">
        <div class="flex items-center justify-between px-3 py-2">
            @if (editingField() === 'blockEyebrow') {
                <input
                    type="text"
                    data-rt-inline-input
                    class="rt-inline-input max-w-[240px] text-[11px] font-semibold uppercase"
                    [value]="editingDraft()"
                    (input)="onInlineInput($event)"
                    (blur)="commitInlineEdit($event)"
                    (keydown)="onInlineKeydown($event)"
                    (pointerdown)="$event.stopPropagation()"
                    (click)="$event.stopPropagation()"
                />
            } @else {
                <p
                    class="m-0 text-[11px] font-semibold uppercase tracking-[0.12em]"
                    [class.rt-editable]="editable()"
                    [attr.title]="editable() ? 'Doble clic para editar t\xEDtulo' : null"
                    [style.color]="tokens().accent"
                    (dblclick)="startInlineEdit('blockEyebrow', translateOrCustom(config().eyebrow, 'reportTheme.sample.checksTitle'), $event)"
                >
                    @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { {{ 'reportTheme.sample.checksTitle' | transloco }} }
                </p>
            }
            <p class="m-0 text-[10px]" [style.color]="tokens().muted">{{ 'reportTheme.sample.checksNote' | transloco: { count: score.checkCount } }}</p>
        </div>
        <div class="min-h-0 flex-1 overflow-auto">
        <table class="w-full border-collapse text-left" [class.text-[10px]]="score.checks.length > 8" [class.text-[11px]]="score.checks.length <= 8">
            <thead>
                <tr [style.color]="tokens().muted">
                    <th class="px-3 py-1 font-medium">{{ 'reportTheme.sample.colCheck' | transloco }}</th>
                    <th class="px-2 py-1 font-medium">{{ 'reportTheme.sample.colStatus' | transloco }}</th>
                    @if (config().showFields && tokens().showFields !== false) {
                        <th class="px-2 py-1 font-medium">{{ 'reportTheme.sample.colDetails' | transloco }}</th>
                    }
                    <th class="px-2 py-1 text-right font-medium">{{ 'reportTheme.sample.colScore' | transloco }}</th>
                    @if (config().showDeductions && tokens().showDeductions !== false) {
                        <th class="px-3 py-1 text-right font-medium">{{ 'reportTheme.sample.colDeduction' | transloco }}</th>
                    }
                </tr>
            </thead>
            <tbody>
                @for (check of score.checks; track check.id) {
                    <tr class="align-top" [style.border-top]="'1px solid ' + tokens().line">
                        <td class="px-3 font-semibold" [class.py-1]="score.checks.length > 8" [class.py-1.5]="score.checks.length <= 8">{{ check.label || (check.labelKey | transloco) }}</td>
                        <td class="px-2" [class.py-1]="score.checks.length > 8" [class.py-1.5]="score.checks.length <= 8">
                            <span
                                class="inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold"
                                [style.color]="toneColor(check.status)"
                                [style.background]="tokens().card"
                            >{{ statusKey(check.status) | transloco }}</span>
                        </td>
                        @if (config().showFields && tokens().showFields !== false) {
                            <td class="px-2" [class.py-1]="score.checks.length > 8" [class.py-1.5]="score.checks.length <= 8" [style.color]="tokens().muted">
                                @for (field of check.fields; track field.label || field.labelKey) {
                                    <span class="mr-2 inline-block"><span class="font-medium" [style.color]="tokens().ink">{{ field.label || (field.labelKey | transloco) }}:</span> {{ field.value }}</span>
                                }
                            </td>
                        }
                        <td class="px-2 text-right font-semibold tabular-nums" [class.py-1]="score.checks.length > 8" [class.py-1.5]="score.checks.length <= 8">{{ points(check.score) }}</td>
                        @if (config().showDeductions && tokens().showDeductions !== false) {
                            <td class="px-3 text-right tabular-nums" [class.py-1]="score.checks.length > 8" [class.py-1.5]="score.checks.length <= 8" [style.color]="check.deduction ? tokens().warning : tokens().muted">
                                {{ check.deduction ? deduction(check.deduction) : '\u2014' }}
                            </td>
                        }
                    </tr>
                }
            </tbody>
        </table>
        </div>
    </div>
</ng-template>

<ng-template #sources let-score="score">
    <div class="flex h-full flex-col rounded-2xl px-3 py-2.5" [style.background]="theme() === 'premium_dark' ? effectiveSurface() : 'transparent'" [style.border-radius.px]="effectiveRadiusPx()">
        @if (editingField() === 'blockEyebrow') {
            <input
                type="text"
                data-rt-inline-input
                class="rt-inline-input max-w-[240px] text-[11px] font-semibold uppercase"
                [value]="editingDraft()"
                (input)="onInlineInput($event)"
                (blur)="commitInlineEdit($event)"
                (keydown)="onInlineKeydown($event)"
                (pointerdown)="$event.stopPropagation()"
                (click)="$event.stopPropagation()"
            />
        } @else {
            <p
                class="m-0 text-[11px] font-semibold uppercase tracking-[0.12em]"
                [class.rt-editable]="editable()"
                [attr.title]="editable() ? 'Doble clic para editar t\xEDtulo' : null"
                [style.color]="tokens().accent"
                (dblclick)="startInlineEdit('blockEyebrow', translateOrCustom(config().eyebrow, 'reportTheme.sample.sourcesTitle'), $event)"
            >
                @if (usesCustomEyebrow()) { {{ config().eyebrow }} } @else { {{ 'reportTheme.sample.sourcesTitle' | transloco }} }
            </p>
        }
        <div
            class="mt-2 min-h-0 flex-1 overflow-auto"
            [class.grid]="score.sources.length > 7"
            [class.grid-cols-2]="score.sources.length > 7"
            [class.gap-x-5]="score.sources.length > 7"
            [class.content-start]="score.sources.length > 7"
            [class.flex]="score.sources.length <= 7"
            [class.flex-col]="score.sources.length <= 7"
            [class.justify-between]="score.sources.length <= 7"
        >
            @for (source of score.sources; track source.name || source.nameKey) {
                <div
                    class="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-b py-1"
                    [class.text-[10.5px]]="score.sources.length > 7"
                    [class.text-[12px]]="score.sources.length <= 7"
                    [style.border-color]="tokens().line"
                >
                    <span class="truncate font-medium">{{ source.name || (source.nameKey | transloco) }}</span>
                    <span class="whitespace-nowrap text-[10px] font-semibold" [style.color]="source.status === 'ok' ? tokens().success : source.status === 'error' ? tokens().danger : tokens().muted">
                        {{ ('reportTheme.sample.source' + (source.status === 'ok' ? 'Ok' : source.status === 'error' ? 'Error' : 'Empty')) | transloco }}
                    </span>
                    <span class="tabular-nums text-[10px]" [style.color]="tokens().muted">{{ source.consultedAt }}</span>
                </div>
            }
        </div>
        <ng-container [ngTemplateOutlet]="bands" [ngTemplateOutletContext]="{ score: score }" />
    </div>
</ng-template>
`, styles: ["/* angular:styles/component:scss;9693faad1e9719bcf7407fad0ea6fd235746853eabffcdcb164459824236f369;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-batch/report-theme/report-theme-block.component.ts */\n:host {\n  display: block;\n  height: 100%;\n  min-height: 0;\n  box-sizing: border-box;\n}\n.rt-editable {\n  cursor: text;\n  border-radius: 4px;\n  transition: outline-color 120ms ease, background-color 120ms ease;\n}\n.rt-editable:hover {\n  outline: 1px dashed rgba(129, 140, 248, 0.8);\n  outline-offset: 2px;\n}\n.rt-inline-input {\n  width: 100%;\n  min-width: 80px;\n  background: rgba(15, 23, 42, 0.85);\n  color: #ffffff;\n  border: 1px solid #818cf8;\n  border-radius: 6px;\n  padding: 2px 6px;\n  font: inherit;\n  line-height: inherit;\n  letter-spacing: inherit;\n  outline: none;\n}\n/*# sourceMappingURL=report-theme-block.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportThemeBlockComponent, { className: "ReportThemeBlockComponent", filePath: "src/app/modules/smart-batch/report-theme/report-theme-block.component.ts", lineNumber: 75 });
})();
var scoresOf = (scale) => Array.from({ length: 6 }, () => scale);

// src/app/modules/smart-batch/report-preview/report-sheet-flow.ts
var SHEET_FLOW_SLOP = 8;
var SHEET_BELOW_SLOP = 4;
function sharesX(left, right) {
  const leftW = left.width;
  const rightW = right.width;
  if (![left.left, leftW, right.left, rightW].every(Number.isFinite) || leftW <= 0 || rightW <= 0)
    return false;
  return left.left < right.left + rightW - 1 && right.left < left.left + leftW - 1;
}
function layoutFlowItems(items) {
  const placed = [...items].map((item, index) => ({ item, index })).sort((left, right) => left.item.top - right.item.top || left.index - right.index).map(({ item }) => __spreadProps(__spreadValues({}, item), {
    growth: item.growable && !item.capped ? Math.max(0, Math.round(item.natural - item.height)) : 0,
    shift: 0
  }));
  const stackedWith = (above, current) => !Number.isFinite(above.left) || !Number.isFinite(above.width) || above.width <= 0 || !Number.isFinite(current.left) || !Number.isFinite(current.width) || current.width <= 0 || sharesX(above, current);
  const newBottomOf = (item) => item.top + item.shift + item.height + item.growth;
  for (let index = 0; index < placed.length; index += 1) {
    const current = placed[index];
    const top = current.top;
    let follow = 0;
    let followBottom = -Infinity;
    for (let earlier = 0; earlier < index; earlier += 1) {
      const above = placed[earlier];
      const oldBottom = above.top + above.height;
      const growthPush = above.shift + above.growth;
      if (!stackedWith(above, current) || growthPush <= 0)
        continue;
      if (oldBottom <= top + SHEET_BELOW_SLOP) {
        const nearer = oldBottom > followBottom + 0.5;
        const tied = Math.abs(oldBottom - followBottom) <= 0.5;
        if (nearer || tied && growthPush > follow) {
          followBottom = oldBottom;
          follow = growthPush;
        }
        continue;
      }
      if (top + current.height > oldBottom + SHEET_BELOW_SLOP) {
        const clearance = oldBottom + growthPush - top;
        if (clearance > follow)
          follow = clearance;
      }
    }
    current.shift = follow;
    for (let earlier = 0; earlier < index; earlier += 1) {
      const above = placed[earlier];
      const oldBottom = above.top + above.height;
      const gap = top - oldBottom;
      if (gap < -SHEET_BELOW_SLOP || !stackedWith(above, current))
        continue;
      const blocked = placed.some((mid, midIndex) => {
        if (mid === above || mid === current || midIndex >= index)
          return false;
        if (!stackedWith(mid, current) || !stackedWith(mid, above))
          return false;
        return oldBottom <= mid.top + SHEET_BELOW_SLOP && mid.top + mid.height <= top + SHEET_BELOW_SLOP;
      });
      const keep = blocked ? 0 : Math.max(0, gap);
      const needed = newBottomOf(above) + keep - top;
      if (needed > current.shift)
        current.shift = needed;
    }
  }
  return placed.map((item) => __spreadProps(__spreadValues({}, item), {
    y: item.top + item.shift,
    h: item.height + item.growth
  }));
}
function bumpFlowPages(items, pageHeight, inset) {
  const stride = Math.max(1, pageHeight);
  let guard = 0;
  let changed = true;
  while (changed && guard < items.length + 2) {
    changed = false;
    guard += 1;
    const ordered = [...items].sort((left, right) => left.y - right.y || left.h - right.h);
    for (const item of ordered) {
      if (item.h > stride - inset)
        continue;
      const pageStart = Math.floor(Math.max(0, item.y) / stride) * stride;
      const local = item.y - pageStart;
      if (local + item.h <= stride || local <= inset)
        continue;
      const delta = pageStart + stride + inset - item.y;
      if (delta <= 0)
        continue;
      const floor = item.y + item.h - SHEET_BELOW_SLOP;
      for (const later of items) {
        if (later === item || later.y >= floor)
          later.y += delta;
      }
      changed = true;
      break;
    }
  }
  return items;
}
function packFlowRows(rowHeights, y, chrome, pageHeight, contentEnd, inset, firstBox, continuationChrome) {
  const stride = Math.max(1, pageHeight);
  const slices = [];
  let slice = null;
  const contChrome = continuationChrome != null ? Math.max(1, continuationChrome) : chrome;
  const open = (at) => {
    slice = {
      y: at,
      h: slices.length === 0 ? chrome : contChrome,
      start: slices.reduce((count, item) => count + item.count, 0),
      count: 0
    };
    slices.push(slice);
  };
  open(y);
  for (const raw of rowHeights) {
    const rowH = Math.max(1, Math.round(Number(raw) || 0));
    const pageStart = Math.floor(Math.max(0, slice.y) / stride) * stride;
    const pageRoom = pageStart + contentEnd - (slice.y + slice.h);
    const room = firstBox != null && slices.length === 1 ? Math.min(pageRoom, firstBox - slice.h) : pageRoom;
    if (slice.count > 0 && rowH > room)
      open(pageStart + stride + inset);
    slice.h += rowH;
    slice.count += 1;
  }
  return slices;
}
function crossesContent(y, h, pageHeight, contentEnd) {
  const pageStart = Math.floor(Math.max(0, y) / Math.max(1, pageHeight)) * pageHeight;
  return y + h > pageStart + contentEnd + 1;
}
function placeSheetFlow(items, pageHeight, contentEnd, inset) {
  if (!items.length || pageHeight < 1)
    return [];
  const end = Math.min(pageHeight, Math.max(inset + 1, contentEnd));
  const laid = bumpFlowPages(layoutFlowItems(items), pageHeight, inset).sort((left, right) => left.y - right.y || left.top - right.top || left.sectionId.localeCompare(right.sectionId));
  const slices = [];
  const placedBounds = [];
  for (const item of laid) {
    let effectiveY = item.y;
    for (const prev of placedBounds) {
      const horizontalOverlap = !Number.isFinite(prev.left) || !Number.isFinite(prev.width) || prev.width <= 0 || !Number.isFinite(item.left) || !Number.isFinite(item.width) || item.width <= 0 || sharesX(prev, item);
      if (!horizontalOverlap)
        continue;
      const authoredBelow = prev.authoredBottom <= item.top + SHEET_BELOW_SLOP;
      const pushedInto = prev.grew && prev.authoredTop <= item.top + SHEET_BELOW_SLOP;
      const stackedSameSpot = Math.abs(prev.authoredTop - item.top) <= 8 && prev.height >= 120 && item.height >= 120;
      if ((authoredBelow || pushedInto || stackedSameSpot) && prev.actualEnd + 12 > effectiveY) {
        effectiveY = Math.max(effectiveY, prev.actualEnd + 16);
      }
    }
    const authoredGlobal = item.authoredPage * pageHeight + item.authoredY;
    const overflowsBox = !!item.capped && item.natural > item.height + 2;
    const canSplit = item.growable && item.rowHeights.length > 1 && (crossesContent(effectiveY, item.h, pageHeight, end) || overflowsBox);
    if (!canSplit && item.h <= end - inset) {
      const pageStart = Math.floor(Math.max(0, effectiveY) / pageHeight) * pageHeight;
      const local = effectiveY - pageStart;
      if (local + item.h > end && local > inset) {
        effectiveY = pageStart + pageHeight + inset;
      }
    }
    const packed = canSplit ? packFlowRows(item.rowHeights, effectiveY, Math.max(1, item.chrome), pageHeight, end, inset, item.capped ? item.height : void 0, item.continuationChrome) : [{ y: effectiveY, h: item.h, start: 0, count: item.rowHeights.length }];
    const parts = packed.filter((part) => part.count > 0 || !canSplit);
    const lastPart = parts[parts.length - 1];
    const lastPartPage = lastPart ? Math.max(0, Math.floor(Math.max(0, lastPart.y) / pageHeight)) : item.authoredPage;
    const lastPartLocal = lastPart ? lastPart.y - lastPartPage * pageHeight : item.authoredY;
    const lastPartRoom = Math.max(1, end - lastPartLocal);
    const lastDrawn = lastPart ? item.capped && parts.length === 1 ? Math.min(lastPartRoom, Math.max(lastPart.h, item.height)) : lastPart.h : item.h;
    const actualEnd = lastPart ? lastPart.y + Math.max(1, lastDrawn) : effectiveY + item.h;
    placedBounds.push({
      left: item.left,
      width: item.width,
      authoredTop: item.top,
      authoredBottom: item.top + item.height,
      actualEnd,
      grew: actualEnd > item.top + item.height + 2 || parts.length > 1,
      height: item.height
    });
    const allRows = parts.length === 1 && (!canSplit || parts[0].count >= item.rowHeights.length);
    const shift = (parts[0]?.y ?? effectiveY) - authoredGlobal;
    const affected = parts.some((part, index) => {
      const page = Math.floor(Math.max(0, part.y) / pageHeight);
      const local = part.y - page * pageHeight;
      if (index > 0 || !allRows)
        return true;
      if (page !== item.authoredPage)
        return true;
      if (Math.abs(local - item.authoredY) > 1)
        return true;
      return Math.abs(part.h - item.height) > 2;
    });
    if (!affected)
      continue;
    parts.forEach((part, index) => {
      const page = Math.max(0, Math.floor(Math.max(0, part.y) / pageHeight));
      const local = part.y - page * pageHeight;
      const pageRoom = Math.max(1, end - local);
      const drawn = item.capped && index === 0 ? Math.min(pageRoom, Math.max(part.h, item.height)) : part.h;
      slices.push({
        sectionId: item.sectionId,
        page,
        y: local,
        height: Math.max(1, drawn),
        rowStart: allRows ? 0 : part.start,
        rowEnd: allRows ? -1 : part.start + part.count,
        continuation: index > 0,
        shift
      });
    });
  }
  slices.sort((left, right) => left.page - right.page || left.y - right.y || left.sectionId.localeCompare(right.sectionId));
  return slices;
}

// src/app/modules/smart-batch/report-preview/report-table-layout.util.ts
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function formatCellText(raw) {
  if (raw == null)
    return "";
  if (typeof raw === "string")
    return raw.trim();
  if (typeof raw === "number" || typeof raw === "boolean")
    return String(raw);
  try {
    return JSON.stringify(raw);
  } catch {
    return String(raw);
  }
}
function longestTokenLength(text) {
  let best = 0;
  for (const part of text.split(/\s+/)) {
    if (part.length > best)
      best = part.length;
  }
  return best;
}
function computeAutoColumnWidths(columns, rows = []) {
  if (!columns.length)
    return [];
  const sample = rows.slice(0, 40);
  const weights = columns.map((column, colIndex) => {
    const headerText = String(column.label ?? column.key ?? "").trim();
    const headerToken = Math.min(longestTokenLength(headerText), 16);
    const headerScore = Math.min(headerText.length, 22) * 0.7;
    const lengths = [];
    let maxShortToken = 0;
    for (const row of sample) {
      const raw = Array.isArray(row) ? row[colIndex] : row?.[column.key];
      const text = formatCellText(raw);
      if (!text)
        continue;
      lengths.push(Math.min(text.length, 48));
      if (text.length <= 16) {
        const tokenLen = longestTokenLength(text);
        if (tokenLen > maxShortToken)
          maxShortToken = tokenLen;
      }
    }
    lengths.sort((a, b) => a - b);
    const p75CellLen = lengths.length ? lengths[Math.floor((lengths.length - 1) * 0.75)] : 0;
    const shortTokenFloor = Math.min(maxShortToken, 14) * 1.05;
    const minHeaderFloor = Math.max(6, headerToken * 1.3);
    const rawWeight = Math.max(headerToken * 1.35, headerScore, p75CellLen * 0.85, shortTokenFloor, minHeaderFloor);
    return clamp(rawWeight, minHeaderFloor, 28);
  });
  const total = weights.reduce((sum, w) => sum + w, 0);
  if (!(total > 0)) {
    const equal = `${(100 / columns.length).toFixed(2)}%`;
    return columns.map(() => equal);
  }
  return weights.map((w) => `${(w / total * 100).toFixed(2)}%`);
}
function computeTableDensity(columnCount, baseFontSize = 10) {
  const base = Number.isFinite(baseFontSize) && baseFontSize > 0 ? baseFontSize : 10;
  if (columnCount >= 12)
    return { fontSize: Math.min(base, 7.2), padX: 2.5, padY: 3 };
  if (columnCount >= 10)
    return { fontSize: Math.min(base, 7.8), padX: 3, padY: 3.5 };
  if (columnCount >= 8)
    return { fontSize: Math.min(base, 8.5), padX: 4, padY: 4 };
  if (columnCount >= 6)
    return { fontSize: Math.min(base, 9.5), padX: 4, padY: 4 };
  return { fontSize: base, padX: 8, padY: 5 };
}

// src/app/modules/smart-batch/report-preview/report-preview.component.ts
var _c02 = ["measureLegend"];
var _c12 = ["reportPage"];
var _c22 = ["measureSection"];
var _c32 = () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
var _c42 = (a0, a1) => ({ current: a0, total: a1 });
var _c52 = (a0) => ({ mode: a0 });
var _c62 = (a0, a1) => ({ section: a0, measure: false, pageIndex: a1 });
var _c72 = () => [];
var _c82 = (a0) => ({ section: a0, measure: true });
var _c92 = () => ({ current: 1, total: 1 });
var _c10 = (a0) => ({ path: a0 });
var _c11 = (a0, a1, a2) => ({ section: a0, key: a1, axes: "xy", measure: a2 });
var _c122 = () => ({ mode: "cell" });
var _c13 = (a0, a1, a2) => ({ section: a0, key: a1, axes: "wy", measure: a2 });
var _c14 = (a0, a1) => ({ key: a0, label: a1 });
var _c15 = (a0, a1, a2) => ({ section: a0, key: a1, axes: "y", measure: a2 });
var _c16 = (a0) => ({ count: a0 });
var _c17 = (a0) => ({ num: a0 });
var _forTrack02 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.axis + ":" + $item.page + ":" + $item.at;
var _forTrack22 = ($index, $item) => $item.key;
var _forTrack32 = ($index, $item) => $item.kind === "table" ? $item.table.key : $item.entries[0] == null ? null : $item.entries[0].key;
var _forTrack42 = ($index, $item) => $item.blockId;
var _forTrack5 = ($index, $item) => $item.label;
function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("opacity", ctx_r2.watermarkPaintOpacity())("font-size", ctx_r2.viewWatermarkFontSize, "px")("transform", ctx_r2.watermarkRotateStyle);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.watermarkText());
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 27);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("opacity", ctx_r2.watermarkPaintOpacity())("transform", ctx_r2.watermarkRotateStyle);
    \u0275\u0275property("src", ctx_r2.watermarkStampSrc(), \u0275\u0275sanitizeUrl);
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_4_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.startRotate($event, "watermark"));
    });
    \u0275\u0275elementStart(1, "mat-icon", 29);
    \u0275\u0275text(2, "rotate_right");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 30);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_4_Template_div_pointerdown_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.startResize($event, "watermark"));
    });
    \u0275\u0275elementStart(4, "mat-icon", 31);
    \u0275\u0275text(5, "open_in_full");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("top", ctx_r2.rotateHandleTop(ctx_r2.viewWatermarkY), "px");
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Template_div_pointerdown_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startMove($event, "watermark"));
    })("click", function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectOverlay("watermark", $event));
    })("contextmenu", function ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Template_div_contextmenu_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onOverlayContextMenu("watermark", $event));
    });
    \u0275\u0275template(2, ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_2_Template, 2, 7, "span", 24)(3, ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_3_Template, 1, 5, "img", 25)(4, ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Conditional_4_Template, 6, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_5_r5 = \u0275\u0275nextContext(2).$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("z-index", ctx_r2.layerPaintZ("watermark", 900))("visibility", ctx_r2.layerVisibility("watermark"))("opacity", ctx_r2.layerPeekOpacity("watermark"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("pointer-events", ctx_r2.isLayerQuiet("watermark") ? "none" : null)("left", ctx_r2.viewWatermarkX, "px")("top", ctx_r2.viewWatermarkY, "px")("width", ctx_r2.viewWatermarkWidth, "px")("height", ctx_r2.viewWatermarkHeight, "px")("outline", ctx_r2.watermarkOverlayBorder);
    \u0275\u0275classProp("cursor-move", ctx_r2.isOverlayChosen("watermark"))("cursor-pointer", ctx_r2.clickable() && \u0275$index_5_r5 === 0 && !ctx_r2.isOverlaySelected("watermark"))("layer-quiet", ctx_r2.isLayerQuiet("watermark"))("pointer-events-auto", ctx_r2.clickable() && \u0275$index_5_r5 === 0 && !ctx_r2.isLayerQuiet("watermark"))("group", ctx_r2.isOverlaySelected("watermark"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.watermarkType() === "text" ? 2 : ctx_r2.watermarkType() === "logo" && ctx_r2.watermarkStampSrc() ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isOverlaySelected("watermark") && !ctx_r2.isLayerQuiet("watermark") ? 4 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Conditional_1_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275styleProp("opacity", ctx_r2.watermarkPaintOpacity())("transform", ctx_r2.watermarkRotateStyle);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.watermarkText());
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Conditional_1_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 37);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275styleProp("opacity", ctx_r2.watermarkPaintOpacity())("transform", ctx_r2.watermarkRotateStyle);
    \u0275\u0275property("src", ctx_r2.watermarkStampSrc(), \u0275\u0275sanitizeUrl);
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275template(1, ReportPreviewComponent_For_3_Conditional_2_Conditional_1_For_2_Conditional_1_Template, 2, 5, "span", 34)(2, ReportPreviewComponent_For_3_Conditional_2_Conditional_1_For_2_Conditional_2_Template, 1, 5, "img", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.watermarkType() === "text" ? 1 : ctx_r2.watermarkType() === "logo" && ctx_r2.watermarkStampSrc() ? 2 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_For_3_Conditional_2_Conditional_1_For_2_Template, 3, 1, "div", 33, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("z-index", ctx_r2.layerPaintZ("watermark", 900))("visibility", ctx_r2.layerVisibility("watermark"))("opacity", ctx_r2.layerPeekOpacity("watermark"))("outline", ctx_r2.isLayerPeeked("watermark") ? "1px dashed rgba(217, 119, 6, 0.9)" : null)("outline-offset", 6, "px");
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(10, _c32));
  }
}
function ReportPreviewComponent_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_For_3_Conditional_2_Conditional_0_Template, 5, 30, "div", 20)(1, ReportPreviewComponent_For_3_Conditional_2_Conditional_1_Template, 3, 11, "div", 21);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r2.watermarkPattern() === "single" ? 0 : 1);
  }
}
function ReportPreviewComponent_For_3_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_3_Conditional_3_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startResize($event, "signature"));
    });
    \u0275\u0275elementStart(1, "mat-icon", 43);
    \u0275\u0275text(2, "open_in_full");
    \u0275\u0275elementEnd()();
  }
}
function ReportPreviewComponent_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 39);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_3_Template_div_pointerdown_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startMove($event, "signature"));
    })("click", function ReportPreviewComponent_For_3_Conditional_3_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectOverlay("signature", $event));
    })("contextmenu", function ReportPreviewComponent_For_3_Conditional_3_Template_div_contextmenu_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onOverlayContextMenu("signature", $event));
    });
    \u0275\u0275element(2, "img", 40);
    \u0275\u0275template(3, ReportPreviewComponent_For_3_Conditional_3_Conditional_3_Template, 3, 0, "div", 41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("z-index", ctx_r2.layerPaintZ("signature", 120))("visibility", ctx_r2.layerVisibility("signature"))("opacity", ctx_r2.layerPeekOpacity("signature"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("pointer-events", ctx_r2.isLayerQuiet("signature") ? "none" : null)("left", ctx_r2.viewSignatureX, "px")("top", ctx_r2.viewSignatureY, "px")("width", ctx_r2.viewSignatureWidth, "px")("height", ctx_r2.viewSignatureHeight, "px")("outline", ctx_r2.signatureOverlayBorder);
    \u0275\u0275classProp("cursor-move", ctx_r2.isOverlayChosen("signature"))("cursor-pointer", ctx_r2.clickable() && !ctx_r2.isOverlaySelected("signature"))("layer-quiet", ctx_r2.isLayerQuiet("signature"))("pointer-events-auto", ctx_r2.clickable() && !ctx_r2.isLayerQuiet("signature"));
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.signatureImage(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isOverlaySelected("signature") && !ctx_r2.isLayerQuiet("signature") ? 3 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 44);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("top", ctx_r2.headerBandTopView(), "px")("height", ctx_r2.headerBandHeightView(), "px");
  }
}
function ReportPreviewComponent_For_3_Conditional_5_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_5_For_1_Conditional_3_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const logo_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startHeaderLogoResize($event, logo_r9.id));
    })("pointermove", function ReportPreviewComponent_For_3_Conditional_5_For_1_Conditional_3_Template_div_pointermove_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onHeaderLogoResize($event));
    })("pointerup", function ReportPreviewComponent_For_3_Conditional_5_For_1_Conditional_3_Template_div_pointerup_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.stopHeaderLogoResize($event));
    })("pointercancel", function ReportPreviewComponent_For_3_Conditional_5_For_1_Conditional_3_Template_div_pointercancel_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.stopHeaderLogoResize($event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 50);
    \u0275\u0275text(2, "open_in_full");
    \u0275\u0275elementEnd()();
  }
}
function ReportPreviewComponent_For_3_Conditional_5_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 47);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_5_For_1_Template_div_pointerdown_1_listener($event) {
      const logo_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startHeaderLogoMove($event, logo_r9.id));
    })("pointermove", function ReportPreviewComponent_For_3_Conditional_5_For_1_Template_div_pointermove_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onHeaderLogoMove($event));
    })("pointerup", function ReportPreviewComponent_For_3_Conditional_5_For_1_Template_div_pointerup_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.stopHeaderLogoMove($event));
    })("pointercancel", function ReportPreviewComponent_For_3_Conditional_5_For_1_Template_div_pointercancel_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.stopHeaderLogoMove($event));
    })("click", function ReportPreviewComponent_For_3_Conditional_5_For_1_Template_div_click_1_listener($event) {
      const logo_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectOverlay(ctx_r2.headerOverlayId(logo_r9.id), $event));
    })("contextmenu", function ReportPreviewComponent_For_3_Conditional_5_For_1_Template_div_contextmenu_1_listener($event) {
      const logo_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onOverlayContextMenu(ctx_r2.headerOverlayId(logo_r9.id), $event));
    });
    \u0275\u0275element(2, "img", 48);
    \u0275\u0275template(3, ReportPreviewComponent_For_3_Conditional_5_For_1_Conditional_3_Template, 3, 0, "div", 41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const logo_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("z-index", ctx_r2.layerPaintZ(ctx_r2.headerOverlayId(logo_r9.id), 850))("visibility", ctx_r2.layerVisibility(ctx_r2.headerOverlayId(logo_r9.id)))("opacity", ctx_r2.layerPeekOpacity(ctx_r2.headerOverlayId(logo_r9.id)));
    \u0275\u0275advance();
    \u0275\u0275styleProp("pointer-events", ctx_r2.isLayerQuiet(ctx_r2.headerOverlayId(logo_r9.id)) ? "none" : null)("left", logo_r9.viewX, "px")("top", logo_r9.viewY, "px")("width", logo_r9.viewWidth, "px")("height", logo_r9.viewHeight, "px")("outline", ctx_r2.headerLogoBorder(logo_r9.id));
    \u0275\u0275classProp("cursor-ew-resize", ctx_r2.clickable())("layer-quiet", ctx_r2.isLayerQuiet(ctx_r2.headerOverlayId(logo_r9.id)))("pointer-events-auto", ctx_r2.clickable() && !ctx_r2.isLayerQuiet(ctx_r2.headerOverlayId(logo_r9.id)));
    \u0275\u0275attribute("data-overlay-id", ctx_r2.headerOverlayId(logo_r9.id));
    \u0275\u0275advance();
    \u0275\u0275property("src", logo_r9.src, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.clickable() && ctx_r2.isOverlaySelected(ctx_r2.headerOverlayId(logo_r9.id)) && !ctx_r2.isLayerQuiet(ctx_r2.headerOverlayId(logo_r9.id)) ? 3 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReportPreviewComponent_For_3_Conditional_5_For_1_Template, 4, 27, "div", 45, _forTrack02);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.headerLogoViews());
  }
}
function ReportPreviewComponent_For_3_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_6_Conditional_3_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startRotate($event, "logo"));
    });
    \u0275\u0275elementStart(1, "mat-icon", 54);
    \u0275\u0275text(2, "rotate_right");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 42);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_6_Conditional_3_Template_div_pointerdown_3_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startResize($event, "logo"));
    });
    \u0275\u0275elementStart(4, "mat-icon", 50);
    \u0275\u0275text(5, "open_in_full");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("top", ctx_r2.rotateHandleTop(ctx_r2.viewLogoY), "px");
  }
}
function ReportPreviewComponent_For_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 51);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_Conditional_6_Template_div_pointerdown_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startMove($event, "logo"));
    })("click", function ReportPreviewComponent_For_3_Conditional_6_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectOverlay("logo", $event));
    })("contextmenu", function ReportPreviewComponent_For_3_Conditional_6_Template_div_contextmenu_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onOverlayContextMenu("logo", $event));
    });
    \u0275\u0275element(2, "img", 52);
    \u0275\u0275template(3, ReportPreviewComponent_For_3_Conditional_6_Conditional_3_Template, 6, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("z-index", ctx_r2.layerPaintZ("logo", 80))("visibility", ctx_r2.layerVisibility("logo"))("opacity", ctx_r2.layerPeekOpacity("logo"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("pointer-events", ctx_r2.isLayerQuiet("logo") ? "none" : null)("left", ctx_r2.viewLogoX, "px")("top", ctx_r2.viewLogoY, "px")("width", ctx_r2.viewLogoWidth, "px")("height", ctx_r2.viewLogoHeight, "px")("outline", ctx_r2.logoOverlayBorder);
    \u0275\u0275classProp("cursor-move", ctx_r2.isOverlayChosen("logo"))("cursor-pointer", ctx_r2.clickable() && !ctx_r2.isOverlaySelected("logo"))("layer-quiet", ctx_r2.isLayerQuiet("logo"))("pointer-events-auto", ctx_r2.clickable() && !ctx_r2.isLayerQuiet("logo"))("group", ctx_r2.isOverlaySelected("logo"));
    \u0275\u0275advance();
    \u0275\u0275styleProp("transform", ctx_r2.logoRotateStyle);
    \u0275\u0275property("src", ctx_r2.logoUrl(), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isOverlaySelected("logo") && !ctx_r2.isLayerQuiet("logo") ? 3 : -1);
  }
}
function ReportPreviewComponent_For_3_For_8_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 59);
    \u0275\u0275listener("click", function ReportPreviewComponent_For_3_For_8_Conditional_0_Conditional_2_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onJumpClick($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const href_r16 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("report-jump--edit", ctx_r2.clickable() && !ctx_r2.printCapture())("pointer-events-auto", !ctx_r2.clickable() || ctx_r2.printCapture());
    \u0275\u0275property("href", href_r16, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("target", ctx_r2.isExternalJump(href_r16) ? "_blank" : null)("rel", ctx_r2.isExternalJump(href_r16) ? "noopener noreferrer" : null);
  }
}
function ReportPreviewComponent_For_3_For_8_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_8_Conditional_0_Conditional_4_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r17);
      const image_r14 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startRotate($event, ctx_r2.sheetOverlayId(image_r14.id)));
    });
    \u0275\u0275elementStart(1, "mat-icon", 54);
    \u0275\u0275text(2, "rotate_right");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 42);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_8_Conditional_0_Conditional_4_Template_div_pointerdown_3_listener($event) {
      \u0275\u0275restoreView(_r17);
      const image_r14 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startResize($event, ctx_r2.sheetOverlayId(image_r14.id)));
    });
    \u0275\u0275elementStart(4, "mat-icon", 50);
    \u0275\u0275text(5, "open_in_full");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const image_r14 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("top", ctx_r2.rotateHandleTop(ctx_r2.sheetImageView(image_r14).y), "px");
  }
}
function ReportPreviewComponent_For_3_For_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 57);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_8_Conditional_0_Template_div_pointerdown_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const image_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startMove($event, ctx_r2.sheetOverlayId(image_r14.id)));
    })("click", function ReportPreviewComponent_For_3_For_8_Conditional_0_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const image_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectOverlay(ctx_r2.sheetOverlayId(image_r14.id), $event));
    })("contextmenu", function ReportPreviewComponent_For_3_For_8_Conditional_0_Template_div_contextmenu_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const image_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onOverlayContextMenu(ctx_r2.sheetOverlayId(image_r14.id), $event));
    });
    \u0275\u0275template(2, ReportPreviewComponent_For_3_For_8_Conditional_0_Conditional_2_Template, 1, 7, "a", 58);
    \u0275\u0275element(3, "img", 48);
    \u0275\u0275template(4, ReportPreviewComponent_For_3_For_8_Conditional_0_Conditional_4_Template, 6, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_32_0;
    let tmp_45_0;
    const image_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("z-index", ctx_r2.layerPaintZ(ctx_r2.sheetOverlayId(image_r14.id), image_r14.zIndex || 48))("visibility", ctx_r2.layerVisibility(ctx_r2.sheetOverlayId(image_r14.id)))("opacity", ctx_r2.layerPeekOpacity(ctx_r2.sheetOverlayId(image_r14.id)));
    \u0275\u0275attribute("data-sheet-image-page", (tmp_32_0 = image_r14.page) !== null && tmp_32_0 !== void 0 ? tmp_32_0 : 0);
    \u0275\u0275advance();
    \u0275\u0275styleProp("pointer-events", ctx_r2.isLayerQuiet(ctx_r2.sheetOverlayId(image_r14.id)) ? "none" : null)("left", ctx_r2.sheetImageView(image_r14).x, "px")("top", ctx_r2.sheetImageView(image_r14).y, "px")("width", ctx_r2.sheetImageView(image_r14).width, "px")("height", ctx_r2.sheetImageView(image_r14).height, "px")("outline", ctx_r2.sheetImageBorder(image_r14.id));
    \u0275\u0275classProp("cursor-move", ctx_r2.isOverlayChosen(ctx_r2.sheetOverlayId(image_r14.id)))("cursor-pointer", ctx_r2.clickable() && !ctx_r2.isOverlaySelected(ctx_r2.sheetOverlayId(image_r14.id)))("layer-quiet", ctx_r2.isLayerQuiet(ctx_r2.sheetOverlayId(image_r14.id)))("pointer-events-auto", ctx_r2.clickable() && !ctx_r2.isLayerQuiet(ctx_r2.sheetOverlayId(image_r14.id)))("group", ctx_r2.isOverlaySelected(ctx_r2.sheetOverlayId(image_r14.id)));
    \u0275\u0275attribute("data-overlay-id", ctx_r2.sheetOverlayId(image_r14.id));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_45_0 = ctx_r2.jumpHref(image_r14)) ? 2 : -1, tmp_45_0);
    \u0275\u0275advance();
    \u0275\u0275styleProp("transform", "rotate(" + (image_r14.rotation || 0) + "deg)");
    \u0275\u0275property("src", ctx_r2.sheetImageSrc(image_r14), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isOverlaySelected(ctx_r2.sheetOverlayId(image_r14.id)) && !ctx_r2.isLayerQuiet(ctx_r2.sheetOverlayId(image_r14.id)) ? 4 : -1);
  }
}
function ReportPreviewComponent_For_3_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_For_3_For_8_Conditional_0_Template, 5, 35, "div", 55);
  }
  if (rf & 2) {
    const image_r14 = ctx.$implicit;
    \u0275\u0275conditional(image_r14.src ? 0 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60)(1, "div");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r17 = \u0275\u0275nextContext();
    const \u0275$index_5_r5 = ctx_r17.$index;
    const \u0275$count_5_r19 = ctx_r17.$count;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("position", ctx_r2.hasFreeLayout() ? "absolute" : null)("top", ctx_r2.hasFreeLayout() ? 0 : null, "px")("left", ctx_r2.hasFreeLayout() ? 0 : null, "px")("right", ctx_r2.hasFreeLayout() ? 0 : null, "px")("z-index", ctx_r2.hasFreeLayout() ? "1" : null)("pointer-events", ctx_r2.hasFreeLayout() ? "none" : null)("text-align", ctx_r2.pageNumberPosition() === "top-left" ? "left" : ctx_r2.pageNumberPosition() === "top-right" ? "right" : "center");
    \u0275\u0275advance();
    \u0275\u0275classProp("border-b", ctx_r2.pageNumberDivider())("border-gray-200", ctx_r2.pageNumberDivider())("pb-2", ctx_r2.pageNumberDivider());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 21, "smartReport.pageOf", \u0275\u0275pureFunction2(24, _c42, \u0275$index_5_r5 + 1, \u0275$count_5_r19)), " ");
  }
}
function ReportPreviewComponent_For_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("height", ctx_r2.viewContentPaddingTop, "px");
  }
}
function ReportPreviewComponent_For_3_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "mat-icon", 61);
    \u0275\u0275text(2, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 62);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, "smartReport.noSectionsToPreview"));
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 65);
  }
  if (rf & 2) {
    const section_r21 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    const selectionMoveRing_r22 = \u0275\u0275reference(7);
    \u0275\u0275property("ngTemplateOutlet", selectionMoveRing_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c52, ctx_r2.hugsText(section_r21) ? "tight" : "section"));
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 59);
    \u0275\u0275listener("click", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_2_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onJumpClick($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const href_r24 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("report-jump--edit", ctx_r2.clickable() && !ctx_r2.printCapture());
    \u0275\u0275property("href", href_r24, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("target", ctx_r2.isExternalJump(href_r24) ? "_blank" : null)("rel", ctx_r2.isExternalJump(href_r24) ? "noopener noreferrer" : null);
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "mat-icon", 72);
    \u0275\u0275text(2, "open_with");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r21 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("left", ctx_r2.moveBadgeOffset(section_r21.frame == null ? null : section_r21.frame.x), "px")("top", ctx_r2.moveBadgeOffset(section_r21.frame == null ? null : section_r21.frame.y), "px");
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_4_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r25);
      const section_r21 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionRotate(section_r21, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 54);
    \u0275\u0275text(2, "rotate_right");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "button", 74);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_4_Template_button_pointerdown_3_listener($event) {
      \u0275\u0275restoreView(_r25);
      const section_r21 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionResize(section_r21, $event, "nw"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 75);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_4_Template_button_pointerdown_4_listener($event) {
      \u0275\u0275restoreView(_r25);
      const section_r21 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionResize(section_r21, $event, "ne"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 76);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_4_Template_button_pointerdown_5_listener($event) {
      \u0275\u0275restoreView(_r25);
      const section_r21 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionResize(section_r21, $event, "sw"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 77);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_4_Template_button_pointerdown_6_listener($event) {
      \u0275\u0275restoreView(_r25);
      const section_r21 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionResize(section_r21, $event, "se"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r21 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("top", ctx_r2.rotateHandleTop(section_r21.frame == null ? null : section_r21.frame.y), "px");
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_0_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r26);
      const section_r21 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionRotate(section_r21, $event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 54);
    \u0275\u0275text(2, "rotate_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r21 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("top", ctx_r2.rotateHandleTop(section_r21.frame == null ? null : section_r21.frame.y), "px");
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 80);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_1_Template_button_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r27);
      const section_r21 = \u0275\u0275nextContext(3).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionResize(section_r21, $event, "se"));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("title", \u0275\u0275pipeBind1(1, 2, "smartReport.resizeBlock"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "smartReport.resizeBlock"));
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 82);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_2_For_1_Template_button_pointerdown_0_listener($event) {
      const handle_r29 = \u0275\u0275restoreView(_r28).$implicit;
      const section_r21 = \u0275\u0275nextContext(4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.startSectionResize(section_r21, $event, handle_r29.id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const handle_r29 = ctx.$implicit;
    \u0275\u0275property("title", \u0275\u0275pipeBind1(1, 3, "smartReport.resizeBlock"))("ngClass", handle_r29.cls);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 5, "smartReport.resizeBlock"));
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_2_For_1_Template, 3, 7, "button", 81, _forTrack02);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275repeater(ctx_r2.blockResizeHandles);
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_0_Template, 3, 2, "div", 78)(1, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_1_Template, 3, 6, "button", 79)(2, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Conditional_2_Template, 2, 0);
  }
  if (rf & 2) {
    const section_r21 = \u0275\u0275nextContext(2).$implicit;
    const \u0275$index_5_r5 = \u0275\u0275nextContext().$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.isTextBlock(section_r21) ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isTextBlock(section_r21) && !ctx_r2.sectionHasRichTable(section_r21) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((!ctx_r2.isTextBlock(section_r21) || ctx_r2.sectionHasRichTable(section_r21)) && !ctx_r2.flowContinuation(section_r21, \u0275$index_5_r5) ? 2 : -1);
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 68);
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 69);
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83);
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r21 = \u0275\u0275nextContext(2).$implicit;
    const \u0275$index_5_r5 = \u0275\u0275nextContext().$index;
    const ctx_r2 = \u0275\u0275nextContext();
    const sectionBody_r30 = \u0275\u0275reference(11);
    \u0275\u0275classProp("overflow-hidden", !ctx_r2.flowSliceKeepsEdge(section_r21, \u0275$index_5_r5))("overflow-visible", ctx_r2.flowSliceKeepsEdge(section_r21, \u0275$index_5_r5));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sectionBody_r30)("ngTemplateOutletContext", \u0275\u0275pureFunction2(6, _c62, section_r21, \u0275$index_5_r5));
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 65);
  }
  if (rf & 2) {
    const section_r21 = \u0275\u0275nextContext(2).$implicit;
    const \u0275$index_5_r5 = \u0275\u0275nextContext().$index;
    \u0275\u0275nextContext();
    const sectionBody_r30 = \u0275\u0275reference(11);
    \u0275\u0275property("ngTemplateOutlet", sectionBody_r30)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c62, section_r21, \u0275$index_5_r5));
  }
}
function ReportPreviewComponent_For_3_For_14_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275listener("click", function ReportPreviewComponent_For_3_For_14_Conditional_0_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r20);
      const section_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onSectionActivate(section_r21, $event));
    })("contextmenu", function ReportPreviewComponent_For_3_For_14_Conditional_0_Template_div_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r20);
      const section_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onSectionContextMenu(section_r21, $event));
    })("pointerdown", function ReportPreviewComponent_For_3_For_14_Conditional_0_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r20);
      const section_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onSectionPointerDown(section_r21, $event));
    });
    \u0275\u0275template(1, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_1_Template, 1, 4, "ng-container", 65)(2, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_2_Template, 1, 5, "a", 66)(3, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_3_Template, 3, 4, "div", 67)(4, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_4_Template, 7, 2)(5, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_5_Template, 3, 3)(6, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_6_Template, 1, 0, "div", 68)(7, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_7_Template, 1, 0, "div", 69)(8, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_8_Template, 2, 9, "div", 70)(9, ReportPreviewComponent_For_3_For_14_Conditional_0_Conditional_9_Template, 1, 5, "ng-container", 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_42_0;
    let tmp_64_0;
    const section_r21 = \u0275\u0275nextContext().$implicit;
    const \u0275$index_5_r5 = \u0275\u0275nextContext().$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("pointer-events", ctx_r2.flowContinuation(section_r21, \u0275$index_5_r5) || ctx_r2.draggingSectionId() && ctx_r2.draggingSectionId() !== section_r21.id ? "none" : null)("touch-action", ctx_r2.reorderable() ? "none" : null)("background-color", ctx_r2.isShapeSection(section_r21) ? null : ctx_r2.sectionFrameBackground(section_r21))("border", ctx_r2.isShapeSection(section_r21) ? "none" : ctx_r2.sectionFrameBorder(section_r21))("border-radius", ctx_r2.isShapeSection(section_r21) ? 0 : ctx_r2.sectionFrameRadius(section_r21), "px")("padding", ctx_r2.isShapeSection(section_r21) ? "0" : ctx_r2.sectionFramePadding(section_r21))("--report-table-border", ctx_r2.richTableChrome(section_r21).borderColor)("--report-table-border-width", ctx_r2.richTableChrome(section_r21).borderWidth + "px")("--report-table-header-bg", ctx_r2.richTableChrome(section_r21).headerBackground)("--report-table-header-color", ctx_r2.richTableChrome(section_r21).headerColor)("--report-table-cell-bg", ctx_r2.richTableChrome(section_r21).cellBackground)("--report-table-cell-color", ctx_r2.richTableChrome(section_r21).cellColor);
    \u0275\u0275classProp("layer-quiet", ctx_r2.isLayerQuiet("sec:" + section_r21.id))("is-text-editing", ((tmp_42_0 = ctx_r2.editingText()) == null ? null : tmp_42_0.sectionId) === section_r21.id)("relative", !ctx_r2.hasFreeLayout())("absolute", ctx_r2.hasFreeLayout())("mb-3", !ctx_r2.hasFreeLayout())("cursor-pointer", ctx_r2.clickable() && !ctx_r2.reorderable())("select-none", ctx_r2.reorderable())("report-move-hand", ctx_r2.showsSectionMoveHand(section_r21))("is-grabbing", ctx_r2.draggingSectionId() === section_r21.id)("cursor-grabbing", ctx_r2.draggingSectionId() === section_r21.id)("opacity-90", ctx_r2.draggingSectionId() === section_r21.id)("selection-outline", ctx_r2.showsSectionOutline(section_r21) && !ctx_r2.flowContinuation(section_r21, \u0275$index_5_r5))("selection-outline-tight", ctx_r2.hugsText(section_r21));
    \u0275\u0275property("id", ctx_r2.flowContinuation(section_r21, \u0275$index_5_r5) ? null : ctx_r2.jumpAnchorId(section_r21.id))("ngStyle", ctx_r2.sectionHostStyle(section_r21, \u0275$index_5_r5));
    \u0275\u0275attribute("data-section-id", section_r21.id)("data-section-type", section_r21.type)("data-design-top", ctx_r2.sectionDesignTop(section_r21, \u0275$index_5_r5))("data-design-height", ctx_r2.sectionDesignHeight(section_r21, \u0275$index_5_r5))("data-design-rows", ctx_r2.sectionDesignRows(section_r21, \u0275$index_5_r5))("data-design-sized", ctx_r2.designSized(section_r21) ? "1" : null)("data-flow", ctx_r2.sectionFlowsInPrint(section_r21) ? "1" : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showsSectionMoveHand(section_r21) && ctx_r2.showsSectionOutline(section_r21) && !ctx_r2.flowContinuation(section_r21, \u0275$index_5_r5) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_64_0 = ctx_r2.jumpHref(section_r21)) ? 2 : -1, tmp_64_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.clickable() && ctx_r2.reorderable() && !ctx_r2.flowContinuation(section_r21, \u0275$index_5_r5) && !ctx_r2.isLayerQuiet("sec:" + section_r21.id) && (ctx_r2.isSectionChosen(section_r21) || ctx_r2.draggingSectionId() === section_r21.id) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.clickable() && ctx_r2.isShapeSection(section_r21) && ctx_r2.selectedSectionId() === section_r21.id && !ctx_r2.isLayerQuiet("sec:" + section_r21.id) ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.clickable() && ctx_r2.reorderable() && ctx_r2.hasFreeLayout() && !ctx_r2.isShapeSection(section_r21) && !ctx_r2.isLayerQuiet("sec:" + section_r21.id) && ctx_r2.selectedSectionId() === section_r21.id && (!ctx_r2.selectedCellKey() || ctx_r2.stretchesAsTable(section_r21)) && !ctx_r2.draggingSectionId() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isSectionDropBefore(section_r21) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isSectionDropAfter(section_r21) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.keepsDrawnFrame(section_r21) ? 8 : 9);
  }
}
function ReportPreviewComponent_For_3_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_For_3_For_14_Conditional_0_Template, 10, 67, "div", 63);
  }
  if (rf & 2) {
    const section_r21 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!ctx_r2.isPageAnchor(section_r21) ? 0 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_15_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 85);
  }
  if (rf & 2) {
    const guide_r31 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("left", guide_r31.axis === "x" ? guide_r31.at : 0, "px")("top", guide_r31.axis === "y" ? guide_r31.at : 0, "px")("width", guide_r31.axis === "y" ? "100%" : "0px")("height", guide_r31.axis === "x" ? "100%" : "0px")("border-left", guide_r31.axis === "x" ? "1px dashed #e11d48" : null)("border-top", guide_r31.axis === "y" ? "1px dashed #e11d48" : null);
  }
}
function ReportPreviewComponent_For_3_Conditional_15_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_For_3_Conditional_15_For_1_Conditional_0_Template, 1, 12, "div", 84);
  }
  if (rf & 2) {
    const guide_r31 = ctx.$implicit;
    const \u0275$index_5_r5 = \u0275\u0275nextContext(2).$index;
    \u0275\u0275conditional(guide_r31.page === \u0275$index_5_r5 ? 0 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReportPreviewComponent_For_3_Conditional_15_For_1_Template, 1, 1, null, null, _forTrack12);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r2.alignmentGuides());
  }
}
function ReportPreviewComponent_For_3_Conditional_16_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 91);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("text-align", ctx_r2.legendPosition());
    \u0275\u0275property("innerHTML", ctx_r2.autolinkSafeHtml(ctx_r2.legend()), \u0275\u0275sanitizeHtml);
  }
}
function ReportPreviewComponent_For_3_Conditional_16_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 92);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("text-align", ctx_r2.termsPosition());
    \u0275\u0275property("innerHTML", ctx_r2.autolinkSafeHtml(ctx_r2.termsAndConditions()), \u0275\u0275sanitizeHtml);
  }
}
function ReportPreviewComponent_For_3_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275template(1, ReportPreviewComponent_For_3_Conditional_16_Conditional_1_Conditional_1_Template, 1, 3, "p", 89)(2, ReportPreviewComponent_For_3_Conditional_16_Conditional_1_Conditional_2_Template, 1, 3, "p", 90);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.legend() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.termsAndConditions() ? 2 : -1);
  }
}
function ReportPreviewComponent_For_3_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r17 = \u0275\u0275nextContext(2);
    const \u0275$index_5_r5 = ctx_r17.$index;
    const \u0275$count_5_r19 = ctx_r17.$count;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("text-align", ctx_r2.footerAlign(ctx_r2.pageNumberPosition()));
    \u0275\u0275classProp("border-t", ctx_r2.pageNumberDivider())("border-gray-200", ctx_r2.pageNumberDivider())("pt-3", ctx_r2.pageNumberDivider());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 9, "smartReport.pageOf", \u0275\u0275pureFunction2(12, _c42, \u0275$index_5_r5 + 1, \u0275$count_5_r19)), " ");
  }
}
function ReportPreviewComponent_For_3_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 86);
    \u0275\u0275template(1, ReportPreviewComponent_For_3_Conditional_16_Conditional_1_Template, 3, 2, "div", 87)(2, ReportPreviewComponent_For_3_Conditional_16_Conditional_2_Template, 3, 15, "div", 88);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("position", ctx_r2.hasFreeLayout() ? "absolute" : null)("left", ctx_r2.hasFreeLayout() ? 0 : null, "px")("right", ctx_r2.hasFreeLayout() ? 0 : null, "px")("bottom", ctx_r2.hasFreeLayout() ? 0 : null, "px")("z-index", ctx_r2.hasFreeLayout() ? "1" : null)("pointer-events", ctx_r2.hasFreeLayout() ? "none" : null)("padding-left", ctx_r2.hasFreeLayout() ? 32 : null, "px")("padding-right", ctx_r2.hasFreeLayout() ? 32 : null, "px")("padding-bottom", ctx_r2.hasFreeLayout() ? 24 : null, "px");
    \u0275\u0275classProp("mt-auto", !ctx_r2.hasFreeLayout())("pb-6", !ctx_r2.hasFreeLayout())("px-0", !ctx_r2.hasFreeLayout());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.legend() || ctx_r2.termsAndConditions() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showPageNumbers() && ctx_r2.pageNumberPosition().startsWith("bottom") ? 2 : -1);
  }
}
function ReportPreviewComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12, 4);
    \u0275\u0275template(2, ReportPreviewComponent_For_3_Conditional_2_Template, 2, 1)(3, ReportPreviewComponent_For_3_Conditional_3_Template, 4, 28, "div", 13)(4, ReportPreviewComponent_For_3_Conditional_4_Template, 1, 4, "div", 14)(5, ReportPreviewComponent_For_3_Conditional_5_Template, 2, 0)(6, ReportPreviewComponent_For_3_Conditional_6_Template, 4, 32, "div", 13);
    \u0275\u0275repeaterCreate(7, ReportPreviewComponent_For_3_For_8_Template, 1, 1, null, null, _forTrack02);
    \u0275\u0275template(9, ReportPreviewComponent_For_3_Conditional_9_Template, 4, 27, "div", 15);
    \u0275\u0275elementStart(10, "div", 16);
    \u0275\u0275template(11, ReportPreviewComponent_For_3_Conditional_11_Template, 1, 2, "div", 17)(12, ReportPreviewComponent_For_3_Conditional_12_Template, 6, 3, "div", 18);
    \u0275\u0275repeaterCreate(13, ReportPreviewComponent_For_3_For_14_Template, 1, 1, null, null, _forTrack02);
    \u0275\u0275template(15, ReportPreviewComponent_For_3_Conditional_15_Template, 2, 0)(16, ReportPreviewComponent_For_3_Conditional_16_Template, 3, 26, "div", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_26_0;
    let tmp_47_0;
    const pageSections_r32 = ctx.$implicit;
    const \u0275$index_5_r5 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r2.pageWidthCss())("max-width", ctx_r2.pageWidthCss())("min-width", ctx_r2.pageWidthCss())("min-height", ctx_r2.pageHeightCss())("height", ctx_r2.pageHeightCss())("background-color", ctx_r2.effectivePageBackground(\u0275$index_5_r5))("border", "1px solid " + ctx_r2.effectivePageBorder(\u0275$index_5_r5));
    \u0275\u0275classProp("shadow-lg", !ctx_r2.thumbnailMode());
    \u0275\u0275attribute("data-report-row", (tmp_26_0 = ctx_r2.previewData()) == null ? null : tmp_26_0.rowIndex)("data-report-page-index", \u0275$index_5_r5)("data-paper-height", ctx_r2.pageHeightPx());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.watermarkEnabled() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.signatureEnabled() && ctx_r2.signatureImage() && \u0275$index_5_r5 === (ctx_r2.signaturePage() || 0) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hasHeaderLogos() && ctx_r2.clickable() && !ctx_r2.thumbnailMode() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.headerLogoViews().length ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_5_r5 === 0 && ctx_r2.logoEnabled() && ctx_r2.logoUrl() && !ctx_r2.headerLogoViews().length ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.sheetImagesForPage(\u0275$index_5_r5));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showPageNumbers() && ctx_r2.pageNumberPosition().startsWith("top") ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("box-shadow", ctx_r2.clickable() && ctx_r2.reorderable() ? "inset 0 0 0 1px rgba(99, 102, 241, 0.25)" : null);
    \u0275\u0275classProp("relative", !ctx_r2.hasFreeLayout())("flex", !ctx_r2.hasFreeLayout())("flex-1", !ctx_r2.hasFreeLayout())("flex-col", !ctx_r2.hasFreeLayout())("absolute", ctx_r2.hasFreeLayout())("inset-0", ctx_r2.hasFreeLayout())("p-8", !ctx_r2.hasFreeLayout())("overflow-hidden", !ctx_r2.hasFreeLayout())("overflow-visible", ctx_r2.hasFreeLayout());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.hasFreeLayout() && \u0275$index_5_r5 === 0 && ctx_r2.viewContentPaddingTop > 0 ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_5_r5 === 0 && ((tmp_47_0 = (tmp_47_0 = ctx_r2.template().sections) == null ? null : tmp_47_0.length) !== null && tmp_47_0 !== void 0 ? tmp_47_0 : 0) === 0 ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(pageSections_r32);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.alignmentGuides().length ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.hasBottomChrome() ? 16 : -1);
  }
}
function ReportPreviewComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 97);
    \u0275\u0275listener("click", function ReportPreviewComponent_Conditional_4_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.emitRemovePage($event));
    });
    \u0275\u0275elementStart(1, "mat-icon", 96);
    \u0275\u0275text(2, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "visitaGuide.layoutRemovePage"), " ");
  }
}
function ReportPreviewComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275template(1, ReportPreviewComponent_Conditional_4_Conditional_1_Template, 5, 3, "button", 94);
    \u0275\u0275elementStart(2, "button", 95);
    \u0275\u0275listener("click", function ReportPreviewComponent_Conditional_4_Template_button_click_2_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.emitAddPage($event));
    });
    \u0275\u0275elementStart(3, "mat-icon", 96);
    \u0275\u0275text(4, "note_add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canRemoveLastPage() ? 1 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 2, "visitaGuide.layoutAddPage"), " ");
  }
}
function ReportPreviewComponent_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", null, 5);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r35 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    const sectionBody_r30 = \u0275\u0275reference(11);
    \u0275\u0275styleProp("background-color", ctx_r2.sectionFrameBackground(section_r35))("border", ctx_r2.sectionFrameBorder(section_r35))("border-radius", ctx_r2.sectionFrameRadius(section_r35), "px")("padding", ctx_r2.sectionFramePadding(section_r35));
    \u0275\u0275attribute("data-section-id", section_r35.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", sectionBody_r30)("ngTemplateOutletContext", \u0275\u0275pureFunction1(11, _c82, section_r35));
  }
}
function ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 91);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("text-align", ctx_r2.legendPosition());
    \u0275\u0275property("innerHTML", ctx_r2.autolinkSafeHtml(ctx_r2.legend()), \u0275\u0275sanitizeHtml);
  }
}
function ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 92);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("text-align", ctx_r2.termsPosition());
    \u0275\u0275property("innerHTML", ctx_r2.autolinkSafeHtml(ctx_r2.termsAndConditions()), \u0275\u0275sanitizeHtml);
  }
}
function ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275template(1, ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_2_Conditional_1_Template, 1, 3, "p", 89)(2, ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_2_Conditional_2_Template, 1, 3, "p", 90);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.legend() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.termsAndConditions() ? 2 : -1);
  }
}
function ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("text-align", ctx_r2.footerAlign(ctx_r2.pageNumberPosition()));
    \u0275\u0275classProp("border-t", ctx_r2.pageNumberDivider())("border-gray-200", ctx_r2.pageNumberDivider())("pt-3", ctx_r2.pageNumberDivider());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 9, "smartReport.pageOf", \u0275\u0275pureFunction0(12, _c92)), " ");
  }
}
function ReportPreviewComponent_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100, 6);
    \u0275\u0275template(2, ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_2_Template, 3, 2, "div", 87)(3, ReportPreviewComponent_Conditional_5_Conditional_3_Conditional_3_Template, 3, 13, "div", 88);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.legend() || ctx_r2.termsAndConditions() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showPageNumbers() && ctx_r2.pageNumberPosition().startsWith("bottom") ? 3 : -1);
  }
}
function ReportPreviewComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_Conditional_5_For_2_Template, 3, 13, "div", 99, _forTrack02);
    \u0275\u0275template(3, ReportPreviewComponent_Conditional_5_Conditional_3_Template, 4, 2, "div", 100);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r2.measureWidthCss());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.template().sections || \u0275\u0275pureFunction0(3, _c72));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.hasBottomChrome() ? 3 : -1);
  }
}
function ReportPreviewComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 101);
    \u0275\u0275element(1, "span")(2, "span")(3, "span")(4, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mode_r36 = ctx.mode;
    \u0275\u0275classProp("selection-move-ring-tight", mode_r36 === "tight")("selection-move-ring-cell", mode_r36 === "cell");
  }
}
function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 104);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_0_Template_button_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r37);
      const ctx_r37 = \u0275\u0275nextContext(2);
      const section_r39 = ctx_r37.section;
      const key_r40 = ctx_r37.key;
      const axes_r41 = ctx_r37.axes;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.startCellResize(section_r39, key_r40, axes_r41.includes("w") ? "w" : "x", $event));
    })("dblclick", function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_0_Template_button_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r37);
      const ctx_r37 = \u0275\u0275nextContext(2);
      const section_r39 = ctx_r37.section;
      const key_r40 = ctx_r37.key;
      const axes_r41 = ctx_r37.axes;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.resetCellSize(section_r39, key_r40, axes_r41.includes("w") ? "w" : "x", $event));
    })("click", function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_0_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r37);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("title", \u0275\u0275pipeBind1(1, 2, "smartReport.resizeCellWidth"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "smartReport.resizeCellWidth"));
  }
}
function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 105);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_1_Template_button_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r42);
      const ctx_r37 = \u0275\u0275nextContext(2);
      const section_r39 = ctx_r37.section;
      const key_r40 = ctx_r37.key;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.startCellResize(section_r39, key_r40, "y", $event));
    })("dblclick", function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_1_Template_button_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r42);
      const ctx_r37 = \u0275\u0275nextContext(2);
      const section_r39 = ctx_r37.section;
      const key_r40 = ctx_r37.key;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.resetCellSize(section_r39, key_r40, "y", $event));
    })("click", function ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r42);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("title", \u0275\u0275pipeBind1(1, 2, "smartReport.resizeCellHeight"));
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(2, 4, "smartReport.resizeCellHeight"));
  }
}
function ReportPreviewComponent_ng_template_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_0_Template, 3, 6, "button", 102)(1, ReportPreviewComponent_ng_template_8_Conditional_0_Conditional_1_Template, 3, 6, "button", 103);
  }
  if (rf & 2) {
    const axes_r41 = \u0275\u0275nextContext().axes;
    \u0275\u0275conditional(axes_r41.includes("x") || axes_r41.includes("w") ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(axes_r41.includes("y") ? 1 : -1);
  }
}
function ReportPreviewComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_8_Conditional_0_Template, 2, 2);
  }
  if (rf & 2) {
    const section_r39 = ctx.section;
    const key_r40 = ctx.key;
    const measure_r43 = ctx.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!measure_r43 && ctx_r2.clickable() && ctx_r2.reorderable() && ctx_r2.isCellSelected(section_r39, key_r40) && !ctx_r2.isLayerQuiet("sec:" + section_r39.id) ? 0 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r44 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "report-theme-block", 118);
    \u0275\u0275listener("inlineEdit", function ReportPreviewComponent_ng_template_10_Conditional_0_Template_report_theme_block_inlineEdit_0_listener($event) {
      \u0275\u0275restoreView(_r44);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.themeInlineEdit.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("section", section_r45)("theme", ctx_r2.themeId())("tokens", ctx_r2.themeTokens())("score", ctx_r2.themeScore())("format", ctx_r2.themeScoreFormat())("enabled", ctx_r2.themeScoreEnabled())("editable", ctx_r2.clickable() && !ctx_r2.printCapture() && !ctx_r2.thumbnailMode());
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 119);
    \u0275\u0275listener("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_1_Template_div_contextmenu_1_listener($event) {
      \u0275\u0275restoreView(_r46);
      const section_r45 = \u0275\u0275nextContext().section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTitleContextMenu(section_r45, $event));
    });
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("text-align", ctx_r2.roleTextAlign(section_r45, "title"))("max-width", ctx_r2.hasFreeLayout() && !ctx_r2.sectionHasRichTable(section_r45) ? ctx_r2.textHugMaxCss(section_r45) : null, "px");
    \u0275\u0275classProp("mb-4", !ctx_r2.hasFreeLayout())("w-fit", ctx_r2.hasFreeLayout() && !ctx_r2.sectionHasRichTable(section_r45) && !ctx_r2.textWrapsInBox(section_r45))("w-full", ctx_r2.sectionHasRichTable(section_r45) || ctx_r2.textWrapsInBox(section_r45));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "title"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "title"))("font-style", ctx_r2.roleFontStyle(section_r45, "title"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "title"))("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("color", ctx_r2.roleColor(section_r45, "title"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "title"))("max-width", ctx_r2.hasFreeLayout() ? ctx_r2.textHugMaxCss(section_r45) : null, "px");
    \u0275\u0275classProp("inline-block", !ctx_r2.textWrapsInBox(section_r45))("block", ctx_r2.textWrapsInBox(section_r45))("whitespace-pre-wrap", !ctx_r2.sectionHasRichTable(section_r45))("whitespace-normal", ctx_r2.sectionHasRichTable(section_r45))("max-w-full", !ctx_r2.hasFreeLayout() || ctx_r2.sectionHasRichTable(section_r45) || ctx_r2.textWrapsInBox(section_r45))("w-full", ctx_r2.sectionHasRichTable(section_r45) || ctx_r2.textWrapsInBox(section_r45))("ring-1", ctx_r2.isTitleSelected(section_r45))("ring-inset", ctx_r2.isTitleSelected(section_r45))("ring-indigo-400", ctx_r2.isTitleSelected(section_r45))("rounded-sm", ctx_r2.isTitleSelected(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.staticContent || section_r45.label || \u0275\u0275pipeBind1(3, 48, "smartReport.untitled"), measure_r48, true));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 120);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275classProp("mb-3", !ctx_r2.hasFreeLayout())("w-fit", ctx_r2.hasFreeLayout() && !ctx_r2.sectionHasRichTable(section_r45) && !ctx_r2.textWrapsInBox(section_r45))("w-full", ctx_r2.sectionHasRichTable(section_r45) || ctx_r2.textWrapsInBox(section_r45));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "title"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "title"))("font-style", ctx_r2.roleFontStyle(section_r45, "title"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "title"))("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("text-align", ctx_r2.roleTextAlign(section_r45, "title"))("color", ctx_r2.roleColor(section_r45, "title"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "title"))("max-width", ctx_r2.hasFreeLayout() && !ctx_r2.sectionHasRichTable(section_r45) ? ctx_r2.textHugMaxCss(section_r45) : null, "px");
    \u0275\u0275classProp("whitespace-pre-wrap", !ctx_r2.sectionHasRichTable(section_r45))("whitespace-normal", ctx_r2.sectionHasRichTable(section_r45))("inline-block", ctx_r2.hasFreeLayout() && !ctx_r2.sectionHasRichTable(section_r45) && !ctx_r2.textWrapsInBox(section_r45))("block", ctx_r2.textWrapsInBox(section_r45))("w-full", ctx_r2.sectionHasRichTable(section_r45) || ctx_r2.textWrapsInBox(section_r45))("max-w-full", ctx_r2.sectionHasRichTable(section_r45) || ctx_r2.textWrapsInBox(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "body", section_r45.staticContent || \u0275\u0275pipeBind1(3, 38, "smartReport.textContent"), measure_r48, true));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 121)(1, "div", 122);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 123);
    \u0275\u0275elementContainer(5, 65);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275classProp("flex", ctx_r2.isPairInline(section_r45))("flex-row", ctx_r2.isPairInline(section_r45))("items-baseline", ctx_r2.isPairInline(section_r45))("gap-2", ctx_r2.isPairInline(section_r45));
    \u0275\u0275property("ngStyle", ctx_r2.rowLineBg(section_r45));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "label"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label"))("font-style", ctx_r2.roleFontStyle(section_r45, "label"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "label"))("font-family", ctx_r2.roleFontFamily(section_r45, "label"))("text-align", ctx_r2.roleTextAlign(section_r45, "label"))("color", ctx_r2.roleColor(section_r45, "label"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label"));
    \u0275\u0275classProp("shrink-0", ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isFieldPartSelected(section_r45, "label"))("ring-lime-500", ctx_r2.isFieldPartSelected(section_r45, "label"))("rounded-sm", ctx_r2.isFieldPartSelected(section_r45, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.label || \u0275\u0275pipeBind1(3, 61, "smartReport.field"), measure_r48));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "value"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "value"))("font-style", ctx_r2.roleFontStyle(section_r45, "value"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "value"))("font-family", ctx_r2.roleFontFamily(section_r45, "value"))("text-align", ctx_r2.roleTextAlign(section_r45, "value"))("color", ctx_r2.roleColor(section_r45, "value"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "value"));
    \u0275\u0275classProp("flex-1", ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isFieldPartSelected(section_r45, "value"))("ring-blue-500", ctx_r2.isFieldPartSelected(section_r45, "value"))("rounded-sm", ctx_r2.isFieldPartSelected(section_r45, "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, "__value", ctx_r2.resolveDataPath(section_r45.dataPath) || "\u2014"), measure_r48, false, "__value", ctx_r2.resolveDataPath(section_r45.dataPath) || ""));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h4", 128);
    \u0275\u0275listener("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_4_Conditional_1_Template_h4_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r50);
      const section_r45 = \u0275\u0275nextContext(2).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTitleContextMenu(section_r45, $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "title"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "title"))("font-style", ctx_r2.roleFontStyle(section_r45, "title"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "title"))("color", ctx_r2.roleColor(section_r45, "title"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "title"));
    \u0275\u0275classProp("ring-1", ctx_r2.isTitleSelected(section_r45))("ring-inset", ctx_r2.isTitleSelected(section_r45))("ring-indigo-400", ctx_r2.isTitleSelected(section_r45))("rounded-sm", ctx_r2.isTitleSelected(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.label, measure_r48));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_4_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 127)(1, "td", 129);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 130);
    \u0275\u0275elementContainer(4, 65);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r51 = ctx.$implicit;
    const \u0275$index_334_r52 = ctx.$index;
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275property("ngStyle", ctx_r2.rowLineBg(section_r45));
    \u0275\u0275attribute("data-flow-row", ctx_r2.flowRowIndex(section_r45, pageIndex_r53, \u0275$index_334_r52));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "label"))("font-size", ctx_r2.roleFontSize(section_r45, "label"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label"))("font-style", ctx_r2.roleFontStyle(section_r45, "label"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "label"))("text-align", ctx_r2.roleTextAlign(section_r45, "label"))("color", ctx_r2.roleColor(section_r45, "label"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", ctx_r2.entryLabel(section_r45, row_r51), measure_r48, false, row_r51.key, row_r51.label));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "value"))("font-size", ctx_r2.roleFontSize(section_r45, "value"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "value"))("font-style", ctx_r2.roleFontStyle(section_r45, "value"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "value"))("text-align", ctx_r2.roleTextAlign(section_r45, "value"))("color", ctx_r2.roleColor(section_r45, "value"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, row_r51.key, row_r51.value), measure_r48, false, row_r51.key, row_r51.value));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 131);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "smartReport.noDataAtPath", \u0275\u0275pureFunction1(4, _c10, section_r45.dataPath)), " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_4_Conditional_1_Template, 2, 22, "h4", 125);
    \u0275\u0275elementStart(2, "table", 126)(3, "tbody");
    \u0275\u0275repeaterCreate(4, ReportPreviewComponent_ng_template_10_Conditional_4_For_5_Template, 5, 38, "tr", 127, _forTrack22);
    \u0275\u0275template(6, ReportPreviewComponent_ng_template_10_Conditional_4_Conditional_6_Template, 4, 6, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("text-align", ctx_r2.roleTextAlign(section_r45, "title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.label && !ctx_r2.flowContinuation(section_r45, pageIndex_r53) ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.tableRows(section_r45, pageIndex_r53));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.resolveTableData(section_r45).length === 0 ? 6 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 132);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const imgSrc_r54 = \u0275\u0275readContextLet(1);
    const section_r45 = \u0275\u0275nextContext().section;
    \u0275\u0275property("src", imgSrc_r54, \u0275\u0275sanitizeUrl)("alt", section_r45.label || \u0275\u0275pipeBind1(1, 2, "smartReport.image"));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 133);
    \u0275\u0275pipe(1, "transloco");
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const imgSrc_r54 = \u0275\u0275readContextLet(1);
    const section_r45 = \u0275\u0275nextContext().section;
    \u0275\u0275property("src", imgSrc_r54, \u0275\u0275sanitizeUrl)("alt", section_r45.label || \u0275\u0275pipeBind1(1, 2, "smartReport.image"));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 134)(1, "mat-icon", 135);
    \u0275\u0275text(2, "image");
    \u0275\u0275elementEnd()();
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "div");
    \u0275\u0275template(3, ReportPreviewComponent_ng_template_10_Conditional_5_Conditional_3_Template, 2, 4, "img", 132)(4, ReportPreviewComponent_ng_template_10_Conditional_5_Conditional_4_Template, 2, 4, "img", 133)(5, ReportPreviewComponent_ng_template_10_Conditional_5_Conditional_5_Template, 3, 0, "div", 134);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    const framed_r55 = ctx_r2.hasFreeLayout() && !!((tmp_9_0 = ctx_r2.displayFrame(section_r45)) == null ? null : tmp_9_0.height);
    \u0275\u0275advance();
    const imgSrc_r56 = \u0275\u0275storeLet(ctx_r2.imageSource(section_r45));
    \u0275\u0275advance();
    \u0275\u0275styleProp("text-align", ctx_r2.roleTextAlign(section_r45, "title"));
    \u0275\u0275classProp("mb-4", !framed_r55)("h-full", framed_r55)("w-full", framed_r55);
    \u0275\u0275advance();
    \u0275\u0275conditional(imgSrc_r56 && framed_r55 ? 3 : imgSrc_r56 ? 4 : 5);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "hr", 136);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("margin-top", ctx_r2.dividerMargin(section_r45), "px")("margin-bottom", ctx_r2.dividerMargin(section_r45), "px")("border-top", ctx_r2.dividerBorderTop(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 137);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("transform", ctx_r2.shapeRotateStyle(section_r45));
    \u0275\u0275property("innerHTML", ctx_r2.iconMarkup(section_r45), \u0275\u0275sanitizeHtml);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 114);
    \u0275\u0275element(1, "div", 126);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("border-top", ctx_r2.lineStroke(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_9_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "ellipse", 140);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("fill", ctx_r2.shapeFill(section_r45))("stroke", ctx_r2.shapeStroke(section_r45))("stroke-width", ctx_r2.shapeStrokeWidth(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_9_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "ellipse", 140);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("fill", ctx_r2.shapeFill(section_r45))("stroke", ctx_r2.shapeStroke(section_r45))("stroke-width", ctx_r2.shapeStrokeWidth(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_9_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "polygon", 141);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("fill", ctx_r2.shapeFill(section_r45))("stroke", ctx_r2.shapeStroke(section_r45))("stroke-width", ctx_r2.shapeStrokeWidth(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_9_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "polygon", 142);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("fill", ctx_r2.shapeFill(section_r45))("stroke", ctx_r2.shapeStroke(section_r45))("stroke-width", ctx_r2.shapeStrokeWidth(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_9_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "polygon", 143);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("fill", ctx_r2.shapeFill(section_r45))("stroke", ctx_r2.shapeStroke(section_r45))("stroke-width", ctx_r2.shapeStrokeWidth(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_9_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect", 144);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("rx", ctx_r2.shapeRectRadius(section_r45, "x"))("ry", ctx_r2.shapeRectRadius(section_r45, "y"))("fill", ctx_r2.shapeFill(section_r45))("stroke", ctx_r2.shapeStroke(section_r45))("stroke-width", ctx_r2.shapeStrokeWidth(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 138);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 139);
    \u0275\u0275template(2, ReportPreviewComponent_ng_template_10_Conditional_9_Case_2_Template, 1, 3, ":svg:ellipse", 140)(3, ReportPreviewComponent_ng_template_10_Conditional_9_Case_3_Template, 1, 3, ":svg:ellipse", 140)(4, ReportPreviewComponent_ng_template_10_Conditional_9_Case_4_Template, 1, 3, ":svg:polygon", 141)(5, ReportPreviewComponent_ng_template_10_Conditional_9_Case_5_Template, 1, 3, ":svg:polygon", 142)(6, ReportPreviewComponent_ng_template_10_Conditional_9_Case_6_Template, 1, 3, ":svg:polygon", 143)(7, ReportPreviewComponent_ng_template_10_Conditional_9_Case_7_Template, 1, 5, ":svg:rect", 144);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_11_0;
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("transform", ctx_r2.shapeRotateStyle(section_r45));
    \u0275\u0275advance();
    \u0275\u0275attribute("preserveAspectRatio", ctx_r2.shapeKeepRatio(section_r45) ? "xMidYMid meet" : "none");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_11_0 = ctx_r2.shapeKind(section_r45)) === "circle" ? 2 : tmp_11_0 === "bullet" ? 3 : tmp_11_0 === "star" ? 4 : tmp_11_0 === "triangle" ? 5 : tmp_11_0 === "diamond" ? 6 : 7);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div");
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext().section;
    \u0275\u0275styleProp("height", (section_r45.style == null ? null : section_r45.style.padding) || 16, "px");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h4", 128);
    \u0275\u0275listener("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_1_Template_h4_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r57);
      const section_r45 = \u0275\u0275nextContext(2).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTitleContextMenu(section_r45, $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "title"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "title"))("font-style", ctx_r2.roleFontStyle(section_r45, "title"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "title"))("color", ctx_r2.roleColor(section_r45, "title"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "title"));
    \u0275\u0275classProp("ring-1", ctx_r2.isTitleSelected(section_r45))("ring-inset", ctx_r2.isTitleSelected(section_r45))("ring-indigo-400", ctx_r2.isTitleSelected(section_r45))("rounded-sm", ctx_r2.isTitleSelected(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.label, measure_r48));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "col");
  }
  if (rf & 2) {
    const column_r58 = ctx.$implicit;
    \u0275\u0275nextContext();
    const dtColumns_r59 = \u0275\u0275readContextLet(0);
    const dtRecords_r60 = \u0275\u0275readContextLet(1);
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r2.columnShareWidth(section_r45, dtColumns_r59, "", column_r58.key, dtRecords_r60));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r61 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 149);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_9_Template_th_click_0_listener($event) {
      const column_r62 = \u0275\u0275restoreView(_r61).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, column_r62.key, "label", $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_9_Template_th_contextmenu_0_listener($event) {
      const column_r62 = \u0275\u0275restoreView(_r61).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, column_r62.key, $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r62 = ctx.$implicit;
    \u0275\u0275nextContext();
    const dtColumns_r59 = \u0275\u0275readContextLet(0);
    const dtRecords_r60 = \u0275\u0275readContextLet(1);
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("width", ctx_r2.columnShareWidth(section_r45, dtColumns_r59, "", column_r62.key, dtRecords_r60))("padding-left", ctx_r2.tableDensityPadX(dtColumns_r59.length), "px")("padding-right", ctx_r2.tableDensityPadX(dtColumns_r59.length), "px")("padding-top", ctx_r2.tableDensityPadY(dtColumns_r59.length), "px")("padding-bottom", ctx_r2.tableDensityPadY(dtColumns_r59.length), "px")("font-family", ctx_r2.roleFontFamily(section_r45, "label"))("font-size", ctx_r2.tableDensityFontSize(section_r45, "label", dtColumns_r59.length, "", column_r62.key, ctx_r2.roleFontSize(section_r45, "label")), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label"))("font-style", ctx_r2.roleFontStyle(section_r45, "label"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "label"))("text-align", ctx_r2.roleTextAlign(section_r45, "label"))("color", ctx_r2.roleColor(section_r45, "label"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label"));
    \u0275\u0275classProp("ring-1", ctx_r2.isCellSelected(section_r45, column_r62.key, "label"))("ring-lime-500", ctx_r2.isCellSelected(section_r45, column_r62.key, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", ctx_r2.entryLabel(section_r45, column_r62), measure_r48, false, column_r62.key, column_r62.label));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r63 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 151);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_12_For_2_Template_td_click_0_listener($event) {
      const \u0275$index_440_r64 = \u0275\u0275restoreView(_r63).$index;
      \u0275\u0275nextContext(2);
      const dtColumns_r59 = \u0275\u0275readContextLet(0);
      const section_r45 = \u0275\u0275nextContext(2).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, dtColumns_r59[\u0275$index_440_r64].key, "value", $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_12_For_2_Template_td_contextmenu_0_listener($event) {
      const \u0275$index_440_r64 = \u0275\u0275restoreView(_r63).$index;
      \u0275\u0275nextContext(2);
      const dtColumns_r59 = \u0275\u0275readContextLet(0);
      const section_r45 = \u0275\u0275nextContext(2).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, dtColumns_r59[\u0275$index_440_r64].key, $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r65 = ctx.$implicit;
    const \u0275$index_440_r64 = ctx.$index;
    const \u0275$index_437_r66 = \u0275\u0275nextContext().$index;
    \u0275\u0275nextContext();
    const dtColumns_r59 = \u0275\u0275readContextLet(0);
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("padding-left", ctx_r2.tableDensityPadX(dtColumns_r59.length), "px")("padding-right", ctx_r2.tableDensityPadX(dtColumns_r59.length), "px")("padding-top", ctx_r2.tableDensityPadY(dtColumns_r59.length), "px")("padding-bottom", ctx_r2.tableDensityPadY(dtColumns_r59.length), "px")("font-family", ctx_r2.roleFontFamily(section_r45, "value"))("font-size", ctx_r2.tableDensityFontSize(section_r45, "value", dtColumns_r59.length, "", dtColumns_r59[\u0275$index_440_r64].key, ctx_r2.roleFontSize(section_r45, "value")), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "value"))("font-style", ctx_r2.roleFontStyle(section_r45, "value"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "value"))("text-align", ctx_r2.roleTextAlign(section_r45, "value"))("color", ctx_r2.roleColor(section_r45, "value"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "value"));
    \u0275\u0275classProp("ring-1", ctx_r2.isCellSelected(section_r45, dtColumns_r59[\u0275$index_440_r64].key, "value"))("ring-blue-500", ctx_r2.isCellSelected(section_r45, dtColumns_r59[\u0275$index_440_r64].key, "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, ctx_r2.cellStoreKey(dtColumns_r59[\u0275$index_440_r64].key, ctx_r2.flowRowIndex(section_r45, pageIndex_r53, \u0275$index_437_r66)), cell_r65), measure_r48, false, ctx_r2.cellStoreKey(dtColumns_r59[\u0275$index_440_r64].key, ctx_r2.flowRowIndex(section_r45, pageIndex_r53, \u0275$index_437_r66)), cell_r65));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 127);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_12_For_2_Template, 2, 30, "td", 150, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r67 = ctx.$implicit;
    const \u0275$index_437_r66 = ctx.$index;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngStyle", ctx_r2.rowLineBg(section_r45));
    \u0275\u0275attribute("data-flow-row", ctx_r2.flowRowIndex(section_r45, pageIndex_r53, \u0275$index_437_r66));
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r67);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "table", 145)(3, "colgroup");
    \u0275\u0275repeaterCreate(4, ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_5_Template, 1, 2, "col", 147, _forTrack22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "thead")(7, "tr");
    \u0275\u0275repeaterCreate(8, ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_9_Template, 2, 32, "th", 148, _forTrack22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275repeaterCreate(11, ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_For_12_Template, 3, 2, "tr", 127, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    const dtColumns_r68 = \u0275\u0275storeLet(ctx_r2.structuralColumns(section_r45));
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r2.structuralRecords(section_r45));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(dtColumns_r68);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("border-color", ctx_r2.primaryColor());
    \u0275\u0275classProp("border-b-2", ctx_r2.sectionShowsRowLines(section_r45));
    \u0275\u0275advance();
    \u0275\u0275repeater(dtColumns_r68);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.structuralSampleRows(section_r45, pageIndex_r53));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 146);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartReport.noDataAtPath", \u0275\u0275pureFunction1(4, _c10, section_r45.dataPath || "\u2014")), " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_1_Template, 2, 22, "h4", 125)(2, ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_2_Template, 13, 6, "table", 145)(3, ReportPreviewComponent_ng_template_10_Conditional_11_Conditional_3_Template, 3, 6, "div", 146);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("text-align", ctx_r2.roleTextAlign(section_r45, "title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.label && !ctx_r2.flowContinuation(section_r45, pageIndex_r53) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.structuralColumns(section_r45).length > 0 ? 2 : 3);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r69 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h4", 128);
    \u0275\u0275listener("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_1_Template_h4_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r69);
      const section_r45 = \u0275\u0275nextContext(2).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTitleContextMenu(section_r45, $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "title"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "title"))("font-style", ctx_r2.roleFontStyle(section_r45, "title"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "title"))("color", ctx_r2.roleColor(section_r45, "title"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "title"));
    \u0275\u0275classProp("ring-1", ctx_r2.isTitleSelected(section_r45))("ring-inset", ctx_r2.isTitleSelected(section_r45))("ring-indigo-400", ctx_r2.isTitleSelected(section_r45))("rounded-sm", ctx_r2.isTitleSelected(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.label, measure_r48));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path");
  }
  if (rf & 2) {
    const arc_r70 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("d", arc_r70.d)("fill", arc_r70.color);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_For_3_Conditional_0_Template, 1, 2, ":svg:path");
  }
  if (rf & 2) {
    const arc_r70 = ctx.$implicit;
    \u0275\u0275conditional(arc_r70.d ? 0 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 155);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const radius_r71 = \u0275\u0275readContextLet(0);
    \u0275\u0275nextContext();
    const box_r72 = \u0275\u0275readContextLet(0);
    \u0275\u0275attribute("cx", radius_r71 + 10)("cy", box_r72.height / 2)("r", radius_r71);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect", 156);
    \u0275\u0275elementStart(1, "text", 157);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const slice_r73 = ctx.$implicit;
    const \u0275$index_474_r74 = ctx.$index;
    \u0275\u0275nextContext();
    const radius_r71 = \u0275\u0275readContextLet(0);
    const section_r45 = \u0275\u0275nextContext(3).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x", radius_r71 * 2 + 26)("y", 6 + \u0275$index_474_r74 * ctx_r2.chartLegendStep(section_r45))("fill", slice_r73.color);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", radius_r71 * 2 + 42)("y", 16 + \u0275$index_474_r74 * ctx_r2.chartLegendStep(section_r45));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", slice_r73.label, " \xB7 ", slice_r73.value, " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 154);
    \u0275\u0275repeaterCreate(2, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_For_3_Template, 1, 1, null, null, _forTrack22);
    \u0275\u0275template(4, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_Conditional_4_Template, 1, 3, ":svg:circle", 155);
    \u0275\u0275repeaterCreate(5, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_For_6_Template, 3, 7, null, null, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const box_r72 = \u0275\u0275readContextLet(0);
    const slices_r75 = \u0275\u0275readContextLet(1);
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275storeLet(ctx_r2.chartPieRadius(section_r45));
    \u0275\u0275advance();
    \u0275\u0275attribute("viewBox", "0 0 " + box_r72.width + " " + box_r72.height);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.chartPieArcs(section_r45));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.chartIsEmpty(section_r45) ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(slices_r75);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "rect", 158);
    \u0275\u0275elementStart(1, "text", 159);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bar_r76 = ctx.$implicit;
    \u0275\u0275nextContext(2);
    const box_r72 = \u0275\u0275readContextLet(0);
    \u0275\u0275attribute("x", bar_r76.x)("y", bar_r76.y)("width", bar_r76.width)("height", bar_r76.height)("fill", bar_r76.color);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", bar_r76.x + bar_r76.width / 2)("y", box_r72.height - 4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", bar_r76.label, " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 154);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_4_For_2_Template, 3, 8, null, null, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const box_r72 = \u0275\u0275readContextLet(0);
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("viewBox", "0 0 " + box_r72.width + " " + box_r72.height);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.chartBars(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275elementStart(2, "div", 153);
    \u0275\u0275template(3, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_3_Template, 7, 3, ":svg:svg", 154)(4, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Conditional_4_Template, 3, 1, ":svg:svg", 154);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    const box_r77 = \u0275\u0275storeLet(ctx_r2.chartBox(section_r45));
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r2.chartSlices(section_r45));
    \u0275\u0275advance();
    \u0275\u0275styleProp("height", box_r77.height, "px");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.chartKind(section_r45) === "pie" ? 3 : 4);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 65);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(7);
    const selectionMoveRing_r22 = \u0275\u0275reference(7);
    \u0275\u0275property("ngTemplateOutlet", selectionMoveRing_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction0(2, _c122));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r78 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 164);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Template_div_click_0_listener($event) {
      const entry_r79 = \u0275\u0275restoreView(_r78).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, entry_r79.key, "cell", $event));
    })("pointerdown", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Template_div_pointerdown_0_listener($event) {
      const entry_r79 = \u0275\u0275restoreView(_r78).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellPointerDown(section_r45, entry_r79.key, $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Template_div_contextmenu_0_listener($event) {
      const entry_r79 = \u0275\u0275restoreView(_r78).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, entry_r79.key, $event));
    });
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Conditional_1_Template, 1, 3, "ng-container", 65);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275elementStart(3, "div", 165);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Template_div_click_3_listener($event) {
      const entry_r79 = \u0275\u0275restoreView(_r78).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, entry_r79.key, "label", $event));
    });
    \u0275\u0275elementContainer(4, 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 166);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Template_div_click_5_listener($event) {
      const entry_r79 = \u0275\u0275restoreView(_r78).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, entry_r79.key, "value", $event));
    });
    \u0275\u0275elementContainer(6, 65);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r79 = ctx.$implicit;
    const \u0275$index_494_r80 = ctx.$index;
    const \u0275$count_494_r81 = ctx.$count;
    const ctx_r46 = \u0275\u0275nextContext(5);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const cellResizeHandles_r82 = \u0275\u0275reference(9);
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("grid-column", ctx_r2.cellGridColumn(section_r45, entry_r79.key, entry_r79.value))("min-height", ctx_r2.cellMinHeight(section_r45, entry_r79.key), "px")("background-color", ctx_r2.cellBackground(section_r45, entry_r79.key) || null)("border", ctx_r2.cellHasBox(section_r45, entry_r79.key) ? ctx_r2.cellBorder(section_r45, entry_r79.key) : null)("border-radius", ctx_r2.cellRadius(section_r45, entry_r79.key), "px");
    \u0275\u0275classProp("flex", ctx_r2.isPairInline(section_r45))("flex-row", ctx_r2.isPairInline(section_r45))("items-baseline", ctx_r2.isPairInline(section_r45))("gap-2", ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isCellSelected(section_r45, entry_r79.key))("ring-inset", ctx_r2.isCellSelected(section_r45, entry_r79.key))("ring-indigo-400", ctx_r2.isCellSelected(section_r45, entry_r79.key))("cursor-pointer", ctx_r2.clickable() && !ctx_r2.reorderable())("report-move-hand", ctx_r2.showsCellMoveHand(section_r45, entry_r79.key));
    \u0275\u0275property("ngStyle", ctx_r2.rowLineBg(section_r45, entry_r79.key, \u0275$index_494_r80 === \u0275$count_494_r81 - 1));
    \u0275\u0275attribute("data-cell-key", entry_r79.key);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showsCellMoveHand(section_r45, entry_r79.key) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", cellResizeHandles_r82)("ngTemplateOutletContext", \u0275\u0275pureFunction3(85, _c11, section_r45, entry_r79.key, measure_r48));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "label", entry_r79.key))("font-size", ctx_r2.roleFontSize(section_r45, "label", entry_r79.key), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label", entry_r79.key))("font-style", ctx_r2.roleFontStyle(section_r45, "label", entry_r79.key))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "label", entry_r79.key))("text-align", ctx_r2.roleTextAlign(section_r45, "label", entry_r79.key))("color", ctx_r2.roleColor(section_r45, "label", entry_r79.key))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label", entry_r79.key));
    \u0275\u0275classProp("shrink-0", ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isCellSelected(section_r45, entry_r79.key, "label"))("ring-lime-500", ctx_r2.isCellSelected(section_r45, entry_r79.key, "label"))("rounded-sm", ctx_r2.isCellSelected(section_r45, entry_r79.key, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", ctx_r2.entryLabel(section_r45, entry_r79), measure_r48, false, entry_r79.key, entry_r79.label));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "value", entry_r79.key))("font-size", ctx_r2.roleFontSize(section_r45, "value", entry_r79.key), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "value", entry_r79.key))("font-style", ctx_r2.roleFontStyle(section_r45, "value", entry_r79.key))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "value", entry_r79.key))("text-align", ctx_r2.roleTextAlign(section_r45, "value", entry_r79.key))("color", ctx_r2.roleColor(section_r45, "value", entry_r79.key))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "value", entry_r79.key));
    \u0275\u0275classProp("flex-1", ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isCellSelected(section_r45, entry_r79.key, "value"))("ring-blue-500", ctx_r2.isCellSelected(section_r45, entry_r79.key, "value"))("rounded-sm", ctx_r2.isCellSelected(section_r45, entry_r79.key, "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, entry_r79.key, entry_r79.value), measure_r48, false, entry_r79.key, entry_r79.value));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 162);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_For_2_Template, 7, 89, "div", 163, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const chunk_r83 = \u0275\u0275nextContext().$implicit;
    const section_r45 = \u0275\u0275nextContext(3).section;
    \u0275\u0275styleProp("grid-template-columns", "repeat(" + (section_r45.columnsPerRow || 2) + ", minmax(0, 1fr))");
    \u0275\u0275advance();
    \u0275\u0275repeater(chunk_r83.entries);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 65);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(6);
    const selectionMoveRing_r22 = \u0275\u0275reference(7);
    \u0275\u0275property("ngTemplateOutlet", selectionMoveRing_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction0(2, _c122));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 171);
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tableTitle_r85 = ctx;
    const chunk_r83 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "label"))("font-size", ctx_r2.roleFontSize(section_r45, "label"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label"))("color", ctx_r2.roleColor(section_r45, "label"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", tableTitle_r85, measure_r48, false, chunk_r83.table.key, tableTitle_r85));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "col");
  }
  if (rf & 2) {
    const column_r86 = ctx.$implicit;
    const chunk_r83 = \u0275\u0275nextContext(2).$implicit;
    const section_r45 = \u0275\u0275nextContext(3).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r2.columnShareWidth(section_r45, chunk_r83.table.columns, chunk_r83.table.key, column_r86.key, chunk_r83.table.rows));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r87 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 149);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_11_Template_th_click_0_listener($event) {
      const column_r88 = \u0275\u0275restoreView(_r87).$implicit;
      const chunk_r83 = \u0275\u0275nextContext(2).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r88.key), "label", $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_11_Template_th_contextmenu_0_listener($event) {
      const column_r88 = \u0275\u0275restoreView(_r87).$implicit;
      const chunk_r83 = \u0275\u0275nextContext(2).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r88.key), $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r88 = ctx.$implicit;
    const chunk_r83 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("width", ctx_r2.columnShareWidth(section_r45, chunk_r83.table.columns, chunk_r83.table.key, column_r88.key, chunk_r83.table.rows))("padding-left", ctx_r2.tableDensityPadX(chunk_r83.table.columns.length), "px")("padding-right", ctx_r2.tableDensityPadX(chunk_r83.table.columns.length), "px")("padding-top", ctx_r2.tableDensityPadY(chunk_r83.table.columns.length), "px")("padding-bottom", ctx_r2.tableDensityPadY(chunk_r83.table.columns.length), "px")("border-color", ctx_r2.tableEdge(section_r45, chunk_r83.table.key))("font-family", ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).fontFamily)("font-size", ctx_r2.tableDensityFontSize(section_r45, "label", chunk_r83.table.columns.length, chunk_r83.table.key, column_r88.key, ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).fontSize), "px")("font-weight", ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).fontWeight)("font-style", ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).fontStyle)("text-decoration", ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).textDecoration)("text-align", ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).textAlign)("color", ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).color)("--report-link-color", ctx_r2.tableText(section_r45, "label", chunk_r83.table.key, column_r88.key).linkColor);
    \u0275\u0275classProp("border-b", ctx_r2.tableShowsRowLines(section_r45, chunk_r83.table.key))("ring-1", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r88.key), "label"))("ring-lime-500", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r88.key), "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", ctx_r2.entryLabel(section_r45, \u0275\u0275pureFunction2(36, _c14, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r88.key), column_r88.label)), measure_r48, false, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r88.key), column_r88.label));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r89 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 151);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_14_For_2_Template_td_click_0_listener($event) {
      const column_r90 = \u0275\u0275restoreView(_r89).$implicit;
      const chunk_r83 = \u0275\u0275nextContext(3).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r90.key), "value", $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_14_For_2_Template_td_contextmenu_0_listener($event) {
      const column_r90 = \u0275\u0275restoreView(_r89).$implicit;
      const chunk_r83 = \u0275\u0275nextContext(3).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r90.key), $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r90 = ctx.$implicit;
    const ctx_r90 = \u0275\u0275nextContext();
    const row_r92 = ctx_r90.$implicit;
    const \u0275$index_541_r93 = ctx_r90.$index;
    const chunk_r83 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("padding-left", ctx_r2.tableDensityPadX(chunk_r83.table.columns.length), "px")("padding-right", ctx_r2.tableDensityPadX(chunk_r83.table.columns.length), "px")("padding-top", ctx_r2.tableDensityPadY(chunk_r83.table.columns.length), "px")("padding-bottom", ctx_r2.tableDensityPadY(chunk_r83.table.columns.length), "px")("font-family", ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).fontFamily)("font-size", ctx_r2.tableDensityFontSize(section_r45, "value", chunk_r83.table.columns.length, chunk_r83.table.key, column_r90.key, ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).fontSize), "px")("font-weight", ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).fontWeight)("font-style", ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).fontStyle)("text-decoration", ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).textDecoration)("text-align", ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).textAlign)("color", ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).color)("--report-link-color", ctx_r2.tableText(section_r45, "value", chunk_r83.table.key, column_r90.key).linkColor);
    \u0275\u0275classProp("ring-1", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r90.key), "value"))("ring-blue-500", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r83.table.key, column_r90.key), "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, ctx_r2.cellStoreKey(ctx_r2.tableColumnKey(chunk_r83.table.key, column_r90.key), \u0275$index_541_r93), row_r92[column_r90.key]), measure_r48, false, ctx_r2.cellStoreKey(ctx_r2.tableColumnKey(chunk_r83.table.key, column_r90.key), \u0275$index_541_r93), row_r92[column_r90.key]));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_14_For_2_Template, 2, 30, "td", 150, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const \u0275$index_541_r93 = ctx.$index;
    const \u0275$count_541_r94 = ctx.$count;
    const chunk_r83 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("border-color", ctx_r2.tableEdge(section_r45, chunk_r83.table.key));
    \u0275\u0275classProp("border-b", ctx_r2.tableShowsRowLines(section_r45, chunk_r83.table.key) && !(\u0275$index_541_r93 === \u0275$count_541_r94 - 1));
    \u0275\u0275attribute("data-flow-row", ctx_r2.flowChunkRowIndex(section_r45, pageIndex_r53, chunk_r83.table.key, \u0275$index_541_r93));
    \u0275\u0275advance();
    \u0275\u0275repeater(chunk_r83.table.columns);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r84 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 167);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r84);
      const chunk_r83 = \u0275\u0275nextContext().$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, chunk_r83.table.key, "cell", $event));
    })("pointerdown", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r84);
      const chunk_r83 = \u0275\u0275nextContext().$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellPointerDown(section_r45, chunk_r83.table.key, $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Template_div_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r84);
      const chunk_r83 = \u0275\u0275nextContext().$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, chunk_r83.table.key, $event));
    });
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Conditional_1_Template, 1, 3, "ng-container", 65);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275template(3, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Conditional_3_Template, 2, 12, "p", 168);
    \u0275\u0275elementStart(4, "table", 145)(5, "colgroup");
    \u0275\u0275repeaterCreate(6, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_7_Template, 1, 2, "col", 147, _forTrack22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "thead")(9, "tr");
    \u0275\u0275repeaterCreate(10, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_11_Template, 2, 39, "th", 169, _forTrack22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275repeaterCreate(13, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_For_14_Template, 3, 5, "tr", 170, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_36_0;
    const chunk_r83 = \u0275\u0275nextContext().$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    const cellResizeHandles_r82 = \u0275\u0275reference(9);
    \u0275\u0275styleProp("overflow", ctx_r2.showsCellMoveHand(section_r45, chunk_r83.table.key) ? "visible" : null)("background-color", ctx_r2.tableFill(section_r45, chunk_r83.table.key))("width", ctx_r2.columnWidth(section_r45, chunk_r83.table.key), "px")("min-height", ctx_r2.cellMinHeight(section_r45, chunk_r83.table.key), "px")("border", ctx_r2.cellHasBox(section_r45, chunk_r83.table.key) ? ctx_r2.cellBorder(section_r45, chunk_r83.table.key) : "1px solid " + ctx_r2.tableEdge(section_r45, chunk_r83.table.key))("border-radius", ctx_r2.cellRadius(section_r45, chunk_r83.table.key) || null, "px");
    \u0275\u0275classProp("ring-1", ctx_r2.isCellSelected(section_r45, chunk_r83.table.key))("ring-inset", ctx_r2.isCellSelected(section_r45, chunk_r83.table.key))("ring-indigo-400", ctx_r2.isCellSelected(section_r45, chunk_r83.table.key))("cursor-pointer", ctx_r2.clickable() && !ctx_r2.reorderable())("report-move-hand", ctx_r2.showsCellMoveHand(section_r45, chunk_r83.table.key));
    \u0275\u0275attribute("data-cell-key", chunk_r83.table.key);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showsCellMoveHand(section_r45, chunk_r83.table.key) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", cellResizeHandles_r82)("ngTemplateOutletContext", \u0275\u0275pureFunction3(29, _c13, section_r45, chunk_r83.table.key, measure_r48));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_36_0 = ctx_r2.tableLabel(section_r45, chunk_r83.table)) ? 3 : -1, tmp_36_0);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(chunk_r83.table.columns);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", ctx_r2.tableHeaderFill(section_r45, chunk_r83.table.key));
    \u0275\u0275advance();
    \u0275\u0275repeater(chunk_r83.table.columns);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.flowChunkRows(section_r45, chunk_r83.table.rows, chunk_r83.table.key, pageIndex_r53));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_0_Template, 3, 2, "div", 160)(1, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Conditional_1_Template, 15, 33, "div", 161);
  }
  if (rf & 2) {
    const chunk_r83 = ctx.$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(chunk_r83.kind === "fields" && !ctx_r2.flowContinuation(section_r45, pageIndex_r53) ? 0 : chunk_r83.kind === "table" && ctx_r2.flowChunkVisible(section_r45, chunk_r83.table, pageIndex_r53) ? 1 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_For_1_Template, 2, 1, null, null, _forTrack32);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.sheetChunks(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 146);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartReport.noDataAtPath", \u0275\u0275pureFunction1(4, _c10, section_r45.dataPath || "\u2014")), " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_1_Template, 2, 22, "h4", 125)(2, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_2_Template, 5, 5, "div", 152)(3, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_3_Template, 2, 0)(4, ReportPreviewComponent_ng_template_10_Conditional_12_Conditional_4_Template, 3, 6, "div", 146);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("text-align", ctx_r2.roleTextAlign(section_r45, "title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.label && !ctx_r2.flowContinuation(section_r45, pageIndex_r53) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showsChart(section_r45) ? 2 : ctx_r2.sectionHasStructuredData(section_r45) ? 3 : 4);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 175);
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "label"))("font-size", ctx_r2.roleFontSize(section_r45, "label"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label"))("font-style", ctx_r2.roleFontStyle(section_r45, "label"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "label"))("color", ctx_r2.roleColor(section_r45, "label"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.label, measure_r48));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 172);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_13_Conditional_1_Template, 2, 16, "span", 173);
    \u0275\u0275elementStart(2, "span", 174);
    \u0275\u0275elementContainer(3, 65);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("text-align", ctx_r2.roleTextAlign(section_r45, "title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.label ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "value"))("font-size", ctx_r2.roleFontSize(section_r45, "value"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "value"))("font-style", ctx_r2.roleFontStyle(section_r45, "value"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "value"));
    \u0275\u0275property("ngClass", ctx_r2.variantClasses(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, "__value", ctx_r2.resolveDataPath(section_r45.dataPath) || "\u2014"), measure_r48, false, "__value", ctx_r2.resolveDataPath(section_r45.dataPath) || ""));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r95 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h4", 179);
    \u0275\u0275listener("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_1_Template_h4_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r95);
      const section_r45 = \u0275\u0275nextContext(2).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTitleContextMenu(section_r45, $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "title"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "title"))("font-style", ctx_r2.roleFontStyle(section_r45, "title"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "title"))("color", ctx_r2.roleColor(section_r45, "title"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "title"));
    \u0275\u0275classProp("ring-1", ctx_r2.isTitleSelected(section_r45))("ring-inset", ctx_r2.isTitleSelected(section_r45))("ring-indigo-400", ctx_r2.isTitleSelected(section_r45))("rounded-sm", ctx_r2.isTitleSelected(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.label, measure_r48));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 180);
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "value"))("font-size", ctx_r2.roleFontSize(section_r45, "value"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "value"))("font-style", ctx_r2.roleFontStyle(section_r45, "value"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "value"))("text-align", ctx_r2.roleTextAlign(section_r45, "value"))("color", ctx_r2.roleColor(section_r45, "value"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "body", section_r45.staticContent, measure_r48, true));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 65);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(7);
    const selectionMoveRing_r22 = \u0275\u0275reference(7);
    \u0275\u0275property("ngTemplateOutlet", selectionMoveRing_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction0(2, _c122));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r96 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 183);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Template_div_click_0_listener($event) {
      const entry_r97 = \u0275\u0275restoreView(_r96).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, entry_r97.key, "cell", $event));
    })("pointerdown", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Template_div_pointerdown_0_listener($event) {
      const entry_r97 = \u0275\u0275restoreView(_r96).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellPointerDown(section_r45, entry_r97.key, $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Template_div_contextmenu_0_listener($event) {
      const entry_r97 = \u0275\u0275restoreView(_r96).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, entry_r97.key, $event));
    });
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Conditional_1_Template, 1, 3, "ng-container", 65);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275elementStart(3, "span", 184);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Template_span_click_3_listener($event) {
      const entry_r97 = \u0275\u0275restoreView(_r96).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, entry_r97.key, "label", $event));
    });
    \u0275\u0275elementContainer(4, 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 166);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Template_span_click_5_listener($event) {
      const entry_r97 = \u0275\u0275restoreView(_r96).$implicit;
      const section_r45 = \u0275\u0275nextContext(5).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, entry_r97.key, "value", $event));
    });
    \u0275\u0275elementContainer(6, 65);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const entry_r97 = ctx.$implicit;
    const \u0275$index_584_r98 = ctx.$index;
    const \u0275$count_584_r99 = ctx.$count;
    const ctx_r46 = \u0275\u0275nextContext(5);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const cellResizeHandles_r82 = \u0275\u0275reference(9);
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("min-height", ctx_r2.cellMinHeight(section_r45, entry_r97.key), "px")("background-color", ctx_r2.cellBackground(section_r45, entry_r97.key) || null)("border", ctx_r2.cellHasBox(section_r45, entry_r97.key) ? ctx_r2.cellBorder(section_r45, entry_r97.key) : null)("border-radius", ctx_r2.cellRadius(section_r45, entry_r97.key), "px");
    \u0275\u0275classProp("flex", true)("flex-row", ctx_r2.isPairInline(section_r45))("items-baseline", ctx_r2.isPairInline(section_r45))("gap-2", ctx_r2.isPairInline(section_r45))("flex-col", !ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isCellSelected(section_r45, entry_r97.key))("ring-inset", ctx_r2.isCellSelected(section_r45, entry_r97.key))("ring-indigo-400", ctx_r2.isCellSelected(section_r45, entry_r97.key))("cursor-pointer", ctx_r2.clickable() && !ctx_r2.reorderable())("report-move-hand", ctx_r2.showsCellMoveHand(section_r45, entry_r97.key));
    \u0275\u0275property("ngStyle", ctx_r2.rowLineBg(section_r45, entry_r97.key, \u0275$index_584_r98 === \u0275$count_584_r99 - 1));
    \u0275\u0275attribute("data-cell-key", entry_r97.key);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showsCellMoveHand(section_r45, entry_r97.key) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", cellResizeHandles_r82)("ngTemplateOutletContext", \u0275\u0275pureFunction3(81, _c15, section_r45, entry_r97.key, measure_r48));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "label", entry_r97.key))("font-size", ctx_r2.roleFontSize(section_r45, "label", entry_r97.key), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label", entry_r97.key))("font-style", ctx_r2.roleFontStyle(section_r45, "label", entry_r97.key))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "label", entry_r97.key))("text-align", ctx_r2.roleTextAlign(section_r45, "label", entry_r97.key))("color", ctx_r2.roleColor(section_r45, "label", entry_r97.key))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label", entry_r97.key));
    \u0275\u0275classProp("shrink-0", ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isCellSelected(section_r45, entry_r97.key, "label"))("ring-lime-500", ctx_r2.isCellSelected(section_r45, entry_r97.key, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", ctx_r2.entryLabel(section_r45, entry_r97), measure_r48, false, entry_r97.key, entry_r97.label));
    \u0275\u0275advance();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "value", entry_r97.key))("font-size", ctx_r2.roleFontSize(section_r45, "value", entry_r97.key), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "value", entry_r97.key))("font-style", ctx_r2.roleFontStyle(section_r45, "value", entry_r97.key))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "value", entry_r97.key))("text-align", ctx_r2.roleTextAlign(section_r45, "value", entry_r97.key))("color", ctx_r2.roleColor(section_r45, "value", entry_r97.key))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "value", entry_r97.key));
    \u0275\u0275classProp("flex-1", ctx_r2.isPairInline(section_r45))("ring-1", ctx_r2.isCellSelected(section_r45, entry_r97.key, "value"))("ring-blue-500", ctx_r2.isCellSelected(section_r45, entry_r97.key, "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, entry_r97.key, entry_r97.value), measure_r48, false, entry_r97.key, entry_r97.value));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 181);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_For_2_Template, 7, 85, "div", 182, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const chunk_r100 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(chunk_r100.entries);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 65);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(6);
    const selectionMoveRing_r22 = \u0275\u0275reference(7);
    \u0275\u0275property("ngTemplateOutlet", selectionMoveRing_r22)("ngTemplateOutletContext", \u0275\u0275pureFunction0(2, _c122));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 171);
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tableTitle_r102 = ctx;
    const chunk_r100 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "label"))("font-size", ctx_r2.roleFontSize(section_r45, "label"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "label"))("color", ctx_r2.roleColor(section_r45, "label"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", tableTitle_r102, measure_r48, false, chunk_r100.table.key, tableTitle_r102));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "col");
  }
  if (rf & 2) {
    const column_r103 = ctx.$implicit;
    const chunk_r100 = \u0275\u0275nextContext(2).$implicit;
    const section_r45 = \u0275\u0275nextContext(3).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r2.columnShareWidth(section_r45, chunk_r100.table.columns, chunk_r100.table.key, column_r103.key, chunk_r100.table.rows));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r104 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 149);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_11_Template_th_click_0_listener($event) {
      const column_r105 = \u0275\u0275restoreView(_r104).$implicit;
      const chunk_r100 = \u0275\u0275nextContext(2).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r105.key), "label", $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_11_Template_th_contextmenu_0_listener($event) {
      const column_r105 = \u0275\u0275restoreView(_r104).$implicit;
      const chunk_r100 = \u0275\u0275nextContext(2).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r105.key), $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r105 = ctx.$implicit;
    const chunk_r100 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("width", ctx_r2.columnShareWidth(section_r45, chunk_r100.table.columns, chunk_r100.table.key, column_r105.key, chunk_r100.table.rows))("padding-left", ctx_r2.tableDensityPadX(chunk_r100.table.columns.length), "px")("padding-right", ctx_r2.tableDensityPadX(chunk_r100.table.columns.length), "px")("padding-top", ctx_r2.tableDensityPadY(chunk_r100.table.columns.length), "px")("padding-bottom", ctx_r2.tableDensityPadY(chunk_r100.table.columns.length), "px")("border-color", ctx_r2.tableEdge(section_r45, chunk_r100.table.key))("font-family", ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).fontFamily)("font-size", ctx_r2.tableDensityFontSize(section_r45, "label", chunk_r100.table.columns.length, chunk_r100.table.key, column_r105.key, ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).fontSize), "px")("font-weight", ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).fontWeight)("font-style", ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).fontStyle)("text-decoration", ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).textDecoration)("text-align", ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).textAlign)("color", ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).color)("--report-link-color", ctx_r2.tableText(section_r45, "label", chunk_r100.table.key, column_r105.key).linkColor);
    \u0275\u0275classProp("border-b", ctx_r2.tableShowsRowLines(section_r45, chunk_r100.table.key))("ring-1", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r105.key), "label"))("ring-lime-500", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r105.key), "label"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellLabel", ctx_r2.entryLabel(section_r45, \u0275\u0275pureFunction2(36, _c14, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r105.key), column_r105.label)), measure_r48, false, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r105.key), column_r105.label));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r106 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 151);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_14_For_2_Template_td_click_0_listener($event) {
      const column_r107 = \u0275\u0275restoreView(_r106).$implicit;
      const chunk_r100 = \u0275\u0275nextContext(3).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r107.key), "value", $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_14_For_2_Template_td_contextmenu_0_listener($event) {
      const column_r107 = \u0275\u0275restoreView(_r106).$implicit;
      const chunk_r100 = \u0275\u0275nextContext(3).$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r107.key), $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r107 = ctx.$implicit;
    const ctx_r107 = \u0275\u0275nextContext();
    const row_r109 = ctx_r107.$implicit;
    const \u0275$index_631_r110 = ctx_r107.$index;
    const chunk_r100 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("padding-left", ctx_r2.tableDensityPadX(chunk_r100.table.columns.length), "px")("padding-right", ctx_r2.tableDensityPadX(chunk_r100.table.columns.length), "px")("padding-top", ctx_r2.tableDensityPadY(chunk_r100.table.columns.length), "px")("padding-bottom", ctx_r2.tableDensityPadY(chunk_r100.table.columns.length), "px")("font-family", ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).fontFamily)("font-size", ctx_r2.tableDensityFontSize(section_r45, "value", chunk_r100.table.columns.length, chunk_r100.table.key, column_r107.key, ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).fontSize), "px")("font-weight", ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).fontWeight)("font-style", ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).fontStyle)("text-decoration", ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).textDecoration)("text-align", ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).textAlign)("color", ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).color)("--report-link-color", ctx_r2.tableText(section_r45, "value", chunk_r100.table.key, column_r107.key).linkColor);
    \u0275\u0275classProp("ring-1", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r107.key), "value"))("ring-blue-500", ctx_r2.isCellSelected(section_r45, ctx_r2.tableColumnKey(chunk_r100.table.key, column_r107.key), "value"));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "cellValue", ctx_r2.boundValue(section_r45, ctx_r2.cellStoreKey(ctx_r2.tableColumnKey(chunk_r100.table.key, column_r107.key), \u0275$index_631_r110), row_r109[column_r107.key]), measure_r48, false, ctx_r2.cellStoreKey(ctx_r2.tableColumnKey(chunk_r100.table.key, column_r107.key), \u0275$index_631_r110), row_r109[column_r107.key]));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_14_For_2_Template, 2, 30, "td", 150, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const \u0275$index_631_r110 = ctx.$index;
    const \u0275$count_631_r111 = ctx.$count;
    const chunk_r100 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("border-color", ctx_r2.tableEdge(section_r45, chunk_r100.table.key));
    \u0275\u0275classProp("border-b", ctx_r2.tableShowsRowLines(section_r45, chunk_r100.table.key) && !(\u0275$index_631_r110 === \u0275$count_631_r111 - 1));
    \u0275\u0275attribute("data-flow-row", ctx_r2.flowChunkRowIndex(section_r45, pageIndex_r53, chunk_r100.table.key, \u0275$index_631_r110));
    \u0275\u0275advance();
    \u0275\u0275repeater(chunk_r100.table.columns);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r101 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 167);
    \u0275\u0275listener("click", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r101);
      const chunk_r100 = \u0275\u0275nextContext().$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellActivate(section_r45, chunk_r100.table.key, "cell", $event));
    })("pointerdown", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r101);
      const chunk_r100 = \u0275\u0275nextContext().$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellPointerDown(section_r45, chunk_r100.table.key, $event));
    })("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Template_div_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r101);
      const chunk_r100 = \u0275\u0275nextContext().$implicit;
      const section_r45 = \u0275\u0275nextContext(3).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onCellContextMenu(section_r45, chunk_r100.table.key, $event));
    });
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Conditional_1_Template, 1, 3, "ng-container", 65);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275template(3, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Conditional_3_Template, 2, 12, "p", 168);
    \u0275\u0275elementStart(4, "table", 145)(5, "colgroup");
    \u0275\u0275repeaterCreate(6, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_7_Template, 1, 2, "col", 147, _forTrack22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "thead")(9, "tr");
    \u0275\u0275repeaterCreate(10, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_11_Template, 2, 39, "th", 169, _forTrack22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275repeaterCreate(13, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_For_14_Template, 3, 5, "tr", 170, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_36_0;
    const chunk_r100 = \u0275\u0275nextContext().$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    const cellResizeHandles_r82 = \u0275\u0275reference(9);
    \u0275\u0275styleProp("overflow", ctx_r2.showsCellMoveHand(section_r45, chunk_r100.table.key) ? "visible" : null)("background-color", ctx_r2.tableFill(section_r45, chunk_r100.table.key))("width", ctx_r2.columnWidth(section_r45, chunk_r100.table.key), "px")("min-height", ctx_r2.cellMinHeight(section_r45, chunk_r100.table.key), "px")("border", ctx_r2.cellHasBox(section_r45, chunk_r100.table.key) ? ctx_r2.cellBorder(section_r45, chunk_r100.table.key) : "1px solid " + ctx_r2.tableEdge(section_r45, chunk_r100.table.key))("border-radius", ctx_r2.cellRadius(section_r45, chunk_r100.table.key) || null, "px");
    \u0275\u0275classProp("ring-1", ctx_r2.isCellSelected(section_r45, chunk_r100.table.key))("ring-inset", ctx_r2.isCellSelected(section_r45, chunk_r100.table.key))("ring-indigo-400", ctx_r2.isCellSelected(section_r45, chunk_r100.table.key))("cursor-pointer", ctx_r2.clickable() && !ctx_r2.reorderable())("report-move-hand", ctx_r2.showsCellMoveHand(section_r45, chunk_r100.table.key));
    \u0275\u0275attribute("data-cell-key", chunk_r100.table.key);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.showsCellMoveHand(section_r45, chunk_r100.table.key) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", cellResizeHandles_r82)("ngTemplateOutletContext", \u0275\u0275pureFunction3(29, _c13, section_r45, chunk_r100.table.key, measure_r48));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_36_0 = ctx_r2.tableLabel(section_r45, chunk_r100.table)) ? 3 : -1, tmp_36_0);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(chunk_r100.table.columns);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("background-color", ctx_r2.tableHeaderFill(section_r45, chunk_r100.table.key));
    \u0275\u0275advance();
    \u0275\u0275repeater(chunk_r100.table.columns);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.flowChunkRows(section_r45, chunk_r100.table.rows, chunk_r100.table.key, pageIndex_r53));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_0_Template, 3, 0, "div", 181)(1, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Conditional_1_Template, 15, 33, "div", 161);
  }
  if (rf & 2) {
    const chunk_r100 = ctx.$implicit;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(chunk_r100.kind === "fields" && !ctx_r2.flowContinuation(section_r45, pageIndex_r53) ? 0 : chunk_r100.kind === "table" && ctx_r2.flowChunkVisible(section_r45, chunk_r100.table, pageIndex_r53) ? 1 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_For_1_Template, 2, 1, null, null, _forTrack32);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.sheetChunks(section_r45));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 176);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_1_Template, 2, 22, "h4", 177)(2, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_2_Template, 2, 18, "p", 178)(3, ReportPreviewComponent_ng_template_10_Conditional_14_Conditional_3_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext();
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("text-align", ctx_r2.roleTextAlign(section_r45, "title"));
    \u0275\u0275property("ngClass", ctx_r2.variantClasses(section_r45));
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.label && !ctx_r2.flowContinuation(section_r45, pageIndex_r53) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.staticContent && !ctx_r2.flowContinuation(section_r45, pageIndex_r53) ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.sectionHasStructuredData(section_r45) ? 3 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r112 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h4", 128);
    \u0275\u0275listener("contextmenu", function ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_1_Template_h4_contextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r112);
      const section_r45 = \u0275\u0275nextContext(2).section;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTitleContextMenu(section_r45, $event));
    });
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275styleProp("font-size", ctx_r2.roleFontSize(section_r45, "title"), "px")("font-weight", ctx_r2.roleFontWeight(section_r45, "title"))("font-style", ctx_r2.roleFontStyle(section_r45, "title"))("text-decoration", ctx_r2.roleTextDecoration(section_r45, "title"))("color", ctx_r2.roleColor(section_r45, "title"))("--report-link-color", ctx_r2.roleLinkColor(section_r45, "title"));
    \u0275\u0275classProp("ring-1", ctx_r2.isTitleSelected(section_r45))("ring-inset", ctx_r2.isTitleSelected(section_r45))("ring-indigo-400", ctx_r2.isTitleSelected(section_r45))("rounded-sm", ctx_r2.isTitleSelected(section_r45));
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "title", section_r45.label, measure_r48));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_2_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 187);
    \u0275\u0275elementContainer(1, 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(4);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "itemTemplate", section_r45.itemTemplate || "", measure_r48, true, void 0, section_r45.itemTemplate || ""));
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 185)(1, "div", 186);
    \u0275\u0275elementContainer(2, 65);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_2_For_1_Conditional_5_Template, 2, 2, "p", 187);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const \u0275$index_648_r113 = ctx.$index;
    const ctx_r46 = \u0275\u0275nextContext(3);
    const section_r45 = ctx_r46.section;
    const measure_r48 = ctx_r46.measure;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    const sheetText_r49 = \u0275\u0275reference(13);
    \u0275\u0275attribute("data-flow-row", ctx_r2.flowRowIndex(section_r45, pageIndex_r53, \u0275$index_648_r113));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", sheetText_r49)("ngTemplateOutletContext", ctx_r2.sheetTextContext(section_r45, "itemTitle", section_r45.itemTitle || \u0275\u0275pipeBind2(3, 4, "smartReport.sectionNumber", \u0275\u0275pureFunction1(10, _c17, ctx_r2.flowRowIndex(section_r45, pageIndex_r53, \u0275$index_648_r113) + 1)), measure_r48, false, void 0, section_r45.itemTitle || \u0275\u0275pipeBind2(4, 7, "smartReport.sectionNumber", \u0275\u0275pureFunction1(12, _c17, ctx_r2.flowRowIndex(section_r45, pageIndex_r53, \u0275$index_648_r113) + 1))));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(section_r45.itemTemplate || ctx_r2.canInlineEdit(measure_r48) ? 5 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_2_For_1_Template, 6, 14, "div", 185, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(2, "p", 93);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r46 = \u0275\u0275nextContext(2);
    const section_r45 = ctx_r46.section;
    const pageIndex_r53 = ctx_r46.pageIndex;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.repeaterRecords(section_r45, pageIndex_r53));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(4, 1, "smartReport.structuralRows", \u0275\u0275pureFunction1(4, _c16, ctx_r2.structuralRecords(section_r45).length)), " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 146);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartReport.noDataAtPath", \u0275\u0275pureFunction1(4, _c10, section_r45.dataPath || "\u2014")), " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_1_Template, 2, 22, "h4", 125)(2, ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_2_Template, 5, 6)(3, ReportPreviewComponent_ng_template_10_Conditional_15_Conditional_3_Template, 3, 6, "div", 146);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "title"))("text-align", ctx_r2.roleTextAlign(section_r45, "title"));
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.label ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.structuralRecords(section_r45).length > 0 ? 2 : 3);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 196);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r114 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(block_r114.errorMessage);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 197);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r114 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", block_r114.skipMessage || "No ejecutado para este registro.", " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 202)(1, "div", 203);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 204);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r115 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", row_r115.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r115.value);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 201);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Conditional_0_For_2_Template, 5, 2, "div", 202, _forTrack5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const block_r114 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275styleProp("grid-template-columns", "repeat(2, minmax(0, 1fr))");
    \u0275\u0275advance();
    \u0275\u0275repeater(block_r114.displayRows);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 205);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r116 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", table_r116.title, " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 209);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r117 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", col_r117.label, " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_For_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 211);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cell_r118 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cell_r118, " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 210);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_For_8_For_2_Template, 2, 1, "td", 211, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r119 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r119);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 206)(1, "table", 207)(2, "thead")(3, "tr", 208);
    \u0275\u0275repeaterCreate(4, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_For_5_Template, 2, 1, "th", 209, _forTrack22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "tbody");
    \u0275\u0275repeaterCreate(7, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_For_8_Template, 3, 0, "tr", 210, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const table_r116 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("border-color", ctx_r2.primaryColor());
    \u0275\u0275advance();
    \u0275\u0275repeater(table_r116.columns);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(table_r116.rows);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 199);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_1_Template, 2, 1, "div", 205)(2, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Conditional_2_Template, 9, 2, "div", 206);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r116 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(table_r116.title ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(table_r116.columns.length && table_r116.rows.length ? 2 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 200);
    \u0275\u0275text(1, "Sin registros.");
    \u0275\u0275elementEnd();
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Conditional_0_Template, 3, 2, "div", 198);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_For_2_Template, 3, 2, "div", 199, _forTrack02);
    \u0275\u0275template(3, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Conditional_3_Template, 2, 0, "p", 200);
  }
  if (rf & 2) {
    const block_r114 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275nextContext(2);
    const resolved_r120 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(resolved_r120.showDisplayRows && block_r114.displayRows.length ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(block_r114.tables);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(block_r114.status === "empty" && !block_r114.displayRows.length && !block_r114.tables.length ? 3 : -1);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 191)(1, "div", 192)(2, "span", 193);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 194);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 195);
    \u0275\u0275template(7, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_7_Template, 2, 1, "p", 196)(8, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_8_Template, 2, 1, "p", 197)(9, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Conditional_9_Template, 4, 2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const block_r114 = ctx.$implicit;
    const section_r45 = \u0275\u0275nextContext(3).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("font-family", ctx_r2.roleFontFamily(section_r45, "title"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", block_r114.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.reportBlockStatusClasses(block_r114.statusVariant));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", block_r114.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(block_r114.status === "error" ? 7 : block_r114.status === "skipped" ? 8 : 9);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 188);
    \u0275\u0275repeaterCreate(1, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_For_2_Template, 10, 6, "div", 191, _forTrack42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const resolved_r120 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275repeater(resolved_r120.blocks);
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 189)(1, "mat-icon", 212);
    \u0275\u0275text(2, "dashboard_customize");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 213);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "smartReport.sectionReportBlocks"), " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 190);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext(2).section;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartReport.noDataAtPath", \u0275\u0275pureFunction1(4, _c10, section_r45.dataPath || "report")), " ");
  }
}
function ReportPreviewComponent_ng_template_10_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_1_Template, 3, 0, "div", 188)(2, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_2_Template, 6, 3, "div", 189)(3, ReportPreviewComponent_ng_template_10_Conditional_16_Conditional_3_Template, 3, 6, "div", 190);
  }
  if (rf & 2) {
    const section_r45 = \u0275\u0275nextContext().section;
    const ctx_r2 = \u0275\u0275nextContext();
    const resolved_r121 = \u0275\u0275storeLet(ctx_r2.reportBlocksSection(section_r45));
    \u0275\u0275advance();
    \u0275\u0275conditional(resolved_r121 ? 1 : !ctx_r2.fullContent() ? 2 : 3);
  }
}
function ReportPreviewComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_10_Conditional_0_Template, 1, 7, "report-theme-block", 106)(1, ReportPreviewComponent_ng_template_10_Conditional_1_Template, 4, 50, "div", 107)(2, ReportPreviewComponent_ng_template_10_Conditional_2_Template, 4, 40, "div", 108)(3, ReportPreviewComponent_ng_template_10_Conditional_3_Template, 6, 63, "div", 109)(4, ReportPreviewComponent_ng_template_10_Conditional_4_Template, 7, 6, "div", 110)(5, ReportPreviewComponent_ng_template_10_Conditional_5_Template, 6, 10, "div", 111)(6, ReportPreviewComponent_ng_template_10_Conditional_6_Template, 1, 6, "hr", 112)(7, ReportPreviewComponent_ng_template_10_Conditional_7_Template, 1, 3, "div", 113)(8, ReportPreviewComponent_ng_template_10_Conditional_8_Template, 2, 2, "div", 114)(9, ReportPreviewComponent_ng_template_10_Conditional_9_Template, 8, 4, "div", 115)(10, ReportPreviewComponent_ng_template_10_Conditional_10_Template, 1, 2, "div", 17)(11, ReportPreviewComponent_ng_template_10_Conditional_11_Template, 4, 6, "div", 110)(12, ReportPreviewComponent_ng_template_10_Conditional_12_Template, 5, 6, "div", 110)(13, ReportPreviewComponent_ng_template_10_Conditional_13_Template, 4, 18, "div", 116)(14, ReportPreviewComponent_ng_template_10_Conditional_14_Template, 4, 8, "div", 117)(15, ReportPreviewComponent_ng_template_10_Conditional_15_Template, 4, 6, "div", 110)(16, ReportPreviewComponent_ng_template_10_Conditional_16_Template, 4, 2);
  }
  if (rf & 2) {
    const section_r45 = ctx.section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.isThemeSection(section_r45) ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "header" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "text" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "field" ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "table" ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "image" ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "divider" ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "shape" && ctx_r2.shapeKind(section_r45) === "icon" ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "shape" && ctx_r2.shapeKind(section_r45) === "line" ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "shape" && ctx_r2.shapeKind(section_r45) !== "icon" && ctx_r2.shapeKind(section_r45) !== "line" ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "spacer" ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "dataTable" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "keyValueGrid" ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "badge" ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "card" ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "repeater" ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(section_r45.type === "reportBlocks" ? 16 : -1);
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r122 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 217);
    \u0275\u0275listener("input", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template_div_input_0_listener($event) {
      \u0275\u0275restoreView(_r122);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onInlineRichInput($event));
    })("paste", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template_div_paste_0_listener($event) {
      \u0275\u0275restoreView(_r122);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onInlinePaste($event, true));
    })("blur", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template_div_blur_0_listener() {
      \u0275\u0275restoreView(_r122);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.commitInlineEdit());
    })("keydown", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template_div_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r122);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onInlineKeydown($event, true));
    })("click", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r122);
      return \u0275\u0275resetView($event.stopPropagation());
    })("pointerdown", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r122);
      return \u0275\u0275resetView($event.stopPropagation());
    })("dblclick", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template_div_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r122);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r123 = \u0275\u0275nextContext(3).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--report-table-border", ctx_r2.richTableChrome(section_r123).borderColor)("--report-table-border-width", ctx_r2.richTableChrome(section_r123).borderWidth + "px")("--report-table-header-bg", ctx_r2.richTableChrome(section_r123).headerBackground)("--report-table-header-color", ctx_r2.richTableChrome(section_r123).headerColor)("--report-table-cell-bg", ctx_r2.richTableChrome(section_r123).cellBackground)("--report-table-cell-color", ctx_r2.richTableChrome(section_r123).cellColor);
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r124 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "textarea", 218);
    \u0275\u0275listener("input", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template_textarea_input_0_listener($event) {
      \u0275\u0275restoreView(_r124);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onInlineDraftInput($event));
    })("paste", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template_textarea_paste_0_listener($event) {
      \u0275\u0275restoreView(_r124);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onInlinePaste($event, true));
    })("blur", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template_textarea_blur_0_listener() {
      \u0275\u0275restoreView(_r124);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.commitInlineEdit());
    })("keydown", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template_textarea_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r124);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onInlineKeydown($event, true));
    })("click", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template_textarea_click_0_listener($event) {
      \u0275\u0275restoreView(_r124);
      return \u0275\u0275resetView($event.stopPropagation());
    })("pointerdown", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template_textarea_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r124);
      return \u0275\u0275resetView($event.stopPropagation());
    })("dblclick", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template_textarea_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r124);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const section_r123 = \u0275\u0275nextContext(3).section;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("max-width", ctx_r2.hugsText(section_r123) ? ctx_r2.textHugMaxCss(section_r123) : null, "px");
    \u0275\u0275classProp("max-w-full", !ctx_r2.hugsText(section_r123));
    \u0275\u0275property("value", ctx_r2.inlineDraft());
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_0_Template, 1, 12, "div", 215)(1, ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Conditional_1_Template, 1, 5, "textarea", 216);
  }
  if (rf & 2) {
    const ctx_r124 = \u0275\u0275nextContext(2);
    const section_r123 = ctx_r124.section;
    const kind_r126 = ctx_r124.kind;
    const key_r127 = ctx_r124.key;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.isRichTableEdit(section_r123, kind_r126, key_r127) ? 0 : 1);
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r128 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 219);
    \u0275\u0275listener("input", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r128);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onInlineDraftInput($event));
    })("blur", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template_input_blur_0_listener() {
      \u0275\u0275restoreView(_r128);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.commitInlineEdit());
    })("keydown", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r128);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onInlineKeydown($event, false));
    })("click", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template_input_click_0_listener($event) {
      \u0275\u0275restoreView(_r128);
      return \u0275\u0275resetView($event.stopPropagation());
    })("pointerdown", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template_input_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r128);
      return \u0275\u0275resetView($event.stopPropagation());
    })("dblclick", function ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template_input_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r128);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r2.inlineDraft());
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_0_Template, 2, 1)(1, ReportPreviewComponent_ng_template_12_Conditional_0_Conditional_1_Template, 1, 1, "input", 214);
  }
  if (rf & 2) {
    const ctx_r124 = \u0275\u0275nextContext();
    const kind_r126 = ctx_r124.kind;
    const multiline_r129 = ctx_r124.multiline;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(multiline_r129 || ctx_r2.isCanvasText(kind_r126) ? 0 : 1);
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r130 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 223);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_1_Template_span_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r130);
      const kind_r126 = \u0275\u0275nextContext(2).kind;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextPointerDown(kind_r126, $event));
    })("click", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_1_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r130);
      const ctx_r124 = \u0275\u0275nextContext(2);
      const section_r123 = ctx_r124.section;
      const kind_r126 = ctx_r124.kind;
      const key_r127 = ctx_r124.key;
      const fallback_r131 = ctx_r124.fallback;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextClick(section_r123, kind_r126, $event, key_r127, fallback_r131));
    })("dblclick", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_1_Template_span_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r130);
      const ctx_r124 = \u0275\u0275nextContext(2);
      const section_r123 = ctx_r124.section;
      const kind_r126 = ctx_r124.kind;
      const key_r127 = ctx_r124.key;
      const fallback_r131 = ctx_r124.fallback;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextDoubleClick(section_r123, kind_r126, $event, key_r127, fallback_r131));
    });
    \u0275\u0275element(1, "span", 224)(2, "span", 225);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const rule_r132 = \u0275\u0275readContextLet(0);
    const ctx_r124 = \u0275\u0275nextContext();
    const section_r123 = ctx_r124.section;
    const kind_r126 = ctx_r124.kind;
    const key_r127 = ctx_r124.key;
    const fallback_r131 = ctx_r124.fallback;
    const measure_r133 = ctx_r124.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", rule_r132.color || null)("--report-link-color", ctx_r2.sheetLinkColor(section_r123, kind_r126, key_r127))("background-color", rule_r132.backgroundColor || null)("font-weight", rule_r132.bold ? 700 : null)("padding", rule_r132.backgroundColor ? "0.05em 0.5em" : null)("border-radius", rule_r132.backgroundColor ? "999px" : null);
    \u0275\u0275classProp("cursor-text", ctx_r2.showsTextCursor(kind_r126, measure_r133));
    \u0275\u0275attribute("data-text-kind", kind_r126);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r2.ruleBadge(rule_r132), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r2.autolinkSafeHtml(rule_r132.text || ctx_r2.sheetDisplayText(section_r123, kind_r126, key_r127, fallback_r131) || "\xA0", ctx_r2.sheetLinkColor(section_r123, kind_r126, key_r127)), \u0275\u0275sanitizeHtml);
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r134 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 226);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_2_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r134);
      const kind_r126 = \u0275\u0275nextContext(2).kind;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextPointerDown(kind_r126, $event));
    })("click", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_2_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r134);
      const ctx_r124 = \u0275\u0275nextContext(2);
      const section_r123 = ctx_r124.section;
      const kind_r126 = ctx_r124.kind;
      const key_r127 = ctx_r124.key;
      const fallback_r131 = ctx_r124.fallback;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextClick(section_r123, kind_r126, $event, key_r127, fallback_r131));
    })("dblclick", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_2_Template_div_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r134);
      const ctx_r124 = \u0275\u0275nextContext(2);
      const section_r123 = ctx_r124.section;
      const kind_r126 = ctx_r124.kind;
      const key_r127 = ctx_r124.key;
      const fallback_r131 = ctx_r124.fallback;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextDoubleClick(section_r123, kind_r126, $event, key_r127, fallback_r131));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r124 = \u0275\u0275nextContext(2);
    const section_r123 = ctx_r124.section;
    const kind_r126 = ctx_r124.kind;
    const key_r127 = ctx_r124.key;
    const fallback_r131 = ctx_r124.fallback;
    const measure_r133 = ctx_r124.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--report-link-color", ctx_r2.sheetLinkColor(section_r123, kind_r126, key_r127))("--report-table-border", ctx_r2.richTableChrome(section_r123).borderColor)("--report-table-border-width", ctx_r2.richTableChrome(section_r123).borderWidth + "px")("--report-table-header-bg", ctx_r2.richTableChrome(section_r123).headerBackground)("--report-table-header-color", ctx_r2.richTableChrome(section_r123).headerColor)("--report-table-cell-bg", ctx_r2.richTableChrome(section_r123).cellBackground)("--report-table-cell-color", ctx_r2.richTableChrome(section_r123).cellColor);
    \u0275\u0275classProp("cursor-text", ctx_r2.showsTextCursor(kind_r126, measure_r133));
    \u0275\u0275property("innerHTML", ctx_r2.sheetAutolinkHtml(section_r123, kind_r126, key_r127, fallback_r131), \u0275\u0275sanitizeHtml);
    \u0275\u0275attribute("data-text-kind", kind_r126);
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r135 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 227);
    \u0275\u0275listener("pointerdown", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_3_Template_span_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r135);
      const kind_r126 = \u0275\u0275nextContext(2).kind;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextPointerDown(kind_r126, $event));
    })("click", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_3_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r135);
      const ctx_r124 = \u0275\u0275nextContext(2);
      const section_r123 = ctx_r124.section;
      const kind_r126 = ctx_r124.kind;
      const key_r127 = ctx_r124.key;
      const fallback_r131 = ctx_r124.fallback;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextClick(section_r123, kind_r126, $event, key_r127, fallback_r131));
    })("dblclick", function ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_3_Template_span_dblclick_0_listener($event) {
      \u0275\u0275restoreView(_r135);
      const ctx_r124 = \u0275\u0275nextContext(2);
      const section_r123 = ctx_r124.section;
      const kind_r126 = ctx_r124.kind;
      const key_r127 = ctx_r124.key;
      const fallback_r131 = ctx_r124.fallback;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSheetTextDoubleClick(section_r123, kind_r126, $event, key_r127, fallback_r131));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r124 = \u0275\u0275nextContext(2);
    const section_r123 = ctx_r124.section;
    const kind_r126 = ctx_r124.kind;
    const key_r127 = ctx_r124.key;
    const fallback_r131 = ctx_r124.fallback;
    const measure_r133 = ctx_r124.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--report-link-color", ctx_r2.sheetLinkColor(section_r123, kind_r126, key_r127));
    \u0275\u0275classProp("cursor-text", ctx_r2.showsTextCursor(kind_r126, measure_r133));
    \u0275\u0275property("innerHTML", ctx_r2.sheetAutolinkHtml(section_r123, kind_r126, key_r127, fallback_r131), \u0275\u0275sanitizeHtml);
    \u0275\u0275attribute("data-text-kind", kind_r126);
  }
}
function ReportPreviewComponent_ng_template_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275template(1, ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_1_Template, 3, 17, "span", 220)(2, ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_2_Template, 1, 18, "div", 221)(3, ReportPreviewComponent_ng_template_12_Conditional_1_Conditional_3_Template, 1, 6, "span", 222);
  }
  if (rf & 2) {
    const ctx_r124 = \u0275\u0275nextContext();
    const section_r123 = ctx_r124.section;
    const kind_r126 = ctx_r124.kind;
    const key_r127 = ctx_r124.key;
    const fallback_r131 = ctx_r124.fallback;
    const ctx_r2 = \u0275\u0275nextContext();
    const rule_r136 = \u0275\u0275storeLet(ctx_r2.cellRule(section_r123, kind_r126, key_r127, fallback_r131));
    \u0275\u0275advance();
    \u0275\u0275conditional(rule_r136 ? 1 : ctx_r2.sectionHasRichTable(section_r123) && (kind_r126 === "body" || kind_r126 === "title") ? 2 : 3);
  }
}
function ReportPreviewComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ReportPreviewComponent_ng_template_12_Conditional_0_Template, 2, 1)(1, ReportPreviewComponent_ng_template_12_Conditional_1_Template, 4, 2);
  }
  if (rf & 2) {
    const section_r123 = ctx.section;
    const kind_r126 = ctx.kind;
    const key_r127 = ctx.key;
    const measure_r133 = ctx.measure;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.canInlineEdit(measure_r133) && ctx_r2.isEditingText(section_r123.id, kind_r126, key_r127) ? 0 : 1);
  }
}
function isReportPageAnchor(section) {
  return section.type === "spacer" && section.id.startsWith("hoja-");
}
function resizeCursor(handle) {
  if (handle === "n" || handle === "s")
    return "ns-resize";
  if (handle === "e" || handle === "w")
    return "ew-resize";
  return handle === "ne" || handle === "sw" ? "nesw-resize" : "nwse-resize";
}
var MM_TO_PX = 3.7795275591;
var SECTION_GAP_PX = 12;
var PAGE_INSET_PX = 32;
var REPORT_PAGE_SIZE_MM = {
  A4: { width: 210, height: 297 },
  Letter: { width: 215.9, height: 279.4 },
  Legal: { width: 215.9, height: 355.6 }
};
function resolvePageSizeName(value) {
  return value === "Letter" || value === "Legal" ? value : "A4";
}
function reportPaperSizeMm(pageSize, orientation = "portrait") {
  const base = REPORT_PAGE_SIZE_MM[resolvePageSizeName(pageSize)];
  return orientation === "landscape" ? { width: base.height, height: base.width } : { width: base.width, height: base.height };
}
function reportPaperSizePx(pageSize, orientation = "portrait") {
  const mm = reportPaperSizeMm(pageSize, orientation);
  return { width: mm.width * MM_TO_PX, height: mm.height * MM_TO_PX };
}
var ReportPreviewComponent = class _ReportPreviewComponent {
  _setSheetDragging(active) {
    if (this._sheetDragging === active)
      return;
    this._sheetDragging = active;
    this.sheetGrabbing.set(active);
    if (active) {
      this._lockedViewScale = this._readViewScale();
      this._lockedPointerScale = this._readPointerScale();
      this._pageInnerCache.clear();
      this._pageRectCache = null;
      this._alignCache = null;
    } else {
      this._lockedViewScale = null;
      this._lockedPointerScale = null;
      this._pageInnerCache.clear();
      this._pageRectCache = null;
      this._alignCache = null;
    }
    this.sheetDragChange.emit(active);
  }
  /**
   * Rotate handle sits fully above the element so it never covers it; when
   * the element is near the sheet top (which clips) it keeps the closer spot.
   */
  rotateHandleTop(elementTop) {
    return typeof elementTop === "number" && elementTop >= 42 ? -40 : -12;
  }
  /** Move badge goes outside the block corner when the sheet has room for it. */
  moveBadgeOffset(edge) {
    return typeof edge === "number" && edge >= 30 ? -28 : -10;
  }
  constructor() {
    this._domSanitizer = inject(DomSanitizer);
    this._transloco = inject(TranslocoService);
    this._activeLang = toSignal(this._transloco.langChanges$, {
      initialValue: this._transloco.getActiveLang()
    });
    this._iconMarkupCache = /* @__PURE__ */ new Map();
    this._sanitizedIconCache = /* @__PURE__ */ new Map();
    this._autolinkCache = /* @__PURE__ */ new Map();
    this._sheetChunksWeakCache = /* @__PURE__ */ new WeakMap();
    this._sheetChunksSigCache = /* @__PURE__ */ new Map();
    this.template = input.required();
    this.previewData = input.required();
    this.designPreviewData = input(null);
    this.primaryColor = input("#4F46E5");
    this.pageBackgroundColor = input("#ffffff");
    this.orientation = input("portrait");
    this.pageSize = input(null);
    this.viewZoom = input(1);
    this.clickable = input(false);
    this.selectedSectionId = input(null);
    this.selectedSectionIds = input([]);
    this.selectedCellKey = input(null);
    this.selectedCellPart = input(null);
    this.selectedOverlay = input(null);
    this.sectionClick = input(null);
    this.customContextMenu = input(false);
    this.reorderable = input(false);
    this.printCapture = input(false);
    this.logoUrl = input(null);
    this.legend = input("");
    this.legendPosition = input("left");
    this.termsAndConditions = input("");
    this.termsPosition = input("left");
    this.showPageNumbers = input(false);
    this.pageNumberPosition = input("bottom-center");
    this.pageNumberDivider = input(false);
    this.watermarkEnabled = input(false);
    this.watermarkType = input("text");
    this.watermarkLogoUrl = input(void 0);
    this.watermarkStampSrc = computed(() => {
      const dedicated = this.watermarkLogoUrl();
      if (dedicated !== void 0)
        return dedicated || null;
      return this.logoUrl();
    });
    this.watermarkText = input("CONFIDENTIAL");
    this.watermarkOpacity = input(0.08);
    this.watermarkPattern = input("single");
    this.watermarkX = input(250);
    this.watermarkY = input(420);
    this.watermarkWidth = input(280);
    this.watermarkHeight = input(160);
    this.watermarkRotation = input(-15);
    this.signatureEnabled = input(false);
    this.signatureImage = input(null);
    this.signatureX = input(0);
    this.signatureY = input(0);
    this.signatureWidth = input(100);
    this.signatureHeight = input(50);
    this.signaturePage = input(0);
    this.logoEnabled = input(false);
    this.logoX = input(32);
    this.logoY = input(32);
    this.logoWidth = input(160);
    this.logoHeight = input(60);
    this.logoRotation = input(0);
    this.logoAutoFitContent = input(false);
    this.sheetImages = input([]);
    this.layerZ = input({});
    this.hiddenLayerIds = input([]);
    this.lockedLayerIds = input([]);
    this.peekedLayerId = input(null);
    this.marqueeMode = input(false);
    this.selectedOverlayIds = input([]);
    this.bodyTopPadding = input(0);
    this.thumbnailMode = input(false);
    this.fullContent = input(false);
    this.signaturePositionChange = new EventEmitter();
    this.signatureSizeChange = new EventEmitter();
    this.logoPositionChange = new EventEmitter();
    this.logoSizeChange = new EventEmitter();
    this.logoRotationChange = new EventEmitter();
    this.watermarkPositionChange = new EventEmitter();
    this.watermarkSizeChange = new EventEmitter();
    this.watermarkRotationChange = new EventEmitter();
    this.headerLogoAlignChange = new EventEmitter();
    this.headerLogoSizeChange = new EventEmitter();
    this.sheetImageChange = new EventEmitter();
    this.overlaySelect = new EventEmitter();
    this.lockedLayerLocate = new EventEmitter();
    this.backgroundClick = new EventEmitter();
    this.sectionContextMenu = new EventEmitter();
    this.overlayContextMenu = new EventEmitter();
    this.paperContextMenu = new EventEmitter();
    this.sectionReorder = new EventEmitter();
    this.sectionFramesChange = new EventEmitter();
    this.boxSelectionChange = new EventEmitter();
    this.groupOverlayMove = new EventEmitter();
    this.sectionFrameChange = new EventEmitter();
    this.sectionRotationChange = new EventEmitter();
    this.sectionFontSizeChange = new EventEmitter();
    this.cellSelect = new EventEmitter();
    this.cellContextMenu = new EventEmitter();
    this.cellPlace = new EventEmitter();
    this.inlineTextChange = new EventEmitter();
    this.themeInlineEdit = new EventEmitter();
    this.cellSizeChange = new EventEmitter();
    this.addPage = new EventEmitter();
    this.removePage = new EventEmitter();
    this.sheetDragChange = new EventEmitter();
    this.pages = signal([[]]);
    this._sheetFlow = signal(null);
    this._flowRowCache = /* @__PURE__ */ new Map();
    this._flowChromeCache = /* @__PURE__ */ new Map();
    this._flowContinuationChromeCache = /* @__PURE__ */ new Map();
    this._flowPasses = 0;
    this.isResizing = false;
    this.isRotating = false;
    this.isMoving = false;
    this.resizeTarget = null;
    this.rotateTarget = null;
    this.moveTarget = null;
    this.startX = 0;
    this.startY = 0;
    this.startWidth = 0;
    this.startHeight = 0;
    this.startMoveX = 0;
    this.startMoveY = 0;
    this.rotateCenterX = 0;
    this.rotateCenterY = 0;
    this.startAngle = 0;
    this.startRotation = 0;
    this.pendingResize = null;
    this.pendingMove = null;
    this._overlayGrab = null;
    this.resizeFrameId = null;
    this.moveFrameId = null;
    this.gestureEl = null;
    this.gesturePointerId = null;
    this._measureScheduled = false;
    this._measureFrameId = null;
    this._autoPinFrameId = null;
    this._autoPinAttempts = 0;
    this._contentFitFrameId = null;
    this._host = inject(ElementRef);
    this._sectionDrag = null;
    this._sectionDragMoved = false;
    this._marquee = null;
    this._marqueeEl = null;
    this._groupShift = null;
    this._keepCellSelection = false;
    this._cellDrag = null;
    this._cellDragMoved = false;
    this._onWindowCellMove = (event) => {
      const drag = this._cellDrag;
      if (!drag || event.pointerId !== drag.pointerId)
        return;
      if (Math.hypot(event.clientX - drag.startClientX, event.clientY - drag.startClientY) < 8)
        return;
      this._cellDragMoved = true;
      this._setSheetDragging(true);
      document.body.style.cursor = "grabbing";
      document.body.style.userSelect = "none";
    };
    this._onWindowCellUp = (event) => {
      const drag = this._cellDrag;
      if (!drag || event.pointerId !== drag.pointerId)
        return;
      window.removeEventListener("pointermove", this._onWindowCellMove);
      window.removeEventListener("pointerup", this._onWindowCellUp, true);
      window.removeEventListener("pointercancel", this._onWindowCellUp, true);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      this._cellDrag = null;
      this._setSheetDragging(false);
      if (!this._cellDragMoved)
        return;
      this.cellPlace.emit({
        section: drag.section,
        key: drag.key,
        clientX: event.clientX,
        clientY: event.clientY,
        extract: drag.extract
      });
      queueMicrotask(() => {
        this._cellDragMoved = false;
      });
    };
    this._pinnedIdsThisDrag = /* @__PURE__ */ new Set();
    this._sectionDragRaf = null;
    this._resizeRaf = null;
    this._rotateRaf = null;
    this._pendingDragPoint = null;
    this._pendingResizePoint = null;
    this._pendingRotatePoint = null;
    this._lockedViewScale = null;
    this._lockedPointerScale = null;
    this._pageInnerCache = /* @__PURE__ */ new Map();
    this._pageRectCache = null;
    this._alignCache = null;
    this.draggingSectionId = signal(null);
    this._groupDragIds = signal([]);
    this.alignmentGuides = signal([]);
    this._sheetDragging = false;
    this.sheetGrabbing = signal(false);
    this.marqueeRect = signal(null);
    this.freeLayout = computed(() => {
      if (Object.keys(this.liveFrames()).length > 0)
        return true;
      return (this.template().sections ?? []).some((section) => Boolean(section.frame));
    });
    this.liveRotations = signal({});
    this.blockResizeHandles = [
      { id: "ne", cls: "right-[-14px] top-[-14px] h-3.5 w-3.5 rounded-sm cursor-nesw-resize" },
      { id: "sw", cls: "bottom-[-14px] left-[-14px] h-3.5 w-3.5 rounded-sm cursor-nesw-resize" },
      { id: "se", cls: "bottom-[-14px] right-[-14px] h-3.5 w-3.5 rounded-sm cursor-nwse-resize" },
      { id: "n", cls: "left-1/2 top-[-14px] h-3.5 w-3.5 -translate-x-1/2 rounded-sm cursor-ns-resize" },
      { id: "s", cls: "bottom-[-14px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-sm cursor-ns-resize" },
      { id: "e", cls: "right-[-14px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-sm cursor-ew-resize" },
      { id: "w", cls: "left-[-14px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-sm cursor-ew-resize" }
    ];
    this.liveCellSizes = signal({});
    this._cellResize = null;
    this._sectionResize = null;
    this._sectionRotate = null;
    this.editingText = signal(null);
    this.inlineDraft = signal("");
    this._suppressInlineBlur = false;
    this._inlineSeedValue = "";
    this._selectAllOnFocus = false;
    this._pendingCaret = null;
    this.liveFrames = signal({});
    this.liveFontScales = signal({});
    this._onLockedLayerPointerDown = (event) => {
      if (!this.clickable() || this.thumbnailMode() || this.printCapture() || event.button !== 0)
        return;
      const origin = event.target;
      if (origin?.closest("[data-section-handle], [data-overlay-handle], [data-cell-handle], [data-inline-edit], [data-move-badge]")) {
        return;
      }
      const id = this._topSheetLayerAt(event.clientX, event.clientY);
      if (!id || !this.isLayerLocked(id))
        return;
      event.preventDefault();
      event.stopPropagation();
      this.lockedLayerLocate.emit(id);
    };
    this._onMarqueePointerDownCapture = (event) => {
      this.onMarqueePointerDown(event);
    };
    this._onMarqueeMove = (event) => {
      const drag = this._marquee;
      if (!drag || event.pointerId !== drag.pointerId)
        return;
      const width = Math.abs(event.clientX - drag.startX);
      const height = Math.abs(event.clientY - drag.startY);
      if (!drag.active && width < 4 && height < 4)
        return;
      drag.active = true;
      event.preventDefault();
      this._paintMarquee({
        left: Math.min(drag.startX, event.clientX),
        top: Math.min(drag.startY, event.clientY),
        width,
        height
      });
    };
    this._onMarqueeUp = (event) => {
      const drag = this._marquee;
      if (!drag || event.pointerId !== drag.pointerId)
        return;
      window.removeEventListener("pointermove", this._onMarqueeMove);
      window.removeEventListener("pointerup", this._onMarqueeUp, true);
      window.removeEventListener("pointercancel", this._onMarqueeUp, true);
      try {
        this._host.nativeElement.releasePointerCapture(event.pointerId);
      } catch {
      }
      const rect = this.marqueeRect();
      this._marquee = null;
      this._removeMarqueeEl();
      if (!drag.active || !rect) {
        const at = document.elementFromPoint(drag.startX, drag.startY);
        const clicked = this._hitSelectable(at);
        if (!clicked) {
          if (!drag.additive)
            this.boxSelectionChange.emit({ sectionIds: [], overlayIds: [] });
          return;
        }
        this._emitBoxSelection(clicked.kind === "section" ? [clicked.id] : [], clicked.kind === "overlay" ? [clicked.id] : [], drag.additive);
        return;
      }
      this._finishMarquee(rect, drag.additive);
      this._swallowNextClick();
    };
    this._onHostPointerDownCapture = (event) => {
      if (!this.editingText())
        return;
      if (event.target?.closest("[data-inline-edit]"))
        return;
      this.commitInlineEdit();
    };
    this._onWindowSectionResizeMove = (event) => {
      const resize = this._sectionResize;
      if (!resize || event.pointerId !== resize.pointerId)
        return;
      event.preventDefault();
      this._pendingResizePoint = { x: event.clientX, y: event.clientY };
      if (this._resizeRaf !== null)
        return;
      this._resizeRaf = requestAnimationFrame(() => {
        this._resizeRaf = null;
        const point = this._pendingResizePoint;
        if (!point || !this._sectionResize)
          return;
        this._applySectionResize(point.x, point.y);
      });
    };
    this._onWindowSectionResizeUp = (event) => {
      const resize = this._sectionResize;
      if (!resize || event.pointerId !== resize.pointerId)
        return;
      this._pendingResizePoint = { x: event.clientX, y: event.clientY };
      this._flushSectionResizeRaf();
      this._applySectionResize(event.clientX, event.clientY);
      const frame = this.liveFrames()[resize.id];
      this._sectionResize = null;
      this._pendingResizePoint = null;
      window.removeEventListener("pointermove", this._onWindowSectionResizeMove);
      window.removeEventListener("pointerup", this._onWindowSectionResizeUp, true);
      window.removeEventListener("pointercancel", this._onWindowSectionResizeUp, true);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      const moved = Math.abs(event.clientX - resize.startClientX) > 2 || Math.abs(event.clientY - resize.startClientY) > 2;
      if (resize.scalesFont) {
        this._commitFontResize(resize, moved, frame);
      } else if (frame && moved) {
        const next = resize.sizedSlice ? this._resizedFlowFrame(resize.id, frame) : frame;
        this.sectionFrameChange.emit({ id: resize.id, frame: next });
      }
      this.liveFrames.set({});
      this._setSheetDragging(false);
      this._scheduleContentFit();
    };
    this._onWindowSectionRotateMove = (event) => {
      const rotate = this._sectionRotate;
      if (!rotate || event.pointerId !== rotate.pointerId)
        return;
      event.preventDefault();
      this._pendingRotatePoint = { x: event.clientX, y: event.clientY };
      if (this._rotateRaf !== null)
        return;
      this._rotateRaf = requestAnimationFrame(() => {
        this._rotateRaf = null;
        const point = this._pendingRotatePoint;
        if (!point || !this._sectionRotate)
          return;
        this._applySectionRotate(point.x, point.y);
      });
    };
    this._onWindowSectionRotateUp = (event) => {
      const rotate = this._sectionRotate;
      if (!rotate || event.pointerId !== rotate.pointerId)
        return;
      this._pendingRotatePoint = { x: event.clientX, y: event.clientY };
      this._flushSectionRotateRaf();
      this._applySectionRotate(event.clientX, event.clientY);
      const rotation = this.liveRotations()[rotate.id] ?? 0;
      this._sectionRotate = null;
      this._pendingRotatePoint = null;
      window.removeEventListener("pointermove", this._onWindowSectionRotateMove);
      window.removeEventListener("pointerup", this._onWindowSectionRotateUp, true);
      window.removeEventListener("pointercancel", this._onWindowSectionRotateUp, true);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      this.sectionRotationChange.emit({ id: rotate.id, rotation });
      this.liveRotations.set({});
      this._setSheetDragging(false);
    };
    this._onWindowSectionMove = (event) => {
      this.onSectionPointerMove(event);
    };
    this._onWindowSectionUp = (event) => {
      this.onSectionPointerUp(event);
    };
    this._headerDrag = null;
    this.headerLogoDragX = signal(null);
    this.headerLogoResize = signal(null);
    this._headerResize = null;
    this.onMove = (event) => {
      if (!this.isMoving)
        return;
      if ((this.moveTarget === "signature" || this._sheetImageId(this.moveTarget)) && this._overlayGrab) {
        this.pendingMove = this._pagedOverlayMoveAt(event.clientX, event.clientY);
      } else {
        const scales = this._pointerScaleFactors;
        this.pendingMove = {
          x: Math.max(0, Math.round(this.startMoveX + (event.clientX - this.startX) * scales.x)),
          y: Math.max(0, Math.round(this.startMoveY + (event.clientY - this.startY) * scales.y))
        };
      }
      if (this.moveFrameId !== null)
        return;
      this.moveFrameId = requestAnimationFrame(this._flushMove);
    };
    this._flushMove = () => {
      this.moveFrameId = null;
      const payload = this.pendingMove;
      if (!payload || !this.moveTarget)
        return;
      this.pendingMove = null;
      this._emitMove(payload);
    };
    this._movePage = 0;
    this.stopMove = () => {
      this.isMoving = false;
      if (this.moveFrameId !== null) {
        cancelAnimationFrame(this.moveFrameId);
        this.moveFrameId = null;
      }
      if (this.pendingMove) {
        const payload = this.pendingMove;
        this.pendingMove = null;
        this._emitMove(payload);
      }
      const shift = this._groupShift;
      this._groupShift = null;
      if (shift?.sections.length) {
        const live = this.liveFrames();
        const updates = shift.sections.map((mate) => {
          const frame = live[mate.id];
          return frame ? { id: mate.id, frame } : null;
        }).filter((item) => Boolean(item));
        if (updates.length)
          this.sectionFramesChange.emit(updates);
        this.liveFrames.set({});
      }
      this.moveTarget = null;
      this._overlayGrab = null;
      this.alignmentGuides.set([]);
      this._setSheetDragging(false);
      this._releasePointer(this.onMove, this.stopMove);
    };
    this.onResize = (event) => {
      if (!this.isResizing)
        return;
      const dx = event.clientX - this.startX;
      const dy = event.clientY - this.startY;
      const scales = this._pointerScaleFactors;
      this.pendingResize = {
        width: Math.max(24, Math.round(this.startWidth + dx * scales.x)),
        height: Math.max(16, Math.round(this.startHeight + dy * scales.y))
      };
      if (this.resizeFrameId !== null)
        return;
      this.resizeFrameId = requestAnimationFrame(this._flushResize);
    };
    this._flushResize = () => {
      this.resizeFrameId = null;
      const payload = this.pendingResize;
      if (!payload)
        return;
      this.pendingResize = null;
      this._emitResize(payload);
    };
    this.stopResize = () => {
      this.isResizing = false;
      if (this.resizeFrameId !== null) {
        cancelAnimationFrame(this.resizeFrameId);
        this.resizeFrameId = null;
      }
      if (this.pendingResize) {
        const payload = this.pendingResize;
        this.pendingResize = null;
        this._emitResize(payload);
      }
      this.resizeTarget = null;
      this._setSheetDragging(false);
      this._releasePointer(this.onResize, this.stopResize);
    };
    this.onRotate = (event) => {
      if (!this.isRotating)
        return;
      const angle = Math.atan2(event.clientY - this.rotateCenterY, event.clientX - this.rotateCenterX);
      const next = Math.round(this.startRotation + (angle - this.startAngle) * 180 / Math.PI);
      const extra = this._sheetImage(this._sheetImageId(this.rotateTarget));
      if (this.rotateTarget === "logo") {
        this.logoRotationChange.emit(next);
      } else if (extra) {
        this.sheetImageChange.emit(__spreadProps(__spreadValues({}, extra), { rotation: next }));
      } else {
        this.watermarkRotationChange.emit(next);
      }
    };
    this.stopRotate = () => {
      this.isRotating = false;
      this.rotateTarget = null;
      this._setSheetDragging(false);
      this._releasePointer(this.onRotate, this.stopRotate);
    };
    this._onWindowCellResizeMove = (event) => {
      const resize = this._cellResize;
      if (!resize || event.pointerId !== resize.pointerId)
        return;
      event.preventDefault();
      const id = `${resize.sectionId}|${resize.key}`;
      const section = (this.template().sections ?? []).find((item) => item.id === resize.sectionId);
      const base = section ? this._cellSize(section, resize.key) : {};
      const size = __spreadValues(__spreadValues({}, base), this._cellResizeSize(event.clientX, event.clientY));
      this.liveCellSizes.update((current) => __spreadProps(__spreadValues({}, current), { [id]: size }));
    };
    this._onWindowCellResizeUp = (event) => {
      const resize = this._cellResize;
      if (!resize || event.pointerId !== resize.pointerId)
        return;
      const size = this._cellResizeSize(event.clientX, event.clientY);
      this._cellResize = null;
      window.removeEventListener("pointermove", this._onWindowCellResizeMove);
      window.removeEventListener("pointerup", this._onWindowCellResizeUp, true);
      window.removeEventListener("pointercancel", this._onWindowCellResizeUp, true);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      const moved = Math.abs(event.clientX - resize.startClientX) > 2 || Math.abs(event.clientY - resize.startClientY) > 2;
      if (moved)
        this.cellSizeChange.emit(__spreadValues({ sectionId: resize.sectionId, key: resize.key }, size));
      this.liveCellSizes.set({});
      this._setSheetDragging(false);
      this._scheduleContentFit();
    };
    effect(() => registerReportFonts(this.template()?.customFonts));
    effect(() => {
      const editing = this.editingText();
      if (!editing || !this.lockedLayerIds().includes(`sec:${editing.sectionId}`))
        return;
      untracked(() => this.editingText.set(null));
    });
    effect(() => {
      this.template().sections;
      this.previewData();
      this._sheetChunksSigCache.clear();
      this.legend();
      this.legendPosition();
      this.termsAndConditions();
      this.termsPosition();
      this.orientation();
      this.bodyTopPadding();
      this.logoEnabled();
      this.logoY();
      this.logoHeight();
      this.logoAutoFitContent();
      this.showPageNumbers();
      this.pageNumberPosition();
      this.pageNumberDivider();
      untracked(() => this._seedPagesIfNeeded());
      this._scheduleMeasurement();
    });
  }
  ngAfterViewInit() {
    this._measureSections.changes.subscribe(() => this._scheduleMeasurement());
    this._reportPages.changes.subscribe(() => this._scheduleMeasurement());
    this._scheduleMeasurement();
    this._host.nativeElement.addEventListener("pointerdown", this._onLockedLayerPointerDown, true);
    this._host.nativeElement.addEventListener("pointerdown", this._onMarqueePointerDownCapture, true);
  }
  /** First paper card; used as the canonical scale + drag/resize anchor. */
  get reportPage() {
    return this._reportPages?.first;
  }
  /**
   * Keep `pages` in sync with the latest section references. Pagination
   * groups blocks by sheet, so the flat page order is not the template
   * order. Comparing those lists by index used to collapse every sheet
   * back onto page 1 and jump the viewport there.
   */
  _seedPagesIfNeeded() {
    const sections = this.template().sections || [];
    const current = this.pages();
    const flatCurrent = current.flat();
    const incomingIds = new Set(sections.map((section) => section.id));
    const sameSet = flatCurrent.length === sections.length && flatCurrent.every((section) => incomingIds.has(section.id));
    if (!sameSet) {
      const next = sections.length > 0 ? [sections.slice()] : [[]];
      this._replacePages(this._usesPinnedFrames() ? this._pagesFromFrames(sections) : next);
      return;
    }
    const byId = new Map(sections.map((section) => [section.id, section]));
    let referencesChanged = false;
    const refreshed = current.map((page) => page.map((section) => {
      const fresh = byId.get(section.id);
      if (fresh && fresh !== section)
        referencesChanged = true;
      return fresh ?? section;
    }));
    if (referencesChanged)
      this._replacePages(refreshed);
  }
  _scheduleMeasurement() {
    if (this._measureScheduled)
      return;
    this._measureScheduled = true;
    if (this._measureFrameId !== null)
      cancelAnimationFrame(this._measureFrameId);
    this._measureFrameId = requestAnimationFrame(() => {
      this._measureScheduled = false;
      this._measureFrameId = null;
      this._performMeasurement();
    });
  }
  _performMeasurement() {
    const sections = this.template().sections || [];
    if (sections.length === 0) {
      this._setPagesIfDifferent([[]]);
      return;
    }
    if (this.hasFreeLayout()) {
      this._setPagesIfDifferent(this._pagesFromFrames(sections));
      this._scheduleAutoPinMissingFrames();
      this._scheduleContentFit();
      return;
    }
    if (this.thumbnailMode()) {
      this._setPagesIfDifferent([sections.slice()]);
      return;
    }
    const els = this._measureSections?.toArray() || [];
    if (els.length !== sections.length) {
      this._scheduleMeasurement();
      return;
    }
    if (this._hasBottomChrome() && !this._measureLegend?.nativeElement) {
      this._scheduleMeasurement();
      return;
    }
    const heights = /* @__PURE__ */ new Map();
    for (const ref of els) {
      const el = ref.nativeElement;
      const id = el.dataset["sectionId"];
      if (!id)
        continue;
      heights.set(id, el.getBoundingClientRect().height);
    }
    const pageHeightDom = this.pageHeightPx();
    const innerPaddingTopBottom = this._getInnerPaddingTopBottom();
    const legendHeight = this._getLegendHeight();
    const topChromeHeight = this._getTopChromeHeight();
    const firstPageExtraTop = this.viewContentPaddingTop;
    const baseAvailable = Math.max(0, pageHeightDom - innerPaddingTopBottom - legendHeight - topChromeHeight);
    const firstPageAvailable = Math.max(0, baseAvailable - firstPageExtraTop);
    const newPages = [[]];
    let acc = 0;
    let isFirstPage = true;
    for (const section of sections) {
      const h = (heights.get(section.id) || 0) + SECTION_GAP_PX;
      const available = isFirstPage ? firstPageAvailable : baseAvailable;
      const currentBucket = newPages[newPages.length - 1];
      if (currentBucket.length > 0 && acc + h > available) {
        newPages.push([]);
        acc = 0;
        isFirstPage = false;
      }
      newPages[newPages.length - 1].push(section);
      acc += h;
    }
    this._setPagesIfDifferent(newPages);
    this._scheduleAutoPinMissingFrames();
  }
  _setPagesIfDifferent(newPages) {
    const current = this.pages();
    const same = newPages.length === current.length && newPages.every((p, i) => p.length === current[i]?.length && p.every((s, j) => s.id === current[i][j].id && s === current[i][j]));
    if (same)
      return;
    this._replacePages(newPages);
  }
  /** Swap the sheet list without sending the viewport back to page 1. */
  _replacePages(next) {
    const host = this._dragViewport();
    const top = host?.scrollTop ?? 0;
    this.pages.set(next);
    if (!host)
      return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (host.isConnected)
          host.scrollTop = top;
      });
    });
  }
  hasBottomChrome() {
    return Boolean(this.legend()) || Boolean(this.termsAndConditions()) || this.showPageNumbers() && this.pageNumberPosition().startsWith("bottom");
  }
  footerAlign(position) {
    if (position.includes("right") || position === "right")
      return "right";
    if (position.includes("center") || position === "center")
      return "center";
    return "left";
  }
  _hasBottomChrome() {
    return this.hasBottomChrome();
  }
  _getLegendHeight() {
    if (!this._hasBottomChrome())
      return 0;
    const el = this._measureLegend?.nativeElement;
    if (!el)
      return 0;
    return el.getBoundingClientRect().height;
  }
  _getTopChromeHeight() {
    if (!(this.showPageNumbers() && this.pageNumberPosition().startsWith("top")))
      return 0;
    const el = this.reportPage?.nativeElement.querySelector("[data-report-top-chrome]");
    return el?.getBoundingClientRect().height || 28;
  }
  _getInnerPaddingTopBottom() {
    const inner = this.reportPage?.nativeElement.querySelector("[data-report-page-inner]");
    if (!inner)
      return 96;
    const style = getComputedStyle(inner);
    return (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
  }
  /** Canonical px per layout px. Ignores visual zoom so boxes keep their ratio. */
  get _scaleFactors() {
    return this._lockedViewScale ?? this._readViewScale();
  }
  /** Canonical px per screen px. Use this for pointer drag / drop. */
  get _pointerScaleFactors() {
    return this._lockedPointerScale ?? this._readPointerScale();
  }
  _readViewScale() {
    const el = this.reportPage?.nativeElement;
    if (!el)
      return { x: 1, y: 1 };
    const currentWidth = el.offsetWidth;
    if (!currentWidth)
      return { x: 1, y: 1 };
    const scale = this.pageWidthPx() / currentWidth;
    return { x: scale, y: scale };
  }
  _readPointerScale() {
    const el = this.reportPage?.nativeElement;
    if (!el)
      return { x: 1, y: 1 };
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height)
      return { x: 1, y: 1 };
    return {
      x: this.pageWidthPx() / rect.width,
      y: this.pageHeightPx() / rect.height
    };
  }
  // Transforming Input (Canonical) -> View (Screen)
  get viewSignatureX() {
    return this.signatureX() / this._scaleFactors.x;
  }
  get viewSignatureY() {
    return this.signatureY() / this._scaleFactors.y;
  }
  // Width/Height might need scaling too if they are stored in Canonical px
  get viewSignatureWidth() {
    return this.signatureWidth() / this._scaleFactors.x;
  }
  get viewSignatureHeight() {
    return this.signatureHeight() / this._scaleFactors.y;
  }
  get viewLogoX() {
    return this.logoX() / this._scaleFactors.x;
  }
  get viewLogoY() {
    return this.logoY() / this._scaleFactors.y;
  }
  get viewLogoWidth() {
    return this.logoWidth() / this._scaleFactors.x;
  }
  get viewLogoHeight() {
    return this.logoHeight() / this._scaleFactors.y;
  }
  /** Company logos packed into the header or the footer. A drag stays inside that band. */
  headerLogoViews() {
    const scale = this._scaleFactors;
    const drag = this.headerLogoDragX();
    return placeCompanyLogos(this._headerLogosForView(), this.pageWidthPx(), this.pageHeightPx()).map((logo) => {
      const x = drag?.id === logo.id ? drag.x : logo.x;
      return __spreadProps(__spreadValues({}, logo), {
        x,
        viewX: x / scale.x,
        viewY: logo.y / scale.y,
        viewWidth: logo.width / scale.x,
        viewHeight: logo.height / scale.y
      });
    });
  }
  headerBandTopView() {
    return HEADER_LOGO_BAND_TOP / this._scaleFactors.y;
  }
  headerBandHeightView() {
    return headerLogoBandHeight(this._logosInBand("header")) / this._scaleFactors.y;
  }
  hasHeaderLogos() {
    return this._logosInBand("header").length > 0;
  }
  headerLogoBorder(id) {
    return this._overlayOutline(this.headerOverlayId(id), "1px dashed rgba(99, 102, 241, 0.85)");
  }
  headerOverlayId(id) {
    return `hdr:${id}`;
  }
  _headerLogosForView() {
    const resize = this.headerLogoResize();
    const drag = this.headerLogoDragX();
    return (this.template()?.headerLogos ?? []).map((logo) => {
      let next = logo;
      if (resize?.id === logo.id)
        next = __spreadProps(__spreadValues({}, next), { width: resize.width, height: resize.height });
      if (drag?.id === logo.id)
        next = __spreadProps(__spreadValues({}, next), { band: drag.band });
      return next;
    });
  }
  _logosInBand(band) {
    return this._headerLogosForView().filter((logo) => companyLogoBand(logo) === band);
  }
  get viewWatermarkX() {
    return this.watermarkX() / this._scaleFactors.x;
  }
  get viewWatermarkY() {
    return this.watermarkY() / this._scaleFactors.y;
  }
  get viewWatermarkWidth() {
    return this.watermarkWidth() / this._scaleFactors.x;
  }
  get viewWatermarkHeight() {
    return this.watermarkHeight() / this._scaleFactors.y;
  }
  sheetOverlayId(id) {
    return `img:${id}`;
  }
  sheetImagesForPage(pageIndex) {
    return this.sheetImages().filter((image) => (image.page ?? 0) === pageIndex);
  }
  sheetImageView(image) {
    const scales = this._scaleFactors;
    return {
      x: image.x / scales.x,
      y: image.y / scales.y,
      width: image.width / scales.x,
      height: image.height / scales.y
    };
  }
  sheetImageBorder(id) {
    return this._overlayOutline(this.sheetOverlayId(id), "1px dashed rgba(99, 102, 241, 0.85)");
  }
  _sheetImageId(target) {
    return target?.startsWith("img:") ? target.slice(4) : null;
  }
  _sheetImage(id) {
    if (!id)
      return null;
    return this.sheetImages().find((image) => image.id === id) ?? null;
  }
  /** Largest size that still fits the stamp box, so widening the box enlarges the text. */
  get viewWatermarkFontSize() {
    const height = Math.max(1, this.viewWatermarkHeight);
    const width = Math.max(1, this.viewWatermarkWidth);
    const text = (this.watermarkText() || "").replace(/\s+/g, " ").trim();
    const heightCap = height * 0.86;
    if (!text)
      return Math.max(12, Math.min(height * 0.32, heightCap));
    const fromWidth = width * 0.94 / (text.length * 0.68);
    return Math.max(12, Math.min(fromWidth, heightCap));
  }
  get logoRotateStyle() {
    return `rotate(${this.logoRotation()}deg)`;
  }
  get watermarkRotateStyle() {
    return `rotate(${this.watermarkRotation()}deg)`;
  }
  /** Keeps the stamp readable on any block color. The slider still lightens or darkens it. */
  watermarkPaintOpacity() {
    const value = Number(this.watermarkOpacity());
    const opacity = Number.isFinite(value) ? value : 0.08;
    return Math.min(0.4, Math.max(0.04, opacity));
  }
  get logoOverlayBorder() {
    return this._overlayOutline("logo", "1px dashed rgba(99, 102, 241, 0.85)");
  }
  get watermarkOverlayBorder() {
    return this._overlayOutline("watermark", "1px dashed rgba(217, 119, 6, 0.9)");
  }
  get signatureOverlayBorder() {
    return this._overlayOutline("signature", "1px dashed rgba(99, 102, 241, 0.85)");
  }
  _overlayOutline(id, outline) {
    return this.isOverlayChosen(id) || this.isLayerPeeked(id) ? outline : "none";
  }
  isOverlayChosen(id) {
    return this.clickable() && (this.selectedOverlay() === id || this.selectedOverlayIds().includes(id));
  }
  isOverlaySelected(id) {
    return this.clickable() && this.selectedOverlay() === id;
  }
  /** Shared paint order for blocks, images, and stamps. */
  layerZIndex(id, fallback) {
    const value = Number(this.layerZ()[id]);
    if (Number.isFinite(value) && value > 0)
      return clampReportSheetZ(Math.round(value));
    const template = this.template();
    const stored = Number(template ? templateLayerZ(template)[id] : NaN);
    if (Number.isFinite(stored) && stored > 0)
      return clampReportSheetZ(Math.round(stored));
    const safe = Number.isFinite(fallback) ? fallback : 40;
    return clampReportSheetZ(Math.min(800, Math.max(1, Math.round(safe))));
  }
  isLayerHidden(id) {
    if (this.hiddenLayerIds().includes(id))
      return true;
    return Boolean(this.template()?.layoutLayerFlags?.[id]?.hidden);
  }
  isLayerLocked(id) {
    return this.lockedLayerIds().includes(id);
  }
  isLayerPeeked(id) {
    return this.clickable() && this.peekedLayerId() === id;
  }
  /** Hidden layers stay off the sheet, except while the layers panel is locating one. */
  layerVisibility(id) {
    return this.isLayerHidden(id) && !this.isLayerPeeked(id) ? "hidden" : null;
  }
  /** A hidden layer stays faint while the panel is only locating it. */
  layerPeekOpacity(id) {
    return this.isLayerPeeked(id) && this.isLayerHidden(id) ? 0.55 : null;
  }
  layerPaintZ(id, fallback) {
    if (this.isLayerPeeked(id))
      return REPORT_SHEET_Z_PEEK;
    return this.layerZIndex(id, fallback);
  }
  /** Hand on the whole block when that block is selected and no inner piece is. */
  showsSectionMoveHand(section) {
    if (!this.clickable() || !this.reorderable() || this.isLayerQuiet(`sec:${section.id}`))
      return false;
    if (this.draggingSectionId() && this.draggingSectionId() !== section.id)
      return false;
    const chosen = this.selectedSectionId() === section.id || this.isSectionChosen(section);
    if (!chosen)
      return false;
    if (this.selectedSectionId() === section.id && this.selectedCellKey())
      return false;
    return true;
  }
  /** Hand on an inner field or table only after that piece is selected. */
  showsCellMoveHand(section, key) {
    if (!this.clickable() || !this.reorderable() || this.isLayerQuiet(`sec:${section.id}`))
      return false;
    return this.isCellSelected(section, key);
  }
  showsSectionOutline(section) {
    if (!this.clickable())
      return false;
    if (this.isLayerPeeked(`sec:${section.id}`))
      return true;
    if (this.isLayerLocked(`sec:${section.id}`) && this.isSectionChosen(section))
      return true;
    if (this.isLayerQuiet(`sec:${section.id}`))
      return false;
    if (this.isSectionChosen(section) && this.selectedSectionId() !== section.id)
      return true;
    const textBlock = section.type === "header" || section.type === "text";
    return this.selectedSectionId() === section.id && !this.selectedCellKey() && (textBlock || this.selectedCellPart() !== "title" && this.selectedCellPart() !== "label" && this.selectedCellPart() !== "value") && !this.isShapeSection(section);
  }
  revealLayer(id) {
    const selector = id.startsWith("sec:") ? `[data-section-id="${CSS.escape(id.slice(4))}"]` : `[data-overlay-id="${CSS.escape(id)}"]`;
    const node = this._host.nativeElement.querySelector(selector);
    if (node instanceof HTMLElement) {
      node.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    }
  }
  _sectionLocked(section) {
    return this.isLayerLocked(`sec:${section.id}`);
  }
  /** Locked and hidden layers do not take the click, so the block behind them can be edited. */
  isLayerQuiet(id) {
    return this.isLayerHidden(id) || this.isLayerLocked(id);
  }
  _sectionPointer(section) {
    if (this.isLayerQuiet(`sec:${section.id}`))
      return "none";
    if (this.draggingSectionId() && this.draggingSectionId() !== section.id)
      return "none";
    return "auto";
  }
  selectOverlay(id, event) {
    event?.stopPropagation();
    if (!this.clickable())
      return;
    this.overlaySelect.emit(id);
  }
  onPaperClick(event) {
    if (!this.clickable())
      return;
    const target = event.target;
    if (target?.closest("[data-overlay-box]") || target?.closest("[data-report-section]")) {
      return;
    }
    this.backgroundClick.emit();
  }
  _topSheetLayerAt(x, y) {
    const root = this._host.nativeElement;
    let best = null;
    const consider = (node, id) => {
      if (this.isLayerHidden(id) && !this.isLayerPeeked(id))
        return;
      const style = getComputedStyle(node);
      if (style.display === "none" || style.visibility === "hidden")
        return;
      const rect = node.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1)
        return;
      if (x < rect.left || y < rect.top || x > rect.right || y > rect.bottom)
        return;
      const z = this._paintedZ(node);
      if (!best || z >= best.z)
        best = { id, z };
    };
    root.querySelectorAll("[data-report-section]").forEach((node) => {
      if (!(node instanceof HTMLElement))
        return;
      const sectionId = node.getAttribute("data-section-id");
      if (!sectionId)
        return;
      const section = (this.template()?.sections ?? []).find((item) => item.id === sectionId);
      if (!section || this.isPageAnchor(section))
        return;
      consider(node, `sec:${sectionId}`);
    });
    root.querySelectorAll("[data-overlay-box]").forEach((node) => {
      if (!(node instanceof HTMLElement))
        return;
      const overlayId = node.getAttribute("data-overlay-id");
      if (overlayId)
        consider(node, overlayId);
    });
    return best?.id ?? null;
  }
  _paintedZ(node) {
    let el = node;
    const root = this._host.nativeElement;
    while (el && el !== root) {
      const z = Number(getComputedStyle(el).zIndex);
      if (Number.isFinite(z))
        return z;
      el = el.parentElement;
    }
    return 0;
  }
  onMarqueePointerDown(event) {
    if (!this.marqueeMode() || !this.clickable() || event.button !== 0)
      return;
    const origin = event.target;
    if (origin?.closest("[data-section-handle], [data-overlay-handle], [data-cell-handle], [data-inline-edit], [data-move-badge]")) {
      return;
    }
    const hit = this._hitSelectable(origin);
    if (hit && this._hitIsSelected(hit))
      return;
    event.stopPropagation();
    event.preventDefault();
    this._marquee = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      additive: event.shiftKey || event.ctrlKey || event.metaKey,
      active: false
    };
    try {
      event.currentTarget?.setPointerCapture?.(event.pointerId);
    } catch {
    }
    window.addEventListener("pointermove", this._onMarqueeMove);
    window.addEventListener("pointerup", this._onMarqueeUp, true);
    window.addEventListener("pointercancel", this._onMarqueeUp, true);
  }
  _finishMarquee(rect, additive) {
    const box = new DOMRect(rect.left, rect.top, rect.width, rect.height);
    const sectionIds = [];
    const overlayIds = [];
    const seenSections = /* @__PURE__ */ new Set();
    const seenOverlays = /* @__PURE__ */ new Set();
    this._host.nativeElement.querySelectorAll("[data-report-section]").forEach((node) => {
      if (!(node instanceof HTMLElement))
        return;
      const id = node.getAttribute("data-section-id");
      if (!id || seenSections.has(id) || this.isLayerHidden(`sec:${id}`))
        return;
      const section = (this.template().sections ?? []).find((item) => item.id === id);
      if (!section || this.isPageAnchor(section))
        return;
      const bounds = node.getBoundingClientRect();
      if (!this._rectsOverlap(bounds, box) || this._marqueeInside(bounds, box))
        return;
      seenSections.add(id);
      sectionIds.push(id);
    });
    this._host.nativeElement.querySelectorAll("[data-overlay-box]").forEach((node) => {
      if (!(node instanceof HTMLElement))
        return;
      const id = node.getAttribute("data-overlay-id");
      if (!id || seenOverlays.has(id) || this.isLayerHidden(id))
        return;
      const bounds = node.getBoundingClientRect();
      if (!this._rectsOverlap(bounds, box) || this._marqueeInside(bounds, box))
        return;
      seenOverlays.add(id);
      overlayIds.push(id);
    });
    this._emitBoxSelection(sectionIds, overlayIds, additive);
  }
  _emitBoxSelection(sectionIds, overlayIds, additive) {
    if (!additive) {
      this.boxSelectionChange.emit({ sectionIds, overlayIds });
      return;
    }
    this.boxSelectionChange.emit({
      sectionIds: [.../* @__PURE__ */ new Set([...this.selectedSectionIds(), ...sectionIds])],
      overlayIds: [.../* @__PURE__ */ new Set([...this.selectedOverlayIds(), ...overlayIds])]
    });
  }
  _hitSelectable(origin) {
    const sectionEl = origin?.closest("[data-report-section]");
    const sectionId = sectionEl?.getAttribute("data-section-id");
    if (sectionId && !this.isLayerQuiet(`sec:${sectionId}`)) {
      const section = (this.template().sections ?? []).find((item) => item.id === sectionId);
      if (section && !this.isPageAnchor(section))
        return { kind: "section", id: sectionId };
    }
    const overlayEl = origin?.closest("[data-overlay-box]");
    const overlayId = overlayEl?.getAttribute("data-overlay-id");
    if (overlayId && !this.isLayerQuiet(overlayId))
      return { kind: "overlay", id: overlayId };
    return null;
  }
  _hitIsSelected(hit) {
    if (hit.kind === "section") {
      return this.selectedSectionId() === hit.id || this.selectedSectionIds().includes(hit.id);
    }
    return this.selectedOverlay() === hit.id || this.selectedOverlayIds().includes(hit.id);
  }
  _paintMarquee(rect) {
    this.marqueeRect.set(rect);
    let el = this._marqueeEl;
    if (!el) {
      el = document.createElement("div");
      el.setAttribute("data-report-marquee", "");
      el.style.position = "fixed";
      el.style.zIndex = String(REPORT_UI_Z_MARQUEE);
      el.style.pointerEvents = "none";
      el.style.border = "1px solid rgb(67, 56, 202)";
      el.style.background = "rgba(79, 70, 229, 0.28)";
      document.body.appendChild(el);
      this._marqueeEl = el;
    }
    el.style.left = `${rect.left}px`;
    el.style.top = `${rect.top}px`;
    el.style.width = `${rect.width}px`;
    el.style.height = `${rect.height}px`;
  }
  _removeMarqueeEl() {
    this._marqueeEl?.remove();
    this._marqueeEl = null;
    this.marqueeRect.set(null);
  }
  _rectsOverlap(left, right) {
    return left.right >= right.left && left.left <= right.right && left.bottom >= right.top && left.top <= right.bottom;
  }
  /** The shaded area sits inside this object, so the object behind stays put. */
  _marqueeInside(element, marquee) {
    return element.left < marquee.left && element.top < marquee.top && element.right > marquee.right && element.bottom > marquee.bottom;
  }
  _swallowNextClick() {
    const stop = (event) => {
      event.preventDefault();
      event.stopPropagation();
      window.removeEventListener("click", stop, true);
    };
    window.addEventListener("click", stop, true);
  }
  onPaperContextMenu(event) {
    if (!this.clickable() || !this.customContextMenu())
      return;
    const target = event.target;
    if (target?.closest("[data-overlay-box]") || target?.closest("[data-report-section]") || target?.closest("[data-report-cell]")) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.paperContextMenu.emit({ x: event.clientX, y: event.clientY });
  }
  /** Sheet coordinates under the pointer, for dropping new overlays. */
  canonicalPointAt(clientX, clientY) {
    const page = this._pageIndexAtPoint(clientX, clientY, 0);
    const inner = this._pageInner(page);
    if (!inner)
      return { x: 48, y: 48, page };
    const origin = this._innerOrigin(inner);
    const scales = this._pointerScaleFactors;
    return {
      page,
      x: Math.max(0, (clientX - origin.left) * scales.x),
      y: Math.max(0, (clientY - origin.top) * scales.y)
    };
  }
  /** Top-left of a new block at the pointer, on the sheet under the cursor. */
  frameAtPointer(clientX, clientY, width, height) {
    const pageCount = this._reportPages?.length ?? 0;
    if (!pageCount)
      return null;
    let page = this._pageForDrag(clientX, clientY, 0);
    if (page < 0)
      page = 0;
    if (page >= pageCount)
      page = pageCount - 1;
    const inner = this._pageInner(page);
    if (!inner)
      return null;
    const origin = this._innerOrigin(inner);
    const scales = this._pointerScaleFactors;
    const maxX = Math.max(0, this.pageWidthPx() - width);
    const x = Math.min(Math.max(0, Math.round((clientX - origin.left) * scales.x)), maxX);
    return this.fitFrameOnSheet({
      page,
      x,
      y: Math.max(0, Math.round((clientY - origin.top) * scales.y)),
      width,
      height
    });
  }
  /** Section under the pointer, used when dropping a field or nested table. */
  sectionIdAt(clientX, clientY) {
    const stack = document.elementsFromPoint(clientX, clientY);
    for (const node of stack) {
      const host = node.closest?.("[data-report-section]");
      const id = host?.getAttribute("data-section-id");
      if (id)
        return id;
    }
    return null;
  }
  onSectionActivate(section, event) {
    event.stopPropagation();
    if (this._sectionLocked(section))
      return;
    if (this._sectionDragMoved) {
      this._sectionDragMoved = false;
      return;
    }
    if (event.target?.closest("[data-inline-edit]"))
      return;
    if (!this.clickable() || !this.sectionClick())
      return;
    const additive = event instanceof MouseEvent && (event.shiftKey || event.ctrlKey || event.metaKey);
    if (additive) {
      this.sectionClick()?.(section, { additive: true });
      return;
    }
    const host = event.target;
    const fieldPart = host?.closest("[data-field-part]")?.getAttribute("data-field-part");
    if (fieldPart === "label" || fieldPart === "value") {
      this._keepCellSelection = false;
      this.cellSelect.emit({ section, key: null, part: fieldPart });
      this.sectionClick()(section);
      return;
    }
    if (host?.closest('[data-sheet-role="title"]')) {
      this._keepCellSelection = false;
      this.cellSelect.emit({ section, key: null, part: "title" });
      this.sectionClick()(section);
      return;
    }
    const cell = host?.closest("[data-report-cell]");
    const cellKey = cell?.getAttribute("data-cell-key");
    if (cellKey) {
      this._keepCellSelection = false;
      const rawPart = host?.closest("[data-cell-part]")?.getAttribute("data-cell-part");
      const part = rawPart === "label" || rawPart === "value" ? rawPart : "cell";
      this.cellSelect.emit({ section, key: cellKey, part });
      this.sectionClick()(section);
      return;
    }
    if (this._keepCellSelection) {
      this._keepCellSelection = false;
      this.sectionClick()(section);
      return;
    }
    this.cellSelect.emit({ section, key: null, part: "cell" });
    this.sectionClick()(section);
  }
  /** Title and free text are edited on the sheet. A click only selects them. */
  isCanvasText(kind) {
    return kind === "title" || kind === "body" || kind === "itemTitle";
  }
  /** Query values stay as data. Everything else on the sheet can be typed. */
  showsTextCursor(kind, measure) {
    return this.canInlineEdit(measure) && kind !== "cellValue";
  }
  onSheetTextPointerDown(kind, event) {
    if (this.reorderable())
      return;
    if (!this.isCanvasText(kind))
      event.stopPropagation();
  }
  jumpAnchorId(sectionId) {
    return reportJumpAnchorId(sectionId);
  }
  jumpHref(item) {
    if (typeof item === "string")
      return reportClickHref({ linkToSectionId: item });
    return reportClickHref(item);
  }
  isExternalJump(href) {
    return isExternalReportHref(href);
  }
  isPairInline(section) {
    if (section.pairLayout === "inline")
      return true;
    if (section.pairLayout === "stack")
      return false;
    return section.type === "card";
  }
  onJumpClick(event) {
    if (this.clickable() && !this.printCapture()) {
      event.preventDefault();
      return;
    }
    const href = event.currentTarget?.getAttribute("href") || "";
    if (isExternalReportHref(href))
      return;
    const id = href.startsWith("#") ? href.slice(1) : "";
    if (!id)
      return;
    event.preventDefault();
    const target = this._host.nativeElement.querySelector(`#${id}`);
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  onSheetTextClick(section, kind, event, key, fallback = "") {
    if (this.clickable() && !this.printCapture())
      event.preventDefault();
    this._editSheetText(section, kind, event, key, fallback);
  }
  onSheetTextDoubleClick(section, kind, event, key, fallback = "") {
    if (this.isEditingText(section.id, kind, key))
      return;
    this._editSheetText(section, kind, event, key, fallback);
  }
  /** One click on sheet text opens the caret where the pointer is. */
  _editSheetText(section, kind, event, key, fallback = "") {
    if (kind === "cellValue" || !this.canInlineEdit() || this._sectionDragMoved || this._cellDragMoved)
      return;
    event.preventDefault();
    event.stopPropagation();
    this._pendingCaret = this._textOffsetAt(event);
    this._selectAllOnFocus = false;
    this.startInlineEdit(section, kind, event, key, fallback);
  }
  /** Open the words of a title or text block, ready to replace or to type the first character. */
  beginInlineEdit(sectionId, replaceWith) {
    const section = (this.template().sections ?? []).find((item) => item.id === sectionId);
    if (!section || this._sectionLocked(section) || !this.canInlineEdit())
      return;
    const kind = section.type === "text" ? "body" : "title";
    this._clearSectionDrag();
    this._flushInlineEdit();
    this._suppressInlineBlur = true;
    this.sectionClick()?.(section);
    this.cellSelect.emit({ section, key: null, part: kind === "title" ? "title" : "cell" });
    this._inlineSeedValue = this._inlineSeed(section, kind);
    this.inlineDraft.set(replaceWith ?? this._inlineSeedValue);
    this._pendingCaret = null;
    this._selectAllOnFocus = replaceWith == null;
    this.editingText.set({ sectionId: section.id, kind });
    queueMicrotask(() => {
      this._suppressInlineBlur = false;
      this._focusInlineEditor();
    });
  }
  canInlineEdit(measure) {
    return Boolean(this.clickable() && this.sectionClick() && !this.thumbnailMode() && !this.printCapture() && !measure);
  }
  isEditingText(sectionId, kind, key) {
    const current = this.editingText();
    return !!current && current.sectionId === sectionId && current.kind === kind && (current.key ?? "") === (key ?? "");
  }
  sheetTextContext(section, kind, text, measure, multiline = false, key, fallback) {
    return { section, kind, text, measure, multiline, key, fallback };
  }
  startInlineEdit(section, kind, event, key, fallback = "") {
    event.preventDefault();
    event.stopPropagation();
    if (!this.canInlineEdit() || this._sectionLocked(section))
      return;
    const editKind = kind;
    this._clearSectionDrag();
    this._flushInlineEdit();
    this._suppressInlineBlur = true;
    this.sectionClick()?.(section);
    const onTitle = Boolean(event.target?.closest('[data-sheet-role="title"]'));
    if (section.type === "field" && (editKind === "title" || editKind === "cellValue" || editKind === "cellLabel")) {
      this.cellSelect.emit({
        section,
        key: null,
        part: editKind === "cellValue" ? "value" : "label"
      });
    } else if ((editKind === "cellLabel" || editKind === "cellValue") && key) {
      this.cellSelect.emit({
        section,
        key: key.split("#")[0],
        part: editKind === "cellLabel" ? "label" : "value"
      });
    } else if (onTitle) {
      this.cellSelect.emit({ section, key: null, part: "title" });
    } else {
      this.cellSelect.emit({ section, key: null, part: "cell" });
    }
    if (editKind === "cellValue")
      return;
    this._inlineSeedValue = this._inlineSeed(section, editKind, key, fallback);
    this.inlineDraft.set(this._inlineSeedValue);
    this.editingText.set(__spreadValues({ sectionId: section.id, kind: editKind }, key ? { key } : {}));
    queueMicrotask(() => {
      this._suppressInlineBlur = false;
      this._focusInlineEditor();
    });
  }
  onInlineDraftInput(event) {
    const el = event.target;
    this.inlineDraft.set(el.value);
    this._fitInlineEditor(el);
    if (el.classList.contains("hug-field"))
      this._scheduleContentFit();
  }
  onInlineRichInput(event) {
    const el = event.target;
    this.inlineDraft.set(el.innerHTML);
    this._scheduleContentFit();
  }
  isRichTableEdit(section, kind, key) {
    return this.isEditingText(section.id, kind, key) && hasPastedTable(this.inlineDraft());
  }
  sectionHasRichTable(section) {
    const editing = this.editingText();
    if (editing?.sectionId === section.id && (editing.kind === "body" || editing.kind === "title")) {
      return hasPastedTable(this.inlineDraft());
    }
    return hasPastedTable(section.staticContent || (section.type === "header" ? section.label : ""));
  }
  /** Inspector chrome as CSS variables Angular can bind without ngStyle sanitizing them away. */
  richTableChrome(section) {
    return resolveTableChrome(section.style);
  }
  onInlinePaste(event, multiline) {
    if (!multiline)
      return;
    const html = event.clipboardData?.getData("text/html") || "";
    const plain = event.clipboardData?.getData("text/plain") || "";
    const fragment = pasteTablesFromClipboard(html, plain);
    if (!fragment)
      return;
    event.preventDefault();
    event.stopPropagation();
    this._selectAllOnFocus = false;
    const target = event.target;
    if (target?.isContentEditable) {
      this._insertHtmlAtCaret(fragment);
      this.inlineDraft.set(target.innerHTML);
      this._scheduleContentFit();
      return;
    }
    if (target instanceof HTMLTextAreaElement) {
      const start = target.selectionStart ?? target.value.length;
      const end = target.selectionEnd ?? start;
      this.inlineDraft.set(insertHtmlAtPlainSelection(target.value, start, end, fragment));
      requestAnimationFrame(() => {
        this._focusInlineEditor();
        this._scheduleContentFit();
      });
    }
  }
  onInlineKeydown(event, multiline) {
    if (event.key === "Escape") {
      event.preventDefault();
      this.commitInlineEdit();
      return;
    }
    if (event.key === "Enter" && (!multiline || event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      this.commitInlineEdit();
    }
  }
  commitInlineEdit() {
    if (this._suppressInlineBlur)
      return;
    this._flushInlineEdit();
  }
  _flushInlineEdit() {
    const editing = this.editingText();
    if (!editing)
      return;
    const raw = this.inlineDraft();
    const value = hasPastedTable(raw) ? sanitizePastedHtml(raw) : raw;
    this.editingText.set(null);
    if (value === this._inlineSeedValue)
      return;
    this.inlineTextChange.emit(__spreadProps(__spreadValues({}, editing), { value }));
  }
  _inlineSeed(section, kind, key, fallback = "") {
    if (kind === "body")
      return section.staticContent || "";
    if (kind === "itemTitle")
      return section.itemTitle || fallback || "";
    if (kind === "itemTemplate")
      return section.itemTemplate || fallback || "";
    if (kind === "cellLabel" && key) {
      return this.entryLabel(section, { key, label: fallback || key });
    }
    if (section.type === "header")
      return section.staticContent || section.label || "";
    return section.label || "";
  }
  /**
   * The editor renders on the next change detection, so it may not exist yet.
   * An editor that never got focus never blurs, and would stay on the sheet.
   */
  _focusInlineEditor(attempt = 0) {
    if (!this.editingText())
      return;
    const el = this._host.nativeElement.querySelector("[data-inline-edit]");
    if (!el) {
      if (attempt < 5)
        requestAnimationFrame(() => this._focusInlineEditor(attempt + 1));
      return;
    }
    if (el instanceof HTMLElement && el.isContentEditable) {
      if (!el.innerHTML.trim())
        el.innerHTML = sanitizePastedHtml(this.inlineDraft());
      el.focus();
      this._placeRichCaret(el, this._selectAllOnFocus, this._takePendingCaret());
      this._selectAllOnFocus = false;
      this._scheduleContentFit();
      return;
    }
    const field = el;
    field.focus();
    this._placeFieldCaret(field);
    this._fitInlineEditor(field);
  }
  _placeFieldCaret(field) {
    const pending = this._takePendingCaret();
    if (this._selectAllOnFocus) {
      field.select();
      this._selectAllOnFocus = false;
      return;
    }
    const index = pending == null ? field.value.length : Math.max(0, Math.min(pending, field.value.length));
    field.setSelectionRange(index, index);
  }
  _takePendingCaret() {
    const offset = this._pendingCaret;
    this._pendingCaret = null;
    return offset;
  }
  /** Character under the double-click, measured on the text that is still on the sheet. */
  _textOffsetAt(event) {
    if (!(event instanceof MouseEvent))
      return null;
    const host = event.target?.closest("[data-sheet-text]");
    if (!host)
      return null;
    const previous = host.style.userSelect;
    host.style.userSelect = "text";
    const hit = this._caretFromPoint(event.clientX, event.clientY);
    host.style.userSelect = previous;
    if (!hit || !host.contains(hit.node))
      return null;
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    let index = 0;
    let current = walker.nextNode();
    while (current) {
      if (current.parentElement?.closest("[data-rule-badge]")) {
        current = walker.nextNode();
        continue;
      }
      if (current === hit.node) {
        return index + Math.min(hit.offset, current.textContent?.length ?? 0);
      }
      index += current.textContent?.length ?? 0;
      current = walker.nextNode();
    }
    return null;
  }
  _caretFromPoint(x, y) {
    const doc = document;
    const position = doc.caretPositionFromPoint?.(x, y);
    if (position?.offsetNode)
      return { node: position.offsetNode, offset: position.offset };
    const range = doc.caretRangeFromPoint?.(x, y);
    if (!range)
      return null;
    return { node: range.startContainer, offset: range.startOffset };
  }
  _placeRichCaret(el, selectAll, plainOffset) {
    const selection = window.getSelection();
    if (!selection)
      return;
    if (!selectAll && plainOffset != null) {
      const placed = this._rangeAtPlainOffset(el, plainOffset);
      if (placed) {
        selection.removeAllRanges();
        selection.addRange(placed);
        return;
      }
    }
    const range = document.createRange();
    range.selectNodeContents(el);
    if (!selectAll)
      range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  _rangeAtPlainOffset(root, offset) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let remaining = Math.max(0, offset);
    let current = walker.nextNode();
    let last = null;
    while (current) {
      const text = current;
      last = text;
      const length = text.textContent?.length ?? 0;
      if (remaining <= length) {
        const range2 = document.createRange();
        range2.setStart(text, remaining);
        range2.collapse(true);
        return range2;
      }
      remaining -= length;
      current = walker.nextNode();
    }
    if (!last)
      return null;
    const range = document.createRange();
    range.setStart(last, last.textContent?.length ?? 0);
    range.collapse(true);
    return range;
  }
  _insertHtmlAtCaret(html) {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      document.execCommand("insertHTML", false, html);
      return;
    }
    const range = selection.getRangeAt(0);
    range.deleteContents();
    const holder = document.createElement("div");
    holder.innerHTML = html;
    const frag = document.createDocumentFragment();
    let last = null;
    while (holder.firstChild) {
      last = holder.firstChild;
      frag.appendChild(holder.firstChild);
    }
    range.insertNode(frag);
    if (last) {
      range.setStartAfter(last);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }
  _fitInlineEditor(el) {
    if (!(el instanceof HTMLTextAreaElement))
      return;
    if (el.classList.contains("hug-field")) {
      const sizing = getComputedStyle(el).getPropertyValue("field-sizing").trim();
      if (sizing === "content") {
        el.style.width = "";
        el.style.height = "";
        return;
      }
      const rawCap = el.style.maxWidth;
      const cap = rawCap.endsWith("px") ? parseFloat(rawCap) : el.parentElement?.clientWidth ?? 0;
      el.style.width = "0px";
      const grown = Math.max(8, el.scrollWidth);
      el.style.width = `${cap > 0 ? Math.min(cap, grown) : grown}px`;
    }
    el.style.height = "0px";
    el.style.height = `${el.scrollHeight}px`;
  }
  onSectionPointerDown(section, event) {
    if (!this.clickable() || !this.reorderable() || event.button !== 0 || this._sectionLocked(section))
      return;
    const origin = event.target;
    if (origin?.closest("[data-overlay-box]") || origin?.closest("[data-overlay-handle]"))
      return;
    if (origin?.closest("[data-section-handle]") || origin?.closest("[data-cell-handle]"))
      return;
    if (origin?.closest("[data-inline-edit]"))
      return;
    const cellKey = origin?.closest("[data-report-cell]")?.getAttribute("data-cell-key") ?? null;
    const rawPart = origin?.closest("[data-cell-part]")?.getAttribute("data-cell-part");
    const cellPart = rawPart === "label" || rawPart === "value" ? rawPart : "cell";
    this._sectionDragMoved = false;
    this._sectionDrag = {
      id: section.id,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startFrame: this._visualFrame(section) ?? { page: 0, x: 0, y: 0, width: 0 },
      scrollTopAtStart: this._dragViewport()?.scrollTop ?? 0,
      active: false,
      cellKey,
      cellPart,
      host: event.currentTarget,
      companions: [],
      overlayMates: []
    };
    window.addEventListener("pointermove", this._onWindowSectionMove);
    window.addEventListener("pointerup", this._onWindowSectionUp, true);
    window.addEventListener("pointercancel", this._onWindowSectionUp, true);
  }
  startSectionResize(section, event, handle = "se") {
    if (!this.clickable() || event.button !== 0 || this._sectionLocked(section))
      return;
    event.preventDefault();
    event.stopPropagation();
    const frame = this.displayFrame(section);
    if (!frame)
      return;
    this._clearSectionDrag();
    const scalesFont = this._resizeScalesFont(section);
    const fixed = this._locksFrameHeight(section) || section.type === "image";
    const vertical = /[ns]/.test(handle);
    const slice = vertical && this._splitsAcrossSheets(section) ? this._primarySlice(section.id) : null;
    let width = frame.width;
    let height = slice?.height || frame.height;
    const host = event.currentTarget?.closest("[data-report-section]");
    const scales = this._scaleFactors;
    if (!width || !height) {
      width ||= host ? host.offsetWidth * scales.x : 48;
      height ||= host ? host.offsetHeight * scales.y : 48;
    }
    const boxWidth = scalesFont && host?.offsetWidth ? host.offsetWidth * scales.x : width || 48;
    const boxHeight = scalesFont && host?.offsetHeight ? host.offsetHeight * scales.y : height || 48;
    this._sectionResize = {
      id: section.id,
      pointerId: event.pointerId,
      handle,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startFrame: __spreadValues(__spreadProps(__spreadValues({}, frame), {
        width: width || 48,
        height: height || 48
      }), slice ? { y: slice.y, page: slice.page } : {}),
      keepRatio: this.isShapeSection(section) && this.shapeKeepRatio(section),
      rotation: this.sectionRotation(section),
      minSize: scalesFont ? 4 : fixed ? 12 : 40,
      tracksMinHeight: !fixed,
      sizedSlice: Boolean(slice),
      scalesFont,
      startFont: scalesFont ? this.roleFontSize(section, "title") : 16,
      startBoxWidth: boxWidth,
      startBoxHeight: boxHeight,
      textAlign: scalesFont ? this.roleTextAlign(section, "title") : "left"
    };
    this._setSheetDragging(true);
    document.body.style.userSelect = "none";
    document.body.style.cursor = resizeCursor(handle);
    window.addEventListener("pointermove", this._onWindowSectionResizeMove);
    window.addEventListener("pointerup", this._onWindowSectionResizeUp, true);
    window.addEventListener("pointercancel", this._onWindowSectionResizeUp, true);
  }
  startSectionRotate(section, event) {
    if (!this.clickable() || event.button !== 0 || this._sectionLocked(section))
      return;
    event.preventDefault();
    event.stopPropagation();
    const box = event.currentTarget.closest("[data-report-section]");
    if (!box)
      return;
    const rect = box.getBoundingClientRect();
    this._clearSectionDrag();
    this._sectionRotate = {
      id: section.id,
      pointerId: event.pointerId,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
      startAngle: Math.atan2(event.clientY - (rect.top + rect.height / 2), event.clientX - (rect.left + rect.width / 2)),
      startRotation: this.sectionRotation(section)
    };
    this._setSheetDragging(true);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "grabbing";
    window.addEventListener("pointermove", this._onWindowSectionRotateMove);
    window.addEventListener("pointerup", this._onWindowSectionRotateUp, true);
    window.addEventListener("pointercancel", this._onWindowSectionRotateUp, true);
  }
  _applySectionResize(clientX, clientY) {
    const resize = this._sectionResize;
    if (!resize)
      return;
    const scales = this._pointerScaleFactors;
    const start = resize.startFrame;
    const startW = resize.scalesFont ? resize.startBoxWidth || start.width || 48 : start.width || 48;
    const startH = resize.scalesFont ? resize.startBoxHeight || start.height || 48 : start.height || 48;
    const rad = -resize.rotation * Math.PI / 180;
    const dx = (clientX - resize.startClientX) * scales.x;
    const dy = (clientY - resize.startClientY) * scales.y;
    const localX = dx * Math.cos(rad) - dy * Math.sin(rad);
    const localY = dx * Math.sin(rad) + dy * Math.cos(rad);
    let width = startW;
    let height = startH;
    let x = start.x;
    let y = start.y;
    if (resize.handle.includes("e"))
      width = startW + localX;
    if (resize.handle.includes("w")) {
      width = startW - localX;
      x = start.x + localX;
    }
    if (resize.handle.includes("s"))
      height = startH + localY;
    if (resize.handle.includes("n")) {
      height = startH - localY;
      y = start.y + localY;
    }
    if (resize.keepRatio) {
      const ratio = startW / Math.max(1, startH);
      const fromWidth = Math.abs(width - startW) >= Math.abs(height - startH);
      if (fromWidth)
        height = width / ratio;
      else
        width = height * ratio;
      if (resize.handle.includes("w"))
        x = start.x + startW - width;
      if (resize.handle.includes("n"))
        y = start.y + startH - height;
    }
    width = Math.max(resize.minSize, width);
    height = Math.max(resize.minSize, height);
    if (resize.scalesFont) {
      this._applyFontResize(resize, width, height);
      return;
    }
    const prev = this.liveFrames()[resize.id];
    if (prev && prev.x === x && prev.y === y && prev.width === width && prev.height === height)
      return;
    this.liveFrames.update((current) => __spreadProps(__spreadValues({}, current), {
      [resize.id]: __spreadValues(__spreadProps(__spreadValues({}, start), {
        x,
        y,
        width,
        height
      }), resize.tracksMinHeight && /[ns]/.test(resize.handle) ? { minHeight: Math.round(height) } : {})
    }));
  }
  /** Pulling a title or text handle grows or shrinks the letters. */
  _applyFontResize(resize, width, height) {
    const startW = resize.startBoxWidth || 48;
    const startH = resize.startBoxHeight || 48;
    const sx = width / startW;
    const sy = height / startH;
    let scale = (sx + sy) / 2;
    if (!Number.isFinite(scale) || scale <= 0)
      scale = 1;
    const startFont = resize.startFont || 16;
    scale = Math.min(72 / startFont, Math.max(8 / startFont, scale));
    let x = resize.startFrame.x;
    const y = resize.startFrame.y;
    if (!resize.rotation) {
      const growW = startW * (scale - 1);
      if (resize.textAlign === "center")
        x += growW / 2;
      else if (resize.textAlign === "right")
        x += growW;
    }
    const prevScale = this.liveFontScales()[resize.id];
    const prev = this.liveFrames()[resize.id];
    if (prevScale === scale && prev && prev.x === x && prev.y === y)
      return;
    this.liveFontScales.update((current) => __spreadProps(__spreadValues({}, current), { [resize.id]: scale }));
    this.liveFrames.update((current) => __spreadProps(__spreadValues({}, current), {
      [resize.id]: __spreadProps(__spreadValues({}, resize.startFrame), { x, y })
    }));
  }
  _commitFontResize(resize, moved, frame) {
    const scale = this.liveFontScales()[resize.id] ?? 1;
    const fontSize = Math.round(Math.min(72, Math.max(8, (resize.startFont || 16) * scale)));
    this.liveFontScales.update((current) => {
      if (!(resize.id in current))
        return current;
      const next2 = __spreadValues({}, current);
      delete next2[resize.id];
      return next2;
    });
    if (!moved)
      return;
    this.sectionFontSizeChange.emit({ id: resize.id, fontSize });
    if (!frame || frame.x === resize.startFrame.x && frame.y === resize.startFrame.y)
      return;
    const next = __spreadProps(__spreadValues({}, resize.startFrame), { x: frame.x, y: frame.y });
    delete next.minHeight;
    this.sectionFrameChange.emit({ id: resize.id, frame: next });
  }
  _applySectionRotate(clientX, clientY) {
    const rotate = this._sectionRotate;
    if (!rotate)
      return;
    const angle = Math.atan2(clientY - rotate.centerY, clientX - rotate.centerX);
    const degrees = rotate.startRotation + (angle - rotate.startAngle) * 180 / Math.PI;
    const next = Math.round((degrees % 360 + 360) % 360);
    const value = next > 180 ? next - 360 : next;
    if (this.liveRotations()[rotate.id] === value)
      return;
    this.liveRotations.update((current) => __spreadProps(__spreadValues({}, current), { [rotate.id]: value }));
  }
  onSectionPointerMove(event) {
    const drag = this._sectionDrag;
    if (!drag || event.pointerId !== drag.pointerId)
      return;
    if (!drag.active) {
      if (Math.hypot(event.clientX - drag.startClientX, event.clientY - drag.startClientY) < 8) {
        return;
      }
      const start = this._allSectionsHaveFrames() ? this.liveFrames()[drag.id] ?? this.template().sections?.find((section) => section.id === drag.id)?.frame ?? null : this._pinFlowLayout(drag.id);
      if (!start) {
        this._clearSectionDrag();
        return;
      }
      drag.startFrame = start;
      drag.scrollTopAtStart = this._dragViewport()?.scrollTop ?? drag.scrollTopAtStart;
      drag.active = true;
      this._sectionDragMoved = true;
      event.preventDefault();
      try {
        drag.host?.setPointerCapture(event.pointerId);
      } catch {
      }
      if (this.editingText())
        this.commitInlineEdit();
      const dragged = this._sectionById(drag.id);
      const visual = dragged && this._primarySlice(drag.id) ? this._visualFrame(dragged) : null;
      if (visual)
        drag.startFrame = visual;
      drag.companions = this._dragCompanions(drag.id).map((mate) => {
        const section = this._sectionById(mate.id);
        const mateVisual = section && this._primarySlice(mate.id) ? this._visualFrame(section) : null;
        return mateVisual ? __spreadProps(__spreadValues({}, mate), { startFrame: mateVisual }) : mate;
      });
      drag.overlayMates = this.selectedSectionIds().includes(drag.id) ? this._groupOverlayMates() : [];
      this.draggingSectionId.set(drag.id);
      this._groupDragIds.set([drag.id, ...drag.companions.map((mate) => mate.id)]);
      this._setSheetDragging(true);
      document.body.style.userSelect = "none";
      document.body.style.cursor = "grabbing";
    }
    event.preventDefault();
    this._pendingDragPoint = { x: event.clientX, y: event.clientY };
    this._scheduleSectionDragPaint();
  }
  _scheduleSectionDragPaint() {
    if (this._sectionDragRaf !== null)
      return;
    this._sectionDragRaf = requestAnimationFrame(() => {
      this._sectionDragRaf = null;
      const drag = this._sectionDrag;
      const point = this._pendingDragPoint;
      if (!drag?.active || !point)
        return;
      this._applySectionDrag(drag, point.x, point.y);
    });
  }
  _flushSectionDragRaf() {
    if (this._sectionDragRaf === null)
      return;
    cancelAnimationFrame(this._sectionDragRaf);
    this._sectionDragRaf = null;
  }
  _flushSectionResizeRaf() {
    if (this._resizeRaf === null)
      return;
    cancelAnimationFrame(this._resizeRaf);
    this._resizeRaf = null;
  }
  _flushSectionRotateRaf() {
    if (this._rotateRaf === null)
      return;
    cancelAnimationFrame(this._rotateRaf);
    this._rotateRaf = null;
  }
  onSectionPointerUp(event) {
    const drag = this._sectionDrag;
    if (!drag || event.pointerId !== drag.pointerId)
      return;
    const wasActive = drag.active;
    if (wasActive) {
      this._pendingDragPoint = { x: event.clientX, y: event.clientY };
      this._flushSectionDragRaf();
      this._applySectionDrag(drag, event.clientX, event.clientY);
    }
    const live = this.liveFrames();
    const changedIds = /* @__PURE__ */ new Set([
      drag.id,
      ...drag.companions.map((mate) => mate.id),
      ...this._pinnedIdsThisDrag
    ]);
    const updates = [...changedIds].map((id) => {
      const frame = live[id];
      return frame ? { id, frame: this._authoredFrameFromVisual(id, frame) } : null;
    }).filter((item) => Boolean(item));
    this._stopSectionDragListeners();
    this._sectionDrag = null;
    this._pinnedIdsThisDrag.clear();
    this.draggingSectionId.set(null);
    this._groupDragIds.set([]);
    this.alignmentGuides.set([]);
    this._setSheetDragging(false);
    document.body.style.userSelect = "";
    document.body.style.cursor = "";
    if (!wasActive) {
      this.liveFrames.set({});
      const section = this.template().sections?.find((item) => item.id === drag.id);
      if (section && drag.cellKey) {
        this._keepCellSelection = true;
        this.cellSelect.emit({ section, key: drag.cellKey, part: drag.cellPart });
        queueMicrotask(() => {
          this._keepCellSelection = false;
        });
      }
      return;
    }
    this.sectionFramesChange.emit(updates);
    this.liveFrames.set({});
  }
  isSectionDropBefore(_section) {
    return false;
  }
  isSectionDropAfter(_section) {
    return false;
  }
  hasFreeLayout() {
    return this.freeLayout();
  }
  visiblePages() {
    const pages = this._flowPages() ?? this.pages();
    if (!this.thumbnailMode())
      return pages;
    return pages.length ? [pages[0]] : [[]];
  }
  _flowPages() {
    const flow = this._sheetFlow();
    if (!flow?.length)
      return null;
    const authored = this.pages();
    const maxFlow = flow.reduce((max, slice) => Math.max(max, slice.page), 0);
    const count = Math.max(authored.length, maxFlow + 1, 1);
    const byId = new Map((this.template().sections ?? []).map((section) => [section.id, section]));
    const placed = new Set(flow.map((slice) => slice.sectionId));
    const pages = Array.from({ length: count }, () => []);
    const ordered = [...flow].sort((left, right) => left.page - right.page || left.y - right.y);
    for (const slice of ordered) {
      const section = byId.get(slice.sectionId);
      if (section)
        pages[slice.page].push(section);
    }
    authored.forEach((page, index) => {
      if (index >= count)
        return;
      for (const section of page) {
        if (!placed.has(section.id))
          pages[index].push(section);
      }
    });
    return pages;
  }
  _pagesFromFrames(sections) {
    let pageCount = 1;
    for (const section of sections) {
      pageCount = Math.max(pageCount, (this.displayFrame(section)?.page ?? 0) + 1);
    }
    const newPages = Array.from({ length: pageCount }, () => []);
    for (const section of sections) {
      const page = Math.min(Math.max(0, this.displayFrame(section)?.page ?? 0), pageCount - 1);
      newPages[page].push(section);
    }
    return newPages.length ? newPages : [[]];
  }
  isPageAnchor(section) {
    return isReportPageAnchor(section);
  }
  emitAddPage(event) {
    event.stopPropagation();
    this.addPage.emit();
  }
  emitRemovePage(event) {
    event.stopPropagation();
    this.removePage.emit();
  }
  pageHasBlocks(pageSections) {
    return pageSections.some((section) => !this.isPageAnchor(section));
  }
  canRemoveLastPage() {
    const pages = this.visiblePages();
    if (pages.length < 2)
      return false;
    const lastIndex = pages.length - 1;
    if (this.pageHasBlocks(pages[lastIndex] ?? []))
      return false;
    return !this.sheetImages().some((image) => (image.page ?? 0) === lastIndex);
  }
  pageHost(pageIndex) {
    return this._reportPages?.toArray()[pageIndex]?.nativeElement ?? null;
  }
  /** Returns the next non-overlapping (0-based page, y) slot below existing blocks on the sheet. */
  nextAvailableBlockSlot(blockHeight = 420, gap = 24) {
    const inset = PAGE_INSET_PX;
    const limit = Math.max(inset + 120, this.contentBottomLimitPx());
    const sections = (this.template().sections ?? []).filter((section) => !isReportPageAnchor(section));
    if (!sections.length)
      return { page: 0, y: inset };
    const flowBySection = /* @__PURE__ */ new Map();
    for (const slice of this._sheetFlow() ?? []) {
      const bucket = flowBySection.get(slice.sectionId) ?? [];
      bucket.push(slice);
      flowBySection.set(slice.sectionId, bucket);
    }
    let maxPage = 0;
    let maxBottomOnMaxPage = inset - gap;
    for (const section of sections) {
      const slices = flowBySection.get(section.id);
      if (slices?.length) {
        for (const slice of slices) {
          const bottom2 = slice.y + slice.height;
          if (slice.page > maxPage) {
            maxPage = slice.page;
            maxBottomOnMaxPage = bottom2;
          } else if (slice.page === maxPage && bottom2 > maxBottomOnMaxPage) {
            maxBottomOnMaxPage = bottom2;
          }
        }
        continue;
      }
      const frame = this.displayFrame(section);
      if (!frame)
        continue;
      const page = Math.max(0, frame.page ?? 0);
      const y = Number(frame.y) || 0;
      const h = Math.max(24, Number(frame.height) || Number(frame.minHeight) || 24);
      const bottom = y + h;
      if (page > maxPage) {
        maxPage = page;
        maxBottomOnMaxPage = bottom;
      } else if (page === maxPage && bottom > maxBottomOnMaxPage) {
        maxBottomOnMaxPage = bottom;
      }
    }
    const candidateY = Math.round(maxBottomOnMaxPage + gap);
    if (candidateY + Math.min(blockHeight, 220) <= limit) {
      return { page: maxPage, y: Math.max(inset, candidateY) };
    }
    return { page: maxPage + 1, y: inset };
  }
  /** Lowest 0-based rendered page containing `sectionId` (handles multi-page endpoints, #1202). */
  firstPageForSection(sectionId) {
    if (!sectionId)
      return 0;
    const pages = this.visiblePages();
    for (let pageIndex = 0; pageIndex < pages.length; pageIndex += 1) {
      if (pages[pageIndex]?.some((section2) => section2.id === sectionId))
        return pageIndex;
    }
    const slice = this._primarySlice(sectionId);
    if (slice)
      return Math.max(0, slice.page);
    const section = this._sectionById(sectionId);
    return Math.max(0, (section ? this.displayFrame(section)?.page : 0) ?? 0);
  }
  /** First rendered DOM host for `sectionId`, optionally pinned to a specific 0-based page (#1202). */
  sectionHost(sectionId, pageIndex) {
    if (!sectionId)
      return null;
    const selector = `[data-report-section][data-section-id="${CSS.escape(sectionId)}"]`;
    if (pageIndex != null) {
      const found = this.pageHost(pageIndex)?.querySelector(selector);
      if (found instanceof HTMLElement)
        return found;
    }
    for (const page of this._reportPages?.toArray() ?? []) {
      const found = page.nativeElement.querySelector(selector);
      if (found instanceof HTMLElement)
        return found;
    }
    return null;
  }
  /** Screen box of the selected block, its title, or one cell inside it. */
  anchorRect(sectionId, cellKey, part) {
    const root = this._host.nativeElement;
    if (!sectionId)
      return null;
    const section = root.querySelector(`[data-section-id="${CSS.escape(sectionId)}"]`);
    if (!(section instanceof HTMLElement))
      return null;
    if (!cellKey && part === "title") {
      const title = section.querySelector('[data-sheet-role="title"]');
      if (title instanceof HTMLElement)
        return title.getBoundingClientRect();
    }
    if (!cellKey && (part === "label" || part === "value")) {
      const piece = section.querySelector(`[data-field-part="${part}"]`);
      if (piece instanceof HTMLElement)
        return piece.getBoundingClientRect();
    }
    if (cellKey) {
      const cell = section.querySelector(`[data-cell-key="${CSS.escape(cellKey)}"]`);
      if (part === "label" || part === "value") {
        const piece = cell?.querySelector(`[data-cell-part="${part}"]`);
        if (piece instanceof HTMLElement)
          return piece.getBoundingClientRect();
      }
      if (cell instanceof HTMLElement)
        return cell.getBoundingClientRect();
    }
    return section.getBoundingClientRect();
  }
  overlayAnchorRect(id) {
    if (!id)
      return null;
    const root = this._host.nativeElement;
    const box = root.querySelector(`[data-overlay-id="${CSS.escape(id)}"]`);
    return box instanceof HTMLElement ? box.getBoundingClientRect() : null;
  }
  isSectionChosen(section) {
    if (!this.clickable())
      return false;
    if (this.selectedSectionId() === section.id)
      return true;
    return this.selectedSectionIds().includes(section.id);
  }
  isFieldPartSelected(section, part) {
    return this.clickable() && section.type === "field" && this.selectedSectionId() === section.id && !this.selectedCellKey() && this.selectedCellPart() === part;
  }
  isTitleSelected(section) {
    return this.clickable() && this.selectedSectionId() === section.id && !this.selectedCellKey() && this.selectedCellPart() === "title";
  }
  onTitleContextMenu(section, event) {
    if (this.customContextMenu() || section.type === "header") {
      this.onSectionContextMenu(section, event);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (!this.clickable())
      return;
    this.cellSelect.emit({ section, key: null, part: "title" });
    this.sectionClick()?.(section);
  }
  _usesPinnedFrames() {
    return (this.template().sections ?? []).some((section) => Boolean(section.frame));
  }
  _allSectionsHaveFrames() {
    const sections = this.template().sections ?? [];
    return sections.length > 0 && sections.every((section) => Boolean(this.displayFrame(section)));
  }
  displayFrame(section) {
    return this.liveFrames()[section.id] ?? section.frame ?? null;
  }
  /** Current editor. Older templates keep the box that was saved. */
  _usesCurrentLayout() {
    return Number(this.template()?.layoutVersion) >= 2;
  }
  paperName() {
    return resolvePageSizeName(this.pageSize() ?? this.template()?.pageSize);
  }
  paperSizeMm() {
    return reportPaperSizeMm(this.paperName(), this.orientation());
  }
  pageWidthCss() {
    return `${this.paperSizeMm().width}mm`;
  }
  pageHeightCss() {
    return `${this.paperSizeMm().height}mm`;
  }
  measureWidthCss() {
    return `${this.paperSizeMm().width}mm`;
  }
  zoomInnerTransform() {
    const zoom = this._viewZoom();
    return zoom === 1 ? "none" : `scale(${zoom})`;
  }
  zoomedStackWidthPx() {
    return this.pageWidthPx() * this._viewZoom();
  }
  zoomedStackHeightPx() {
    const pages = Math.max(1, this.visiblePages().length);
    const gap = 16;
    let total = 0;
    for (let index = 0; index < pages; index += 1) {
      total += this.designPageStretchPx(index) ?? this.pageHeightPx();
    }
    return (total + gap * Math.max(0, pages - 1)) * this._viewZoom();
  }
  _viewZoom() {
    const zoom = Number(this.viewZoom());
    return Number.isFinite(zoom) && zoom > 0 ? zoom : 1;
  }
  pageWidthPx() {
    return this.paperSizeMm().width * MM_TO_PX;
  }
  pageHeightPx() {
    return this.paperSizeMm().height * MM_TO_PX;
  }
  /**
   * The sheet stays the paper size. A long table continues on the next page
   * instead of stretching this one.
   */
  designPageStretchPx(_pageIndex) {
    return null;
  }
  /** Last usable Y before the footer / bottom margin. */
  contentBottomLimitPx() {
    const legend = this._getLegendHeight() * this._scaleFactors.y;
    return Math.max(PAGE_INSET_PX + 80, this.pageHeightPx() - PAGE_INSET_PX - legend);
  }
  /** Keep a new block on its sheet. A later block must stay reachable above an earlier one. */
  fitFrameOnSheet(frame) {
    const height = Number(frame.height) || 0;
    const y = Number(frame.y) || 0;
    const limit = this.contentBottomLimitPx();
    if (height > 0 && y + height > limit) {
      return __spreadProps(__spreadValues({}, frame), { y: Math.max(0, limit - height) });
    }
    return frame;
  }
  /**
   * Where a new content block goes: under the lowest block already on the sheet.
   * If it would collide with the footer, it starts on the next A4 page.
   */
  frameBelowContent(size) {
    const boxes = (this.template().sections ?? []).filter((section) => !isReportPageAnchor(section)).map((section) => this.displayFrame(section)).filter((frame) => Boolean(frame));
    if (!boxes.length)
      return null;
    const pageHeight = this.pageHeightPx();
    const lowest = boxes.reduce((best, frame) => {
      const bestRank = (best.page ?? 0) * pageHeight + (best.y ?? 0) + (best.height ?? 0);
      const nextRank = (frame.page ?? 0) * pageHeight + (frame.y ?? 0) + (frame.height ?? 0);
      return nextRank >= bestRank ? frame : best;
    });
    return this.fitFrameOnSheet({
      x: lowest.x ?? 24,
      y: (lowest.y ?? 0) + (lowest.height || size.height) + SECTION_GAP_PX,
      width: size.width,
      height: size.height,
      page: lowest.page ?? 0
    });
  }
  /** The drawn box stays put. Extra content stays inside it, without a scrollbar. */
  keepsDrawnFrame(section) {
    return section.type === "dataTable" || section.type === "table" || section.type === "keyValueGrid" || section.type === "card" || section.type === "repeater" || section.type === "reportBlocks" || themeBlockKindFromType(section.type) != null;
  }
  isThemeSection(section) {
    return themeBlockKindFromType(section.type) != null;
  }
  /** Theme blocks follow the template theme. A bare block still has a palette to paint with. */
  themeId() {
    return normalizeReportThemeId(this.template()?.reportTheme) ?? "premium_dark";
  }
  themeTokens() {
    const tpl = this.template();
    return extractReportThemeConfig(tpl?.reportTheme, tpl?.themeTokens, tpl?.scoreSettings, tpl?.scoreScale).tokens;
  }
  /**
   * Resolves the rendered A4 sheet background color.
   * Themed templates paint their theme palette (`cover` on page 1 for dark themes, `page` on inner pages)
   * instead of falling back to the legacy `#ffffff` Mongoose default.
   */
  effectivePageBackground(pageIndex = 0) {
    const tpl = this.template();
    const theme = normalizeReportThemeId(tpl?.reportTheme);
    if (theme) {
      const tokens = this.themeTokens();
      if (pageIndex === 0 && theme === "premium_dark" && tokens.cover) {
        return tokens.cover;
      }
      return tokens.page || this.pageBackgroundColor() || "#ffffff";
    }
    return this.pageBackgroundColor() || "#ffffff";
  }
  effectivePageBorder(pageIndex = 0) {
    const bg = this.effectivePageBackground(pageIndex).trim().toLowerCase();
    const m = /^#([0-9a-f]{6})$/.exec(bg);
    if (m) {
      const r = parseInt(m[1].slice(0, 2), 16);
      const g = parseInt(m[1].slice(2, 4), 16);
      const b = parseInt(m[1].slice(4, 6), 16);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      if (lum < 0.35)
        return "rgba(255, 255, 255, 0.14)";
    }
    return "#e5e7eb";
  }
  themeScore() {
    const score = this.previewData()?.verificationScore;
    return score && typeof score === "object" ? score : null;
  }
  themeScoreFormat() {
    const tpl = this.template();
    const obj = tpl?.reportTheme && typeof tpl.reportTheme === "object" ? tpl.reportTheme : null;
    const scale = tpl?.scoreScale ?? obj?.scoreScale ?? tpl?.scoreSettings?.format;
    return scale === "unit" ? "unit" : "percent";
  }
  themeScoreEnabled() {
    const tpl = this.template();
    const obj = tpl?.reportTheme && typeof tpl.reportTheme === "object" ? tpl.reportTheme : null;
    if (obj?.scoreEnabled === false)
      return false;
    return tpl?.scoreSettings?.enabled !== false;
  }
  /** Lists, tables and repeaters keep the designed box on the sheet. The PDF grows them. */
  sectionFlowsInPrint(section) {
    return section.type === "dataTable" || section.type === "keyValueGrid" || section.type === "card" || section.type === "repeater" || section.type === "reportBlocks";
  }
  sectionDesignTop(section, pageIndex) {
    const slice = this._flowSlice(section.id, pageIndex);
    if (slice)
      return Math.round(slice.y);
    const y = Number(this.displayFrame(section)?.y);
    return Number.isFinite(y) ? Math.round(y) : null;
  }
  sectionDesignHeight(section, pageIndex) {
    const slice = this._flowSlice(section.id, pageIndex);
    if (slice)
      return Math.round(slice.height);
    const height = Number(this.displayFrame(section)?.height);
    return Number.isFinite(height) && height > 0 ? Math.round(height) : null;
  }
  /** The designer dragged this box. The PDF keeps that size instead of growing the table. */
  designSized(section) {
    return this._splitsAcrossSheets(section) && Number(this.displayFrame(section)?.minHeight) > 0;
  }
  /** Body rows the design sample has. The PDF keeps this box until the count changes. */
  sectionDesignRows(section, pageIndex) {
    const window2 = this.flowRowWindow(section.id, pageIndex);
    if (window2)
      return Math.max(0, window2.end - window2.start);
    const type = section.type;
    if (type !== "dataTable" && type !== "repeater" && type !== "table" && type !== "keyValueGrid" && type !== "card" && type !== "reportBlocks") {
      return null;
    }
    const root = this.designPreviewData() ?? this.previewData();
    if (type === "reportBlocks") {
      const resolved = resolveReportBlocksSection(section, root);
      if (!resolved)
        return 0;
      return resolved.blocks.reduce((sum, block) => sum + block.tables.reduce((inner, table) => inner + table.rows.length, 0), 0);
    }
    if (type === "dataTable" || type === "repeater")
      return this._recordsIn(section, root).length;
    const chunks = chunkLayoutSheetItems(collectLayoutSheetItems(section.dataPath ? valueAtDataPath(root, section.dataPath) : null, {
      hiddenKeys: section.hiddenKeys,
      keyOrder: section.keyOrder,
      keyOverrides: section.keyOverrides
    }));
    if (type === "table") {
      return chunks.reduce((sum, chunk) => sum + (chunk.kind === "fields" ? chunk.entries.length : 0), 0);
    }
    return chunks.reduce((sum, chunk) => sum + (chunk.kind === "table" ? chunk.table.rows.length : 0), 0);
  }
  _recordsIn(section, root) {
    if (!section.dataPath)
      return [];
    const value = valueAtDataPath(root, section.dataPath);
    if (Array.isArray(value))
      return value.filter((entry) => entry && typeof entry === "object");
    if (value && typeof value === "object") {
      const table = value;
      if (Array.isArray(table["rows"])) {
        return table["rows"].filter((entry) => entry && typeof entry === "object");
      }
      return [value];
    }
    return [];
  }
  sectionHostStyle(section, pageIndex) {
    const frame = this.displayFrame(section);
    if (!this.hasFreeLayout() || !frame)
      return {};
    const slice = this._flowSlice(section.id, pageIndex);
    const dragging = this.draggingSectionId() === section.id || this._groupDragIds().includes(section.id);
    const sizingThis = this._sectionResize?.id === section.id && /[ns]/.test(this._sectionResize.handle);
    const useSlice = Boolean(slice && (slice.continuation || !dragging && !sizingThis));
    const x = Number(frame.x);
    const y = useSlice && slice ? slice.y : Number(frame.y);
    const drawnHeight = useSlice && slice ? slice.height : Number(frame.height);
    if (!Number.isFinite(x) || !Number.isFinite(y))
      return {};
    const scales = this._scaleFactors;
    const width = Number(frame.width) > 0 ? Number(frame.width) / scales.x : 0;
    const height = drawnHeight > 0 ? drawnHeight / scales.y : 0;
    const rotation = this.sectionRotation(section);
    const hug = this.hugsText(section);
    const moveRing = this.showsSectionMoveHand(section) && this.showsSectionOutline(section) && !slice?.continuation;
    const style = {
      position: "absolute",
      top: `${y / scales.y}px`,
      marginBottom: "0px",
      zIndex: dragging ? String(REPORT_SHEET_Z_DRAG) : String(this.layerZIndex(`sec:${section.id}`, this._sectionZIndex(section))),
      pointerEvents: slice?.continuation ? "none" : this._sectionPointer(section)
    };
    if (this.isLayerHidden(`sec:${section.id}`) && !this.isLayerPeeked(`sec:${section.id}`))
      style["visibility"] = "hidden";
    if (this.isLayerPeeked(`sec:${section.id}`))
      style["zIndex"] = String(REPORT_SHEET_Z_PEEK);
    if (this.isLayerPeeked(`sec:${section.id}`) && this.isLayerHidden(`sec:${section.id}`))
      style["opacity"] = "0.55";
    if (dragging)
      style["willChange"] = "left, top, width, height";
    if (this.sectionHasRichTable(section) && !moveRing) {
      style["overflow"] = "hidden";
      style["overflow-x"] = "hidden";
    }
    if (hug) {
      const align = this.roleTextAlign(section, "title");
      const boxW = Number(frame.width) > 0 ? Number(frame.width) : 0;
      if (!rotation && align === "center" && boxW) {
        style["left"] = `${(x + boxW / 2) / scales.x}px`;
        style["transform"] = "translateX(-50%)";
      } else if (!rotation && align === "right" && boxW) {
        style["left"] = `${(x + boxW) / scales.x}px`;
        style["transform"] = "translateX(-100%)";
      } else {
        style["left"] = `${x / scales.x}px`;
        if (rotation) {
          style["transform"] = `rotate(${rotation}deg)`;
          style["transform-origin"] = "center center";
        }
      }
      style["width"] = "max-content";
      style["height"] = "auto";
      style["max-width"] = `${this.textHugMaxCss(section)}px`;
      style["overflow"] = "visible";
      return style;
    }
    style["left"] = `${x / scales.x}px`;
    style["width"] = width ? `${width}px` : "100%";
    const clipToFrame = section.type === "image";
    const flowClip = this.sectionFlowsInPrint(section) && !moveRing;
    if (this.textWrapsInBox(section)) {
      style["height"] = "auto";
      const extra = Number(frame.minHeight) || 0;
      const vertical = this._sectionResize?.id === section.id && /[ns]/.test(this._sectionResize.handle);
      if (vertical && height)
        style["min-height"] = `${height}px`;
      else if (extra > 0)
        style["min-height"] = `${extra / scales.y}px`;
      style["overflow"] = "visible";
    } else if (height) {
      if (this.keepsDrawnFrame(section)) {
        style["height"] = `${height}px`;
        style["overflow"] = "visible";
        style["overflow-x"] = "visible";
      } else if (flowClip || clipToFrame || section.type === "shape") {
        style["height"] = `${height}px`;
        style["overflow"] = flowClip || clipToFrame && !moveRing ? "hidden" : "visible";
      } else {
        style["min-height"] = `${height}px`;
        style["overflow"] = "visible";
      }
    } else {
      style["overflow"] = clipToFrame && !moveRing ? "hidden" : "visible";
    }
    if (rotation && this._rotatesHost(section)) {
      style["transform"] = `rotate(${rotation}deg)`;
      style["transform-origin"] = "center center";
    }
    return style;
  }
  _sectionZIndex(section) {
    const stored = Number(section.style?.zIndex);
    if (Number.isFinite(stored) && stored > 0)
      return clampReportSheetZ(Math.round(stored));
    return 40;
  }
  /** A thin line turns its whole box, so the grab area and handles follow the stroke. */
  _rotatesHost(section) {
    return section.type !== "shape" || this.shapeKind(section) === "line";
  }
  sectionRotation(section) {
    const live = this.liveRotations()[section.id];
    if (Number.isFinite(live))
      return live;
    const stored = Number(section.style?.rotation);
    return Number.isFinite(stored) ? stored : 0;
  }
  isShapeSection(section) {
    return section.type === "shape";
  }
  isTextBlock(section) {
    return section.type === "header" || section.type === "text";
  }
  /** Title or free text box the designer sized by hand. It no longer shrinks to the words. */
  textWrapsInBox(section) {
    const frame = this.displayFrame(section) ?? section.frame;
    return Boolean(frame?.fixedBox);
  }
  /** Title and free text keep a box the size of the words. */
  hugsText(section) {
    if (this.sectionHasRichTable(section))
      return false;
    if (this.textWrapsInBox(section))
      return false;
    return section.type === "header" || section.type === "text";
  }
  _resizeScalesFont(section) {
    return this.isTextBlock(section) && !this.sectionHasRichTable(section) && !this.textWrapsInBox(section);
  }
  /** Widest the words may grow before they wrap, in layout pixels. */
  textHugMaxCss(section) {
    const scale = this._scaleFactors.x || 1;
    const page = this.pageWidthPx() / scale;
    const inset = PAGE_INSET_PX / scale;
    const frame = this.displayFrame(section);
    const x = (Number(frame?.x) || 0) / scale;
    const w = (Number(frame?.width) || 0) / scale;
    const align = this.roleTextAlign(section, "title");
    let room = page - inset * 2;
    if (align === "center") {
      const center = x + w / 2;
      room = 2 * Math.min(Math.max(0, center - inset), Math.max(0, page - inset - center));
    } else if (align === "right") {
      room = x + w - inset;
    } else {
      room = page - inset - x;
    }
    return Math.max(32, Math.floor(room));
  }
  _applySectionDrag(drag, clientX, clientY) {
    const scales = this._pointerScaleFactors;
    const width = drag.startFrame.width || 240;
    const height = drag.startFrame.height || 80;
    const fromPage = drag.startFrame.page ?? 0;
    let toPage = this._pageForDrag(clientX, clientY, fromPage);
    const creating = toPage > fromPage && toPage >= (this._reportPages?.length ?? 0);
    const scrollDelta = (this._dragViewport()?.scrollTop ?? drag.scrollTopAtStart) - drag.scrollTopAtStart;
    let x = drag.startFrame.x + (clientX - drag.startClientX) * scales.x;
    let y = creating ? PAGE_INSET_PX : drag.startFrame.y + (clientY - drag.startClientY + scrollDelta) * scales.y;
    const fromInner = this._pageInner(fromPage);
    const toInner = this._pageInner(toPage);
    if (!creating && fromInner && toInner && fromInner !== toInner) {
      const fromOrigin = this._innerOrigin(fromInner);
      const toOrigin = this._innerOrigin(toInner);
      x += (fromOrigin.left - toOrigin.left) * scales.x;
      y += (fromOrigin.top - toOrigin.top) * scales.y;
    }
    if (!creating) {
      let guard = 0;
      while (y < -24 && toPage > 0 && guard < 6) {
        const previous = this._pageInner(toPage - 1);
        if (!previous)
          break;
        y += this.pageHeightPx();
        toPage -= 1;
        guard += 1;
      }
    }
    if (!creating) {
      const keep = 48;
      const pageW = this.pageWidthPx();
      const pageH = this.pageHeightPx();
      const clamp2 = (nextX, nextY) => ({
        x: Math.min(Math.max(0, nextX), Math.max(0, pageW - Math.min(width, keep))),
        y: Math.min(Math.max(0, nextY), Math.max(0, pageH - Math.min(height, keep)))
      });
      const bounded = clamp2(x, y);
      const snapped = this._alignDragBox(drag.id, toPage, bounded.x, bounded.y, width, height);
      const placed = clamp2(snapped.x, snapped.y);
      x = placed.x;
      y = placed.y;
    } else if (this.alignmentGuides().length) {
      this.alignmentGuides.set([]);
    }
    this._scrollDragViewport(clientX, clientY);
    const next = __spreadProps(__spreadValues({}, drag.startFrame), {
      page: toPage,
      x,
      y,
      width,
      height
    });
    const dx = x - (drag.startFrame.x ?? 0);
    const dy = y - (drag.startFrame.y ?? 0);
    const dPage = toPage - (drag.startFrame.page ?? 0);
    const group = { [drag.id]: next };
    for (const mate of drag.companions ?? []) {
      const start = mate.startFrame;
      const mateWidth = start.width || 48;
      const mateHeight = start.height || 48;
      const keep = 48;
      const pageW = this.pageWidthPx();
      const pageH = this.pageHeightPx();
      group[mate.id] = __spreadProps(__spreadValues({}, start), {
        page: Math.max(0, (start.page ?? 0) + dPage),
        x: Math.min(Math.max(0, (start.x ?? 0) + dx), Math.max(0, pageW - Math.min(mateWidth, keep))),
        y: Math.min(Math.max(0, (start.y ?? 0) + dy), Math.max(0, pageH - Math.min(mateHeight, keep)))
      });
    }
    const prev = this.liveFrames()[drag.id];
    const same = prev && prev.page === next.page && prev.x === next.x && prev.y === next.y && prev.width === next.width && prev.height === next.height;
    if (!same) {
      this.liveFrames.update((current) => __spreadValues(__spreadValues({}, current), group));
    }
    this._moveOverlayMates(drag.overlayMates, dx, dy, dPage);
    if (toPage !== fromPage) {
      this._setPagesIfDifferent(this._pagesFromFrames(this.template().sections || []));
      drag.startFrame = next;
      for (const mate of drag.companions ?? []) {
        const placed = group[mate.id];
        if (placed)
          mate.startFrame = __spreadValues({}, placed);
      }
      for (const mate of drag.overlayMates ?? []) {
        const clamped = this._clampOverlay(mate.x + dx, mate.y + dy, mate.width, mate.height);
        mate.x = clamped.x;
        mate.y = clamped.y;
        if (mate.id === "signature" || mate.id.startsWith("img:"))
          mate.page = Math.max(0, mate.page + dPage);
      }
      drag.startClientX = clientX;
      drag.startClientY = clientY;
      drag.scrollTopAtStart = this._dragViewport()?.scrollTop ?? drag.scrollTopAtStart;
    }
  }
  /** Blocks already chosen, other than the one under the pointer, so a drag keeps them together. */
  _dragCompanions(dragId) {
    const ids = this.selectedSectionIds();
    if (ids.length < 2 || !ids.includes(dragId))
      return [];
    const sections = this.template().sections ?? [];
    const mates = [];
    for (const id of ids) {
      if (id === dragId || this.isLayerLocked(`sec:${id}`))
        continue;
      const section = sections.find((item) => item.id === id);
      const frame = section ? this.displayFrame(section) : null;
      if (!frame)
        continue;
      mates.push({ id, startFrame: __spreadValues({}, frame) });
    }
    return mates;
  }
  _selectedSectionStarts() {
    const sections = this.template().sections ?? [];
    const mates = [];
    for (const id of this.selectedSectionIds()) {
      if (this.isLayerLocked(`sec:${id}`))
        continue;
      const section = sections.find((item) => item.id === id);
      const frame = section ? this.displayFrame(section) : null;
      if (!frame)
        continue;
      mates.push({ id, startFrame: __spreadValues({}, frame) });
    }
    return mates;
  }
  _groupOverlayMates(except) {
    const ids = new Set(this.selectedOverlayIds());
    const primary = this.selectedOverlay();
    if (primary)
      ids.add(primary);
    if (except)
      ids.delete(except);
    const mates = [];
    for (const id of ids) {
      if (id.startsWith("hdr:") || this.isLayerLocked(id))
        continue;
      const origin = this._overlayOrigin(id);
      if (origin)
        mates.push(origin);
    }
    return mates;
  }
  _overlayOrigin(id) {
    if (id === "logo") {
      return { id, x: this.logoX(), y: this.logoY(), page: 0, width: this.logoWidth(), height: this.logoHeight() };
    }
    if (id === "watermark") {
      return {
        id,
        x: this.watermarkX(),
        y: this.watermarkY(),
        page: 0,
        width: this.watermarkWidth(),
        height: this.watermarkHeight()
      };
    }
    if (id === "signature") {
      return {
        id,
        x: this.signatureX(),
        y: this.signatureY(),
        page: this.signaturePage() || 0,
        width: this.signatureWidth(),
        height: this.signatureHeight()
      };
    }
    const image = this._sheetImage(this._sheetImageId(id));
    if (!image)
      return null;
    return { id, x: image.x, y: image.y, page: image.page ?? 0, width: image.width, height: image.height };
  }
  _shiftGroupSections(dx, dy, dPage) {
    const shift = this._groupShift;
    if (!shift?.sections.length || dx === 0 && dy === 0 && dPage === 0)
      return;
    const group = {};
    for (const mate of shift.sections) {
      const start = mate.startFrame;
      const width = start.width || 48;
      const height = start.height || 48;
      const clamped = this._clampOverlay((start.x ?? 0) + dx, (start.y ?? 0) + dy, width, height);
      group[mate.id] = __spreadProps(__spreadValues({}, start), {
        page: Math.max(0, (start.page ?? 0) + dPage),
        x: clamped.x,
        y: clamped.y
      });
    }
    this.liveFrames.update((current) => __spreadValues(__spreadValues({}, current), group));
  }
  _moveOverlayMates(mates, dx, dy, dPage) {
    if (!mates?.length || dx === 0 && dy === 0 && dPage === 0)
      return;
    this.groupOverlayMove.emit(mates.map((mate) => {
      const page = mate.id === "signature" || mate.id.startsWith("img:") ? Math.max(0, mate.page + dPage) : mate.page;
      const clamped = this._clampOverlay(mate.x + dx, mate.y + dy, mate.width, mate.height);
      return { id: mate.id, x: clamped.x, y: clamped.y, page };
    }));
  }
  /**
   * While a block is moving, pull it onto a nearby edge or center of another
   * element and draw that line. The magnet is a few screen pixels, so the
   * block still sits wherever it is dropped once it leaves the line.
   */
  _alignDragBox(dragId, page, x, y, width, height, ignoreOverlay) {
    const scales = this._pointerScaleFactors;
    const threshold = 6 * Math.max(scales.x, scales.y);
    const targets = this._alignmentPair(dragId, page, ignoreOverlay);
    const xTargets = targets.x;
    const yTargets = targets.y;
    const snap = (origin, size, targets2) => {
      const edges = [origin, origin + size / 2, origin + size];
      let best = threshold + 1;
      let delta = 0;
      for (const edge of edges) {
        for (const target of targets2) {
          const diff = target - edge;
          if (Math.abs(diff) < best) {
            best = Math.abs(diff);
            delta = diff;
          }
        }
      }
      return best <= threshold ? origin + delta : origin;
    };
    const nextX = snap(x, width, xTargets);
    const nextY = snap(y, height, yTargets);
    const view = this._scaleFactors;
    const guides = [];
    const collect = (origin, size, targets2, axis, scale) => {
      const edges = [origin, origin + size / 2, origin + size];
      const seen = /* @__PURE__ */ new Set();
      for (const edge of edges) {
        for (const target of targets2) {
          if (Math.abs(target - edge) > 1)
            continue;
          const key = Math.round(target);
          if (seen.has(key))
            continue;
          seen.add(key);
          guides.push({ page, axis, at: target / scale });
        }
      }
    };
    collect(nextX, width, xTargets, "x", view.x || 1);
    collect(nextY, height, yTargets, "y", view.y || 1);
    const currentGuides = this.alignmentGuides();
    const sameGuides = currentGuides.length === guides.length && currentGuides.every((guide, index) => guide.axis === guides[index].axis && guide.page === guides[index].page && guide.at === guides[index].at);
    if (!sameGuides)
      this.alignmentGuides.set(guides);
    return { x: nextX, y: nextY };
  }
  _alignmentPair(dragId, page, ignoreOverlay) {
    const key = `${dragId}:${page}:${ignoreOverlay ?? ""}`;
    if (this._alignCache?.key === key)
      return this._alignCache;
    const next = {
      key,
      x: this._alignmentTargets(dragId, page, "x", ignoreOverlay),
      y: this._alignmentTargets(dragId, page, "y", ignoreOverlay)
    };
    this._alignCache = next;
    return next;
  }
  /** Edges and centers of the other blocks on this sheet, plus the sheet center. */
  _alignmentTargets(dragId, page, axis, ignoreOverlay) {
    const targets = [];
    const pushBox = (left, top, width, height) => {
      if (axis === "x") {
        targets.push(left, left + width / 2, left + width);
      } else {
        targets.push(top, top + height / 2, top + height);
      }
    };
    for (const section of this.template().sections ?? []) {
      if (section.id === dragId || isReportPageAnchor(section))
        continue;
      const frame = this.liveFrames()[section.id] ?? section.frame;
      if (!frame || (frame.page ?? 0) !== page)
        continue;
      const boxWidth = Number(frame.width) || 0;
      const boxHeight = Number(frame.height) || 0;
      if (boxWidth <= 0 && boxHeight <= 0)
        continue;
      pushBox(Number(frame.x) || 0, Number(frame.y) || 0, boxWidth, boxHeight);
    }
    if (ignoreOverlay !== "logo" && page === 0 && this.logoEnabled() && this.logoUrl()) {
      pushBox(this.logoX(), this.logoY(), this.logoWidth(), this.logoHeight());
    }
    if (ignoreOverlay !== "signature" && page === (this.signaturePage() || 0) && this.signatureEnabled() && this.signatureImage()) {
      pushBox(this.signatureX(), this.signatureY(), this.signatureWidth(), this.signatureHeight());
    }
    if (ignoreOverlay !== "watermark" && this.watermarkEnabled()) {
      pushBox(this.watermarkX(), this.watermarkY(), this.watermarkWidth(), this.watermarkHeight());
    }
    for (const image of this.sheetImages()) {
      if (ignoreOverlay === this.sheetOverlayId(image.id))
        continue;
      if ((image.page ?? 0) !== page)
        continue;
      pushBox(image.x, image.y, image.width, image.height);
    }
    targets.push(axis === "x" ? this.pageWidthPx() / 2 : this.pageHeightPx() / 2);
    return targets;
  }
  _innerOrigin(inner) {
    const host = inner.getBoundingClientRect();
    const style = getComputedStyle(inner);
    return {
      left: host.left + (parseFloat(style.borderLeftWidth) || 0),
      top: host.top + (parseFloat(style.borderTopWidth) || 0)
    };
  }
  _pageInner(pageIndex) {
    if (this._sheetDragging && this._pageInnerCache.has(pageIndex)) {
      return this._pageInnerCache.get(pageIndex) ?? null;
    }
    const pages = this._reportPages?.toArray() ?? [];
    const ref = pages[pageIndex] ?? pages[0];
    const inner = ref?.nativeElement.querySelector("[data-report-page-inner]") ?? null;
    if (this._sheetDragging)
      this._pageInnerCache.set(pageIndex, inner);
    return inner;
  }
  _pageRects() {
    const pages = this._reportPages?.toArray() ?? [];
    if (!this._sheetDragging) {
      return pages.map((page) => page.nativeElement.getBoundingClientRect());
    }
    const scrollTop = this._dragViewport()?.scrollTop ?? 0;
    if (this._pageRectCache && this._pageRectCache.scrollTop === scrollTop && this._pageRectCache.rects.length === pages.length) {
      return this._pageRectCache.rects;
    }
    const rects = pages.map((page) => page.nativeElement.getBoundingClientRect());
    this._pageRectCache = { scrollTop, rects };
    return rects;
  }
  /** Paper under the pointer; stays on the current sheet until the cursor actually enters another. */
  _pageIndexAtPoint(clientX, clientY, fallback) {
    const hit = this._sheetIndexAtPoint(clientX, clientY);
    return hit == null ? fallback : hit;
  }
  /**
   * Sheet the pointer is on, or one past the last sheet when it has gone below
   * the page. That extra index is what opens the next A4 page. The gap above a
   * sheet counts as the sheet above, so the block does not stick at the top edge.
   */
  _pageForDrag(clientX, clientY, fallback) {
    const rects = this._pageRects();
    const hit = this._sheetIndexAtPoint(clientX, clientY);
    if (hit != null)
      return hit;
    if (!rects.length)
      return fallback;
    const last = rects[rects.length - 1];
    if (clientY > last.bottom && clientX >= last.left - 24 && clientX <= last.right + 24) {
      return rects.length;
    }
    for (let index = 0; index < rects.length; index++) {
      const rect = rects[index];
      const horizontallyNear = clientX >= rect.left - 24 && clientX <= rect.right + 24;
      if (!horizontallyNear || clientY >= rect.top)
        continue;
      const previousBottom = index === 0 ? Number.NEGATIVE_INFINITY : rects[index - 1].bottom;
      if (clientY >= previousBottom)
        return index === 0 ? 0 : index - 1;
    }
    return fallback;
  }
  /** Scrollable sheet list. The visita layout marks it; other editors use the nearest scroller. */
  _dragViewport() {
    const page = this._reportPages?.first?.nativeElement;
    if (!page)
      return null;
    const marked = page.closest("[data-document-viewport]");
    if (marked)
      return marked;
    let node = page.parentElement;
    while (node) {
      const style = getComputedStyle(node);
      const scrolls = /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 4;
      if (scrolls)
        return node;
      node = node.parentElement;
    }
    return null;
  }
  /**
   * The paper is taller than the editor viewport. Holding the pointer on the
   * edge scrolls the sheet and the next frame keeps the block under the cursor.
   */
  _scrollDragViewport(clientX, clientY) {
    const host = this._dragViewport();
    const drag = this._sectionDrag;
    if (!host || !drag?.active)
      return;
    const edge = 56;
    const step = 18;
    const rect = host.getBoundingClientRect();
    let next = host.scrollTop;
    if (clientY < rect.top + edge)
      next -= step;
    else if (clientY > rect.bottom - edge)
      next += step;
    const max = Math.max(0, host.scrollHeight - host.clientHeight);
    next = Math.min(max, Math.max(0, next));
    if (next === host.scrollTop)
      return;
    host.scrollTop = next;
    this._pageRectCache = null;
    this._scheduleSectionDragPaint();
  }
  _sheetIndexAtPoint(clientX, clientY) {
    const rects = this._pageRects();
    for (let index = 0; index < rects.length; index++) {
      const rect = rects[index];
      if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
        return index;
      }
    }
    return null;
  }
  /** Drop trailing / leading empty sheets and persist 0-based page indexes. */
  _framesForEmit(updates) {
    const merged = {};
    for (const section of this.template().sections ?? []) {
      const frame = this.liveFrames()[section.id] ?? section.frame;
      if (frame)
        merged[section.id] = frame;
    }
    for (const item of updates) {
      merged[item.id] = item.frame;
    }
    return Object.entries(merged).map(([id, frame]) => ({
      id,
      frame
    }));
  }
  /**
   * Layout coordinates of a block inside its page, in the same space that
   * `position:absolute; left/top` uses (the inner padding box).
   *
   * `getBoundingClientRect()` is avoided here: when the first drag pins a
   * flow layout into free placement, viewport rects can include ancestor
   * zoom/scale and send every sibling off the visible sheet.
   */
  _sectionCssBox(el) {
    const inner = el.closest("[data-report-page-inner]");
    const pages = this._reportPages?.toArray() ?? [];
    const page = Math.max(0, pages.findIndex((ref) => ref.nativeElement.contains(el)));
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    if (!inner) {
      return { x: 0, y: 0, width, height, page };
    }
    let x = el.offsetLeft;
    let y = el.offsetTop;
    if (el.offsetParent !== inner) {
      const box = el.getBoundingClientRect();
      const host = inner.getBoundingClientRect();
      const visualScaleX = host.width / (inner.offsetWidth || host.width || 1) || 1;
      const visualScaleY = host.height / (inner.offsetHeight || host.height || 1) || 1;
      const style = getComputedStyle(inner);
      x = (box.left - host.left - (parseFloat(style.borderLeftWidth) || 0)) / visualScaleX;
      y = (box.top - host.top - (parseFloat(style.borderTopWidth) || 0)) / visualScaleY;
    }
    return { x, y, width, height, page };
  }
  _snapshotSectionFrames() {
    const scales = this._scaleFactors;
    const result = [];
    const pages = this._reportPages?.toArray() ?? [];
    pages.forEach((pageRef, pageIndex) => {
      pageRef.nativeElement.querySelectorAll("[data-report-section]").forEach((node) => {
        const el = node;
        const id = el.dataset["sectionId"];
        if (!id)
          return;
        const placed = this._sectionCssBox(el);
        result.push({
          id,
          frame: {
            page: placed.page || pageIndex,
            x: placed.x * scales.x,
            y: placed.y * scales.y,
            width: placed.width * scales.x,
            height: placed.height * scales.y
          }
        });
      });
    });
    return result;
  }
  /** Shapes keep the drawn size. Lists and tables grow until every row is visible. */
  _locksFrameHeight(section) {
    return section.type === "shape" || section.type === "divider" || section.type === "spacer";
  }
  /**
   * Border-box height of the data inside the block.
   * A clipped list reports the hidden rows through the clip box, so the
   * frame can grow to the whole table instead of the short selection.
   */
  _contentBoxHeight(el) {
    const clip = el.querySelector(":scope > [data-section-clip]");
    if (clip) {
      let needed = 0;
      for (const node of Array.from(clip.children)) {
        const child = node;
        if (child.dataset?.["printHide"] != null)
          continue;
        needed = Math.max(needed, child.offsetTop + child.offsetHeight);
      }
      return el.offsetHeight + Math.max(0, needed - clip.clientHeight);
    }
    let bottom = 0;
    let found = false;
    for (const node of Array.from(el.children)) {
      const child = node;
      if (child.dataset["printHide"] != null || child.dataset["sectionHandle"] != null)
        continue;
      const position = getComputedStyle(child).position;
      if (position === "absolute" || position === "fixed")
        continue;
      found = true;
      bottom = Math.max(bottom, child.offsetTop + child.offsetHeight);
    }
    if (!found)
      return el.offsetHeight;
    const style = getComputedStyle(el);
    return bottom + (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
  }
  /**
   * After the sheet paints, store the content height so the selection ring,
   * drag box and PDF use the same size as the data on the block.
   */
  _scheduleContentFit(followUp = false) {
    if (!followUp)
      this._flowPasses = 0;
    if (this.thumbnailMode() || this._sectionDrag)
      return;
    if (!this._usesCurrentLayout()) {
      if (this._sheetFlow() !== null)
        this._sheetFlow.set(null);
      return;
    }
    if (!this.reorderable() && !this.printCapture() && !this.fullContent())
      return;
    if (this._contentFitFrameId !== null)
      cancelAnimationFrame(this._contentFitFrameId);
    const fitFrames = this.reorderable() && !this.printCapture();
    this._contentFitFrameId = requestAnimationFrame(() => {
      this._contentFitFrameId = requestAnimationFrame(() => {
        this._contentFitFrameId = null;
        if (fitFrames)
          this._fitContentBoxHeights();
        this._layoutSheetFlow();
      });
    });
  }
  _fitContentBoxHeights() {
    if (this._sectionDrag || this._sectionResize || this._cellResize)
      return;
    if (!this.hasFreeLayout() || !this.reorderable() || this.thumbnailMode())
      return;
    const scales = this._scaleFactors;
    const sections = (this.template().sections ?? []).filter((section) => !isReportPageAnchor(section));
    const byId = new Map(sections.map((section) => [section.id, section]));
    const frames = /* @__PURE__ */ new Map();
    for (const section of sections) {
      const frame = this.displayFrame(section);
      if (frame)
        frames.set(section.id, __spreadValues({}, frame));
    }
    const desired = /* @__PURE__ */ new Map();
    const pages = this._reportPages?.toArray() ?? [];
    for (const pageRef of pages) {
      pageRef.nativeElement.querySelectorAll("[data-report-section]").forEach((node) => {
        const el = node;
        const id = el.dataset["sectionId"];
        if (!id)
          return;
        const section = byId.get(id);
        if (!section || this._locksFrameHeight(section) || this.hugsText(section) || this._splitsAcrossSheets(section) || !frames.has(id)) {
          return;
        }
        const natural = this._contentBoxHeight(el);
        if (!natural)
          return;
        const chosen = Number(frames.get(id)?.minHeight) || 0;
        desired.set(id, Math.max(24, chosen, Math.ceil(natural * scales.y)));
      });
    }
    const growing = [...desired.entries()].flatMap(([id, height]) => {
      const frame = frames.get(id);
      if (!frame)
        return [];
      const current = Number(frame.height) || 0;
      if (Math.abs(height - current) <= 4)
        return [];
      return [{ id, height, current, page: frame.page ?? 0, y: frame.y ?? 0 }];
    }).sort((left, right) => left.page - right.page || left.y - right.y);
    for (const item of growing) {
      const frame = frames.get(item.id);
      if (!frame)
        continue;
      const oldBottom = (frame.y ?? 0) + item.current;
      const delta = item.height - item.current;
      frame.height = item.height;
      const growingSection = byId.get(item.id);
      if (growingSection && this.sectionHasRichTable(growingSection)) {
        const room = this.contentBottomLimitPx() - (Number(frame.y) || 0);
        if (room > 24)
          frame.height = Math.min(frame.height, room);
        continue;
      }
      if (delta <= 4)
        continue;
      const page = frame.page ?? 0;
      for (const [otherId, other] of frames) {
        if (otherId === item.id || (other.page ?? 0) !== page)
          continue;
        if ((other.y ?? 0) + 8 < oldBottom)
          continue;
        other.y = (other.y ?? 0) + delta;
      }
    }
    const updates = [];
    for (const [id, frame] of frames) {
      const section = byId.get(id);
      const prev = section ? this.displayFrame(section) : null;
      if (!prev)
        continue;
      const changed = Math.abs((Number(prev.height) || 0) - (Number(frame.height) || 0)) > 4 || Math.abs((prev.y ?? 0) - (frame.y ?? 0)) > 1 || (prev.page ?? 0) !== (frame.page ?? 0);
      if (changed)
        updates.push({ id, frame });
    }
    for (const hug of this._huggingTextFrameUpdates(frames)) {
      const index = updates.findIndex((item) => item.id === hug.id);
      if (index >= 0)
        updates[index] = hug;
      else
        updates.push(hug);
    }
    if (!updates.length)
      return;
    if (updates.length === 1) {
      const other = sections.find((section) => section.id !== updates[0].id && frames.has(section.id));
      const otherFrame = other ? frames.get(other.id) : null;
      if (other && otherFrame)
        updates.push({ id: other.id, frame: __spreadValues({}, otherFrame) });
    }
    this.sectionFramesChange.emit(updates);
  }
  /** A data table is the block. A selected column still leaves the stretch handles. */
  stretchesAsTable(section) {
    return section.type === "dataTable" || section.type === "table" || section.type === "repeater";
  }
  /** A later slice of the same table. It is not a separate block. */
  flowContinuation(section, pageIndex) {
    return this._flowSlice(section.id, pageIndex)?.continuation === true;
  }
  /**
   * A split table keeps its closing edge. The clip would cut the bottom
   * border; the PDF already paints that edge, so the sheet should too.
   */
  flowSliceKeepsEdge(section, pageIndex) {
    const slice = this._flowSlice(section.id, pageIndex);
    return !!slice && slice.rowEnd > slice.rowStart;
  }
  flowRowIndex(section, pageIndex, localIndex) {
    const window2 = this.flowRowWindow(section.id, pageIndex);
    return (window2?.start ?? 0) + localIndex;
  }
  flowRowWindow(sectionId, pageIndex) {
    const slice = this._flowSlice(sectionId, pageIndex);
    if (!slice || slice.rowEnd < 0 || slice.rowEnd <= slice.rowStart)
      return null;
    return { start: slice.rowStart, end: slice.rowEnd };
  }
  repeaterRecords(section, pageIndex) {
    const records = this.structuralRecords(section);
    const shown = this.fullContent() ? records : records.slice(0, 2);
    return this._windowRows(shown, section.id, pageIndex);
  }
  tableRows(section, pageIndex) {
    return this._windowRows(this.resolveTableData(section), section.id, pageIndex);
  }
  _windowRows(rows, sectionId, pageIndex) {
    const window2 = this.flowRowWindow(sectionId, pageIndex);
    return window2 ? rows.slice(window2.start, window2.end) : rows;
  }
  _splitsAcrossSheets(section) {
    return section?.type === "dataTable" || section?.type === "table" || section?.type === "repeater" || section?.type === "keyValueGrid" || section?.type === "card";
  }
  /** Rows of one table inside a grid, limited to the rows that belong on this sheet. */
  flowChunkRows(section, rows, chunkKey, pageIndex) {
    const offset = this.chunkTableOffset(section, chunkKey);
    const window2 = this.flowRowWindow(section.id, pageIndex);
    if (!window2)
      return rows;
    const start = Math.max(0, window2.start - offset);
    const end = Math.min(rows.length, window2.end - offset);
    return end > start ? rows.slice(start, end) : [];
  }
  /** Hides nested tables inside a grid/card on continuation pages where none of their rows appear. */
  flowChunkVisible(section, table, pageIndex) {
    if (!this.flowRowWindow(section.id, pageIndex))
      return true;
    return this.flowChunkRows(section, table.rows, table.key, pageIndex).length > 0;
  }
  flowChunkRowIndex(section, pageIndex, chunkKey, localIndex) {
    const offset = this.chunkTableOffset(section, chunkKey);
    const window2 = this.flowRowWindow(section.id, pageIndex);
    if (!window2)
      return offset + localIndex;
    return Math.max(window2.start, offset) + localIndex;
  }
  chunkTableOffset(section, chunkKey) {
    let count = 0;
    for (const chunk of this.sheetChunks(section)) {
      if (chunk.kind !== "table")
        continue;
      if (chunk.table.key === chunkKey)
        return count;
      count += chunk.table.rows.length;
    }
    return count;
  }
  _sectionById(id) {
    return (this.template().sections ?? []).find((section) => section.id === id) ?? null;
  }
  _flowSlice(sectionId, pageIndex) {
    if (pageIndex == null || !sectionId)
      return null;
    return this._sheetFlow()?.find((slice) => slice.sectionId === sectionId && slice.page === pageIndex) ?? null;
  }
  _primarySlice(sectionId) {
    const flow = this._sheetFlow();
    if (!flow || !sectionId)
      return null;
    return flow.find((slice) => slice.sectionId === sectionId && !slice.continuation) ?? flow.find((slice) => slice.sectionId === sectionId) ?? null;
  }
  _visualFrame(section) {
    const frame = section.frame ?? this.displayFrame(section);
    if (!frame)
      return null;
    const slice = this._primarySlice(section.id);
    if (!slice)
      return __spreadValues({}, frame);
    return __spreadProps(__spreadValues({}, frame), { page: slice.page, y: slice.y, height: slice.height });
  }
  _authoredFrameFromVisual(id, visual) {
    const shift = this._primarySlice(id)?.shift ?? 0;
    const authored = this._sectionById(id)?.frame;
    const pageH = this.pageHeightPx() || 1;
    const visualGlobal = (visual.page ?? 0) * pageH + (Number(visual.y) || 0);
    const authoredGlobal = Math.max(0, visualGlobal - shift);
    const page = Math.floor(authoredGlobal / pageH);
    return __spreadProps(__spreadValues({}, visual), {
      page,
      y: authoredGlobal - page * pageH,
      height: authored?.height ?? visual.height
    });
  }
  /** A resize that started on a split slice keeps the dragged size and the authored top. */
  _resizedFlowFrame(id, visual) {
    const authored = this._authoredFrameFromVisual(id, visual);
    return __spreadProps(__spreadValues({}, authored), { x: visual.x, width: visual.width, height: visual.height });
  }
  _renderedRowCount(section) {
    if (section.type === "dataTable" || section.type === "repeater") {
      const count = this.structuralRecords(section).length;
      return this.fullContent() ? count : Math.min(count, 2);
    }
    if (section.type === "table")
      return this.resolveTableData(section).length;
    if (section.type === "keyValueGrid" || section.type === "card") {
      return this.sheetChunks(section).reduce((sum, chunk) => sum + (chunk.kind === "table" ? chunk.table.rows.length : 0), 0);
    }
    return 0;
  }
  _flowBoxWidth(section, frame) {
    const width = Number(frame.width) || 0;
    const text = `${section.label || ""} ${section.dataPath || ""} ${section.staticContent || ""}`;
    if (section.id.startsWith("fecha-") || section.type === "field" && /fecha|consultedAt|generatedAt/i.test(text)) {
      return Math.min(width || 320, 320);
    }
    return width;
  }
  _offsetWithin(node, host) {
    let y = 0;
    let current = node;
    while (current && current !== host) {
      y += current.offsetTop;
      const parent = current.offsetParent;
      if (!parent || parent !== host && !host.contains(parent))
        return node.offsetTop;
      current = parent;
    }
    return y;
  }
  /** The clip hides the rows that do not fit. Let them lay out, then put the box back. */
  _releaseFlowHosts(sectionId, read) {
    const saved = this._flowHosts(sectionId).map((host) => {
      const clip = host.querySelector(":scope > [data-section-clip]");
      const snap = {
        host,
        clip,
        height: host.style.height,
        maxHeight: host.style.maxHeight,
        overflow: host.style.overflow,
        clipHeight: clip?.style.height ?? "",
        clipMaxHeight: clip?.style.maxHeight ?? "",
        clipOverflow: clip?.style.overflow ?? "",
        clipPosition: clip?.style.position ?? "",
        clipInset: clip?.style.inset ?? ""
      };
      host.style.height = "auto";
      host.style.maxHeight = "none";
      host.style.overflow = "visible";
      if (clip) {
        clip.style.position = "relative";
        clip.style.height = "auto";
        clip.style.maxHeight = "none";
        clip.style.overflow = "visible";
        clip.style.inset = "auto";
      }
      return snap;
    });
    saved.forEach((snap) => void snap.host.offsetHeight);
    try {
      read();
    } finally {
      for (const snap of saved) {
        snap.host.style.height = snap.height;
        snap.host.style.maxHeight = snap.maxHeight;
        snap.host.style.overflow = snap.overflow;
        if (!snap.clip)
          continue;
        snap.clip.style.height = snap.clipHeight;
        snap.clip.style.maxHeight = snap.clipMaxHeight;
        snap.clip.style.overflow = snap.clipOverflow;
        snap.clip.style.position = snap.clipPosition;
        snap.clip.style.inset = snap.clipInset;
      }
    }
  }
  _flowHosts(sectionId) {
    const hosts = [];
    const selector = `[data-report-section][data-section-id="${CSS.escape(sectionId)}"]`;
    for (const page of this._reportPages?.toArray() ?? []) {
      page.nativeElement.querySelectorAll(selector).forEach((node) => hosts.push(node));
    }
    return hosts;
  }
  _measureFlowRows(sectionId, scale) {
    const found = /* @__PURE__ */ new Map();
    for (const host of this._flowHosts(sectionId)) {
      const tagged = Array.from(host.querySelectorAll("[data-flow-row]")).filter((node) => !node.closest("td, th"));
      const rows = tagged.length ? tagged : Array.from(host.querySelectorAll("tbody tr, [data-repeat-item]")).filter((node) => !node.closest("td, th"));
      rows.forEach((row, index) => {
        const taggedIndex = Number(row.getAttribute("data-flow-row"));
        const key = Number.isFinite(taggedIndex) ? taggedIndex : index;
        const height = row.offsetHeight * scale;
        if (height > 0)
          found.set(key, height);
      });
    }
    return found;
  }
  _measureFlowChrome(sectionId, scale) {
    for (const host of this._flowHosts(sectionId)) {
      const row = host.querySelector("[data-flow-row], tbody tr, [data-repeat-item]");
      if (!row || row.closest("td, th"))
        continue;
      const style = getComputedStyle(host);
      const chrome = this._offsetWithin(row, host) + (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.borderBottomWidth) || 0);
      if (chrome > 0) {
        const canonical = chrome * scale;
        this._flowChromeCache.set(sectionId, canonical);
        return canonical;
      }
    }
    return this._flowChromeCache.get(sectionId) ?? 0;
  }
  /** Measures continuation overhead without repeating the section heading or KV grid. */
  _measureFlowContinuationChrome(section, scale, fullChrome) {
    for (const host of this._flowHosts(section.id)) {
      const hostStyle = getComputedStyle(host);
      const hostPad = (parseFloat(hostStyle.paddingTop) || 0) + (parseFloat(hostStyle.borderTopWidth) || 0) + (parseFloat(hostStyle.paddingBottom) || 0) + (parseFloat(hostStyle.borderBottomWidth) || 0);
      let measured = 0;
      if (section.type === "keyValueGrid" || section.type === "card") {
        const row = host.querySelector("[data-flow-row], tbody tr");
        const box = row && !row.closest("td, th") ? row.closest("[data-report-cell]") : null;
        if (row && box) {
          const boxStyle = getComputedStyle(box);
          const boxBottom = (parseFloat(boxStyle.paddingBottom) || 0) + (parseFloat(boxStyle.borderBottomWidth) || 0);
          measured = (hostPad + this._offsetWithin(row, box) + boxBottom + 8) * scale;
        } else {
          const thead = host.querySelector("thead");
          measured = (hostPad + (thead?.offsetHeight || 28) + 24) * scale;
        }
      } else if (section.type === "dataTable") {
        const thead = host.querySelector("thead");
        measured = (hostPad + (thead?.offsetHeight || 28)) * scale;
      } else {
        measured = Math.max(8, hostPad) * scale;
      }
      if (measured > 0) {
        const bounded = fullChrome > 0 ? Math.min(fullChrome, measured) : measured;
        this._flowContinuationChromeCache.set(section.id, bounded);
        return bounded;
      }
    }
    const cached = this._flowContinuationChromeCache.get(section.id);
    if (cached != null)
      return fullChrome > 0 ? Math.min(fullChrome, cached) : cached;
    return fullChrome;
  }
  /** Measure rows, then keep each sheet at paper size and continue the table. */
  _layoutSheetFlow() {
    if (this._sectionDrag || this._sectionResize || this._cellResize)
      return;
    if (!this.hasFreeLayout() || this.thumbnailMode())
      return;
    const pageH = this.pageHeightPx();
    const pages = this._reportPages?.toArray() ?? [];
    if (!pageH || !pages.length)
      return;
    const scale = this._scaleFactors.y || 1;
    const items = [];
    let incomplete = false;
    for (const section of this.template().sections ?? []) {
      if (!section?.id || isReportPageAnchor(section))
        continue;
      const frame = section.frame;
      if (!frame || !Number.isFinite(Number(frame.x)) || !Number.isFinite(Number(frame.y)))
        continue;
      const height = Math.max(1, Number(frame.height) || Number(frame.minHeight) || 24);
      const authoredPage = frame.page ?? 0;
      const authoredY = Number(frame.y) || 0;
      let rowHeights = [];
      let chrome = 0;
      let continuationChrome;
      let measuredBoxHeight = 0;
      if (this._splitsAcrossSheets(section)) {
        const expected = this._renderedRowCount(section);
        let measured = /* @__PURE__ */ new Map();
        this._releaseFlowHosts(section.id, () => {
          measured = this._measureFlowRows(section.id, scale);
          chrome = this._measureFlowChrome(section.id, scale);
          continuationChrome = this._measureFlowContinuationChrome(section, scale, chrome);
          if (expected === 0 && (section.type === "keyValueGrid" || section.type === "card")) {
            const firstHost = this._flowHosts(section.id)[0];
            if (firstHost) {
              measuredBoxHeight = Math.round(Math.max(firstHost.scrollHeight, firstHost.getBoundingClientRect().height) * scale);
            }
          }
        });
        if ((this._flowRowCache.get(section.id)?.length ?? 0) !== expected)
          this._flowRowCache.delete(section.id);
        const cached = this._flowRowCache.get(section.id) ?? [];
        if (expected > 1 && measured.size === 0 && cached.length !== expected) {
          incomplete = true;
        } else if (expected > 0 || measured.size > 0) {
          const count = Math.max(expected, measured.size, cached.length);
          const known = [...measured.values(), ...cached].filter((rowHeight) => rowHeight > 0);
          const average = known.length ? known.reduce((sum, rowHeight) => sum + rowHeight, 0) / known.length : 22 * scale;
          rowHeights = Array.from({ length: count }, (_, index) => measured.get(index) || cached[index] || average);
          if (measured.size >= count)
            this._flowRowCache.set(section.id, rowHeights.slice());
        }
      }
      const natural = rowHeights.length ? chrome + rowHeights.reduce((sum, rowHeight) => sum + rowHeight, 0) : Math.max(height, measuredBoxHeight);
      const capped = this._splitsAcrossSheets(section) && Number(frame.minHeight) > 0;
      items.push({
        sectionId: section.id,
        authoredPage,
        authoredY,
        top: authoredPage * pageH + authoredY,
        height,
        natural,
        growable: rowHeights.length > 0 || natural > height + SHEET_FLOW_SLOP,
        capped,
        left: Number(frame.x) || 0,
        width: this._flowBoxWidth(section, frame),
        chrome,
        continuationChrome,
        rowHeights
      });
    }
    if (incomplete) {
      if (this._sheetFlow() !== null)
        this._sheetFlow.set(null);
      if (this._flowPasses < 3) {
        this._flowPasses += 1;
        this._scheduleContentFit(true);
      }
      return;
    }
    const next = placeSheetFlow(items, pageH, this.contentBottomLimitPx(), PAGE_INSET_PX);
    if (this._sameFlow(next)) {
      this._flowPasses = 0;
      return;
    }
    this._sheetFlow.set(next.length ? next : null);
    if (this._flowPasses < 2) {
      this._flowPasses += 1;
      this._scheduleContentFit(true);
    } else {
      this._flowPasses = 0;
    }
  }
  _sameFlow(next) {
    const prev = this._sheetFlow();
    if (!prev?.length)
      return next.length === 0;
    if (prev.length !== next.length)
      return false;
    return prev.every((slice, index) => {
      const other = next[index];
      return other.sectionId === slice.sectionId && other.page === slice.page && other.continuation === slice.continuation && other.rowStart === slice.rowStart && other.rowEnd === slice.rowEnd && Math.abs(other.y - slice.y) <= 1 && Math.abs(other.height - slice.height) <= 2 && Math.abs(other.shift - slice.shift) <= 1;
    });
  }
  /**
   * Header and text blocks shrink to the words. Center and right text keep
   * the edge they were aligned to, so a short title does not jump sideways.
   */
  _huggingTextFrameUpdates(frames) {
    const scales = this._scaleFactors;
    const updates = [];
    const pages = this._reportPages?.toArray() ?? [];
    for (const pageRef of pages) {
      pageRef.nativeElement.querySelectorAll("[data-report-section]").forEach((node) => {
        const el = node;
        const id = el.dataset["sectionId"];
        const type = el.dataset["sectionType"];
        if (!id || type !== "header" && type !== "text")
          return;
        const section = (this.template().sections ?? []).find((item) => item.id === id);
        const stored = section ? this.displayFrame(section) : null;
        const frame = id && frames.get(id) || stored;
        if (!section || !frame || !stored || !el.offsetWidth || !el.offsetHeight)
          return;
        if (this.sectionHasRichTable(section))
          return;
        if (this.textWrapsInBox(section))
          return;
        const placed = this._sectionCssBox(el);
        const inner = el.closest("[data-report-page-inner]");
        let cssX = placed.x;
        const align = this.roleTextAlign(section, "title");
        const shifted = !this.sectionRotation(section) && inner != null && el.offsetParent === inner && (align === "center" || align === "right");
        if (shifted && align === "center")
          cssX -= placed.width / 2;
        else if (shifted)
          cssX -= placed.width;
        const x = Math.round(cssX * scales.x);
        const width = Math.max(1, Math.round(placed.width * scales.x));
        const height = Math.max(1, Math.round(placed.height * scales.y));
        const changed = Math.abs((Number(stored.x) || 0) - x) > 2 || Math.abs((Number(stored.width) || 0) - width) > 2 || Math.abs((Number(stored.height) || 0) - height) > 2 || Math.abs((Number(stored.y) || 0) - (Number(frame.y) || 0)) > 1 || stored.minHeight != null;
        if (!changed)
          return;
        const next = __spreadProps(__spreadValues({}, frame), { x, width, height });
        delete next.minHeight;
        if (stored.fixedBox !== void 0)
          next.fixedBox = stored.fixedBox;
        updates.push({ id, frame: next });
      });
    }
    return updates;
  }
  /**
   * New reports add endpoint blocks without saved frames (flow layout).
   * Saved templates already have frames, which is why editing those feels
   * stable. Capture the stacked layout after pagination so the first drag
   * is the same as opening a stored template.
   */
  _scheduleAutoPinMissingFrames() {
    if (!this.reorderable() || this.thumbnailMode() || this._sectionDrag)
      return;
    const sections = this.template().sections ?? [];
    if (!sections.length || sections.every((section) => Boolean(this.displayFrame(section)))) {
      this._autoPinAttempts = 0;
      return;
    }
    if (this._autoPinAttempts > 8)
      return;
    if (this._autoPinFrameId !== null)
      cancelAnimationFrame(this._autoPinFrameId);
    this._autoPinFrameId = requestAnimationFrame(() => {
      this._autoPinFrameId = requestAnimationFrame(() => {
        this._autoPinFrameId = null;
        this._autoPinMissingFrames();
      });
    });
  }
  _autoPinMissingFrames() {
    if (this._sectionDrag || !this.reorderable() || this.thumbnailMode())
      return;
    const sections = this.template().sections ?? [];
    if (!sections.length || sections.every((section) => Boolean(this.displayFrame(section)))) {
      this._autoPinAttempts = 0;
      return;
    }
    const pinned = this._snapshotSectionFrames();
    if (!pinned.length) {
      this._autoPinAttempts += 1;
      this._scheduleAutoPinMissingFrames();
      return;
    }
    const byId = new Map(pinned.map((item) => [item.id, item.frame]));
    const missing = sections.filter((section) => !this.displayFrame(section) && byId.has(section.id));
    if (!missing.length) {
      this._autoPinAttempts += 1;
      this._scheduleAutoPinMissingFrames();
      return;
    }
    this._autoPinAttempts = 0;
    this.sectionFramesChange.emit(this._framesBelowPlacedContent(missing, byId));
  }
  /**
   * A block added beside framed ones used to be pushed under the previous
   * block. Keep the measured spot so a later block is not locked below an earlier one.
   */
  _framesBelowPlacedContent(missing, measured) {
    return missing.map((section) => ({ id: section.id, frame: measured.get(section.id) }));
  }
  /**
   * Freeze every block at its current on-sheet position before the first
   * free-move. Without this, only the dragged block gets a frame and the
   * rest jump into absolute layout with (0,0) or viewport-scaled coords.
   */
  _pinFlowLayout(dragId) {
    const pinned = this._snapshotSectionFrames();
    const merged = __spreadValues({}, this.liveFrames());
    for (const section of this.template().sections ?? []) {
      const current = merged[section.id] ?? section.frame;
      if (current) {
        merged[section.id] = current;
      }
    }
    for (const item of pinned) {
      if (!merged[item.id]) {
        merged[item.id] = item.frame;
        this._pinnedIdsThisDrag.add(item.id);
      }
    }
    const start = merged[dragId] ?? pinned.find((item) => item.id === dragId)?.frame ?? null;
    if (!start)
      return null;
    merged[dragId] = start;
    this.liveFrames.set(merged);
    return start;
  }
  _stopSectionDragListeners() {
    window.removeEventListener("pointermove", this._onWindowSectionMove);
    window.removeEventListener("pointerup", this._onWindowSectionUp, true);
    window.removeEventListener("pointercancel", this._onWindowSectionUp, true);
    this._flushSectionDragRaf();
    this._flushSectionResizeRaf();
    this._flushSectionRotateRaf();
    this._pendingDragPoint = null;
  }
  _clearSectionDrag() {
    this._stopSectionDragListeners();
    document.body.style.userSelect = "";
    document.body.style.cursor = "";
    this._sectionDrag = null;
    this._pinnedIdsThisDrag.clear();
    this.draggingSectionId.set(null);
    this._groupDragIds.set([]);
    this.alignmentGuides.set([]);
    this.liveFrames.set({});
  }
  onSectionContextMenu(section, event) {
    if (!this.clickable() || !this.customContextMenu() || this._sectionLocked(section))
      return;
    event.preventDefault();
    event.stopPropagation();
    this.sectionClick()?.(section);
    this.sectionContextMenu.emit({ section, x: event.clientX, y: event.clientY });
  }
  onOverlayContextMenu(id, event) {
    if (!this.clickable() || !this.customContextMenu() || this.isLayerLocked(id))
      return;
    event.preventDefault();
    event.stopPropagation();
    this.overlaySelect.emit(id);
    this.overlayContextMenu.emit({ overlay: id, x: event.clientX, y: event.clientY });
  }
  /**
   * Effective top padding applied to the section content area, in canonical 96 DPI px.
   *
   * Behaviour: explicit wins.
   * - When `bodyTopPadding` > 0, the slider value is used directly (auto-fit is ignored).
   * - When `bodyTopPadding` is 0 and auto-fit is on with a visible logo overlay, the
   *   content is pushed down to clear the logo (`logoY + logoHeight + 16`).
   * - Otherwise 0.
   */
  get effectiveContentPaddingTop() {
    const base = this.bodyTopPadding() || 0;
    if (base > 0)
      return base;
    if (this.logoEnabled() && this.logoAutoFitContent() && this.logoUrl()) {
      return (this.logoY() || 0) + (this.logoHeight() || 0) + 16;
    }
    return 0;
  }
  /** Same as `effectiveContentPaddingTop` but scaled down to the on-screen preview. */
  get viewContentPaddingTop() {
    return this.effectiveContentPaddingTop / this._scaleFactors.y;
  }
  startHeaderLogoMove(event, id) {
    if (!this.clickable() || event.button !== 0 || this.isLayerLocked(`hdr:${id}`))
      return;
    if (event.target?.closest("[data-overlay-handle]"))
      return;
    event.stopPropagation();
    const placed = placeCompanyLogos(this.template()?.headerLogos ?? [], this.pageWidthPx(), this.pageHeightPx()).find((logo) => logo.id === id);
    if (!placed)
      return;
    this.selectOverlay(`hdr:${id}`, event);
    const source = (this.template()?.headerLogos ?? []).find((logo) => logo.id === id);
    this._headerDrag = {
      id,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      originX: placed.x,
      width: placed.width,
      band: companyLogoBand(source)
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  onHeaderLogoMove(event) {
    const drag = this._headerDrag;
    if (!drag || event.pointerId !== drag.pointerId)
      return;
    const page = event.currentTarget.closest("[data-report-page]");
    const rect = page?.getBoundingClientRect();
    const scale = rect?.width ? this.pageWidthPx() / rect.width : 1;
    const next = drag.originX + (event.clientX - drag.startClientX) * scale;
    const min = HEADER_LOGO_INSET;
    const max = Math.max(min, this.pageWidthPx() - HEADER_LOGO_INSET - drag.width);
    this.headerLogoDragX.set({
      id: drag.id,
      x: Math.min(max, Math.max(min, next)),
      band: drag.band
    });
  }
  stopHeaderLogoMove(event) {
    const drag = this._headerDrag;
    if (!drag || event.pointerId !== drag.pointerId)
      return;
    const live = this.headerLogoDragX();
    const x = live?.id === drag.id ? live.x : drag.originX;
    const align = headerLogoAlignAt(x + drag.width / 2, this.pageWidthPx());
    this._headerDrag = null;
    this.headerLogoDragX.set(null);
    this.headerLogoAlignChange.emit({ id: drag.id, align, band: drag.band });
  }
  startHeaderLogoResize(event, id) {
    if (!this.clickable() || event.button !== 0 || this.isLayerLocked(`hdr:${id}`))
      return;
    event.stopPropagation();
    event.preventDefault();
    const logo = (this.template()?.headerLogos ?? []).find((item) => item.id === id);
    if (!logo)
      return;
    this.selectOverlay(`hdr:${id}`, event);
    this._headerResize = {
      id,
      pointerId: event.pointerId,
      startClientY: event.clientY,
      width: logo.width,
      height: logo.height
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  onHeaderLogoResize(event) {
    const drag = this._headerResize;
    if (!drag || event.pointerId !== drag.pointerId)
      return;
    const page = event.currentTarget.closest("[data-report-page]");
    const rect = page?.getBoundingClientRect();
    const scale = rect?.height ? this.pageHeightPx() / rect.height : 1;
    const next = fitHeaderLogoSize(drag.width, drag.height, drag.height + (event.clientY - drag.startClientY) * scale);
    this.headerLogoResize.set({ id: drag.id, width: next.width, height: next.height });
  }
  stopHeaderLogoResize(event) {
    const drag = this._headerResize;
    if (!drag || event.pointerId !== drag.pointerId)
      return;
    const live = this.headerLogoResize();
    const size = live?.id === drag.id ? { width: live.width, height: live.height } : fitHeaderLogoSize(drag.width, drag.height);
    this._headerResize = null;
    this.headerLogoResize.set(null);
    this.headerLogoSizeChange.emit({ id: drag.id, width: size.width, height: size.height });
  }
  startMove(event, target) {
    if (!this.clickable() || this.isResizing || this.isRotating || event.button !== 0 || this.isLayerLocked(target))
      return;
    const origin = event.target;
    if (origin?.closest("[data-overlay-handle]"))
      return;
    const keepGroup = this.selectedOverlay() === target || this.selectedOverlayIds().includes(target);
    if (keepGroup) {
      const sections = this._selectedSectionStarts();
      const overlays = this._groupOverlayMates(target);
      const image = this._sheetImage(this._sheetImageId(target));
      const startPage = target === "signature" ? this.signaturePage() || 0 : image ? image.page ?? 0 : 0;
      this._groupShift = sections.length || overlays.length ? { startPage, sections, overlays } : null;
    } else {
      this._groupShift = null;
    }
    this.overlaySelect.emit(target);
    this.isMoving = true;
    this._setSheetDragging(true);
    this.moveTarget = target;
    this._movePage = this._pageIndexAtPoint(event.clientX, event.clientY, 0);
    this.startX = event.clientX;
    this.startY = event.clientY;
    const extra = this._sheetImage(this._sheetImageId(target));
    if (target === "signature" || extra) {
      const page = extra ? Math.max(0, extra.page ?? 0) : Math.max(0, this.signaturePage() || 0);
      this._movePage = page;
      const local = this._sheetLocalPoint(event.clientX, event.clientY, page);
      const width = extra ? extra.width : this.signatureWidth();
      const height = extra ? extra.height : this.signatureHeight();
      const x = extra ? extra.x : this.signatureX();
      const y = extra ? extra.y : this.signatureY();
      this._overlayGrab = local ? { dx: local.x - x, dy: local.y - y } : { dx: width / 2, dy: height / 2 };
      this.startMoveX = x;
      this.startMoveY = y;
      this._capturePointer(event, this.onMove, this.stopMove, false);
      return;
    }
    this._overlayGrab = null;
    if (target === "logo") {
      this.startMoveX = this.logoX();
      this.startMoveY = this.logoY();
    } else if (target === "watermark") {
      this.startMoveX = this.watermarkX();
      this.startMoveY = this.watermarkY();
    } else {
      this.startMoveX = this.signatureX();
      this.startMoveY = this.signatureY();
    }
    this._capturePointer(event, this.onMove, this.stopMove);
  }
  _overlayBox(target) {
    if (target === "logo")
      return { width: this.logoWidth(), height: this.logoHeight() };
    if (target === "watermark")
      return { width: this.watermarkWidth(), height: this.watermarkHeight() };
    if (target === "signature")
      return { width: this.signatureWidth(), height: this.signatureHeight() };
    const image = this._sheetImage(this._sheetImageId(target));
    if (!image)
      return null;
    return { width: image.width, height: image.height };
  }
  _pagedOverlayMoveAt(clientX, clientY) {
    const moving = this.moveTarget;
    const extra = this._sheetImage(this._sheetImageId(moving));
    const box = this._overlayBox(moving ?? "signature") ?? { width: 160, height: 64 };
    const pages = this._reportPages?.toArray() ?? [];
    const last = Math.max(0, pages.length - 1);
    const hit = this._sheetIndexAtPoint(clientX, clientY);
    const page = Math.max(0, Math.min(last, hit == null ? this._movePage : hit));
    const local = this._sheetLocalPoint(clientX, clientY, page);
    const grab = this._overlayGrab ?? { dx: 0, dy: 0 };
    let x = local ? local.x - grab.dx : this.startMoveX;
    let y = local ? local.y - grab.dy : this.startMoveY;
    const clamped = extra ? this._clampOverlay(x, y, box.width, box.height) : this._clampOverlay(x, y, this.signatureWidth(), this.signatureHeight());
    this._movePage = page;
    return { x: clamped.x, y: clamped.y, page };
  }
  _sheetLocalPoint(clientX, clientY, pageIndex) {
    const el = this._reportPages?.toArray()[pageIndex]?.nativeElement;
    if (!el)
      return null;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height)
      return null;
    const scales = this._pointerScaleFactors;
    return {
      x: (clientX - rect.left) * scales.x,
      y: (clientY - rect.top) * scales.y
    };
  }
  _clampOverlay(x, y, width, height) {
    const keep = 48;
    const pageW = this.pageWidthPx();
    const pageH = this.pageHeightPx();
    return {
      x: Math.round(Math.min(Math.max(0, x), Math.max(0, pageW - Math.min(width, keep)))),
      y: Math.round(Math.min(Math.max(0, y), Math.max(0, pageH - Math.min(height, keep))))
    };
  }
  _emitMove(payload) {
    const moving = this.moveTarget;
    const box = moving ? this._overlayBox(moving) : null;
    if (moving && box) {
      const snapped = this._alignDragBox("", this._movePage, payload.x, payload.y, box.width, box.height, moving);
      const clamped = moving === "signature" || this._sheetImageId(moving) ? this._clampOverlay(snapped.x, snapped.y, box.width, box.height) : { x: Math.round(snapped.x), y: Math.round(snapped.y) };
      payload = {
        x: clamped.x,
        y: clamped.y,
        page: moving === "signature" || this._sheetImageId(moving) ? payload.page ?? this._movePage : void 0
      };
    }
    if (this._groupShift) {
      const dx = payload.x - this.startMoveX;
      const dy = payload.y - this.startMoveY;
      const dPage = payload.page == null ? 0 : (payload.page ?? this._movePage) - this._groupShift.startPage;
      this._shiftGroupSections(dx, dy, dPage);
      this._moveOverlayMates(this._groupShift.overlays, dx, dy, dPage);
    }
    const extraId = this._sheetImageId(this.moveTarget);
    const extra = this._sheetImage(extraId);
    if (this.moveTarget === "logo") {
      this.logoPositionChange.emit(payload);
    } else if (this.moveTarget === "watermark") {
      this.watermarkPositionChange.emit(payload);
    } else if (extra) {
      this.sheetImageChange.emit(__spreadProps(__spreadValues({}, extra), {
        x: payload.x,
        y: payload.y,
        page: payload.page ?? extra.page ?? 0
      }));
    } else {
      this.signaturePositionChange.emit(payload);
    }
  }
  startResize(event, target = "signature") {
    if (event.button !== 0 || this.isLayerLocked(target))
      return;
    this.isResizing = true;
    this._setSheetDragging(true);
    this.resizeTarget = target;
    this.startX = event.clientX;
    this.startY = event.clientY;
    const extra = this._sheetImage(this._sheetImageId(target));
    if (target === "logo") {
      this.startWidth = this.logoWidth();
      this.startHeight = this.logoHeight();
    } else if (target === "watermark") {
      this.startWidth = this.watermarkWidth();
      this.startHeight = this.watermarkHeight();
    } else if (extra) {
      this.startWidth = extra.width;
      this.startHeight = extra.height;
    } else {
      this.startWidth = this.signatureWidth();
      this.startHeight = this.signatureHeight();
    }
    this._capturePointer(event, this.onResize, this.stopResize);
  }
  startRotate(event, target) {
    if (event.button !== 0 || this.isLayerLocked(target))
      return;
    const box = event.currentTarget.closest("[data-overlay-box]");
    if (!box)
      return;
    const rect = box.getBoundingClientRect();
    this.isRotating = true;
    this._setSheetDragging(true);
    this.rotateTarget = target;
    this.rotateCenterX = rect.left + rect.width / 2;
    this.rotateCenterY = rect.top + rect.height / 2;
    this.startAngle = Math.atan2(event.clientY - this.rotateCenterY, event.clientX - this.rotateCenterX);
    const extra = this._sheetImage(this._sheetImageId(target));
    this.startRotation = target === "logo" ? this.logoRotation() : extra ? extra.rotation || 0 : this.watermarkRotation();
    this._capturePointer(event, this.onRotate, this.stopRotate);
  }
  _emitResize(payload) {
    const extra = this._sheetImage(this._sheetImageId(this.resizeTarget));
    if (this.resizeTarget === "logo") {
      this.logoSizeChange.emit(payload);
    } else if (this.resizeTarget === "watermark") {
      this.watermarkSizeChange.emit(payload);
    } else if (extra) {
      this.sheetImageChange.emit(__spreadProps(__spreadValues({}, extra), { width: payload.width, height: payload.height }));
    } else {
      this.signatureSizeChange.emit(payload);
    }
  }
  _capturePointer(event, move, stop, captureElement = true) {
    event.preventDefault();
    event.stopPropagation();
    const el = event.currentTarget;
    this.gestureEl = captureElement ? el : null;
    this.gesturePointerId = captureElement ? event.pointerId : null;
    if (captureElement) {
      try {
        el?.setPointerCapture(event.pointerId);
      } catch {
      }
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop, true);
    window.addEventListener("pointercancel", stop, true);
  }
  _releasePointer(move, stop) {
    if (this.gestureEl && this.gesturePointerId != null) {
      try {
        this.gestureEl.releasePointerCapture(this.gesturePointerId);
      } catch {
      }
    }
    this.gestureEl = null;
    this.gesturePointerId = null;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", stop, true);
    window.removeEventListener("pointercancel", stop, true);
  }
  ngOnDestroy() {
    this._host.nativeElement.removeEventListener("pointerdown", this._onLockedLayerPointerDown, true);
    this._host.nativeElement.removeEventListener("pointerdown", this._onMarqueePointerDownCapture, true);
    this._removeMarqueeEl();
    this.stopResize();
    this.stopRotate();
    this.stopMove();
    this._clearSectionDrag();
    if (this._autoPinFrameId !== null) {
      cancelAnimationFrame(this._autoPinFrameId);
      this._autoPinFrameId = null;
    }
    if (this._contentFitFrameId !== null) {
      this._host.nativeElement.removeEventListener("pointerdown", this._onHostPointerDownCapture, true);
      cancelAnimationFrame(this._contentFitFrameId);
      this._contentFitFrameId = null;
    }
  }
  resolveDataPath(path) {
    if (!path)
      return "";
    const source = this.previewData();
    const stamp = reportDateStampForPath(path, source, this._previewLocale());
    if (stamp)
      return stamp;
    const parts = path.split(".");
    let current = source;
    for (const part of parts) {
      if (current == null || typeof current !== "object")
        return "";
      current = current[part];
    }
    if (current == null)
      return "";
    if (typeof current === "object")
      return formatReportCellValue(current);
    return String(current);
  }
  resolveTableData(section) {
    return this.structuralEntries(section);
  }
  reportBlocksSection(section) {
    return resolveReportBlocksSection(section, this.previewData());
  }
  reportBlockStatusClasses(variant) {
    const map = {
      success: "bg-emerald-50 text-emerald-800 border-emerald-200",
      danger: "bg-rose-50 text-rose-800 border-rose-200",
      warning: "bg-indigo-50 text-indigo-800 border-indigo-200",
      neutral: "bg-stone-50 text-stone-700 border-stone-200"
    };
    return map[variant] ?? map["neutral"];
  }
  _previewLocale() {
    return (this._activeLang() ?? this._transloco.getActiveLang() ?? "es").split("-")[0].toLowerCase();
  }
  /**
   * The consulted value. A `keyOverrides[key].value` left by older templates is
   * ignored, as the PDF ignores it: values change with every query.
   */
  boundValue(_section, _key, fallback) {
    if (fallback == null)
      return "";
    if (typeof fallback === "object")
      return formatReportCellValue(fallback);
    return String(fallback);
  }
  pagePaintTrack(pageIndex) {
    return `${pageIndex}:${String(this.previewData()?.["rowIndex"] ?? "")}`;
  }
  liveSheetText(section, kind, key, fallback) {
    this.previewData();
    this._activeLang();
    const fill = (text) => substituteReportPlaceholders(text, this.previewData(), this._previewLocale());
    if (kind === "title")
      return fill(section.staticContent || section.label || fallback || "");
    if (kind === "body")
      return fill(section.staticContent || fallback || "");
    if (kind === "itemTitle")
      return fill(section.itemTitle || fallback || "");
    if (kind === "itemTemplate")
      return fill(section.itemTemplate || fallback || "");
    if (kind === "cellLabel" && key) {
      return this.entryLabel(section, { key, label: fallback || key });
    }
    if (kind === "cellValue") {
      return this.boundValue(section, key || "__value", this._liveValueForKey(section, key, fallback));
    }
    return fallback || "";
  }
  /** `liveSheetText` with the role's letter case; inline editing keeps the stored text. */
  sheetDisplayText(section, kind, key, fallback) {
    const live = this.liveSheetText(section, kind, key, fallback);
    if (hasPastedTable(live))
      return live;
    return applyTextCase(live, this._sheetTextCase(section, kind, key));
  }
  sheetAutolinkHtml(section, kind, key, fallback) {
    const text = this.sheetDisplayText(section, kind, key, fallback) || "\xA0";
    if (hasPastedTable(text)) {
      const markup = sanitizePastedHtml(text) || "\xA0";
      return this._domSanitizer.bypassSecurityTrustHtml(markup);
    }
    return this.autolinkSafeHtml(text, this.sheetLinkColor(section, kind, key));
  }
  autolinkSafeHtml(text, linkColor) {
    const markup = autolinkHtml(text || "\xA0", linkColor);
    let safe = this._autolinkCache.get(markup);
    if (!safe) {
      if (this._autolinkCache.size > 400)
        this._autolinkCache.clear();
      safe = this._domSanitizer.bypassSecurityTrustHtml(markup);
      this._autolinkCache.set(markup, safe);
    }
    return safe;
  }
  /**
   * Cell keys look like `table.column#row`. The column's own case wins, then the
   * nested table's, then the block's role, the same order the PDF merges them.
   */
  _sheetTextCase(section, kind, key) {
    const role = this.sheetTextRole(section, kind);
    if (role !== "title" && key) {
      const styleKey = role === "label" ? "labelStyle" : "valueStyle";
      let path = key.split("#")[0];
      while (path) {
        const own = section.keyOverrides?.[path]?.[styleKey]?.textCase;
        if (isReportTextCase(own))
          return own;
        const dot = path.lastIndexOf(".");
        path = dot > 0 ? path.slice(0, dot) : "";
      }
    }
    return resolveTextRole(section, role, this.primaryColor()).textCase;
  }
  _liveValueForKey(section, key, fallback) {
    if (!key || key === "__value") {
      return this.resolveDataPath(section.dataPath) || fallback || "\u2014";
    }
    const hash = key.lastIndexOf("#");
    if (hash > 0) {
      const storeKey = key.slice(0, hash);
      const rowIndex = Number(key.slice(hash + 1));
      if (Number.isFinite(rowIndex) && rowIndex >= 0) {
        const records = this.structuralRecords(section);
        if (records[rowIndex] && storeKey in records[rowIndex]) {
          return records[rowIndex][storeKey];
        }
        for (const chunk of this.sheetChunks(section)) {
          if (chunk.kind !== "table")
            continue;
          const column = chunk.table.columns.find((item) => item.key === storeKey || this.tableColumnKey(chunk.table.key, item.key) === storeKey);
          if (!column)
            continue;
          const row = chunk.table.rows[rowIndex];
          if (row)
            return row[column.key];
        }
      }
    }
    const entry = this.structuralEntries(section).find((item) => item.key === key);
    return entry?.value ?? fallback;
  }
  cellStoreKey(base, rowIndex) {
    return `${base}#${rowIndex}`;
  }
  _humanize(key) {
    return humanizeParamKey(key);
  }
  // ============================================
  // STRUCTURAL RENDERING
  // ============================================
  //
  // The rich section types are rendered exactly by the backend, which the builder
  // shows in an iframe. The canvas only needs enough of each block to select,
  // reorder and position it, so these helpers deliberately return an outline
  // rather than trying to reproduce the printed output.
  /** Raw value at a path, as opposed to `resolveDataPath`'s display string. */
  _valueAt(path) {
    if (!path)
      return null;
    const value = valueAtDataPath(this.previewData(), path);
    return value === void 0 ? null : value;
  }
  /** Records behind a `dataTable` or `repeater`, normalizing a lone object. */
  structuralRecords(section) {
    const value = this._valueAt(section.dataPath);
    if (Array.isArray(value)) {
      return value.filter((entry) => entry && typeof entry === "object");
    }
    if (value && typeof value === "object") {
      const table = value;
      if (Array.isArray(table["rows"])) {
        return table["rows"].filter((entry) => entry && typeof entry === "object");
      }
      return [value];
    }
    return [];
  }
  /** Declared columns first, then any column still present in the records. */
  structuralColumns(section) {
    const hidden = new Set(section.hiddenKeys ?? []);
    const declared = (section.columns ?? []).filter((column) => column?.key).map((column) => ({
      key: column.key,
      label: column.label || this._humanize(column.key)
    }));
    const labeled = [];
    const raw = this._valueAt(section.dataPath);
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      const table = raw;
      if (Array.isArray(table["columns"])) {
        for (const column of table["columns"]) {
          if (!column?.key)
            continue;
          labeled.push({
            key: String(column.key),
            label: column.label || this._humanize(String(column.key))
          });
        }
      }
    }
    const keys = [];
    for (const record of this.structuralRecords(section)) {
      for (const key of Object.keys(record)) {
        if (!keys.includes(key))
          keys.push(key);
      }
    }
    const discovered = keys.map((key) => ({ key, label: this._humanize(key) }));
    const seen = /* @__PURE__ */ new Set();
    const ordered = [];
    for (const column of [...declared, ...labeled, ...discovered]) {
      if (!column.key || seen.has(column.key) || hidden.has(column.key))
        continue;
      if (isAutoOmittedParamKey(column.key) && !declared.some((item) => item.key === column.key))
        continue;
      seen.add(column.key);
      ordered.push(column);
    }
    return ordered;
  }
  /** Two rows are enough to show shape without reproducing the document. */
  structuralSampleRows(section, pageIndex) {
    const columns = this.structuralColumns(section);
    const records = this.structuralRecords(section);
    const shown = this._windowRows(this.fullContent() ? records : records.slice(0, 2), section.id, pageIndex);
    return shown.map((record) => columns.map((column) => {
      const value = record[column.key];
      if (value == null)
        return "\u2014";
      return typeof value === "object" ? formatReportCellValue(value) : String(value);
    }));
  }
  onCellActivate(section, key, part, event) {
    event.stopPropagation();
    if (!this.clickable() || this._sectionDragMoved || this._cellDragMoved || this._sectionLocked(section))
      return;
    this.cellSelect.emit({ section, key, part });
  }
  onCellContextMenu(section, key, event) {
    if (!this.clickable() || !this.customContextMenu() || this._sectionLocked(section))
      return;
    event.preventDefault();
    event.stopPropagation();
    this.sectionClick()?.(section);
    this.cellSelect.emit({ section, key, part: "cell" });
    this.cellContextMenu.emit({ section, key, x: event.clientX, y: event.clientY });
  }
  onCellPointerDown(section, key, event) {
    if (!this.clickable() || !this.reorderable() || event.button !== 0 || this._sectionLocked(section))
      return;
    if (event.target?.closest("[data-inline-edit]"))
      return;
    if (event.target?.closest("[data-cell-handle]"))
      return;
    if (!this.isCellSelected(section, key))
      return;
    event.stopPropagation();
    this._clearSectionDrag();
    this._cellDragMoved = false;
    this._cellDrag = {
      section,
      key,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      extract: true
    };
    window.addEventListener("pointermove", this._onWindowCellMove);
    window.addEventListener("pointerup", this._onWindowCellUp, true);
    window.addEventListener("pointercancel", this._onWindowCellUp, true);
  }
  isCellSelected(section, key, part) {
    if (!this.clickable() || this.selectedSectionId() !== section.id)
      return false;
    if (this.selectedCellKey() !== key)
      return false;
    if (!part)
      return true;
    return this.selectedCellPart() === part;
  }
  entryLabel(section, entry) {
    return displayParamLabel(entry.key, section.keyOverrides?.[entry.key]?.label || entry.label);
  }
  tableLabel(section, table) {
    this._activeLang();
    const custom = section.keyOverrides?.[table.key]?.label;
    if (typeof custom === "string")
      return custom.trim();
    const name = tableDataName(table.key) || (section.label || "").trim();
    if (!name)
      return this._transloco.translate("smartReport.sheetTable");
    return this._transloco.translate("smartReport.sheetTableOf", { name });
  }
  tableFill(section, key) {
    return section.keyOverrides?.[key]?.backgroundColor || "#fffbeb";
  }
  tableEdge(section, key) {
    return `color-mix(in srgb, ${this.tableFill(section, key)} 62%, #000000)`;
  }
  tableHeaderFill(section, key) {
    return `color-mix(in srgb, ${this.tableFill(section, key)} 82%, #000000)`;
  }
  tableColumnKey(tableKey, column) {
    return tableColumnPath(tableKey, column);
  }
  tableText(section, role, tableKey, column) {
    const base = resolveTextRole(section, role, this.primaryColor(), tableKey);
    const fonts = this.template()?.customFonts ?? [];
    const snap = (family, weight) => nearestFontWeight(availableFontWeights(family, fonts), fontWeightStep(weight));
    if (!column)
      return __spreadProps(__spreadValues({}, base), { fontWeight: snap(base.fontFamily, base.fontWeight) });
    const columnKey = tableColumnPath(tableKey, column);
    const nested = role === "label" ? section.keyOverrides?.[columnKey]?.labelStyle : section.keyOverrides?.[columnKey]?.valueStyle;
    if (!nested)
      return __spreadProps(__spreadValues({}, base), { fontWeight: snap(base.fontFamily, base.fontWeight) });
    const size = Number(nested.fontSize);
    const align = nested.textAlign;
    const fontFamily = nested.fontFamily || base.fontFamily;
    return {
      fontFamily,
      fontSize: Number.isFinite(size) && size > 0 ? size : base.fontSize,
      fontWeight: snap(fontFamily, nested.fontWeight || base.fontWeight),
      fontStyle: nested.fontStyle || base.fontStyle,
      textDecoration: nested.textDecoration || base.textDecoration,
      textAlign: align === "left" || align === "center" || align === "right" || align === "justify" ? align : base.textAlign,
      color: nested.color || base.color,
      linkColor: nested.linkColor || base.linkColor
    };
  }
  shapeKind(section) {
    const value = section.shape || section.staticContent;
    if (value === "rectangle" || value === "square" || value === "circle" || value === "star" || value === "triangle" || value === "diamond" || value === "bullet" || value === "icon" || value === "line") {
      return value;
    }
    return "rectangle";
  }
  /** A line shape paints only its stroke: `rowLineWidth` / `rowLineStyle`, colored like a shape fill. */
  lineStroke(section) {
    const width = Math.max(1, Math.min(12, Math.round(Number(section.rowLineWidth) || 1)));
    const style = section.rowLineStyle === "dashed" || section.rowLineStyle === "dotted" ? section.rowLineStyle : "solid";
    return `${width}px ${style} ${this.shapeFill(section)}`;
  }
  /** A divider section paints a horizontal rule with configurable thickness, style and color. */
  dividerBorderTop(section) {
    const width = Math.max(1, Math.min(12, Math.round(Number(section.rowLineWidth) || 1)));
    const style = section.rowLineStyle === "dashed" || section.rowLineStyle === "dotted" ? section.rowLineStyle : "solid";
    return `${width}px ${style} ${section.style?.color || "#E5E7EB"}`;
  }
  /** Vertical margin (px) on each side of a divider. Falls back to 4px when not configured. */
  dividerMargin(section) {
    const v = Number(section.style?.padding);
    return Number.isFinite(v) && v >= 0 ? v : 4;
  }
  /**
   * Always re-sanitize stored `iconSvg` on read before coloring and trusting,
   * defending against legacy or tampered template records.
   */
  iconMarkup(section) {
    if (!section.iconSvg)
      return null;
    let sanitized = this._sanitizedIconCache.get(section.iconSvg);
    if (sanitized === void 0) {
      if (this._sanitizedIconCache.size > 200)
        this._sanitizedIconCache.clear();
      sanitized = sanitizeIconSvg(section.iconSvg);
      this._sanitizedIconCache.set(section.iconSvg, sanitized);
    }
    if (!sanitized)
      return null;
    const markup = colorIconSvg(sanitized, this.shapeFill(section), Boolean(section.iconKeepColors));
    let safe = this._iconMarkupCache.get(markup);
    if (!safe) {
      if (this._iconMarkupCache.size > 200)
        this._iconMarkupCache.clear();
      safe = this._domSanitizer.bypassSecurityTrustHtml(markup);
      this._iconMarkupCache.set(markup, safe);
    }
    return safe;
  }
  shapeKeepRatio(section) {
    const kind = this.shapeKind(section);
    return kind !== "rectangle" && kind !== "line";
  }
  shapeRotateStyle(section) {
    const rotation = this.sectionRotation(section);
    return rotation ? `rotate(${rotation}deg)` : "none";
  }
  shapeFill(section) {
    if (section.ruleField && section.valueRules?.length) {
      const root = this.previewData();
      const sections = this.template()?.sections ?? [];
      const value = resolveShapeRuleValue(section, root, sections);
      const rule = matchValueRule(section.valueRules, value);
      if (rule?.color)
        return rule.color;
    }
    const color = section.style?.color;
    if (color === "none" || color === "transparent")
      return "none";
    return color || section.style?.backgroundColor || this.primaryColor();
  }
  /** Resolved image URL for image blocks (static URL, data path, or conditional rule). */
  imageSource(section) {
    const fromPath = section.dataPath ? String(this.resolveDataPath(section.dataPath) || "") : "";
    const fallback = fromPath || section.staticContent || "";
    const root = this.previewData();
    const sections = this.template()?.sections ?? [];
    const src = resolveRuleImageSource(section, root, sections, fallback) || "";
    return src ? scalableImageSrc(src) : "";
  }
  sheetImageSrc(image) {
    const root = this.previewData();
    const sections = this.template()?.sections ?? [];
    const src = resolveRuleImageSource(image, root, sections, image.src) || image.src || "";
    return src ? scalableImageSrc(src) : "";
  }
  /** Conditional-format rule that applies to a value cell, if any. */
  cellRule(section, kind, key, fallback) {
    if (kind !== "cellValue")
      return null;
    const rules = keyValueRules(section, (key || "__value").split("#")[0]);
    const raw = this._liveValueForKey(section, key, fallback);
    const forMatch = raw != null && typeof raw === "object" ? formatReportCellValue(raw) : raw ?? fallback ?? "";
    if (rules.length) {
      const matched = matchValueRule(rules, forMatch);
      if (matched)
        return matched;
    }
    const valStr = String(forMatch).trim().toLowerCase();
    const leafKey = ((key || "").split(".").pop() || "").trim();
    if (valStr) {
      if (valStr === "sin hallazgos" || valStr === "sin hallazgo" || valStr === "no registra antecedentes" || valStr === "no registra medidas" || valStr === "no registra" || valStr === "sin antecedentes" || valStr === "paz y salvo" || valStr === "al dia" || valStr === "al d\xEDa") {
        return {
          id: "auto-clean",
          operator: "contains",
          color: "#15803d",
          backgroundColor: "#dcfce7",
          bold: true,
          badge: "check"
        };
      }
      if (valStr === "con hallazgos" || valStr === "con hallazgo" || valStr === "registra antecedentes" || valStr === "registra medidas" || valStr === "con antecedentes" || valStr === "con deuda" || valStr === "requerido") {
        return {
          id: "auto-alert",
          operator: "contains",
          color: "#b91c1c",
          backgroundColor: "#fee2e2",
          bold: true,
          badge: "cross"
        };
      }
    }
    if (/^foundIn/i.test(leafKey)) {
      const isTrue = valStr === "true" || valStr === "si" || valStr === "yes" || valStr === "1";
      const isFalse = valStr === "false" || valStr === "no" || valStr === "0";
      if (isTrue) {
        return {
          id: "auto-foundin-true",
          operator: "isTrue",
          color: "#b91c1c",
          backgroundColor: "#fee2e2",
          bold: true,
          badge: "cross",
          text: "Con hallazgos"
        };
      }
      if (isFalse) {
        return {
          id: "auto-foundin-false",
          operator: "isFalse",
          color: "#15803d",
          backgroundColor: "#dcfce7",
          bold: true,
          badge: "check",
          text: "Sin hallazgos"
        };
      }
    }
    return null;
  }
  ruleBadge(rule) {
    const markup = ruleIconMarkup(rule);
    if (!markup)
      return null;
    let safe = this._iconMarkupCache.get(markup);
    if (!safe) {
      if (this._iconMarkupCache.size > 200)
        this._iconMarkupCache.clear();
      safe = this._domSanitizer.bypassSecurityTrustHtml(markup);
      this._iconMarkupCache.set(markup, safe);
    }
    return safe;
  }
  shapeStroke(section) {
    return Number(section.style?.borderWidth) > 0 ? section.style?.borderColor || "#111827" : "none";
  }
  shapeStrokeWidth(section) {
    const width = Number(section.style?.borderWidth);
    return width > 0 ? Math.max(1, Math.round(width)) : 0;
  }
  /**
   * Rectangle corner on one axis of the 0-100 shape viewBox. Rectangles stretch
   * that box to the frame, so each axis gets its own radius to keep the corner
   * circular. Past half the short side the shape becomes a pill.
   */
  shapeRectRadius(section, axis = "x") {
    const kind = this.shapeKind(section);
    const raw = section.style?.borderRadius;
    const radius = Number(raw);
    if (raw == null || !Number.isFinite(radius) || radius < 0)
      return kind === "square" ? 4 : 2;
    const frame = this.displayFrame(section);
    const frameWidth = Math.max(12, Number(frame?.width) || 96);
    const frameHeight = Math.max(12, Number(frame?.height) || frameWidth);
    const stretched = kind === "rectangle";
    const boxWidth = stretched ? frameWidth : Math.min(frameWidth, frameHeight);
    const boxHeight = stretched ? frameHeight : boxWidth;
    const corner = Math.min(radius, boxWidth * 0.48, boxHeight * 0.48);
    return corner * 100 / (axis === "x" ? boxWidth : boxHeight);
  }
  cellBackground(section, key) {
    return section.keyOverrides?.[key]?.backgroundColor || "";
  }
  cellHasBox(section, key) {
    return Number(section.keyOverrides?.[key]?.borderWidth ?? 0) > 0;
  }
  cellBorder(section, key) {
    if (!this.cellHasBox(section, key))
      return "none";
    const override = section.keyOverrides?.[key];
    const width = Math.max(1, Math.round(Number(override?.borderWidth ?? 1)));
    return `${width}px solid ${override?.borderColor || "#d6d3d1"}`;
  }
  cellRadius(section, key) {
    const explicit = Number(section.keyOverrides?.[key]?.borderRadius);
    if (Number.isFinite(explicit) && explicit >= 0)
      return explicit;
    return this.cellHasBox(section, key) ? 8 : 0;
  }
  _cellSize(section, key) {
    const live = this.liveCellSizes()[`${section.id}|${key}`];
    if (live)
      return live;
    const override = section.keyOverrides?.[key];
    return { colSpan: override?.colSpan, minHeight: override?.minHeight, width: override?.width };
  }
  sectionGridCols(section) {
    return Math.max(1, section.columnsPerRow || 2);
  }
  kvCellSpan(section, key, maxCols = 2, value) {
    const columns = Math.max(1, maxCols);
    const live = this.liveCellSizes()[`${section.id}|${key}`];
    const explicit = live?.colSpan ?? section.keyOverrides?.[key]?.colSpan;
    if (explicit !== void 0 && explicit !== null && Number.isFinite(Number(explicit))) {
      return Math.min(columns, Math.max(1, Math.round(Number(explicit))));
    }
    if (columns > 1) {
      const leaf = (key.split(".").pop() || key).replace(/[_-\s]/g, "").toLowerCase();
      const autoSpanKeys = [
        "legend",
        "leyenda",
        "details",
        "detalle",
        "message",
        "mensaje",
        "observations",
        "observaciones",
        "notes",
        "notas",
        "description",
        "descripcion",
        "summary",
        "resumen"
      ];
      const resolvedVal = value !== void 0 ? value : this._valueAt(key) ?? "";
      const valStr = typeof resolvedVal === "string" ? resolvedVal : resolvedVal != null ? String(resolvedVal) : "";
      if (autoSpanKeys.includes(leaf) || valStr.length > 65) {
        return columns;
      }
    }
    return 1;
  }
  /** `grid-column` for a field cell that covers more than one column. */
  cellGridColumn(section, key, value) {
    const columns = this.sectionGridCols(section);
    const span = this.kvCellSpan(section, key, columns, value);
    return span > 1 ? `span ${span} / span ${span}` : null;
  }
  cellMinHeight(section, key) {
    const value = Number(this._cellSize(section, key).minHeight);
    return value > 0 ? value / this._scaleFactors.y : null;
  }
  columnWidth(section, key) {
    const value = Number(this._cellSize(section, key).width);
    return value > 0 ? value / this._scaleFactors.x : null;
  }
  /**
   * Column widths are shares of the table. Author-dragged widths win; otherwise
   * proportional widths are derived from headers and sample cell text (#1201).
   */
  columnShareWidth(section, columns, tableKey, columnKey, rows = []) {
    if (!columns?.length)
      return null;
    const index = columns.findIndex((column) => column.key === columnKey);
    if (index < 0)
      return null;
    const stored = columns.map((column) => this.columnWidth(section, this.tableColumnKey(tableKey, column.key)));
    if (stored.some((width) => width != null && width > 0)) {
      const weights = stored.map((width) => width != null && width > 0 ? width : 96);
      const total = weights.reduce((sum, width) => sum + width, 0);
      if (!(total > 0))
        return null;
      return `${weights[index] / total * 100}%`;
    }
    const normalizedCols = columns.map((col) => ({
      key: col.key,
      label: col.label ?? col.key
    }));
    return computeAutoColumnWidths(normalizedCols, rows)[index] ?? null;
  }
  tableDensityFontSize(section, role, columnCount, tableKey, columnKey, fallbackSize) {
    const colPath = this.tableColumnKey(tableKey, columnKey);
    const colOverride = role === "label" ? section.keyOverrides?.[colPath]?.labelStyle?.fontSize : section.keyOverrides?.[colPath]?.valueStyle?.fontSize;
    const tableOverride = tableKey ? role === "label" ? section.keyOverrides?.[tableKey]?.labelStyle?.fontSize : section.keyOverrides?.[tableKey]?.valueStyle?.fontSize : void 0;
    if (Number.isFinite(Number(colOverride)) && Number(colOverride) > 0 || Number.isFinite(Number(tableOverride)) && Number(tableOverride) > 0) {
      return fallbackSize;
    }
    return computeTableDensity(columnCount, fallbackSize).fontSize;
  }
  tableDensityPadX(columnCount) {
    return computeTableDensity(columnCount).padX;
  }
  tableDensityPadY(columnCount) {
    return computeTableDensity(columnCount).padY;
  }
  /**
   * Drag a cell edge. `x` snaps a field cell to whole grid columns, `y` sets
   * its height, `w` sets a table column width.
   */
  startCellResize(section, key, axis, event) {
    if (!this.clickable() || event.button !== 0 || this._sectionLocked(section))
      return;
    event.preventDefault();
    event.stopPropagation();
    const origin = event.currentTarget;
    const cell = axis === "w" ? origin?.closest("th") ?? origin?.closest("[data-report-cell]") : origin?.closest("[data-report-cell]");
    if (!cell)
      return;
    this._clearSectionDrag();
    const rect = cell.getBoundingClientRect();
    const columns = Math.max(1, section.columnsPerRow || 2);
    let columnWidth = rect.width;
    let gap = 0;
    const grid = cell.parentElement;
    if (axis === "x" && grid) {
      const gridRect = grid.getBoundingClientRect();
      const ratio = grid.offsetWidth ? gridRect.width / grid.offsetWidth : 1;
      gap = (parseFloat(getComputedStyle(grid).columnGap) || 0) * ratio;
      columnWidth = (gridRect.width - gap * (columns - 1)) / columns;
    }
    this._cellResize = {
      sectionId: section.id,
      key,
      axis: axis === "y" ? "y" : "x",
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startWidth: rect.width,
      startHeight: rect.height,
      columnWidth: axis === "x" ? columnWidth : 0,
      gap,
      columns
    };
    this._setSheetDragging(true);
    document.body.style.userSelect = "none";
    document.body.style.cursor = axis === "y" ? "ns-resize" : "ew-resize";
    window.addEventListener("pointermove", this._onWindowCellResizeMove);
    window.addEventListener("pointerup", this._onWindowCellResizeUp, true);
    window.addEventListener("pointercancel", this._onWindowCellResizeUp, true);
  }
  /** Double-click on a cell handle drops the size back to automatic. */
  resetCellSize(section, key, axis, event) {
    event.preventDefault();
    event.stopPropagation();
    const size = axis === "x" ? { colSpan: 1 } : axis === "y" ? { minHeight: 0 } : { width: 0 };
    this.cellSizeChange.emit(__spreadValues({ sectionId: section.id, key }, size));
    this._scheduleContentFit();
  }
  _cellResizeSize(clientX, clientY) {
    const resize = this._cellResize;
    const scales = this._pointerScaleFactors;
    if (resize.axis === "y") {
      const height = Math.max(16, resize.startHeight + clientY - resize.startClientY);
      return { minHeight: Math.round(height * scales.y) };
    }
    const width = Math.max(24, resize.startWidth + clientX - resize.startClientX);
    if (!resize.columnWidth)
      return { width: Math.round(width * scales.x) };
    const span = Math.round((width + resize.gap) / (resize.columnWidth + resize.gap));
    return { colSpan: Math.min(resize.columns, Math.max(1, span)) };
  }
  cellShowsRowLine(section, key, isLast) {
    const override = section.keyOverrides?.[key];
    if (override?.showRowLine === false)
      return false;
    if (override?.showRowLine === true)
      return true;
    return this.sectionShowsRowLines(section) && !this.cellHasBox(section, key) && !isLast;
  }
  /** Header and row rules of a nested table follow that table's line setting. */
  tableShowsRowLines(section, key) {
    const override = section.keyOverrides?.[key];
    if (override?.showRowLine === false)
      return false;
    if (override?.showRowLine === true)
      return true;
    return this.sectionShowsRowLines(section);
  }
  rowLineStyle(section, key) {
    const override = key ? section.keyOverrides?.[key]?.rowLineStyle : void 0;
    if (override === "dotted" || override === "dashed" || override === "solid")
      return override;
    return section.rowLineStyle === "dotted" || section.rowLineStyle === "dashed" ? section.rowLineStyle : "solid";
  }
  rowLineColor(section, key) {
    return (key ? section.keyOverrides?.[key]?.rowLineColor : void 0) || section.rowLineColor || "#d6d3d1";
  }
  rowLineWidth(section, key) {
    return clampRowLineWidth((key ? section.keyOverrides?.[key]?.rowLineWidth : void 0) ?? section.rowLineWidth);
  }
  rowLineMark(section, key) {
    const style = this.rowLineStyle(section, key);
    return clampRowLineMark((key ? section.keyOverrides?.[key]?.rowLineMark : void 0) ?? section.rowLineMark, style, defaultRowLineMark(style));
  }
  rowLineFill(section, key) {
    return rowLinePaint(this.rowLineStyle(section, key), this.rowLineColor(section, key), this.rowLineWidth(section, key), this.rowLineMark(section, key)).image;
  }
  rowLineBg(section, key, isLast = false) {
    const show = key ? this.cellShowsRowLine(section, key, isLast) : this.sectionShowsRowLines(section);
    if (!show)
      return null;
    const paint2 = rowLinePaint(this.rowLineStyle(section, key), this.rowLineColor(section, key), this.rowLineWidth(section, key), this.rowLineMark(section, key));
    return {
      "background-image": paint2.image,
      "background-repeat": "no-repeat",
      "background-position": "left bottom",
      "background-size": paint2.size
    };
  }
  rowLineCss(section, key) {
    const style = this.rowLineStyle(section, key);
    const color = this.rowLineColor(section, key);
    return `${this.rowLineWidth(section, key)}px ${style} ${color}`;
  }
  /** Entries behind a `keyValueGrid`, table, or card, honoring hidden keys. */
  structuralEntries(section) {
    return this.sheetChunks(section).flatMap((chunk) => chunk.kind === "fields" ? chunk.entries : []);
  }
  sheetChunks(section) {
    const dataRef = this.previewData();
    const cachedWeak = this._sheetChunksWeakCache.get(section);
    if (cachedWeak && cachedWeak.dataRef === dataRef) {
      return cachedWeak.chunks;
    }
    const id = section.id || "__sec__";
    const customCells = section.customCells ?? [];
    const sig = `${id}:${section.dataPath}:${section.type}:${JSON.stringify(section.keyOverrides ?? {})}:${JSON.stringify(section.hiddenKeys ?? [])}:${JSON.stringify(section.keyOrder ?? [])}:${JSON.stringify(customCells)}:${JSON.stringify(section.columns ?? [])}:${JSON.stringify(section.style ?? {})}:${section.frame?.height ?? 0}:${section.frame?.fixedBox ?? false}`;
    const cachedSig = this._sheetChunksSigCache.get(id);
    if (cachedSig && cachedSig.sig === sig && cachedSig.dataRef === dataRef) {
      this._sheetChunksWeakCache.set(section, cachedSig);
      return cachedSig.chunks;
    }
    const chunks = chunkLayoutSheetItems(collectLayoutSheetItems(this._valueAt(section.dataPath), {
      hiddenKeys: section.hiddenKeys,
      keyOrder: section.keyOrder,
      keyOverrides: section.keyOverrides
    }));
    const entry = { sig, dataRef, chunks };
    this._sheetChunksWeakCache.set(section, entry);
    this._sheetChunksSigCache.set(id, entry);
    return chunks;
  }
  sectionHasStructuredData(section) {
    return this.sheetChunks(section).length > 0;
  }
  chartKind(section) {
    return isReportChartKind(section.chartKind) ? section.chartKind : "none";
  }
  showsChart(section) {
    const kind = this.chartKind(section);
    return kind === "pie" || kind === "bar";
  }
  chartIsEmpty(section) {
    return this.chartSlices(section).every((slice) => slice.value <= 0);
  }
  chartSlices(section) {
    const labels = Object.fromEntries(this.structuralEntries(section).map((entry) => [entry.key, entry.label]));
    return buildChartSlices({
      data: this._valueAt(section.dataPath),
      keys: section.chartKeys,
      labels,
      colors: section.chartColors,
      palette: section.chartPalette === "mono" ? "mono" : "color",
      breakdown: section.chartBreakdown === "category" ? "category" : "outcome",
      primaryColor: this.primaryColor()
    });
  }
  chartBox(section) {
    const width = Math.max(180, Number(section.frame?.width) || 320);
    const height = Math.max(140, (Number(section.frame?.height) || 200) - (section.label ? 28 : 0));
    return { width, height: Math.min(240, height) };
  }
  chartPieArcs(section) {
    const box = this.chartBox(section);
    const radius = Math.max(28, Math.min(box.width * 0.28, box.height * 0.38));
    return pieArcs(this.chartSlices(section), radius + 10, box.height / 2, radius);
  }
  chartPieRadius(section) {
    const box = this.chartBox(section);
    return Math.max(28, Math.min(box.width * 0.28, box.height * 0.38));
  }
  chartBars(section) {
    const box = this.chartBox(section);
    return barRects(this.chartSlices(section), box.width, box.height);
  }
  chartLegendStep(section) {
    const n = Math.max(1, this.chartSlices(section).length);
    return Math.max(16, Math.min(22, (this.chartBox(section).height - 16) / n));
  }
  sectionShowsRowLines(section) {
    return section.showRowLines !== false;
  }
  roleFontFamily(section, role, key) {
    return resolveTextRole(section, role, this.primaryColor(), key).fontFamily;
  }
  roleFontSize(section, role, key) {
    const size = resolveTextRole(section, role, this.primaryColor(), key).fontSize;
    if (role !== "title")
      return size;
    const scale = this.liveFontScales()[section.id];
    if (!scale || scale === 1)
      return size;
    return Math.min(72, Math.max(8, size * scale));
  }
  roleFontWeight(section, role, key) {
    const resolved = resolveTextRole(section, role, this.primaryColor(), key);
    return nearestFontWeight(availableFontWeights(resolved.fontFamily, this.template()?.customFonts ?? []), fontWeightStep(resolved.fontWeight));
  }
  roleFontStyle(section, role, key) {
    return resolveTextRole(section, role, this.primaryColor(), key).fontStyle;
  }
  roleTextDecoration(section, role, key) {
    return resolveTextRole(section, role, this.primaryColor(), key).textDecoration;
  }
  roleTextAlign(section, role, key) {
    return resolveTextRole(section, role, this.primaryColor(), key).textAlign;
  }
  roleColor(section, role, key) {
    return resolveTextRole(section, role, this.primaryColor(), key).color;
  }
  roleLinkColor(section, role, key) {
    return resolveTextRole(section, role, this.primaryColor(), key).linkColor;
  }
  sheetTextRole(section, kind) {
    if (kind === "cellLabel" || kind === "label" || kind === "title" && section.type === "field")
      return "label";
    if (kind === "title" || kind === "itemTitle" || kind === "body" && section.type === "text")
      return "title";
    return "value";
  }
  sheetLinkColor(section, kind, key) {
    return this.roleLinkColor(section, this.sheetTextRole(section, kind), key);
  }
  sectionFrameBorder(section) {
    const width = Number(section.style?.borderWidth ?? 0);
    if (!width || width <= 0)
      return "none";
    const color = section.style?.borderColor || "#d6d3d1";
    return `${Math.max(1, Math.round(width))}px solid ${color}`;
  }
  sectionFrameRadius(section) {
    const explicit = Number(section.style?.borderRadius);
    if (Number.isFinite(explicit) && explicit >= 0)
      return explicit;
    return 0;
  }
  sectionFramePadding(section) {
    if (Number(section.style?.borderWidth ?? 0) > 0)
      return "10px";
    const bg = section.style?.backgroundColor;
    if (bg && bg !== "#ffffff" && bg !== "#fff")
      return "10px";
    return "";
  }
  sectionFrameBackground(section) {
    return section.style?.backgroundColor || null;
  }
  /**
   * Tailwind classes for a variant, mirroring the backend palette.
   *
   * `variantRules` are evaluated server-side; the canvas shows the static variant
   * so the block is recognizable without duplicating rule evaluation.
   */
  variantClasses(section) {
    const palette = {
      neutral: "bg-gray-50 text-gray-700 border-gray-200",
      success: "bg-emerald-50 text-emerald-700 border-emerald-200",
      warning: "bg-indigo-50 text-indigo-700 border-indigo-200",
      danger: "bg-rose-50 text-rose-700 border-rose-200",
      info: "bg-blue-50 text-blue-700 border-blue-200",
      primary: "bg-indigo-50 text-indigo-700 border-indigo-200"
    };
    return palette[section.style?.variant || "neutral"] ?? palette.neutral;
  }
  /**
   * Snapshot the on-screen sheets as a standalone HTML document for Puppeteer,
   * so the PDF matches the editor instead of a second EJS layout.
   */
  exportPrintHtml() {
    const papers = this._reportPages?.toArray().map((ref) => ref.nativeElement) ?? [];
    if (!papers.length)
      return null;
    const { width: pageWidthMm, height: pageHeightMm } = this.paperSizeMm();
    const sheets = papers.map((paper) => this._printSheetMarkup(paper, pageWidthMm, pageHeightMm)).filter(Boolean);
    if (!sheets.length)
      return null;
    const pageCount = sheets.length;
    const defaultFonts = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" />';
    const layoutMark = this._usesCurrentLayout() ? ' data-layout-version="2"' : "";
    return `<!DOCTYPE html><html data-print-pages="${pageCount}"${layoutMark}><head><meta charset="utf-8"/>${defaultFonts}${fontHeadMarkup(this.template()?.customFonts)}<style>
@page{size:${pageWidthMm}mm ${pageHeightMm}mm;margin:0}
html,body{margin:0;padding:0;width:${pageWidthMm}mm;height:${pageCount * pageHeightMm}mm;overflow:hidden;background:#fff}
.print-sheet{width:${pageWidthMm}mm;height:${pageHeightMm}mm;max-height:${pageHeightMm}mm;overflow:hidden;position:relative;box-sizing:border-box;border-radius:0;break-after:avoid;page-break-after:avoid}
.print-sheet table{table-layout:fixed;width:100%;max-width:100%}
.print-sheet th,.print-sheet td{overflow-wrap:break-word;word-break:normal;min-width:0}
.print-sheet [data-report-page-inner]{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;box-sizing:border-box}
.print-sheet [data-report-footer]{position:absolute;left:0;right:0;bottom:0;width:100%;top:auto}
.print-sheet [data-report-top-chrome]{position:absolute;left:0;right:0;top:0;width:100%;bottom:auto}
.print-sheet + .print-sheet{break-before:page;page-break-before:always}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.print-sheet h1,.print-sheet h2,.print-sheet h3,.print-sheet h4,.print-sheet h5,.print-sheet h6,.print-sheet p{margin:0}
.print-sheet a.report-autolink,.print-sheet a.report-jump{text-decoration:none!important;text-decoration-line:none!important;-webkit-text-decoration-line:none!important;text-decoration-color:transparent!important;outline:none!important;background:transparent!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}
.print-sheet a.report-autolink{color:var(--report-link-color,#2563eb)!important}
.print-sheet a.report-autolink.is-underlined{text-decoration:underline!important;text-decoration-line:underline!important;-webkit-text-decoration-line:underline!important;text-decoration-color:currentColor!important}
.print-sheet a.report-jump{position:absolute;inset:0;z-index:4;background:transparent;pointer-events:auto!important}
@media print{a,a:link,a:visited,a[href],a.report-autolink,a.report-jump{text-decoration:none!important;text-decoration-line:none!important;-webkit-text-decoration-line:none!important;text-decoration-color:transparent!important}a.report-autolink.is-underlined{text-decoration:underline!important;text-decoration-line:underline!important;-webkit-text-decoration-line:underline!important;text-decoration-color:currentColor!important}}
</style></head><body>${sheets.join("")}</body></html>`;
  }
  _printSheetMarkup(paper, pageWidthMm, pageHeightMm) {
    const clone = paper.cloneNode(true);
    this._inlineComputedStyles(paper, clone);
    clone.querySelectorAll("[data-print-hide],[data-overlay-handle]").forEach((node) => node.remove());
    this._stripPrintNoise(clone);
    clone.querySelectorAll('[class*="ring-"]').forEach((node) => {
      node.style.boxShadow = "none";
    });
    clone.style.boxShadow = "none";
    clone.style.border = "none";
    clone.style.borderRadius = "0";
    clone.style.margin = "0";
    clone.style.maxWidth = "none";
    clone.style.boxSizing = "border-box";
    clone.style.overflow = "hidden";
    clone.style.position = "relative";
    clone.style.left = "auto";
    clone.style.top = "auto";
    clone.style.width = `${pageWidthMm}mm`;
    clone.style.height = `${pageHeightMm}mm`;
    clone.style.minWidth = `${pageWidthMm}mm`;
    clone.style.minHeight = `${pageHeightMm}mm`;
    clone.style.maxWidth = `${pageWidthMm}mm`;
    clone.style.maxHeight = `${pageHeightMm}mm`;
    clone.style.zoom = "1";
    clone.style.transform = "none";
    this._pinPrintedLayout(paper, clone, Number(paper.getAttribute("data-report-page-index") || 0));
    return `<div class="print-sheet" data-paper-height="${Math.round(this.pageHeightPx())}">${clone.outerHTML}</div>`;
  }
  _pinPrintedLayout(source, clone, pageIndex = 0) {
    const sourceInner = source.querySelector("[data-report-page-inner]") ?? source;
    const cloneInner = clone.querySelector("[data-report-page-inner]") ?? clone;
    cloneInner.style.position = "absolute";
    cloneInner.style.left = "0";
    cloneInner.style.top = "0";
    cloneInner.style.right = "0";
    cloneInner.style.bottom = "0";
    cloneInner.style.width = "100%";
    cloneInner.style.height = "100%";
    cloneInner.style.minHeight = "0";
    cloneInner.style.maxHeight = "none";
    cloneInner.style.overflow = "hidden";
    cloneInner.style.margin = "0";
    clone.querySelectorAll("[data-sheet-image]").forEach((node) => {
      const el = node;
      const imagePage = Number(el.getAttribute("data-sheet-image-page") || 0);
      if (imagePage !== pageIndex) {
        el.remove();
        return;
      }
      el.style.position = "absolute";
      el.style.left = "0";
      el.style.top = "0";
      el.style.right = "0";
      el.style.bottom = "0";
      el.style.width = "100%";
      el.style.height = "100%";
      el.style.pointerEvents = "none";
    });
    clone.querySelectorAll("[data-overlay-box]").forEach((node) => {
      const parent = node.parentElement;
      if (parent && parent !== clone && !parent.hasAttribute("data-report-page") && !parent.hasAttribute("data-report-page-inner")) {
        parent.style.position = "absolute";
        parent.style.left = "0";
        parent.style.top = "0";
        parent.style.right = "0";
        parent.style.bottom = "0";
        parent.style.width = "100%";
        parent.style.height = "100%";
        parent.style.pointerEvents = "none";
      }
    });
    if (this.hasFreeLayout()) {
      source.querySelectorAll("[data-report-section]").forEach((node) => {
        const src = node;
        const id = src.getAttribute("data-section-id");
        const dst = id ? clone.querySelector(`[data-section-id="${CSS.escape(id)}"]`) : null;
        if (dst)
          this._pinPrintedBox(src, dst, sourceInner);
      });
    }
    source.querySelectorAll("[data-overlay-box]").forEach((node) => {
      const src = node;
      const id = src.getAttribute("data-overlay-id");
      if (!id)
        return;
      const dst = clone.querySelector(`[data-overlay-id="${CSS.escape(id)}"]`);
      if (dst)
        this._pinPrintedBox(src, dst, source);
    });
    this._pinPrintedLayoutFromModel(clone, pageIndex);
    this._relaxPrintedHugText(source, clone);
    this._stickPrintedChrome(clone);
  }
  /**
   * Title and free text keep the box already pinned from the sheet. Do not
   * stretch them to one long line: that drops Enter and shoves neighbours
   * (the generation date) when the PDF is emailed.
   */
  _relaxPrintedHugText(source, clone) {
    source.querySelectorAll("[data-report-section]").forEach((node) => {
      const src = node;
      const type = src.getAttribute("data-section-type");
      if (type !== "header" && type !== "text")
        return;
      const id = src.getAttribute("data-section-id");
      const dst = id ? clone.querySelector(`[data-section-id="${CSS.escape(id)}"]`) : null;
      if (!dst)
        return;
      const section = (this.template()?.sections ?? []).find((item) => item.id === id);
      const isHug = section ? this.hugsText(section) : src.style.width === "max-content";
      dst.style.margin = "0";
      dst.style.maxHeight = "none";
      dst.style.overflow = "visible";
      dst.style.whiteSpace = "pre-wrap";
      dst.style.overflowWrap = "break-word";
      dst.style.wordBreak = "normal";
      if (isHug) {
        dst.style.width = "max-content";
        dst.style.height = "auto";
        if (src.style.maxWidth) {
          dst.style.maxWidth = src.style.maxWidth;
        } else if (section) {
          dst.style.maxWidth = `${this.textHugMaxCss(section)}px`;
        }
      }
      dst.querySelectorAll("h1, h2, h3, h4, h5, h6, p, span, div, a").forEach((child) => {
        const el = child;
        el.style.marginTop = "0";
        el.style.marginBottom = "0";
        el.style.whiteSpace = "pre-wrap";
        el.style.maxWidth = "100%";
        el.style.overflowWrap = "break-word";
        el.style.wordBreak = "normal";
        if (isHug && el.tagName === "DIV") {
          el.style.width = "fit-content";
        }
      });
      this._preservePrintedLineBreaks(dst);
    });
  }
  _preservePrintedLineBreaks(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode())
      nodes.push(walker.currentNode);
    for (const text of nodes) {
      const value = text.nodeValue || "";
      if (!/[\r\n\u2028\u2029]/.test(value))
        continue;
      const parts = value.split(/\r\n|\n|\r|\u2028|\u2029/);
      const frag = document.createDocumentFragment();
      parts.forEach((part, index) => {
        frag.appendChild(document.createTextNode(part));
        if (index < parts.length - 1)
          frag.appendChild(document.createElement("br"));
      });
      text.parentNode?.replaceChild(frag, text);
    }
  }
  /** When the live sheet has no layout box (hidden tab), pin from saved frames. */
  _pinPrintedLayoutFromModel(clone, pageIndex) {
    const pageW = this.pageWidthPx() || 1;
    const pageH = this.pageHeightPx() || 1;
    if (this.hasFreeLayout()) {
      for (const section of this.template()?.sections ?? []) {
        const frame = this.displayFrame(section);
        if (!frame || (frame.page ?? 0) !== pageIndex || !section.id)
          continue;
        const dst = clone.querySelector(`[data-section-id="${CSS.escape(section.id)}"]`);
        if (!dst || dst.style.left && dst.style.width)
          continue;
        dst.style.position = "absolute";
        dst.style.margin = "0";
        dst.style.right = "auto";
        dst.style.bottom = "auto";
        dst.style.left = `${(Number(frame.x) || 0) / pageW * 100}%`;
        dst.style.top = `${(Number(frame.y) || 0) / pageH * 100}%`;
        if (Number(frame.width) > 0) {
          dst.style.width = `${Number(frame.width) / pageW * 100}%`;
        }
        if (Number(frame.height) > 0) {
          dst.style.height = `${Number(frame.height) / pageH * 100}%`;
        }
      }
    }
    const sheetImages = this.sheetImages()?.length ? this.sheetImages() : this.template()?.sheetImages ?? [];
    for (const image of sheetImages) {
      if ((image.page ?? 0) !== pageIndex || !image.id)
        continue;
      const overlayId = this.sheetOverlayId(image.id);
      const dst = clone.querySelector(`[data-overlay-id="${CSS.escape(overlayId)}"]`);
      if (!dst)
        continue;
      const alreadyPinned = Boolean(dst.style.left && dst.style.left.includes("%") && dst.style.width && dst.style.width.includes("%"));
      if (alreadyPinned)
        continue;
      dst.style.position = "absolute";
      dst.style.margin = "0";
      dst.style.right = "auto";
      dst.style.bottom = "auto";
      dst.style.left = `${(Number(image.x) || 0) / pageW * 100}%`;
      dst.style.top = `${(Number(image.y) || 0) / pageH * 100}%`;
      if (Number(image.width) > 0) {
        dst.style.width = `${Number(image.width) / pageW * 100}%`;
      }
      if (Number(image.height) > 0) {
        dst.style.height = `${Number(image.height) / pageH * 100}%`;
      }
      const rot = image.rotation || 0;
      if (rot) {
        dst.style.transform = `rotate(${rot}deg)`;
        dst.style.transformOrigin = "center center";
      }
      dst.querySelectorAll("img").forEach((node) => {
        const img = node;
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.maxWidth = "none";
        img.style.maxHeight = "none";
        img.style.objectFit = "contain";
      });
    }
    if (pageIndex === 0) {
      const dst = clone.querySelector('[data-overlay-id="logo"]');
      if (dst) {
        const alreadyPinned = Boolean(dst.style.left && dst.style.left.includes("%") && dst.style.width && dst.style.width.includes("%"));
        if (!alreadyPinned) {
          const logoX = this.logoX() ?? this.template()?.logoSettings?.x ?? 32;
          const logoY = this.logoY() ?? this.template()?.logoSettings?.y ?? 32;
          const logoW = this.logoWidth() ?? this.template()?.logoSettings?.width ?? 160;
          const logoH = this.logoHeight() ?? this.template()?.logoSettings?.height ?? 60;
          const logoRot = this.logoRotation() ?? this.template()?.logoSettings?.rotation ?? 0;
          dst.style.position = "absolute";
          dst.style.margin = "0";
          dst.style.right = "auto";
          dst.style.bottom = "auto";
          dst.style.left = `${(Number(logoX) || 0) / pageW * 100}%`;
          dst.style.top = `${(Number(logoY) || 0) / pageH * 100}%`;
          if (Number(logoW) > 0) {
            dst.style.width = `${Number(logoW) / pageW * 100}%`;
          }
          if (Number(logoH) > 0) {
            dst.style.height = `${Number(logoH) / pageH * 100}%`;
          }
          if (logoRot) {
            dst.style.transform = `rotate(${logoRot}deg)`;
            dst.style.transformOrigin = "center center";
          }
          dst.querySelectorAll("img").forEach((node) => {
            const img = node;
            img.style.width = "100%";
            img.style.height = "100%";
            img.style.maxWidth = "none";
            img.style.maxHeight = "none";
            img.style.objectFit = "contain";
          });
        }
      }
    }
    const sigPage = this.signaturePage() ?? this.template()?.signature?.page ?? 0;
    if (pageIndex === sigPage) {
      const dst = clone.querySelector('[data-overlay-id="signature"]');
      if (dst) {
        const alreadyPinned = Boolean(dst.style.left && dst.style.left.includes("%") && dst.style.width && dst.style.width.includes("%"));
        if (!alreadyPinned) {
          const sigX = this.signatureX() ?? this.template()?.signature?.x ?? 0;
          const sigY = this.signatureY() ?? this.template()?.signature?.y ?? 0;
          const sigW = this.signatureWidth() ?? this.template()?.signature?.width ?? 100;
          const sigH = this.signatureHeight() ?? this.template()?.signature?.height ?? 50;
          dst.style.position = "absolute";
          dst.style.margin = "0";
          dst.style.right = "auto";
          dst.style.bottom = "auto";
          dst.style.left = `${(Number(sigX) || 0) / pageW * 100}%`;
          dst.style.top = `${(Number(sigY) || 0) / pageH * 100}%`;
          if (Number(sigW) > 0) {
            dst.style.width = `${Number(sigW) / pageW * 100}%`;
          }
          if (Number(sigH) > 0) {
            dst.style.height = `${Number(sigH) / pageH * 100}%`;
          }
          dst.querySelectorAll("img").forEach((node) => {
            const img = node;
            img.style.width = "100%";
            img.style.height = "100%";
            img.style.maxWidth = "none";
            img.style.maxHeight = "none";
            img.style.objectFit = "contain";
          });
        }
      }
    }
    const watermarkDst = clone.querySelector('[data-overlay-box][data-overlay-id="watermark"]');
    if (watermarkDst) {
      const alreadyPinned = Boolean(watermarkDst.style.left && watermarkDst.style.left.includes("%") && watermarkDst.style.width && watermarkDst.style.width.includes("%"));
      if (!alreadyPinned) {
        const wX = this.watermarkX() ?? this.template()?.watermark?.x ?? 250;
        const wY = this.watermarkY() ?? this.template()?.watermark?.y ?? 420;
        const wW = this.watermarkWidth() ?? this.template()?.watermark?.width ?? 280;
        const wH = this.watermarkHeight() ?? this.template()?.watermark?.height ?? 160;
        const wRot = this.watermarkRotation() ?? this.template()?.watermark?.rotation ?? -15;
        watermarkDst.style.position = "absolute";
        watermarkDst.style.margin = "0";
        watermarkDst.style.right = "auto";
        watermarkDst.style.bottom = "auto";
        watermarkDst.style.left = `${(Number(wX) || 0) / pageW * 100}%`;
        watermarkDst.style.top = `${(Number(wY) || 0) / pageH * 100}%`;
        if (Number(wW) > 0) {
          watermarkDst.style.width = `${Number(wW) / pageW * 100}%`;
        }
        if (Number(wH) > 0) {
          watermarkDst.style.height = `${Number(wH) / pageH * 100}%`;
        }
        if (wRot) {
          watermarkDst.style.transform = `rotate(${wRot}deg)`;
          watermarkDst.style.transformOrigin = "center center";
        }
      }
    }
    const headerLogos = this.headerLogoViews();
    for (const hLogo of headerLogos) {
      const overlayId = this.headerOverlayId(hLogo.id);
      const dst = clone.querySelector(`[data-overlay-id="${CSS.escape(overlayId)}"]`);
      if (!dst)
        continue;
      const alreadyPinned = Boolean(dst.style.left && dst.style.left.includes("%") && dst.style.width && dst.style.width.includes("%"));
      if (alreadyPinned)
        continue;
      dst.style.position = "absolute";
      dst.style.margin = "0";
      dst.style.right = "auto";
      dst.style.bottom = "auto";
      dst.style.left = `${(Number(hLogo.x) || 0) / pageW * 100}%`;
      dst.style.top = `${(Number(hLogo.y) || 0) / pageH * 100}%`;
      if (Number(hLogo.width) > 0) {
        dst.style.width = `${Number(hLogo.width) / pageW * 100}%`;
      }
      if (Number(hLogo.height) > 0) {
        dst.style.height = `${Number(hLogo.height) / pageH * 100}%`;
      }
      dst.querySelectorAll("img").forEach((node) => {
        const img = node;
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.maxWidth = "none";
        img.style.maxHeight = "none";
        img.style.objectFit = "contain";
      });
    }
  }
  _pinPrintedBox(src, dst, origin) {
    const parent = src.offsetParent ?? origin;
    const parentW = parent.clientWidth || origin.clientWidth || 1;
    const parentH = parent.clientHeight || origin.clientHeight || 1;
    if (!src.offsetWidth && !src.offsetHeight)
      return;
    dst.style.position = "absolute";
    dst.style.margin = "0";
    dst.style.right = "auto";
    dst.style.bottom = "auto";
    dst.style.left = `${src.offsetLeft / parentW * 100}%`;
    dst.style.top = `${src.offsetTop / parentH * 100}%`;
    dst.style.width = `${src.offsetWidth / parentW * 100}%`;
    dst.style.height = `${src.offsetHeight / parentH * 100}%`;
    const secType = src.getAttribute("data-section-type");
    if (secType && secType !== "image" && secType !== "shape") {
      dst.style.overflow = "visible";
    }
    dst.style.transform = src.style.transform || "none";
    dst.style.transformOrigin = src.style.transformOrigin || "center center";
    const srcImgs = src.querySelectorAll("img");
    dst.querySelectorAll("img").forEach((node, i) => {
      const img = node;
      const from = srcImgs[i];
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.maxWidth = "none";
      img.style.maxHeight = "none";
      img.style.objectFit = "contain";
      img.style.transform = from?.style.transform || "none";
      img.style.transformOrigin = from?.style.transformOrigin || "center center";
    });
    const srcSpans = src.querySelectorAll("span");
    dst.querySelectorAll("span").forEach((node, i) => {
      const from = srcSpans[i];
      if (from?.style.transform)
        node.style.transform = from.style.transform;
    });
  }
  _stickPrintedChrome(clone) {
    clone.querySelectorAll("[data-report-footer]").forEach((node) => {
      const el = node;
      el.style.position = "absolute";
      el.style.left = "0";
      el.style.right = "0";
      el.style.bottom = "0";
      el.style.top = "auto";
      el.style.width = "100%";
      el.style.height = "auto";
      el.style.maxHeight = "none";
      el.style.margin = "0";
      el.style.transform = "none";
      el.style.zIndex = "1";
      el.style.background = "transparent";
      el.style.pointerEvents = "none";
    });
    clone.querySelectorAll("[data-report-top-chrome]").forEach((node) => {
      const el = node;
      el.style.position = "absolute";
      el.style.left = "0";
      el.style.right = "0";
      el.style.top = "0";
      el.style.bottom = "auto";
      el.style.width = "100%";
      el.style.height = "auto";
      el.style.margin = "0";
      el.style.zIndex = "1";
      el.style.background = "transparent";
      el.style.pointerEvents = "none";
    });
  }
  printSurfaceWidth() {
    return this._reportPages?.first?.nativeElement.getBoundingClientRect().width ?? 0;
  }
  /**
   * Chromium's print UA stylesheet underlines every `a[href]`. Screen CSS is
   * dropped when we rewrite `cssText`, so the PDF would show a line the
   * preview does not. Keep autolinks bare unless the designer underlined them.
   */
  _pinPrintedLinkDecoration(source, target, computed2) {
    if (source.tagName !== "A")
      return;
    const own = `${computed2.getPropertyValue("text-decoration-line")} ${computed2.getPropertyValue("text-decoration")}`;
    const underlined = /\bunderline\b/i.test(own);
    const color = computed2.color;
    if (color)
      target.style.setProperty("color", color, "important");
    if (underlined) {
      target.classList.add("is-underlined");
      target.style.setProperty("text-decoration", "underline", "important");
      target.style.setProperty("text-decoration-line", "underline", "important");
      target.style.setProperty("text-decoration-color", "currentColor", "important");
      return;
    }
    target.classList.remove("is-underlined");
    target.style.setProperty("text-decoration", "none", "important");
    target.style.setProperty("text-decoration-line", "none", "important");
    target.style.setProperty("text-decoration-color", "transparent", "important");
  }
  _inlineComputedStyles(source, target) {
    const computed2 = getComputedStyle(source);
    const keys = [
      "position",
      "top",
      "left",
      "right",
      "bottom",
      "width",
      "height",
      "min-width",
      "min-height",
      "max-width",
      "max-height",
      "margin",
      "padding",
      "display",
      "flex-direction",
      "flex-wrap",
      "align-items",
      "justify-content",
      "flex",
      "flex-grow",
      "flex-shrink",
      "flex-basis",
      "gap",
      "column-gap",
      "row-gap",
      "grid-template-columns",
      "grid-template-rows",
      "grid-column",
      "grid-column-start",
      "grid-column-end",
      "grid-row",
      "grid-row-start",
      "grid-row-end",
      "font-family",
      "font-size",
      "font-weight",
      "font-style",
      "text-decoration",
      "line-height",
      "letter-spacing",
      "text-align",
      "text-transform",
      "transform",
      "transform-origin",
      "color",
      "--report-link-color",
      "white-space",
      "overflow-wrap",
      "word-break",
      "background-color",
      "background-image",
      "background-repeat",
      "background-position",
      "background-size",
      "opacity",
      "border",
      "border-top",
      "border-right",
      "border-bottom",
      "border-left",
      "border-radius",
      "box-sizing",
      "overflow",
      "object-fit",
      "object-position",
      "z-index",
      "border-collapse",
      "vertical-align"
    ];
    const skip = /* @__PURE__ */ new Set([
      "",
      "none",
      "normal",
      "auto",
      "static",
      "visible",
      "stretch",
      "start",
      "normal",
      "rgba(0, 0, 0, 0)",
      "rgba(0,0,0,0)",
      "transparent",
      "0px",
      "0"
    ]);
    let css = "";
    for (const key of keys) {
      const value = computed2.getPropertyValue(key).trim();
      if (!value || skip.has(value)) {
        if ((key === "margin" || key === "padding" || key === "min-width" || key === "min-height" || key === "flex-shrink" || key === "flex-grow" || key === "flex-basis" || (key === "top" || key === "left" || key === "right" || key === "bottom") && computed2.position !== "static") && (value === "0px" || value === "0")) {
          css += `${key}:0;`;
        }
        continue;
      }
      if (key === "transform" || key === "transform-origin")
        continue;
      if (key === "background-image" && !value.includes("url(") && !/gradient/i.test(value)) {
        continue;
      }
      css += `${key}:${value};`;
    }
    const elSrc = source;
    const elDst = target;
    if (css)
      elDst.style.cssText = css;
    this._pinPrintedLinkDecoration(elSrc, elDst, computed2);
    if (elSrc.style?.transform)
      elDst.style.transform = elSrc.style.transform;
    if (elSrc.style?.transformOrigin)
      elDst.style.transformOrigin = elSrc.style.transformOrigin;
    if (elSrc.style?.backgroundImage)
      elDst.style.backgroundImage = elSrc.style.backgroundImage;
    if (elSrc.style?.backgroundSize)
      elDst.style.backgroundSize = elSrc.style.backgroundSize;
    if (elSrc.style?.backgroundPosition)
      elDst.style.backgroundPosition = elSrc.style.backgroundPosition;
    if (elSrc.style?.backgroundRepeat)
      elDst.style.backgroundRepeat = elSrc.style.backgroundRepeat;
    if (elSrc.style?.gridColumn)
      elDst.style.gridColumn = elSrc.style.gridColumn;
    if (elSrc.style?.gridTemplateColumns)
      elDst.style.gridTemplateColumns = elSrc.style.gridTemplateColumns;
    if (elSrc.style?.minHeight)
      elDst.style.minHeight = elSrc.style.minHeight;
    if (elSrc.hasAttribute("data-section-clip")) {
      elDst.style.position = "absolute";
      elDst.style.inset = "0";
      elDst.style.width = "100%";
      elDst.style.height = "100%";
      elDst.style.minHeight = "0";
      elDst.style.overflow = computed2.overflowY === "hidden" ? "hidden" : "visible";
    }
    if (computed2.display === "grid" || computed2.display === "inline-grid") {
      elDst.style.width = "100%";
      elDst.style.height = "auto";
      if (elSrc.style?.gridTemplateColumns) {
        elDst.style.gridTemplateColumns = elSrc.style.gridTemplateColumns;
      }
    }
    if (elSrc.hasAttribute("data-report-cell")) {
      elDst.style.width = elSrc.style?.width || "auto";
      elDst.style.height = elSrc.style?.height || "auto";
      elDst.style.minWidth = "0";
      if (elSrc.style?.gridColumn)
        elDst.style.gridColumn = elSrc.style.gridColumn;
      if (elSrc.style?.minHeight)
        elDst.style.minHeight = elSrc.style.minHeight;
    }
    if (elSrc.hasAttribute("data-cell-part") || elSrc.hasAttribute("data-field-part")) {
      elDst.style.width = "auto";
      elDst.style.height = "auto";
      elDst.style.minWidth = "0";
    }
    if (elSrc.hasAttribute("data-sheet-text") || elSrc.getAttribute("data-sheet-role") === "title") {
      elDst.style.width = elSrc.tagName === "DIV" && computed2.display === "block" ? "100%" : "auto";
      elDst.style.height = "auto";
      elDst.style.maxWidth = elSrc.style?.maxWidth || "100%";
      if (elSrc.hasAttribute("data-value-rule")) {
        elDst.style.whiteSpace = "nowrap";
      }
    }
    const tag = elSrc.tagName;
    const parentDisplay = elSrc.parentElement ? getComputedStyle(elSrc.parentElement).display : "";
    const inFlexOrGrid = parentDisplay.includes("flex") || parentDisplay.includes("grid");
    const isFitWidth = elSrc.classList.contains("w-fit") || elSrc.classList.contains("inline-block");
    if (tag === "TABLE") {
      elDst.style.width = "100%";
      elDst.style.height = "auto";
    } else if (tag === "THEAD" || tag === "TBODY" || tag === "TR") {
      elDst.style.height = "auto";
    } else if (tag === "TH" || tag === "TD") {
      elDst.style.height = "auto";
      if (!elSrc.style?.width && !elSrc.classList.contains("w-1/3")) {
        elDst.style.width = "auto";
      }
    } else if ((tag === "DIV" || tag === "P" || tag === "H4") && !elSrc.hasAttribute("data-report-page") && !elSrc.hasAttribute("data-report-page-inner") && !elSrc.hasAttribute("data-report-section") && !elSrc.hasAttribute("data-overlay-box") && !elSrc.hasAttribute("data-sheet-image") && !elSrc.hasAttribute("data-report-icon") && !elSrc.hasAttribute("data-cell-part") && !elSrc.hasAttribute("data-field-part") && !elSrc.hasAttribute("data-report-cell") && !elSrc.hasAttribute("data-sheet-text") && elSrc.getAttribute("data-sheet-role") !== "title" && !elSrc.querySelector("[data-overlay-box]") && !elSrc.classList.contains("report-chart") && !elSrc.closest('[data-section-type="shape"],[data-section-type="divider"],[data-section-type="spacer"],[data-section-type="image"],[data-overlay-box]')) {
      if (!elSrc.style?.height && computed2.position !== "absolute") {
        elDst.style.height = "auto";
      }
      if (tag === "DIV" && computed2.display === "block" && !elSrc.style?.width && !inFlexOrGrid && !isFitWidth) {
        elDst.style.width = "100%";
      }
    }
    const srcKids = source.children;
    const dstKids = target.children;
    const n = Math.min(srcKids.length, dstKids.length);
    for (let i = 0; i < n; i++)
      this._inlineComputedStyles(srcKids[i], dstKids[i]);
  }
  _stripPrintNoise(root) {
    root.querySelectorAll("*").forEach((node) => {
      const el = node;
      for (let i = el.attributes.length - 1; i >= 0; i--) {
        const attr = el.attributes.item(i);
        if (!attr)
          continue;
        if (attr.name.startsWith("_ng") || attr.name.startsWith("ng-")) {
          el.removeAttribute(attr.name);
        }
      }
      if (el.getAttribute("class") && !el.classList.contains("print-sheet")) {
        el.removeAttribute("class");
      }
    });
  }
  static {
    this.\u0275fac = function ReportPreviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportPreviewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportPreviewComponent, selectors: [["report-preview"]], viewQuery: function ReportPreviewComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5);
        \u0275\u0275viewQuery(_c12, 5);
        \u0275\u0275viewQuery(_c22, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._measureLegend = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._reportPages = _t);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._measureSections = _t);
      }
    }, inputs: { template: [1, "template"], previewData: [1, "previewData"], designPreviewData: [1, "designPreviewData"], primaryColor: [1, "primaryColor"], pageBackgroundColor: [1, "pageBackgroundColor"], orientation: [1, "orientation"], pageSize: [1, "pageSize"], viewZoom: [1, "viewZoom"], clickable: [1, "clickable"], selectedSectionId: [1, "selectedSectionId"], selectedSectionIds: [1, "selectedSectionIds"], selectedCellKey: [1, "selectedCellKey"], selectedCellPart: [1, "selectedCellPart"], selectedOverlay: [1, "selectedOverlay"], sectionClick: [1, "sectionClick"], customContextMenu: [1, "customContextMenu"], reorderable: [1, "reorderable"], printCapture: [1, "printCapture"], logoUrl: [1, "logoUrl"], legend: [1, "legend"], legendPosition: [1, "legendPosition"], termsAndConditions: [1, "termsAndConditions"], termsPosition: [1, "termsPosition"], showPageNumbers: [1, "showPageNumbers"], pageNumberPosition: [1, "pageNumberPosition"], pageNumberDivider: [1, "pageNumberDivider"], watermarkEnabled: [1, "watermarkEnabled"], watermarkType: [1, "watermarkType"], watermarkLogoUrl: [1, "watermarkLogoUrl"], watermarkText: [1, "watermarkText"], watermarkOpacity: [1, "watermarkOpacity"], watermarkPattern: [1, "watermarkPattern"], watermarkX: [1, "watermarkX"], watermarkY: [1, "watermarkY"], watermarkWidth: [1, "watermarkWidth"], watermarkHeight: [1, "watermarkHeight"], watermarkRotation: [1, "watermarkRotation"], signatureEnabled: [1, "signatureEnabled"], signatureImage: [1, "signatureImage"], signatureX: [1, "signatureX"], signatureY: [1, "signatureY"], signatureWidth: [1, "signatureWidth"], signatureHeight: [1, "signatureHeight"], signaturePage: [1, "signaturePage"], logoEnabled: [1, "logoEnabled"], logoX: [1, "logoX"], logoY: [1, "logoY"], logoWidth: [1, "logoWidth"], logoHeight: [1, "logoHeight"], logoRotation: [1, "logoRotation"], logoAutoFitContent: [1, "logoAutoFitContent"], sheetImages: [1, "sheetImages"], layerZ: [1, "layerZ"], hiddenLayerIds: [1, "hiddenLayerIds"], lockedLayerIds: [1, "lockedLayerIds"], peekedLayerId: [1, "peekedLayerId"], marqueeMode: [1, "marqueeMode"], selectedOverlayIds: [1, "selectedOverlayIds"], bodyTopPadding: [1, "bodyTopPadding"], thumbnailMode: [1, "thumbnailMode"], fullContent: [1, "fullContent"] }, outputs: { signaturePositionChange: "signaturePositionChange", signatureSizeChange: "signatureSizeChange", logoPositionChange: "logoPositionChange", logoSizeChange: "logoSizeChange", logoRotationChange: "logoRotationChange", watermarkPositionChange: "watermarkPositionChange", watermarkSizeChange: "watermarkSizeChange", watermarkRotationChange: "watermarkRotationChange", headerLogoAlignChange: "headerLogoAlignChange", headerLogoSizeChange: "headerLogoSizeChange", sheetImageChange: "sheetImageChange", overlaySelect: "overlaySelect", lockedLayerLocate: "lockedLayerLocate", backgroundClick: "backgroundClick", sectionContextMenu: "sectionContextMenu", overlayContextMenu: "overlayContextMenu", paperContextMenu: "paperContextMenu", sectionReorder: "sectionReorder", sectionFramesChange: "sectionFramesChange", boxSelectionChange: "boxSelectionChange", groupOverlayMove: "groupOverlayMove", sectionFrameChange: "sectionFrameChange", sectionRotationChange: "sectionRotationChange", sectionFontSizeChange: "sectionFontSizeChange", cellSelect: "cellSelect", cellContextMenu: "cellContextMenu", cellPlace: "cellPlace", inlineTextChange: "inlineTextChange", themeInlineEdit: "themeInlineEdit", cellSizeChange: "cellSizeChange", addPage: "addPage", removePage: "removePage", sheetDragChange: "sheetDragChange" }, decls: 14, vars: 16, consts: [["selectionMoveRing", ""], ["cellResizeHandles", ""], ["sectionBody", ""], ["sheetText", ""], ["reportPage", ""], ["measureSection", ""], ["measureLegend", ""], ["data-report-zoom-stack", "", 1, "relative", "mx-auto"], [1, "absolute", "left-0", "top-0", "flex", "flex-col", "items-center", "gap-4", 3, "click", "contextmenu"], ["tabindex", "-1", "data-report-page", "", 1, "rp-page", "mx-auto", "flex", "shrink-0", "flex-col", "relative", "overflow-hidden", "rounded-none", 3, "shadow-lg", "width", "max-width", "min-width", "min-height", "height", "background-color", "border"], [1, "mx-auto", "mt-4", "flex", "flex-wrap", "items-center", "justify-center", "gap-2"], ["aria-hidden", "true", 1, "px-8", "sm:px-10", "lg:px-12", 2, "position", "absolute", "left", "-100000px", "top", "0", "visibility", "hidden", "pointer-events", "none", 3, "width"], ["tabindex", "-1", "data-report-page", "", 1, "rp-page", "mx-auto", "flex", "shrink-0", "flex-col", "relative", "overflow-hidden", "rounded-none"], [1, "absolute", "inset-0", "pointer-events-none", 3, "z-index", "visibility", "opacity"], [1, "pointer-events-none", "absolute", "left-0", "right-0", "z-[840]", "border-b", "border-dashed", "border-stone-300", 3, "top", "height"], ["data-report-top-chrome", "", 1, "px-8", "pt-4", "text-[10px]", "text-gray-400", 3, "position", "top", "left", "right", "z-index", "pointer-events", "text-align"], ["data-report-page-inner", "", 1, "min-h-0"], [3, "height"], [1, "flex", "flex-col", "items-center", "justify-center", "h-64", "text-gray-300"], ["data-report-footer", "", 1, "shrink-0", 3, "mt-auto", "pb-6", "px-0", "position", "left", "right", "bottom", "z-index", "pointer-events", "padding-left", "padding-right", "padding-bottom"], [1, "pointer-events-none", "absolute", "inset-0", "overflow-hidden", 3, "z-index", "visibility", "opacity"], ["data-overlay-id", "watermark", 1, "pointer-events-none", "absolute", "inset-0", "overflow-hidden", 2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "grid-template-rows", "repeat(5, 1fr)", "gap", "0", 3, "z-index", "visibility", "opacity", "outline", "outline-offset"], [1, "pointer-events-none", "absolute", "inset-0", "overflow-hidden"], ["data-overlay-box", "", "data-overlay-id", "watermark", 1, "absolute", "flex", "items-center", "justify-center", 2, "outline-offset", "6px", 3, "pointerdown", "click", "contextmenu"], [1, "pointer-events-none", "select-none", "whitespace-nowrap", "text-center", "font-bold", "leading-none", "text-gray-700", 2, "text-shadow", "0 0 1px #fff, 0 0 1px #fff, 0 1px 1px rgba(0, 0, 0, 0.55)", "letter-spacing", "0.08em", 3, "opacity", "font-size", "transform"], ["alt", "Watermark", "draggable", "false", 1, "h-full", "w-full", "object-contain", "pointer-events-none", "select-none", 2, "filter", "drop-shadow(0 0 1px #fff) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.55))", 3, "src", "opacity", "transform"], [1, "pointer-events-none", "select-none", "whitespace-nowrap", "text-center", "font-bold", "leading-none", "text-gray-700", 2, "text-shadow", "0 0 1px #fff, 0 0 1px #fff, 0 1px 1px rgba(0, 0, 0, 0.55)", "letter-spacing", "0.08em"], ["alt", "Watermark", "draggable", "false", 1, "h-full", "w-full", "object-contain", "pointer-events-none", "select-none", 2, "filter", "drop-shadow(0 0 1px #fff) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.55))", 3, "src"], ["data-overlay-handle", "", 1, "absolute", "left-1/2", "z-30", "flex", "h-6", "w-6", "-translate-x-1/2", "cursor-grab", "items-center", "justify-center", "rounded-full", "border", "border-indigo-400", "bg-white", "shadow-md", "hover:bg-indigo-50", 3, "pointerdown"], [1, "!h-4", "!w-4", "!text-[16px]", "text-indigo-600", 2, "pointer-events", "none"], ["data-overlay-handle", "", 1, "absolute", "bottom-[-19px]", "right-[-19px]", "z-30", "flex", "h-6", "w-6", "cursor-nwse-resize", "items-center", "justify-center", "rounded-full", "border", "border-indigo-400", "bg-white", "shadow-md", "hover:bg-indigo-50", 3, "pointerdown"], [1, "!h-4", "!w-4", "!text-[16px]", "rotate-90", "text-indigo-600", 2, "pointer-events", "none"], ["data-overlay-id", "watermark", 1, "pointer-events-none", "absolute", "inset-0", "overflow-hidden", 2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "grid-template-rows", "repeat(5, 1fr)", "gap", "0"], [1, "flex", "items-center", "justify-center"], [1, "select-none", "whitespace-nowrap", "font-bold", "text-gray-700", 2, "font-size", "18px", "letter-spacing", "3px", "text-shadow", "0 0 1px #fff, 0 0 1px #fff, 0 1px 1px rgba(0, 0, 0, 0.55)", 3, "opacity", "transform"], ["alt", "", 1, "h-16", "w-16", "select-none", "object-contain", 2, "filter", "drop-shadow(0 0 1px #fff) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.55))", 3, "src", "opacity", "transform"], [1, "select-none", "whitespace-nowrap", "font-bold", "text-gray-700", 2, "font-size", "18px", "letter-spacing", "3px", "text-shadow", "0 0 1px #fff, 0 0 1px #fff, 0 1px 1px rgba(0, 0, 0, 0.55)"], ["alt", "", 1, "h-16", "w-16", "select-none", "object-contain", 2, "filter", "drop-shadow(0 0 1px #fff) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.55))", 3, "src"], [1, "absolute", "inset-0", "pointer-events-none"], ["data-overlay-box", "", "data-overlay-id", "signature", 1, "absolute", 2, "outline-offset", "6px", 3, "pointerdown", "click", "contextmenu"], ["draggable", "false", 1, "w-full", "h-full", "object-contain", "pointer-events-none", "select-none", 3, "src"], ["data-overlay-handle", "", 1, "absolute", "bottom-[-19px]", "right-[-19px]", "z-30", "flex", "h-6", "w-6", "cursor-nwse-resize", "items-center", "justify-center", "rounded-full", "border", "border-indigo-300", "bg-white", "shadow-md", "hover:bg-indigo-50"], ["data-overlay-handle", "", 1, "absolute", "bottom-[-19px]", "right-[-19px]", "z-30", "flex", "h-6", "w-6", "cursor-nwse-resize", "items-center", "justify-center", "rounded-full", "border", "border-indigo-300", "bg-white", "shadow-md", "hover:bg-indigo-50", 3, "pointerdown"], [1, "!text-[16px]", "!w-4", "!h-4", "text-indigo-500", "rotate-90", 2, "pointer-events", "none"], [1, "pointer-events-none", "absolute", "left-0", "right-0", "z-[840]", "border-b", "border-dashed", "border-stone-300"], [1, "pointer-events-none", "absolute", "inset-0", 3, "z-index", "visibility", "opacity"], [1, "pointer-events-none", "absolute", "inset-0"], ["data-overlay-box", "", 1, "absolute", 2, "outline-offset", "6px", 3, "pointerdown", "pointermove", "pointerup", "pointercancel", "click", "contextmenu"], ["alt", "", "draggable", "false", 1, "h-full", "w-full", "object-contain", "pointer-events-none", "select-none", 3, "src"], ["data-overlay-handle", "", 1, "absolute", "bottom-[-19px]", "right-[-19px]", "z-30", "flex", "h-6", "w-6", "cursor-nwse-resize", "items-center", "justify-center", "rounded-full", "border", "border-indigo-300", "bg-white", "shadow-md", "hover:bg-indigo-50", 3, "pointerdown", "pointermove", "pointerup", "pointercancel"], [1, "!h-4", "!w-4", "!text-[16px]", "rotate-90", "text-indigo-500", 2, "pointer-events", "none"], ["data-overlay-box", "", "data-overlay-id", "logo", 1, "absolute", 2, "outline-offset", "6px", 3, "pointerdown", "click", "contextmenu"], ["alt", "Logo", "draggable", "false", 1, "h-full", "w-full", "object-contain", "pointer-events-none", "select-none", 3, "src"], ["data-overlay-handle", "", 1, "absolute", "left-1/2", "z-30", "flex", "h-6", "w-6", "-translate-x-1/2", "cursor-grab", "items-center", "justify-center", "rounded-full", "border", "border-indigo-300", "bg-white", "shadow-md", "hover:bg-indigo-50", 3, "pointerdown"], [1, "!h-4", "!w-4", "!text-[16px]", "text-indigo-500", 2, "pointer-events", "none"], ["data-sheet-image", "", 1, "absolute", "inset-0", "pointer-events-none", 3, "z-index", "visibility", "opacity"], ["data-sheet-image", "", 1, "absolute", "inset-0", "pointer-events-none"], ["data-overlay-box", "", 1, "absolute", 2, "outline-offset", "6px", 3, "pointerdown", "click", "contextmenu"], [1, "report-jump", 3, "report-jump--edit", "pointer-events-auto", "href"], [1, "report-jump", 3, "click", "href"], ["data-report-top-chrome", "", 1, "px-8", "pt-4", "text-[10px]", "text-gray-400"], [1, "!text-5xl", "!w-14", "!h-14", "mb-3"], [1, "text-sm"], ["data-report-section", "", 3, "id", "layer-quiet", "is-text-editing", "relative", "absolute", "pointer-events", "touch-action", "mb-3", "cursor-pointer", "select-none", "report-move-hand", "is-grabbing", "cursor-grabbing", "opacity-90", "selection-outline", "selection-outline-tight", "background-color", "border", "border-radius", "padding", "--report-table-border", "--report-table-border-width", "--report-table-header-bg", "--report-table-header-color", "--report-table-cell-bg", "--report-table-cell-color", "ngStyle"], ["data-report-section", "", 3, "click", "contextmenu", "pointerdown", "id", "ngStyle"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "report-jump", 3, "report-jump--edit", "href"], ["data-print-hide", "", "data-move-badge", "", "title", "Mover", 1, "absolute", "z-30", "flex", "h-5", "w-5", "items-center", "justify-center", "rounded-full", "border", "border-indigo-200", "bg-white", "text-indigo-500", "shadow-sm", 3, "left", "top"], [1, "pointer-events-none", "absolute", "left-1", "right-1", "top-0", "z-20", "h-1", "rounded-full", "bg-indigo-500"], [1, "pointer-events-none", "absolute", "bottom-0", "left-1", "right-1", "z-20", "h-1", "rounded-full", "bg-indigo-500"], ["data-section-clip", "", 1, "absolute", "inset-0", 3, "overflow-hidden", "overflow-visible"], ["data-print-hide", "", "data-move-badge", "", "title", "Mover", 1, "absolute", "z-30", "flex", "h-5", "w-5", "items-center", "justify-center", "rounded-full", "border", "border-indigo-200", "bg-white", "text-indigo-500", "shadow-sm"], [1, "!h-3", "!w-3", "!text-[12px]", 2, "pointer-events", "none"], ["data-print-hide", "", "data-section-handle", "", 1, "absolute", "left-1/2", "z-30", "flex", "h-6", "w-6", "-translate-x-1/2", "cursor-grab", "items-center", "justify-center", "rounded-full", "border", "border-indigo-300", "bg-white", "shadow-md", "hover:bg-indigo-50", 3, "pointerdown"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "left-[-8px]", "top-[-8px]", "z-30", "h-4", "w-4", "cursor-nwse-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "right-[-8px]", "top-[-8px]", "z-30", "h-4", "w-4", "cursor-nesw-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "bottom-[-8px]", "left-[-8px]", "z-30", "h-4", "w-4", "cursor-nesw-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "bottom-[-8px]", "right-[-8px]", "z-30", "h-4", "w-4", "cursor-nwse-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown"], ["data-print-hide", "", "data-section-handle", "", 1, "absolute", "left-1/2", "z-30", "flex", "h-6", "w-6", "-translate-x-1/2", "cursor-grab", "items-center", "justify-center", "rounded-full", "border", "border-indigo-300", "bg-white", "shadow-md", "hover:bg-indigo-50", 3, "top"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "bottom-[-14px]", "right-[-14px]", "z-30", "h-3.5", "w-3.5", "cursor-nwse-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "title"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "bottom-[-14px]", "right-[-14px]", "z-30", "h-3.5", "w-3.5", "cursor-nwse-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown", "title"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "z-30", "border", "border-indigo-400", "bg-white", "shadow", 3, "title", "ngClass"], ["type", "button", "data-print-hide", "", "data-section-handle", "", 1, "absolute", "z-30", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown", "title", "ngClass"], ["data-section-clip", "", 1, "absolute", "inset-0"], ["data-print-hide", "", 1, "pointer-events-none", "absolute", "z-[1200]", 3, "left", "top", "width", "height", "border-left", "border-top"], ["data-print-hide", "", 1, "pointer-events-none", "absolute", "z-[1200]"], ["data-report-footer", "", 1, "shrink-0"], [1, "w-full", "min-w-0", "border-t", "border-gray-200", "pt-3", "mb-2", "space-y-1.5"], [1, "text-[10px]", "text-gray-400", 3, "border-t", "border-gray-200", "pt-3", "text-align"], [1, "text-[10px]", "text-gray-500", "leading-relaxed", "whitespace-pre-wrap", "m-0", "w-full", "min-w-0", "font-medium", 3, "text-align", "innerHTML"], [1, "text-[9px]", "text-gray-400", "leading-relaxed", "whitespace-pre-wrap", "m-0", "w-full", "min-w-0", 3, "text-align", "innerHTML"], [1, "text-[10px]", "text-gray-500", "leading-relaxed", "whitespace-pre-wrap", "m-0", "w-full", "min-w-0", "font-medium", 3, "innerHTML"], [1, "text-[9px]", "text-gray-400", "leading-relaxed", "whitespace-pre-wrap", "m-0", "w-full", "min-w-0", 3, "innerHTML"], [1, "text-[10px]", "text-gray-400"], ["type", "button", 1, "flex", "items-center", "gap-1.5", "rounded-full", "border", "border-rose-300", "bg-rose-50", "px-3", "py-1.5", "text-[11px]", "font-medium", "text-rose-800", "shadow-sm", "hover:border-rose-400", "hover:bg-rose-100", "dark:border-rose-800", "dark:bg-rose-950/50", "dark:text-rose-300", "dark:hover:bg-rose-950"], ["type", "button", 1, "flex", "items-center", "gap-1.5", "rounded-full", "border", "border-stone-300", "bg-white", "px-3", "py-1.5", "text-[11px]", "font-medium", "text-stone-700", "shadow-sm", "hover:border-stone-400", "hover:bg-stone-50", "dark:border-gray-600", "dark:bg-gray-900", "dark:text-stone-200", "dark:hover:bg-gray-800", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[15px]"], ["type", "button", 1, "flex", "items-center", "gap-1.5", "rounded-full", "border", "border-rose-300", "bg-rose-50", "px-3", "py-1.5", "text-[11px]", "font-medium", "text-rose-800", "shadow-sm", "hover:border-rose-400", "hover:bg-rose-100", "dark:border-rose-800", "dark:bg-rose-950/50", "dark:text-rose-300", "dark:hover:bg-rose-950", 3, "click"], ["aria-hidden", "true", 1, "px-8", "sm:px-10", "lg:px-12", 2, "position", "absolute", "left", "-100000px", "top", "0", "visibility", "hidden", "pointer-events", "none"], [3, "background-color", "border", "border-radius", "padding"], [1, "pb-6"], ["data-print-hide", "", 1, "selection-move-ring"], ["type", "button", "data-print-hide", "", "data-cell-handle", "", 1, "absolute", "right-[-7px]", "top-1/2", "z-20", "h-3.5", "w-3.5", "-translate-y-1/2", "cursor-ew-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "title"], ["type", "button", "data-print-hide", "", "data-cell-handle", "", 1, "absolute", "bottom-[-7px]", "left-1/2", "z-20", "h-3.5", "w-3.5", "-translate-x-1/2", "cursor-ns-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "title"], ["type", "button", "data-print-hide", "", "data-cell-handle", "", 1, "absolute", "right-[-7px]", "top-1/2", "z-20", "h-3.5", "w-3.5", "-translate-y-1/2", "cursor-ew-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown", "dblclick", "click", "title"], ["type", "button", "data-print-hide", "", "data-cell-handle", "", 1, "absolute", "bottom-[-7px]", "left-1/2", "z-20", "h-3.5", "w-3.5", "-translate-x-1/2", "cursor-ns-resize", "rounded-sm", "border", "border-indigo-400", "bg-white", "shadow", 3, "pointerdown", "dblclick", "click", "title"], [3, "section", "theme", "tokens", "score", "format", "enabled", "editable"], [3, "mb-4", "w-fit", "w-full", "text-align", "max-width"], [3, "mb-3", "w-fit", "w-full"], [1, "min-w-0", "px-2", "py-1.5", 3, "flex", "flex-row", "items-baseline", "gap-2", "ngStyle"], [1, "mb-4", 3, "font-family", "text-align"], [3, "mb-4", "h-full", "w-full", "text-align"], [2, "border", "0", "height", "0", 3, "margin-top", "margin-bottom", "border-top"], ["data-report-icon", "", 1, "report-icon", "h-full", "w-full", "min-h-[12px]", "overflow-visible", 2, "transform-origin", "center center", "line-height", "0", 3, "transform", "innerHTML"], [1, "flex", "h-full", "w-full", "min-h-[8px]", "items-center", "overflow-visible"], [1, "h-full", "w-full", "min-h-[12px]", "overflow-visible", 2, "transform-origin", "center center", 3, "transform"], [1, "mb-3", "flex", "items-center", "gap-2", 3, "font-family", "text-align"], [1, "mb-4", "rounded-lg", "border", "p-3", 3, "ngClass", "font-family", "text-align"], [3, "inlineEdit", "section", "theme", "tokens", "score", "format", "enabled", "editable"], ["data-sheet-role", "title", 1, "leading-tight", 3, "contextmenu"], [1, "leading-relaxed"], [1, "min-w-0", "px-2", "py-1.5", 3, "ngStyle"], ["data-field-part", "label", 1, "min-w-0", "break-words", "tracking-wide"], ["data-field-part", "value", 1, "min-w-0", "break-words"], [1, "mb-4"], ["data-sheet-role", "title", 1, "mb-2", "inline-block", "max-w-full", "tracking-wide", 3, "font-size", "font-weight", "font-style", "text-decoration", "color", "--report-link-color", "ring-1", "ring-inset", "ring-indigo-400", "rounded-sm"], [1, "w-full"], [3, "ngStyle"], ["data-sheet-role", "title", 1, "mb-2", "inline-block", "max-w-full", "tracking-wide", 3, "contextmenu"], [1, "py-2", "pr-4", "w-1/3"], [1, "py-2"], ["colspan", "2", 1, "py-4", "text-center", "text-gray-300", "text-xs"], ["draggable", "false", 1, "block", "h-full", "w-full", "object-contain", 3, "src", "alt"], [1, "max-h-32", "inline-block", "rounded", 2, "max-width", "100%", 3, "src", "alt"], [1, "inline-flex", "items-center", "justify-center", "w-48", "h-24", "bg-gray-100", "rounded-lg", "text-gray-300"], [1, "!text-3xl"], [2, "border", "0", "height", "0"], ["data-report-icon", "", 1, "report-icon", "h-full", "w-full", "min-h-[12px]", "overflow-visible", 2, "transform-origin", "center center", "line-height", "0", 3, "innerHTML"], [1, "h-full", "w-full", "min-h-[12px]", "overflow-visible", 2, "transform-origin", "center center"], ["viewBox", "0 0 100 100", "aria-hidden", "true", 1, "h-full", "w-full", "overflow-visible"], ["cx", "50", "cy", "50", "rx", "46", "ry", "46", "vector-effect", "non-scaling-stroke"], ["vector-effect", "non-scaling-stroke", "points", "50,4 61,38 97,38 68,59 79,95 50,74 21,95 32,59 3,38 39,38"], ["vector-effect", "non-scaling-stroke", "points", "50,8 94,92 6,92"], ["vector-effect", "non-scaling-stroke", "points", "50,4 96,50 50,96 4,50"], ["x", "2", "y", "2", "width", "96", "height", "96", "vector-effect", "non-scaling-stroke"], [1, "w-full", "max-w-full", "table-fixed", "border-collapse"], [1, "rounded-lg", "border", "border-dashed", "border-gray-200", "py-4", "text-center", "text-xs", "text-gray-300"], [3, "width"], [1, "relative", "min-w-0", "text-left", "align-top", "leading-snug", "[overflow-wrap:break-word]", "[word-break:normal]", 3, "ring-1", "ring-lime-500", "width", "padding-left", "padding-right", "padding-top", "padding-bottom", "font-family", "font-size", "font-weight", "font-style", "text-decoration", "text-align", "color", "--report-link-color"], [1, "relative", "min-w-0", "text-left", "align-top", "leading-snug", "[overflow-wrap:break-word]", "[word-break:normal]", 3, "click", "contextmenu"], [1, "min-w-0", "align-top", "leading-snug", "[overflow-wrap:break-word]", "[word-break:normal]", 3, "ring-1", "ring-blue-500", "padding-left", "padding-right", "padding-top", "padding-bottom", "font-family", "font-size", "font-weight", "font-style", "text-decoration", "text-align", "color", "--report-link-color"], [1, "min-w-0", "align-top", "leading-snug", "[overflow-wrap:break-word]", "[word-break:normal]", 3, "click", "contextmenu"], [1, "report-chart", "mt-1", "min-h-[140px]", 3, "height"], [1, "report-chart", "mt-1", "min-h-[140px]"], ["role", "img", 1, "block", "h-full", "w-full", "overflow-visible"], ["fill", "#e5e7eb"], ["width", "10", "height", "10", "rx", "2"], ["font-size", "11", "fill", "#334155"], ["rx", "3"], ["text-anchor", "middle", "font-size", "9", "fill", "#64748b"], [1, "grid", "gap-x-4", "gap-y-1.5", 3, "grid-template-columns"], ["data-report-cell", "", 1, "relative", "mt-3", "overflow-x-auto", "rounded-lg", "border", "px-2", "py-2", 3, "overflow", "ring-1", "ring-inset", "ring-indigo-400", "cursor-pointer", "report-move-hand", "background-color", "width", "min-height", "border", "border-radius"], [1, "grid", "gap-x-4", "gap-y-1.5"], ["data-report-cell", "", 1, "relative", "min-w-0", "px-2", "py-1.5", 3, "flex", "flex-row", "items-baseline", "gap-2", "ring-1", "ring-inset", "ring-indigo-400", "cursor-pointer", "report-move-hand", "ngStyle", "grid-column", "min-height", "background-color", "border", "border-radius"], ["data-report-cell", "", 1, "relative", "min-w-0", "px-2", "py-1.5", 3, "click", "pointerdown", "contextmenu", "ngStyle"], ["data-cell-part", "label", 1, "min-w-0", "break-words", "tracking-wide", 3, "click"], ["data-cell-part", "value", 1, "min-w-0", "break-words", 3, "click"], ["data-report-cell", "", 1, "relative", "mt-3", "overflow-x-auto", "rounded-lg", "border", "px-2", "py-2", 3, "click", "pointerdown", "contextmenu"], [1, "mb-1.5", "min-w-0", "truncate", "tracking-wide", 3, "font-family", "font-size", "font-weight", "color", "--report-link-color"], [1, "relative", "min-w-0", "text-left", "align-top", "leading-snug", "[overflow-wrap:break-word]", "[word-break:normal]", 3, "border-b", "ring-1", "ring-lime-500", "width", "padding-left", "padding-right", "padding-top", "padding-bottom", "border-color", "font-family", "font-size", "font-weight", "font-style", "text-decoration", "text-align", "color", "--report-link-color"], [3, "border-b", "border-color"], [1, "mb-1.5", "min-w-0", "truncate", "tracking-wide"], [1, "mb-3", "flex", "items-center", "gap-2"], [1, "tracking-wide", 3, "font-family", "font-size", "font-weight", "font-style", "text-decoration", "color", "--report-link-color"], [1, "inline-flex", "items-center", "rounded-full", "border", "px-2.5", "py-0.5", 3, "ngClass"], [1, "tracking-wide"], [1, "mb-4", "rounded-lg", "border", "p-3", 3, "ngClass"], ["data-sheet-role", "title", 1, "mb-1", "inline-block", "max-w-full", 3, "font-size", "font-weight", "font-style", "text-decoration", "color", "--report-link-color", "ring-1", "ring-inset", "ring-indigo-400", "rounded-sm"], [1, "whitespace-pre-wrap", "opacity-90", 3, "font-family", "font-size", "font-weight", "font-style", "text-decoration", "text-align", "color", "--report-link-color"], ["data-sheet-role", "title", 1, "mb-1", "inline-block", "max-w-full", 3, "contextmenu"], [1, "whitespace-pre-wrap", "opacity-90"], [1, "mt-2", "space-y-0.5"], ["data-report-cell", "", 1, "relative", "px-2", "py-1", 3, "flex", "flex-row", "items-baseline", "gap-2", "flex-col", "ring-1", "ring-inset", "ring-indigo-400", "cursor-pointer", "report-move-hand", "ngStyle", "min-height", "background-color", "border", "border-radius"], ["data-report-cell", "", 1, "relative", "px-2", "py-1", 3, "click", "pointerdown", "contextmenu", "ngStyle"], ["data-cell-part", "label", 1, "min-w-0", "break-words", 3, "click"], ["data-repeat-item", "", 1, "mb-1.5", "rounded-lg", "border", "border-gray-200", "px-3", "py-2"], [1, "text-xs", "font-semibold", "text-gray-700"], [1, "mt-0.5", "whitespace-pre-wrap", "text-[11px]", "text-gray-500"], [1, "mb-4", "space-y-4"], [1, "mb-4", "rounded-lg", "border", "border-dashed", "border-indigo-200", "bg-indigo-50/40", "px-3", "py-4", "text-center"], [1, "mb-4", "rounded-lg", "border", "border-dashed", "border-stone-200", "py-4", "text-center", "text-xs", "text-stone-400"], [1, "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-white", "shadow-sm"], [1, "flex", "items-center", "justify-between", "gap-3", "border-b", "border-stone-100", "px-4", "py-3"], [1, "text-sm", "font-semibold", "text-stone-900"], [1, "rounded-full", "border", "px-2", "py-0.5", "text-[10px]", "font-semibold", "uppercase", "tracking-wide", 3, "ngClass"], [1, "px-4", "py-3"], [1, "text-sm", "text-rose-700"], [1, "text-sm", "text-indigo-700"], [1, "mb-3", "grid", "gap-x-4", "gap-y-2", 3, "grid-template-columns"], [1, "mb-3", "last:mb-0"], [1, "text-sm", "text-stone-400"], [1, "mb-3", "grid", "gap-x-4", "gap-y-2"], [1, "min-w-0", "border-b", "border-stone-100", "pb-2"], [1, "text-[11px]", "font-medium", "uppercase", "tracking-wide", "text-stone-500"], [1, "text-sm", "text-stone-900"], [1, "mb-2", "text-xs", "font-semibold", "text-stone-700"], [1, "overflow-x-auto"], [1, "w-full", "max-w-full", "table-fixed", "border-collapse", "text-left", "text-sm"], [1, "border-b-2"], [1, "min-w-0", "py-2", "pr-3", "align-top", "font-medium", "break-words", "text-stone-600", "[overflow-wrap:anywhere]"], [1, "border-b", "border-stone-100"], [1, "min-w-0", "py-2", "pr-3", "align-top", "break-words", "text-stone-900", "[overflow-wrap:anywhere]"], [1, "!h-5", "!w-5", "!text-xl", "text-indigo-400"], [1, "text-xs", "font-medium", "text-indigo-700"], ["data-inline-edit", "", "type", "text", 1, "m-0", "min-w-[4rem]", "w-full", "select-text", "border-0", "bg-transparent", "p-0", "font-[inherit]", "text-[length:inherit]", "leading-[inherit]", "text-inherit", "[text-align:inherit]", "[text-decoration:inherit]", "outline-none", 3, "value"], ["data-inline-edit", "", "data-rich-table", "", "contenteditable", "true", 1, "m-0", "min-h-[1em]", "w-full", "max-w-full", "select-text", "overflow-auto", "border-0", "bg-transparent", "p-0", "font-[inherit]", "text-[length:inherit]", "leading-[inherit]", "text-inherit", "[text-align:inherit]", "[font-style:inherit]", "[font-weight:inherit]", "[text-decoration:inherit]", "whitespace-normal", "outline-none", 3, "--report-table-border", "--report-table-border-width", "--report-table-header-bg", "--report-table-header-color", "--report-table-cell-bg", "--report-table-cell-color"], ["data-inline-edit", "", "rows", "1", 1, "hug-field", "m-0", "min-h-[1em]", "resize-none", "select-text", "overflow-hidden", "border-0", "bg-transparent", "p-0", "font-[inherit]", "text-[length:inherit]", "leading-[inherit]", "text-inherit", "[text-align:inherit]", "[font-style:inherit]", "[font-weight:inherit]", "[text-decoration:inherit]", "outline-none", 3, "max-w-full", "max-width", "value"], ["data-inline-edit", "", "data-rich-table", "", "contenteditable", "true", 1, "m-0", "min-h-[1em]", "w-full", "max-w-full", "select-text", "overflow-auto", "border-0", "bg-transparent", "p-0", "font-[inherit]", "text-[length:inherit]", "leading-[inherit]", "text-inherit", "[text-align:inherit]", "[font-style:inherit]", "[font-weight:inherit]", "[text-decoration:inherit]", "whitespace-normal", "outline-none", 3, "input", "paste", "blur", "keydown", "click", "pointerdown", "dblclick"], ["data-inline-edit", "", "rows", "1", 1, "hug-field", "m-0", "min-h-[1em]", "resize-none", "select-text", "overflow-hidden", "border-0", "bg-transparent", "p-0", "font-[inherit]", "text-[length:inherit]", "leading-[inherit]", "text-inherit", "[text-align:inherit]", "[font-style:inherit]", "[font-weight:inherit]", "[text-decoration:inherit]", "outline-none", 3, "input", "paste", "blur", "keydown", "click", "pointerdown", "dblclick", "value"], ["data-inline-edit", "", "type", "text", 1, "m-0", "min-w-[4rem]", "w-full", "select-text", "border-0", "bg-transparent", "p-0", "font-[inherit]", "text-[length:inherit]", "leading-[inherit]", "text-inherit", "[text-align:inherit]", "[text-decoration:inherit]", "outline-none", 3, "input", "blur", "keydown", "click", "pointerdown", "dblclick", "value"], ["data-sheet-text", "", "data-value-rule", "", 1, "inline-block", "max-w-full", "min-h-[1em]", "min-w-[1ch]", "whitespace-pre-wrap", "break-words", "[overflow-wrap:anywhere]", "[text-decoration:inherit]", 3, "cursor-text", "color", "--report-link-color", "background-color", "font-weight", "padding", "border-radius"], ["data-sheet-text", "", 1, "block", "min-h-[1em]", "w-full", "max-w-full", "whitespace-normal", "[text-decoration:inherit]", 3, "--report-link-color", "--report-table-border", "--report-table-border-width", "--report-table-header-bg", "--report-table-header-color", "--report-table-cell-bg", "--report-table-cell-color", "cursor-text", "innerHTML"], ["data-sheet-text", "", 1, "inline-block", "max-w-full", "min-h-[1em]", "min-w-[1ch]", "whitespace-pre-wrap", "break-words", "[overflow-wrap:anywhere]", "[text-decoration:inherit]", 3, "--report-link-color", "cursor-text", "innerHTML"], ["data-sheet-text", "", "data-value-rule", "", 1, "inline-block", "max-w-full", "min-h-[1em]", "min-w-[1ch]", "whitespace-pre-wrap", "break-words", "[overflow-wrap:anywhere]", "[text-decoration:inherit]", 3, "pointerdown", "click", "dblclick"], ["data-rule-badge", "", 3, "innerHTML"], [3, "innerHTML"], ["data-sheet-text", "", 1, "block", "min-h-[1em]", "w-full", "max-w-full", "whitespace-normal", "[text-decoration:inherit]", 3, "pointerdown", "click", "dblclick", "innerHTML"], ["data-sheet-text", "", 1, "inline-block", "max-w-full", "min-h-[1em]", "min-w-[1ch]", "whitespace-pre-wrap", "break-words", "[overflow-wrap:anywhere]", "[text-decoration:inherit]", 3, "pointerdown", "click", "dblclick", "innerHTML"]], template: function ReportPreviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 7)(1, "div", 8);
        \u0275\u0275listener("click", function ReportPreviewComponent_Template_div_click_1_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onPaperClick($event));
        })("contextmenu", function ReportPreviewComponent_Template_div_contextmenu_1_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onPaperContextMenu($event));
        });
        \u0275\u0275repeaterCreate(2, ReportPreviewComponent_For_3_Template, 17, 49, "div", 9, ctx.pagePaintTrack, true);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(4, ReportPreviewComponent_Conditional_4_Template, 7, 4, "div", 10)(5, ReportPreviewComponent_Conditional_5_Template, 4, 4, "div", 11)(6, ReportPreviewComponent_ng_template_6_Template, 5, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(8, ReportPreviewComponent_ng_template_8_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(10, ReportPreviewComponent_ng_template_10_Template, 17, 17, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(12, ReportPreviewComponent_ng_template_12_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275styleProp("width", ctx.zoomedStackWidthPx(), "px")("height", ctx.zoomedStackHeightPx(), "px");
        \u0275\u0275advance();
        \u0275\u0275styleProp("width", ctx.pageWidthCss())("transform", ctx.zoomInnerTransform())("transform-origin", "top left");
        \u0275\u0275classProp("is-marquee", ctx.marqueeMode())("is-grabbing", ctx.sheetGrabbing());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.visiblePages());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.reorderable() && !ctx.printCapture() && !ctx.thumbnailMode() ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.thumbnailMode() && !ctx.hasFreeLayout() ? 5 : -1);
      }
    }, dependencies: [CommonModule, NgClass, NgTemplateOutlet, NgStyle, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe, ReportThemeBlockComponent], styles: ["\n\n.rp-page[_ngcontent-%COMP%] {\n  contain: layout style;\n}\n/*# sourceMappingURL=report-preview.component.css.map */", `

.layer-quiet[_ngcontent-%COMP%], 
.layer-quiet[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {
  pointer-events: none !important;
}
table[_ngcontent-%COMP%] {
  table-layout: fixed !important;
  width: 100% !important;
  max-width: 100% !important;
}
th[_ngcontent-%COMP%], 
td[_ngcontent-%COMP%] {
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere !important;
  word-break: break-word !important;
}
td[_ngcontent-%COMP%] {
  overflow: hidden;
}
th[_ngcontent-%COMP%]   [data-sheet-text][_ngcontent-%COMP%], 
td[_ngcontent-%COMP%]   [data-sheet-text][_ngcontent-%COMP%] {
  display: block !important;
  width: auto !important;
  max-width: 100% !important;
  min-width: 0 !important;
  white-space: pre-wrap !important;
  overflow-wrap: anywhere !important;
  word-break: break-word !important;
}
.rp-page[_ngcontent-%COMP%], 
[data-report-page][_ngcontent-%COMP%] {
  contain: layout style;
  border-radius: 0 !important;
}
.selection-outline[_ngcontent-%COMP%] {
  outline: 1px solid rgba(129, 140, 248, 0.9);
  outline-offset: 6px;
  border-radius: 6px;
}
.selection-outline.selection-outline-tight[_ngcontent-%COMP%] {
  outline-offset: 2px;
  border-radius: 4px;
}
.selection-move-ring[_ngcontent-%COMP%] {
  position: absolute;
  z-index: 12;
  pointer-events: none;
  inset: -12px;
}
.selection-move-ring-tight[_ngcontent-%COMP%] {
  inset: -8px;
}
.selection-move-ring-cell[_ngcontent-%COMP%] {
  inset: -5px;
}
.selection-move-ring[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {
  position: absolute;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
}
.selection-move-ring[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(1) {
  top: 0;
  right: 0;
  left: 0;
  height: 12px;
}
.selection-move-ring[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(2) {
  right: 0;
  bottom: 0;
  left: 0;
  height: 12px;
}
.selection-move-ring[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(3) {
  top: 12px;
  bottom: 12px;
  left: 0;
  width: 12px;
}
.selection-move-ring[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(4) {
  top: 12px;
  right: 0;
  bottom: 12px;
  width: 12px;
}
.selection-move-ring-tight[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(1), 
.selection-move-ring-tight[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(2) {
  height: 8px;
}
.selection-move-ring-tight[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(3), 
.selection-move-ring-tight[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(4) {
  top: 8px;
  bottom: 8px;
  width: 8px;
}
.selection-move-ring-cell[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(1), 
.selection-move-ring-cell[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(2) {
  height: 10px;
}
.selection-move-ring-cell[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(3), 
.selection-move-ring-cell[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(4) {
  top: 10px;
  bottom: 10px;
  width: 10px;
}
.report-move-hand[_ngcontent-%COMP%], 
.report-move-hand[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]) {
  cursor: grab;
}
.report-move-hand.is-grabbing[_ngcontent-%COMP%], 
.report-move-hand.is-grabbing[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]), 
.is-grabbing[_ngcontent-%COMP%], 
.is-grabbing[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]) {
  cursor: grabbing;
}
[data-inline-edit][_ngcontent-%COMP%] {
  cursor: text;
}
textarea.hug-field[_ngcontent-%COMP%] {
  display: inline-block;
  field-sizing: content;
  width: auto;
  max-width: 100%;
  min-width: 1ch;
  height: auto;
  white-space: pre-wrap;
  vertical-align: top;
  box-sizing: border-box;
}
[data-overlay-handle][_ngcontent-%COMP%], 
[data-section-handle][_ngcontent-%COMP%], 
[data-cell-handle][_ngcontent-%COMP%], 
[data-move-badge][_ngcontent-%COMP%] {
  opacity: 0.72;
  transition: opacity 120ms ease, transform 120ms ease;
}
[data-overlay-handle][_ngcontent-%COMP%]:hover, 
[data-section-handle][_ngcontent-%COMP%]:hover, 
[data-cell-handle][_ngcontent-%COMP%]:hover {
  opacity: 1;
}
.is-text-editing[_ngcontent-%COMP%]   [data-cell-handle][_ngcontent-%COMP%], 
.is-text-editing[_ngcontent-%COMP%]   [data-move-badge][_ngcontent-%COMP%] {
  opacity: 0;
  pointer-events: none;
}
.is-marquee[_ngcontent-%COMP%]   [data-report-page][_ngcontent-%COMP%], 
.is-marquee[_ngcontent-%COMP%]   [data-report-page][_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Cpath d='M16 4v24M4 16h24' stroke='%23fff' stroke-width='4.2' stroke-linecap='round'/%3E%3Cpath d='M16 4v24M4 16h24' stroke='%23111827' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E") 16 16, crosshair !important;
}
.is-marquee.is-grabbing[_ngcontent-%COMP%]   [data-report-page][_ngcontent-%COMP%], 
.is-marquee.is-grabbing[_ngcontent-%COMP%]   [data-report-page][_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {
  cursor: grabbing !important;
}
.marquee-box[_ngcontent-%COMP%] {
  position: fixed;
  z-index: 1008000;
  border: 1px solid rgb(67, 56, 202);
  background: rgba(79, 70, 229, 0.28);
  pointer-events: none;
}
a.report-autolink[_ngcontent-%COMP%] {
  color: var(--report-link-color, #2563eb);
  text-decoration: none !important;
  text-decoration-line: none !important;
  text-decoration-color: transparent !important;
  outline: none;
  background: transparent;
  box-shadow: none;
  -webkit-tap-highlight-color: transparent;
}
a.report-autolink[_ngcontent-%COMP%]:hover, 
a.report-jump[_ngcontent-%COMP%]:hover {
  outline: none;
  background: transparent;
  box-shadow: none;
}
a.report-jump[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  z-index: 4;
  cursor: pointer;
  text-decoration: none !important;
  text-decoration-line: none !important;
  background: transparent;
}
a.report-jump.report-jump--edit[_ngcontent-%COMP%] {
  pointer-events: none;
  cursor: inherit;
}
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%] {
  width: 100%;
  max-width: 100%;
  margin: 0.4em 0;
  border-collapse: collapse;
  table-layout: fixed;
  font: inherit;
  color: inherit;
}
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
  border: var(--report-table-border-width, 1px) solid var(--report-table-border, #d6d3d1) !important;
  background-color: var(--report-table-cell-bg, #ffffff) !important;
  color: var(--report-table-cell-color, #1c1917) !important;
  padding: 6px 8px;
  vertical-align: top;
  word-break: break-word;
  overflow-wrap: anywhere;
}
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], 
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]:not(:has(thead))   tr[_ngcontent-%COMP%]:first-child    > th[_ngcontent-%COMP%], 
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]:not(:has(thead))   tr[_ngcontent-%COMP%]:first-child    > td[_ngcontent-%COMP%] {
  background-color: var(--report-table-header-bg, #f5f5f4) !important;
  color: var(--report-table-header-color, #1c1917) !important;
  font-weight: 600;
}
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]   *[_ngcontent-%COMP%], 
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {
  color: inherit !important;
  background: transparent !important;
  background-color: transparent !important;
}
[_nghost-%COMP%]   table.report-rich-table[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
}
[_nghost-%COMP%]   [data-rich-table][_ngcontent-%COMP%] {
  min-height: 1em;
  outline: none;
}
[_nghost-%COMP%]   [data-rich-table][_ngcontent-%COMP%]   table.report-rich-table[_ngcontent-%COMP%] {
  -webkit-user-select: text;
  user-select: text;
}
/*# sourceMappingURL=report-preview.component.css.map */`], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportPreviewComponent, [{
    type: Component,
    args: [{ selector: "report-preview", standalone: true, imports: [CommonModule, MatIconModule, TranslocoModule, ReportThemeBlockComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<!--
    Paginated preview: render N paper cards (one per A4 page) so the live
    preview matches the actual PDF output. Page 1 owns the logo + signature
    overlays and the optional content top spacer; every page renders the
    legend at the bottom (mirrors Puppeteer's footerTemplate).
-->
<div
    class="relative mx-auto"
    data-report-zoom-stack
    [style.width.px]="zoomedStackWidthPx()"
    [style.height.px]="zoomedStackHeightPx()"
>
<div
    class="absolute left-0 top-0 flex flex-col items-center gap-4"
    [style.width]="pageWidthCss()"
    [style.transform]="zoomInnerTransform()"
    [style.transform-origin]="'top left'"
    [class.is-marquee]="marqueeMode()"
    [class.is-grabbing]="sheetGrabbing()"
    (click)="onPaperClick($event)"
    (contextmenu)="onPaperContextMenu($event)"
>
    @for (
        pageSections of visiblePages();
        track pagePaintTrack($index);
        let pageIndex = $index, isFirst = $first, count = $count
    ) {
        <div
            #reportPage
            tabindex="-1"
            data-report-page
            [attr.data-report-row]="previewData()?.rowIndex"
            [attr.data-report-page-index]="pageIndex"
            class="rp-page mx-auto flex shrink-0 flex-col relative overflow-hidden rounded-none"
            [class.shadow-lg]="!thumbnailMode()"
            [style.width]="pageWidthCss()"
            [style.max-width]="pageWidthCss()"
            [style.min-width]="pageWidthCss()"
            [style.min-height]="pageHeightCss()"
            [style.height]="pageHeightCss()"
            [attr.data-paper-height]="pageHeightPx()"
            [style.background-color]="effectivePageBackground(pageIndex)"
            [style.border]="'1px solid ' + effectivePageBorder(pageIndex)"
        >
            <!-- Watermark overlay (every page, matches PDF behaviour) -->
            @if (watermarkEnabled()) {
                @if (watermarkPattern() === 'single') {
                    <div
                        class="pointer-events-none absolute inset-0 overflow-hidden"
                        [style.z-index]="layerPaintZ('watermark', 900)"
                        [style.visibility]="layerVisibility('watermark')"
                        [style.opacity]="layerPeekOpacity('watermark')"
                    >
                        <div
                            data-overlay-box
                            data-overlay-id="watermark"
                            class="absolute flex items-center justify-center"
                            [class.cursor-move]="isOverlayChosen('watermark')"
                            [class.cursor-pointer]="clickable() && isFirst && !isOverlaySelected('watermark')"
                            [class.layer-quiet]="isLayerQuiet('watermark')"
                        [class.pointer-events-auto]="clickable() && isFirst && !isLayerQuiet('watermark')"
                            [style.pointer-events]="isLayerQuiet('watermark') ? 'none' : null"
                            [class.group]="isOverlaySelected('watermark')"
                            [style.left.px]="viewWatermarkX"
                            [style.top.px]="viewWatermarkY"
                            [style.width.px]="viewWatermarkWidth"
                            [style.height.px]="viewWatermarkHeight"
                            [style.outline]="watermarkOverlayBorder"
                            style="outline-offset: 6px"
                            (pointerdown)="startMove($event, 'watermark')"
                            (click)="selectOverlay('watermark', $event)"
                            (contextmenu)="onOverlayContextMenu('watermark', $event)"
                        >
                            @if (watermarkType() === 'text') {
                                <span
                                    class="pointer-events-none select-none whitespace-nowrap text-center font-bold leading-none text-gray-700"
                                    style="text-shadow: 0 0 1px #fff, 0 0 1px #fff, 0 1px 1px rgba(0, 0, 0, 0.55); letter-spacing: 0.08em"
                                    [style.opacity]="watermarkPaintOpacity()"
                                    [style.font-size.px]="viewWatermarkFontSize"
                                    [style.transform]="watermarkRotateStyle"
                                    >{{ watermarkText() }}</span
                                >
                            } @else if (watermarkType() === 'logo' && watermarkStampSrc()) {
                                <img
                                    [src]="watermarkStampSrc()"
                                    alt="Watermark"
                                    class="h-full w-full object-contain pointer-events-none select-none"
                                    style="filter: drop-shadow(0 0 1px #fff) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.55))"
                                    [style.opacity]="watermarkPaintOpacity()"
                                    [style.transform]="watermarkRotateStyle"
                                    draggable="false"
                                />
                            }
                            @if (isOverlaySelected('watermark') && !isLayerQuiet('watermark')) {
                                <div
                                    data-overlay-handle
                                    class="absolute left-1/2 z-30 flex h-6 w-6 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-indigo-400 bg-white shadow-md hover:bg-indigo-50"
                                    [style.top.px]="rotateHandleTop(viewWatermarkY)"
                                    (pointerdown)="startRotate($event, 'watermark')"
                                >
                                    <mat-icon
                                        class="!h-4 !w-4 !text-[16px] text-indigo-600"
                                        style="pointer-events: none"
                                        >rotate_right</mat-icon
                                    >
                                </div>
                                <div
                                    data-overlay-handle
                                    class="absolute bottom-[-19px] right-[-19px] z-30 flex h-6 w-6 cursor-nwse-resize items-center justify-center rounded-full border border-indigo-400 bg-white shadow-md hover:bg-indigo-50"
                                    (pointerdown)="startResize($event, 'watermark')"
                                >
                                    <mat-icon
                                        class="!h-4 !w-4 !text-[16px] rotate-90 text-indigo-600"
                                        style="pointer-events: none"
                                        >open_in_full</mat-icon
                                    >
                                </div>
                            }
                        </div>
                    </div>
                } @else {
                    <div
                        data-overlay-id="watermark"
                        class="pointer-events-none absolute inset-0 overflow-hidden"
                        [style.z-index]="layerPaintZ('watermark', 900)"
                        [style.visibility]="layerVisibility('watermark')"
                        [style.opacity]="layerPeekOpacity('watermark')"
                        [style.outline]="isLayerPeeked('watermark') ? '1px dashed rgba(217, 119, 6, 0.9)' : null"
                        [style.outline-offset.px]="6"
                        style="
                            display: grid;
                            grid-template-columns: repeat(3, 1fr);
                            grid-template-rows: repeat(5, 1fr);
                            gap: 0;
                        "
                    >
                        @for (i of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]; track i) {
                            <div class="flex items-center justify-center">
                                @if (watermarkType() === 'text') {
                                    <span
                                        class="select-none whitespace-nowrap font-bold text-gray-700"
                                        [style.opacity]="watermarkPaintOpacity()"
                                        [style.transform]="watermarkRotateStyle"
                                        style="font-size: 18px; letter-spacing: 3px; text-shadow: 0 0 1px #fff, 0 0 1px #fff, 0 1px 1px rgba(0, 0, 0, 0.55)"
                                        >{{ watermarkText() }}</span
                                    >
                                } @else if (watermarkType() === 'logo' && watermarkStampSrc()) {
                                    <img
                                        [src]="watermarkStampSrc()"
                                        alt=""
                                        class="h-16 w-16 select-none object-contain"
                                        style="filter: drop-shadow(0 0 1px #fff) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.55))"
                                        [style.opacity]="watermarkPaintOpacity()"
                                        [style.transform]="watermarkRotateStyle"
                                    />
                                }
                            </div>
                        }
                    </div>
                }
            }

            <!-- Logo stays on the first sheet. The signature follows signaturePage. -->
            @if (signatureEnabled() && signatureImage() && pageIndex === (signaturePage() || 0)) {
                <div
                    class="absolute inset-0 pointer-events-none"
                    [style.z-index]="layerPaintZ('signature', 120)"
                    [style.visibility]="layerVisibility('signature')"
                    [style.opacity]="layerPeekOpacity('signature')"
                >
                    <div
                        data-overlay-box
                        data-overlay-id="signature"
                        class="absolute"
                        [class.cursor-move]="isOverlayChosen('signature')"
                        [class.cursor-pointer]="clickable() && !isOverlaySelected('signature')"
                        [class.layer-quiet]="isLayerQuiet('signature')"
                        [class.pointer-events-auto]="clickable() && !isLayerQuiet('signature')"
                        [style.pointer-events]="isLayerQuiet('signature') ? 'none' : null"
                        [style.left.px]="viewSignatureX"
                        [style.top.px]="viewSignatureY"
                        [style.width.px]="viewSignatureWidth"
                        [style.height.px]="viewSignatureHeight"
                        [style.outline]="signatureOverlayBorder"
                        style="outline-offset: 6px"
                        (pointerdown)="startMove($event, 'signature')"
                        (click)="selectOverlay('signature', $event)"
                        (contextmenu)="onOverlayContextMenu('signature', $event)"
                    >
                        <img
                            [src]="signatureImage()"
                            class="w-full h-full object-contain pointer-events-none select-none"
                            draggable="false"
                        />
                        @if (isOverlaySelected('signature') && !isLayerQuiet('signature')) {
                            <div
                                data-overlay-handle
                                class="absolute bottom-[-19px] right-[-19px] z-30 flex h-6 w-6 cursor-nwse-resize items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                (pointerdown)="startResize($event, 'signature')"
                            >
                                <mat-icon
                                    class="!text-[16px] !w-4 !h-4 text-indigo-500 rotate-90"
                                    style="pointer-events: none"
                                    >open_in_full</mat-icon
                                >
                            </div>
                        }
                    </div>
                </div>
            }

            <!-- Logo stays on the first sheet. Company logos repeat in the header of every page. -->
            @if (hasHeaderLogos() && clickable() && !thumbnailMode()) {
                <div
                    class="pointer-events-none absolute left-0 right-0 z-[840] border-b border-dashed border-stone-300"
                    [style.top.px]="headerBandTopView()"
                    [style.height.px]="headerBandHeightView()"
                ></div>
            }
            @if (headerLogoViews().length) {
                @for (logo of headerLogoViews(); track logo.id) {
                    <div
                        class="pointer-events-none absolute inset-0"
                        [style.z-index]="layerPaintZ(headerOverlayId(logo.id), 850)"
                        [style.visibility]="layerVisibility(headerOverlayId(logo.id))"
                        [style.opacity]="layerPeekOpacity(headerOverlayId(logo.id))"
                    >
                        <div
                            data-overlay-box
                            [attr.data-overlay-id]="headerOverlayId(logo.id)"
                            class="absolute"
                            [class.cursor-ew-resize]="clickable()"
                            [class.layer-quiet]="isLayerQuiet(headerOverlayId(logo.id))"
                            [class.pointer-events-auto]="clickable() && !isLayerQuiet(headerOverlayId(logo.id))"
                            [style.pointer-events]="isLayerQuiet(headerOverlayId(logo.id)) ? 'none' : null"
                            [style.left.px]="logo.viewX"
                            [style.top.px]="logo.viewY"
                            [style.width.px]="logo.viewWidth"
                            [style.height.px]="logo.viewHeight"
                            [style.outline]="headerLogoBorder(logo.id)"
                            style="outline-offset: 6px"
                            (pointerdown)="startHeaderLogoMove($event, logo.id)"
                            (pointermove)="onHeaderLogoMove($event)"
                            (pointerup)="stopHeaderLogoMove($event)"
                            (pointercancel)="stopHeaderLogoMove($event)"
                            (click)="selectOverlay(headerOverlayId(logo.id), $event)"
                            (contextmenu)="onOverlayContextMenu(headerOverlayId(logo.id), $event)"
                        >
                            <img
                                [src]="logo.src"
                                alt=""
                                class="h-full w-full object-contain pointer-events-none select-none"
                                draggable="false"
                            />
                            @if (clickable() && isOverlaySelected(headerOverlayId(logo.id)) && !isLayerQuiet(headerOverlayId(logo.id))) {
                                <div
                                    data-overlay-handle
                                    class="absolute bottom-[-19px] right-[-19px] z-30 flex h-6 w-6 cursor-nwse-resize items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                    (pointerdown)="startHeaderLogoResize($event, logo.id)"
                                    (pointermove)="onHeaderLogoResize($event)"
                                    (pointerup)="stopHeaderLogoResize($event)"
                                    (pointercancel)="stopHeaderLogoResize($event)"
                                >
                                    <mat-icon
                                        class="!h-4 !w-4 !text-[16px] rotate-90 text-indigo-500"
                                        style="pointer-events: none"
                                        >open_in_full</mat-icon
                                    >
                                </div>
                            }
                        </div>
                    </div>
                }
            }
            @if (isFirst && logoEnabled() && logoUrl() && !headerLogoViews().length) {
                <div
                    class="absolute inset-0 pointer-events-none"
                    [style.z-index]="layerPaintZ('logo', 80)"
                    [style.visibility]="layerVisibility('logo')"
                    [style.opacity]="layerPeekOpacity('logo')"
                >
                    <div
                        data-overlay-box
                        data-overlay-id="logo"
                        class="absolute"
                        [class.cursor-move]="isOverlayChosen('logo')"
                        [class.cursor-pointer]="clickable() && !isOverlaySelected('logo')"
                        [class.layer-quiet]="isLayerQuiet('logo')"
                        [class.pointer-events-auto]="clickable() && !isLayerQuiet('logo')"
                        [style.pointer-events]="isLayerQuiet('logo') ? 'none' : null"
                        [class.group]="isOverlaySelected('logo')"
                        [style.left.px]="viewLogoX"
                        [style.top.px]="viewLogoY"
                        [style.width.px]="viewLogoWidth"
                        [style.height.px]="viewLogoHeight"
                        [style.outline]="logoOverlayBorder"
                        style="outline-offset: 6px"
                        (pointerdown)="startMove($event, 'logo')"
                        (click)="selectOverlay('logo', $event)"
                        (contextmenu)="onOverlayContextMenu('logo', $event)"
                    >
                        <img
                            [src]="logoUrl()"
                            alt="Logo"
                            class="h-full w-full object-contain pointer-events-none select-none"
                            [style.transform]="logoRotateStyle"
                            draggable="false"
                        />
                        @if (isOverlaySelected('logo') && !isLayerQuiet('logo')) {
                            <div
                                data-overlay-handle
                                class="absolute left-1/2 z-30 flex h-6 w-6 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                [style.top.px]="rotateHandleTop(viewLogoY)"
                                (pointerdown)="startRotate($event, 'logo')"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 !text-[16px] text-indigo-500"
                                    style="pointer-events: none"
                                    >rotate_right</mat-icon
                                >
                            </div>
                            <div
                                data-overlay-handle
                                class="absolute bottom-[-19px] right-[-19px] z-30 flex h-6 w-6 cursor-nwse-resize items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                (pointerdown)="startResize($event, 'logo')"
                            >
                                <mat-icon
                                    class="!h-4 !w-4 !text-[16px] rotate-90 text-indigo-500"
                                    style="pointer-events: none"
                                    >open_in_full</mat-icon
                                >
                            </div>
                        }
                    </div>
                </div>
            }

            @for (image of sheetImagesForPage(pageIndex); track image.id) {
                    @if (image.src) {
                        <div
                            class="absolute inset-0 pointer-events-none"
                            data-sheet-image
                            [attr.data-sheet-image-page]="image.page ?? 0"
                            [style.z-index]="layerPaintZ(sheetOverlayId(image.id), image.zIndex || 48)"
                            [style.visibility]="layerVisibility(sheetOverlayId(image.id))"
                            [style.opacity]="layerPeekOpacity(sheetOverlayId(image.id))"
                        >
                            <div
                                data-overlay-box
                                [attr.data-overlay-id]="sheetOverlayId(image.id)"
                                class="absolute"
                                [class.cursor-move]="isOverlayChosen(sheetOverlayId(image.id))"
                                [class.cursor-pointer]="clickable() && !isOverlaySelected(sheetOverlayId(image.id))"
                                [class.layer-quiet]="isLayerQuiet(sheetOverlayId(image.id))"
                                [class.pointer-events-auto]="clickable() && !isLayerQuiet(sheetOverlayId(image.id))"
                                [style.pointer-events]="isLayerQuiet(sheetOverlayId(image.id)) ? 'none' : null"
                                [class.group]="isOverlaySelected(sheetOverlayId(image.id))"
                                [style.left.px]="sheetImageView(image).x"
                                [style.top.px]="sheetImageView(image).y"
                                [style.width.px]="sheetImageView(image).width"
                                [style.height.px]="sheetImageView(image).height"
                                [style.outline]="sheetImageBorder(image.id)"
                                style="outline-offset: 6px"
                                (pointerdown)="startMove($event, sheetOverlayId(image.id))"
                                (click)="selectOverlay(sheetOverlayId(image.id), $event)"
                                (contextmenu)="onOverlayContextMenu(sheetOverlayId(image.id), $event)"
                            >
                                @if (jumpHref(image); as href) {
                                    <a
                                        class="report-jump"
                                        [class.report-jump--edit]="clickable() && !printCapture()"
                                        [class.pointer-events-auto]="!clickable() || printCapture()"
                                        [href]="href"
                                        [attr.target]="isExternalJump(href) ? '_blank' : null"
                                        [attr.rel]="isExternalJump(href) ? 'noopener noreferrer' : null"
                                        (click)="onJumpClick($event)"
                                    ></a>
                                }
                                <img
                                    [src]="sheetImageSrc(image)"
                                    alt=""
                                    class="h-full w-full object-contain pointer-events-none select-none"
                                    [style.transform]="'rotate(' + (image.rotation || 0) + 'deg)'"
                                    draggable="false"
                                />
                                @if (isOverlaySelected(sheetOverlayId(image.id)) && !isLayerQuiet(sheetOverlayId(image.id))) {
                                    <div
                                        data-overlay-handle
                                        class="absolute left-1/2 z-30 flex h-6 w-6 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                        [style.top.px]="rotateHandleTop(sheetImageView(image).y)"
                                        (pointerdown)="startRotate($event, sheetOverlayId(image.id))"
                                    >
                                        <mat-icon
                                            class="!h-4 !w-4 !text-[16px] text-indigo-500"
                                            style="pointer-events: none"
                                            >rotate_right</mat-icon
                                        >
                                    </div>
                                    <div
                                        data-overlay-handle
                                        class="absolute bottom-[-19px] right-[-19px] z-30 flex h-6 w-6 cursor-nwse-resize items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                        (pointerdown)="startResize($event, sheetOverlayId(image.id))"
                                    >
                                        <mat-icon
                                            class="!h-4 !w-4 !text-[16px] rotate-90 text-indigo-500"
                                            style="pointer-events: none"
                                            >open_in_full</mat-icon
                                        >
                                    </div>
                                }
                            </div>
                        </div>
                    }
                }

            <!-- Top page number (every page when configured) -->
            @if (showPageNumbers() && pageNumberPosition().startsWith('top')) {
                <div
                    data-report-top-chrome
                    class="px-8 pt-4 text-[10px] text-gray-400"
                    [style.position]="hasFreeLayout() ? 'absolute' : null"
                    [style.top.px]="hasFreeLayout() ? 0 : null"
                    [style.left.px]="hasFreeLayout() ? 0 : null"
                    [style.right.px]="hasFreeLayout() ? 0 : null"
                    [style.z-index]="hasFreeLayout() ? '1' : null"
                    [style.pointer-events]="hasFreeLayout() ? 'none' : null"
                    [style.text-align]="
                        pageNumberPosition() === 'top-left'
                            ? 'left'
                            : pageNumberPosition() === 'top-right'
                              ? 'right'
                              : 'center'
                    "
                >
                    <div
                        [class.border-b]="pageNumberDivider()"
                        [class.border-gray-200]="pageNumberDivider()"
                        [class.pb-2]="pageNumberDivider()"
                    >
                        {{ 'smartReport.pageOf' | transloco: { current: pageIndex + 1, total: count } }}
                    </div>
                </div>
            }

            <div
                data-report-page-inner
                class="min-h-0"
                [class.relative]="!hasFreeLayout()"
                [class.flex]="!hasFreeLayout()"
                [class.flex-1]="!hasFreeLayout()"
                [class.flex-col]="!hasFreeLayout()"
                [class.absolute]="hasFreeLayout()"
                [class.inset-0]="hasFreeLayout()"
                [class.p-8]="!hasFreeLayout()"
                [class.overflow-hidden]="!hasFreeLayout()"
                [class.overflow-visible]="hasFreeLayout()"
                [style.box-shadow]="clickable() && reorderable() ? 'inset 0 0 0 1px rgba(99, 102, 241, 0.25)' : null"
            >
                <!-- Flow layout keeps content below the logo. Free placement uses the whole sheet. -->
                @if (!hasFreeLayout() && isFirst && viewContentPaddingTop > 0) {
                    <div [style.height.px]="viewContentPaddingTop"></div>
                }

                <!-- Empty state (only when no sections at all) -->
                @if (isFirst && (template().sections?.length ?? 0) === 0) {
                    <div class="flex flex-col items-center justify-center h-64 text-gray-300">
                        <mat-icon class="!text-5xl !w-14 !h-14 mb-3">description</mat-icon>
                        <p class="text-sm">{{ 'smartReport.noSectionsToPreview' | transloco }}</p>
                    </div>
                }

                @for (section of pageSections; track section.id) {
                    @if (!isPageAnchor(section)) {
                    <div
                        data-report-section
                        [id]="flowContinuation(section, pageIndex) ? null : jumpAnchorId(section.id)"
                        [class.layer-quiet]="isLayerQuiet('sec:' + section.id)"
                        [class.is-text-editing]="editingText()?.sectionId === section.id"
                        [attr.data-section-id]="section.id"
                        [attr.data-section-type]="section.type"
                        [attr.data-design-top]="sectionDesignTop(section, pageIndex)"
                        [attr.data-design-height]="sectionDesignHeight(section, pageIndex)"
                        [attr.data-design-rows]="sectionDesignRows(section, pageIndex)"
                        [attr.data-design-sized]="designSized(section) ? '1' : null"
                        [attr.data-flow]="sectionFlowsInPrint(section) ? '1' : null"
                        [class.relative]="!hasFreeLayout()"
                        [class.absolute]="hasFreeLayout()"
                        [style.pointer-events]="flowContinuation(section, pageIndex) || (draggingSectionId() && draggingSectionId() !== section.id) ? 'none' : null"
                        [style.touch-action]="reorderable() ? 'none' : null"
                        [class.mb-3]="!hasFreeLayout()"
                        [class.cursor-pointer]="clickable() && !reorderable()"
                        [class.select-none]="reorderable()"
                        [class.report-move-hand]="showsSectionMoveHand(section)"
                        [class.is-grabbing]="draggingSectionId() === section.id"
                        [class.cursor-grabbing]="draggingSectionId() === section.id"
                        [class.opacity-90]="draggingSectionId() === section.id"
                        [class.selection-outline]="showsSectionOutline(section) && !flowContinuation(section, pageIndex)"
                        [class.selection-outline-tight]="hugsText(section)"
                        [style.background-color]="isShapeSection(section) ? null : sectionFrameBackground(section)"
                        [style.border]="isShapeSection(section) ? 'none' : sectionFrameBorder(section)"
                        [style.border-radius.px]="isShapeSection(section) ? 0 : sectionFrameRadius(section)"
                        [style.padding]="isShapeSection(section) ? '0' : sectionFramePadding(section)"
                        [style.--report-table-border]="richTableChrome(section).borderColor"
                        [style.--report-table-border-width]="richTableChrome(section).borderWidth + 'px'"
                        [style.--report-table-header-bg]="richTableChrome(section).headerBackground"
                        [style.--report-table-header-color]="richTableChrome(section).headerColor"
                        [style.--report-table-cell-bg]="richTableChrome(section).cellBackground"
                        [style.--report-table-cell-color]="richTableChrome(section).cellColor"
                        [ngStyle]="sectionHostStyle(section, pageIndex)"
                        (click)="onSectionActivate(section, $event)"
                        (contextmenu)="onSectionContextMenu(section, $event)"
                        (pointerdown)="onSectionPointerDown(section, $event)"
                    >
                        @if (showsSectionMoveHand(section) && showsSectionOutline(section) && !flowContinuation(section, pageIndex)) {
                            <ng-container
                                [ngTemplateOutlet]="selectionMoveRing"
                                [ngTemplateOutletContext]="{ mode: hugsText(section) ? 'tight' : 'section' }"
                            ></ng-container>
                        }
                        @if (jumpHref(section); as href) {
                            <a
                                class="report-jump"
                                [class.report-jump--edit]="clickable() && !printCapture()"
                                [href]="href"
                                [attr.target]="isExternalJump(href) ? '_blank' : null"
                                [attr.rel]="isExternalJump(href) ? 'noopener noreferrer' : null"
                                (click)="onJumpClick($event)"
                            ></a>
                        }
                        @if (clickable() && reorderable() && !flowContinuation(section, pageIndex) && !isLayerQuiet('sec:' + section.id) && (isSectionChosen(section) || draggingSectionId() === section.id)) {
                            <div
                                data-print-hide
                                data-move-badge
                                class="absolute z-30 flex h-5 w-5 items-center justify-center rounded-full border border-indigo-200 bg-white text-indigo-500 shadow-sm"
                                [style.left.px]="moveBadgeOffset(section.frame?.x)"
                                [style.top.px]="moveBadgeOffset(section.frame?.y)"
                                title="Mover"
                            >
                                <mat-icon class="!h-3 !w-3 !text-[12px]" style="pointer-events: none">open_with</mat-icon>
                            </div>
                        }
                        @if (clickable() && isShapeSection(section) && selectedSectionId() === section.id && !isLayerQuiet('sec:' + section.id)) {
                            <div
                                data-print-hide
                                data-section-handle
                                class="absolute left-1/2 z-30 flex h-6 w-6 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                [style.top.px]="rotateHandleTop(section.frame?.y)"
                                (pointerdown)="startSectionRotate(section, $event)"
                            >
                                <mat-icon class="!h-4 !w-4 !text-[16px] text-indigo-500" style="pointer-events: none">rotate_right</mat-icon>
                            </div>
                            <button
                                type="button"
                                data-print-hide
                                data-section-handle
                                class="absolute left-[-8px] top-[-8px] z-30 h-4 w-4 cursor-nwse-resize rounded-sm border border-indigo-400 bg-white shadow"
                                (pointerdown)="startSectionResize(section, $event, 'nw')"
                            ></button>
                            <button
                                type="button"
                                data-print-hide
                                data-section-handle
                                class="absolute right-[-8px] top-[-8px] z-30 h-4 w-4 cursor-nesw-resize rounded-sm border border-indigo-400 bg-white shadow"
                                (pointerdown)="startSectionResize(section, $event, 'ne')"
                            ></button>
                            <button
                                type="button"
                                data-print-hide
                                data-section-handle
                                class="absolute bottom-[-8px] left-[-8px] z-30 h-4 w-4 cursor-nesw-resize rounded-sm border border-indigo-400 bg-white shadow"
                                (pointerdown)="startSectionResize(section, $event, 'sw')"
                            ></button>
                            <button
                                type="button"
                                data-print-hide
                                data-section-handle
                                class="absolute bottom-[-8px] right-[-8px] z-30 h-4 w-4 cursor-nwse-resize rounded-sm border border-indigo-400 bg-white shadow"
                                (pointerdown)="startSectionResize(section, $event, 'se')"
                            ></button>
                        }
                        @if (
                            clickable() &&
                            reorderable() &&
                            hasFreeLayout() &&
                            !isShapeSection(section) &&
                            !isLayerQuiet('sec:' + section.id) &&
                            selectedSectionId() === section.id &&
                            (!selectedCellKey() || stretchesAsTable(section)) &&
                            !draggingSectionId()
                        ) {
                            @if (isTextBlock(section)) {
                                <div
                                    data-print-hide
                                    data-section-handle
                                    class="absolute left-1/2 z-30 flex h-6 w-6 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-indigo-300 bg-white shadow-md hover:bg-indigo-50"
                                    [style.top.px]="rotateHandleTop(section.frame?.y)"
                                    (pointerdown)="startSectionRotate(section, $event)"
                                >
                                    <mat-icon class="!h-4 !w-4 !text-[16px] text-indigo-500" style="pointer-events: none">rotate_right</mat-icon>
                                </div>
                            }
                            @if (isTextBlock(section) && !sectionHasRichTable(section)) {
                                <button
                                    type="button"
                                    data-print-hide
                                    data-section-handle
                                    [attr.aria-label]="'smartReport.resizeBlock' | transloco"
                                    [title]="'smartReport.resizeBlock' | transloco"
                                    class="absolute bottom-[-14px] right-[-14px] z-30 h-3.5 w-3.5 cursor-nwse-resize rounded-sm border border-indigo-400 bg-white shadow"
                                    (pointerdown)="startSectionResize(section, $event, 'se')"
                                ></button>
                            }
                            @if ((!isTextBlock(section) || sectionHasRichTable(section)) && !flowContinuation(section, pageIndex)) {
                            @for (handle of blockResizeHandles; track handle.id) {
                                <button
                                    type="button"
                                    data-print-hide
                                    data-section-handle
                                    [attr.aria-label]="'smartReport.resizeBlock' | transloco"
                                    [title]="'smartReport.resizeBlock' | transloco"
                                    class="absolute z-30 border border-indigo-400 bg-white shadow"
                                    [ngClass]="handle.cls"
                                    (pointerdown)="startSectionResize(section, $event, handle.id)"
                                ></button>
                            }
                            }
                        }
                        @if (isSectionDropBefore(section)) {
                            <div class="pointer-events-none absolute left-1 right-1 top-0 z-20 h-1 rounded-full bg-indigo-500"></div>
                        }
                        @if (isSectionDropAfter(section)) {
                            <div class="pointer-events-none absolute bottom-0 left-1 right-1 z-20 h-1 rounded-full bg-indigo-500"></div>
                        }
                        @if (keepsDrawnFrame(section)) {
                            <div
                                data-section-clip
                                class="absolute inset-0"
                                [class.overflow-hidden]="!flowSliceKeepsEdge(section, pageIndex)"
                                [class.overflow-visible]="flowSliceKeepsEdge(section, pageIndex)"
                            >
                                <ng-container
                                    [ngTemplateOutlet]="sectionBody"
                                    [ngTemplateOutletContext]="{ section: section, measure: false, pageIndex: pageIndex }"
                                ></ng-container>
                            </div>
                        } @else {
                            <ng-container
                                [ngTemplateOutlet]="sectionBody"
                                [ngTemplateOutletContext]="{ section: section, measure: false, pageIndex: pageIndex }"
                            ></ng-container>
                        }
                    </div>
                    }
                }

                @if (alignmentGuides().length) {
                    @for (guide of alignmentGuides(); track guide.axis + ':' + guide.page + ':' + guide.at) {
                        @if (guide.page === pageIndex) {
                            <div
                                data-print-hide
                                class="pointer-events-none absolute z-[1200]"
                                [style.left.px]="guide.axis === 'x' ? guide.at : 0"
                                [style.top.px]="guide.axis === 'y' ? guide.at : 0"
                                [style.width]="guide.axis === 'y' ? '100%' : '0px'"
                                [style.height]="guide.axis === 'x' ? '100%' : '0px'"
                                [style.border-left]="guide.axis === 'x' ? '1px dashed #e11d48' : null"
                                [style.border-top]="guide.axis === 'y' ? '1px dashed #e11d48' : null"
                            ></div>
                        }
                    }
                }

                <!-- Footer (every page). Text on the sheet, under icons and images. -->
                @if (hasBottomChrome()) {
                    <div
                        data-report-footer
                        class="shrink-0"
                        [class.mt-auto]="!hasFreeLayout()"
                        [class.pb-6]="!hasFreeLayout()"
                        [class.px-0]="!hasFreeLayout()"
                        [style.position]="hasFreeLayout() ? 'absolute' : null"
                        [style.left.px]="hasFreeLayout() ? 0 : null"
                        [style.right.px]="hasFreeLayout() ? 0 : null"
                        [style.bottom.px]="hasFreeLayout() ? 0 : null"
                        [style.z-index]="hasFreeLayout() ? '1' : null"
                        [style.pointer-events]="hasFreeLayout() ? 'none' : null"
                        [style.padding-left.px]="hasFreeLayout() ? 32 : null"
                        [style.padding-right.px]="hasFreeLayout() ? 32 : null"
                        [style.padding-bottom.px]="hasFreeLayout() ? 24 : null"
                    >
                        @if (legend() || termsAndConditions()) {
                            <div class="w-full min-w-0 border-t border-gray-200 pt-3 mb-2 space-y-1.5">
                                @if (legend()) {
                                    <p
                                        class="text-[10px] text-gray-500 leading-relaxed whitespace-pre-wrap m-0 w-full min-w-0 font-medium"
                                        [style.text-align]="legendPosition()"
                                        [innerHTML]="autolinkSafeHtml(legend())"
                                    ></p>
                                }
                                @if (termsAndConditions()) {
                                    <p
                                        class="text-[9px] text-gray-400 leading-relaxed whitespace-pre-wrap m-0 w-full min-w-0"
                                        [style.text-align]="termsPosition()"
                                        [innerHTML]="autolinkSafeHtml(termsAndConditions())"
                                    ></p>
                                }
                            </div>
                        }
                        @if (showPageNumbers() && pageNumberPosition().startsWith('bottom')) {
                            <div
                                class="text-[10px] text-gray-400"
                                [class.border-t]="pageNumberDivider()"
                                [class.border-gray-200]="pageNumberDivider()"
                                [class.pt-3]="pageNumberDivider()"
                                [style.text-align]="footerAlign(pageNumberPosition())"
                            >
                                {{ 'smartReport.pageOf' | transloco: { current: pageIndex + 1, total: count } }}
                            </div>
                        }
                    </div>
                }
            </div>
        </div>
    }
</div>
</div>
    @if (reorderable() && !printCapture() && !thumbnailMode()) {
        <div class="mx-auto mt-4 flex flex-wrap items-center justify-center gap-2">
            @if (canRemoveLastPage()) {
                <button
                    type="button"
                    class="flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-3 py-1.5 text-[11px] font-medium text-rose-800 shadow-sm hover:border-rose-400 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950"
                    (click)="emitRemovePage($event)"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[15px]">delete</mat-icon>
                    {{ 'visitaGuide.layoutRemovePage' | transloco }}
                </button>
            }
            <button
                type="button"
                class="flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-[11px] font-medium text-stone-700 shadow-sm hover:border-stone-400 hover:bg-stone-50 dark:border-gray-600 dark:bg-gray-900 dark:text-stone-200 dark:hover:bg-gray-800"
                (click)="emitAddPage($event)"
            >
                <mat-icon class="!h-3.5 !w-3.5 !text-[15px]">note_add</mat-icon>
                {{ 'visitaGuide.layoutAddPage' | transloco }}
            </button>
        </div>
    }

<!--
    Off-screen measurement container.
    Renders every section once at A4 width with the same horizontal padding
    used in the visible cards so we can measure each section's natural
    height and bin-pack them into pages. Hidden but still laid out so
    getBoundingClientRect returns real values.
-->
@if (!thumbnailMode() && !hasFreeLayout()) {
<div
    aria-hidden="true"
    class="px-8 sm:px-10 lg:px-12"
    style="
        position: absolute;
        left: -100000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
    "
    [style.width]="measureWidthCss()"
>
    @for (section of template().sections || []; track section.id) {
        <div
            #measureSection
            [attr.data-section-id]="section.id"
            [style.background-color]="sectionFrameBackground(section)"
            [style.border]="sectionFrameBorder(section)"
            [style.border-radius.px]="sectionFrameRadius(section)"
            [style.padding]="sectionFramePadding(section)"
        >
            <ng-container
                [ngTemplateOutlet]="sectionBody"
                [ngTemplateOutletContext]="{ section: section, measure: true }"
            ></ng-container>
        </div>
    }

    @if (hasBottomChrome()) {
        <div #measureLegend class="pb-6">
            @if (legend() || termsAndConditions()) {
                <div class="w-full min-w-0 border-t border-gray-200 pt-3 mb-2 space-y-1.5">
                    @if (legend()) {
                        <p
                            class="text-[10px] text-gray-500 leading-relaxed whitespace-pre-wrap m-0 w-full min-w-0 font-medium"
                            [style.text-align]="legendPosition()"
                            [innerHTML]="autolinkSafeHtml(legend())"
                        ></p>
                    }
                    @if (termsAndConditions()) {
                        <p
                            class="text-[9px] text-gray-400 leading-relaxed whitespace-pre-wrap m-0 w-full min-w-0"
                            [style.text-align]="termsPosition()"
                            [innerHTML]="autolinkSafeHtml(termsAndConditions())"
                        ></p>
                    }
                </div>
            }
            @if (showPageNumbers() && pageNumberPosition().startsWith('bottom')) {
                <div
                    class="text-[10px] text-gray-400"
                    [class.border-t]="pageNumberDivider()"
                    [class.border-gray-200]="pageNumberDivider()"
                    [class.pt-3]="pageNumberDivider()"
                    [style.text-align]="footerAlign(pageNumberPosition())"
                >
                    {{ 'smartReport.pageOf' | transloco: { current: 1, total: 1 } }}
                </div>
            }
        </div>
    }
</div>
}

<!--
    One definition per section type, used by both the visible cards and the
    off-screen measurement pass. Previously each type was written twice, which meant
    a block could measure at one height and display at another.

    The rich data types render as an outline rather than a facsimile: exact
    typography, page breaks and conditional colours come from the backend renderer,
    which the builder shows in its "Exact" iframe. The canvas only needs enough to
    recognize, select and reorder a block.
-->
<!-- Grab strip on the selection line. The outline itself does not receive the pointer. -->
<ng-template #selectionMoveRing let-mode="mode">
    <div
        data-print-hide
        class="selection-move-ring"
        [class.selection-move-ring-tight]="mode === 'tight'"
        [class.selection-move-ring-cell]="mode === 'cell'"
    >
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
</ng-template>

<!-- Edge handles on the selected cell. \`axes\` is any of 'x' (grid columns), 'y' (height), 'w' (table column width). -->
<ng-template #cellResizeHandles let-section="section" let-key="key" let-axes="axes" let-measure="measure">
    @if (!measure && clickable() && reorderable() && isCellSelected(section, key) && !isLayerQuiet('sec:' + section.id)) {
        @if (axes.includes('x') || axes.includes('w')) {
            <button
                type="button"
                data-print-hide
                data-cell-handle
                [attr.aria-label]="'smartReport.resizeCellWidth' | transloco"
                [title]="'smartReport.resizeCellWidth' | transloco"
                class="absolute right-[-7px] top-1/2 z-20 h-3.5 w-3.5 -translate-y-1/2 cursor-ew-resize rounded-sm border border-indigo-400 bg-white shadow"
                (pointerdown)="startCellResize(section, key, axes.includes('w') ? 'w' : 'x', $event)"
                (dblclick)="resetCellSize(section, key, axes.includes('w') ? 'w' : 'x', $event)"
                (click)="$event.stopPropagation()"
            ></button>
        }
        @if (axes.includes('y')) {
            <button
                type="button"
                data-print-hide
                data-cell-handle
                [attr.aria-label]="'smartReport.resizeCellHeight' | transloco"
                [title]="'smartReport.resizeCellHeight' | transloco"
                class="absolute bottom-[-7px] left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 cursor-ns-resize rounded-sm border border-indigo-400 bg-white shadow"
                (pointerdown)="startCellResize(section, key, 'y', $event)"
                (dblclick)="resetCellSize(section, key, 'y', $event)"
                (click)="$event.stopPropagation()"
            ></button>
        }
    }
</ng-template>
<ng-template #sectionBody let-section="section" let-measure="measure" let-pageIndex="pageIndex">
    @if (isThemeSection(section)) {
        <report-theme-block
            [section]="section"
            [theme]="themeId()"
            [tokens]="themeTokens()"
            [score]="themeScore()"
            [format]="themeScoreFormat()"
            [enabled]="themeScoreEnabled()"
            [editable]="clickable() && !printCapture() && !thumbnailMode()"
            (inlineEdit)="themeInlineEdit.emit($event)"
        />
    }
    @if (section.type === 'header') {
        <div
            [class.mb-4]="!hasFreeLayout()"
            [class.w-fit]="hasFreeLayout() && !sectionHasRichTable(section) && !textWrapsInBox(section)"
            [class.w-full]="sectionHasRichTable(section) || textWrapsInBox(section)"
            [style.text-align]="roleTextAlign(section, 'title')"
            [style.max-width.px]="hasFreeLayout() && !sectionHasRichTable(section) ? textHugMaxCss(section) : null"
        >
            <div
                data-sheet-role="title"
                [style.font-size.px]="roleFontSize(section, 'title')"
                [style.font-weight]="roleFontWeight(section, 'title')"
                [style.font-style]="roleFontStyle(section, 'title')" [style.text-decoration]="roleTextDecoration(section, 'title')"
                [style.font-family]="roleFontFamily(section, 'title')"
                [style.color]="roleColor(section, 'title')"
                [style.--report-link-color]="roleLinkColor(section, 'title')"
                [style.max-width.px]="hasFreeLayout() ? textHugMaxCss(section) : null"
                class="leading-tight"
                [class.inline-block]="!textWrapsInBox(section)"
                [class.block]="textWrapsInBox(section)"
                [class.whitespace-pre-wrap]="!sectionHasRichTable(section)"
                [class.whitespace-normal]="sectionHasRichTable(section)"
                [class.max-w-full]="!hasFreeLayout() || sectionHasRichTable(section) || textWrapsInBox(section)"
                [class.w-full]="sectionHasRichTable(section) || textWrapsInBox(section)"
                [class.ring-1]="isTitleSelected(section)"
                [class.ring-inset]="isTitleSelected(section)"
                [class.ring-indigo-400]="isTitleSelected(section)"
                [class.rounded-sm]="isTitleSelected(section)"
                (contextmenu)="onTitleContextMenu(section, $event)"
            >
                <ng-container
                    [ngTemplateOutlet]="sheetText"
                    [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.staticContent || section.label || ('smartReport.untitled' | transloco), measure, true)"
                ></ng-container>
            </div>
        </div>
    }

    @if (section.type === 'text') {
        <div
            [class.mb-3]="!hasFreeLayout()"
            [class.w-fit]="hasFreeLayout() && !sectionHasRichTable(section) && !textWrapsInBox(section)"
            [class.w-full]="sectionHasRichTable(section) || textWrapsInBox(section)"
        >
            <div
                [style.font-size.px]="roleFontSize(section, 'title')"
                [style.font-weight]="roleFontWeight(section, 'title')"
                [style.font-style]="roleFontStyle(section, 'title')" [style.text-decoration]="roleTextDecoration(section, 'title')"
                [style.font-family]="roleFontFamily(section, 'title')"
                [style.text-align]="roleTextAlign(section, 'title')"
                [style.color]="roleColor(section, 'title')"
                [style.--report-link-color]="roleLinkColor(section, 'title')"
                [style.max-width.px]="hasFreeLayout() && !sectionHasRichTable(section) ? textHugMaxCss(section) : null"
                class="leading-relaxed"
                [class.whitespace-pre-wrap]="!sectionHasRichTable(section)"
                [class.whitespace-normal]="sectionHasRichTable(section)"
                [class.inline-block]="hasFreeLayout() && !sectionHasRichTable(section) && !textWrapsInBox(section)"
                [class.block]="textWrapsInBox(section)"
                [class.w-full]="sectionHasRichTable(section) || textWrapsInBox(section)"
                [class.max-w-full]="sectionHasRichTable(section) || textWrapsInBox(section)"
            >
                <ng-container
                    [ngTemplateOutlet]="sheetText"
                    [ngTemplateOutletContext]="sheetTextContext(section, 'body', section.staticContent || ('smartReport.textContent' | transloco), measure, true)"
                ></ng-container>
            </div>
        </div>
    }

    @if (section.type === 'field') {
        <div
            class="min-w-0 px-2 py-1.5"
            [class.flex]="isPairInline(section)"
            [class.flex-row]="isPairInline(section)"
            [class.items-baseline]="isPairInline(section)"
            [class.gap-2]="isPairInline(section)"
            [ngStyle]="rowLineBg(section)"
        >
            <div
                data-field-part="label"
                class="min-w-0 break-words tracking-wide"
                [class.shrink-0]="isPairInline(section)"
                [class.ring-1]="isFieldPartSelected(section, 'label')"
                [class.ring-lime-500]="isFieldPartSelected(section, 'label')"
                [class.rounded-sm]="isFieldPartSelected(section, 'label')"
                [style.font-size.px]="roleFontSize(section, 'label')"
                [style.font-weight]="roleFontWeight(section, 'label')"
                [style.font-style]="roleFontStyle(section, 'label')" [style.text-decoration]="roleTextDecoration(section, 'label')"
                [style.font-family]="roleFontFamily(section, 'label')"
                [style.text-align]="roleTextAlign(section, 'label')"
                [style.color]="roleColor(section, 'label')"
                                [style.--report-link-color]="roleLinkColor(section, 'label')"
            >
                <ng-container
                    [ngTemplateOutlet]="sheetText"
                    [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.label || ('smartReport.field' | transloco), measure)"
                ></ng-container>
            </div>
            <div
                data-field-part="value"
                class="min-w-0 break-words"
                [class.flex-1]="isPairInline(section)"
                [class.ring-1]="isFieldPartSelected(section, 'value')"
                [class.ring-blue-500]="isFieldPartSelected(section, 'value')"
                [class.rounded-sm]="isFieldPartSelected(section, 'value')"
                [style.font-size.px]="roleFontSize(section, 'value')"
                [style.font-weight]="roleFontWeight(section, 'value')"
                [style.font-style]="roleFontStyle(section, 'value')" [style.text-decoration]="roleTextDecoration(section, 'value')"
                [style.font-family]="roleFontFamily(section, 'value')"
                [style.text-align]="roleTextAlign(section, 'value')"
                [style.color]="roleColor(section, 'value')"
                                [style.--report-link-color]="roleLinkColor(section, 'value')"
            >
                <ng-container
                    [ngTemplateOutlet]="sheetText"
                    [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, '__value', resolveDataPath(section.dataPath) || '\u2014'), measure, false, '__value', resolveDataPath(section.dataPath) || '')"
                ></ng-container>
            </div>
        </div>
    }

    @if (section.type === 'table') {
        <div class="mb-4" [style.font-family]="roleFontFamily(section, 'title')" [style.text-align]="roleTextAlign(section, 'title')">
            @if (section.label && !flowContinuation(section, pageIndex)) {
                <h4
                    data-sheet-role="title"
                    class="mb-2 inline-block max-w-full tracking-wide"
                    [style.font-size.px]="roleFontSize(section, 'title')"
                    [style.font-weight]="roleFontWeight(section, 'title')"
                    [style.font-style]="roleFontStyle(section, 'title')" [style.text-decoration]="roleTextDecoration(section, 'title')"
                    [style.color]="roleColor(section, 'title')"
                [style.--report-link-color]="roleLinkColor(section, 'title')"
                    [class.ring-1]="isTitleSelected(section)"
                    [class.ring-inset]="isTitleSelected(section)"
                    [class.ring-indigo-400]="isTitleSelected(section)"
                    [class.rounded-sm]="isTitleSelected(section)"
                    (contextmenu)="onTitleContextMenu(section, $event)"
                >
                    <ng-container
                        [ngTemplateOutlet]="sheetText"
                        [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.label, measure)"
                    ></ng-container>
                </h4>
            }
            <table class="w-full">
                <tbody>
                    @for (row of tableRows(section, pageIndex); track row.key; let rowIndex = $index) {
                        <tr
                            [attr.data-flow-row]="flowRowIndex(section, pageIndex, rowIndex)"
                            [ngStyle]="rowLineBg(section)"
                        >
                            <td
                                class="py-2 pr-4 w-1/3"
                                [style.font-family]="roleFontFamily(section, 'label')"
                                [style.font-size.px]="roleFontSize(section, 'label')"
                                [style.font-weight]="roleFontWeight(section, 'label')"
                                [style.font-style]="roleFontStyle(section, 'label')" [style.text-decoration]="roleTextDecoration(section, 'label')"
                                [style.text-align]="roleTextAlign(section, 'label')"
                                [style.color]="roleColor(section, 'label')"
                                [style.--report-link-color]="roleLinkColor(section, 'label')"
                            >
                                <ng-container
                                    [ngTemplateOutlet]="sheetText"
                                    [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', entryLabel(section, row), measure, false, row.key, row.label)"
                                ></ng-container>
                            </td>
                            <td
                                class="py-2"
                                [style.font-family]="roleFontFamily(section, 'value')"
                                [style.font-size.px]="roleFontSize(section, 'value')"
                                [style.font-weight]="roleFontWeight(section, 'value')"
                                [style.font-style]="roleFontStyle(section, 'value')" [style.text-decoration]="roleTextDecoration(section, 'value')"
                                [style.text-align]="roleTextAlign(section, 'value')"
                                [style.color]="roleColor(section, 'value')"
                                [style.--report-link-color]="roleLinkColor(section, 'value')"
                            >
                                <ng-container
                                    [ngTemplateOutlet]="sheetText"
                                    [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, row.key, row.value), measure, false, row.key, row.value)"
                                ></ng-container>
                            </td>
                        </tr>
                    }
                    @if (resolveTableData(section).length === 0) {
                        <tr>
                            <td colspan="2" class="py-4 text-center text-gray-300 text-xs">
                                {{
                                    'smartReport.noDataAtPath'
                                        | transloco: { path: section.dataPath }
                                }}
                            </td>
                        </tr>
                    }
                </tbody>
            </table>
        </div>
    }

    @if (section.type === 'image') {
        @let framed = hasFreeLayout() && !!displayFrame(section)?.height;
        @let imgSrc = imageSource(section);
        <div
            [class.mb-4]="!framed"
            [class.h-full]="framed"
            [class.w-full]="framed"
            [style.text-align]="roleTextAlign(section, 'title')"
        >
            @if (imgSrc && framed) {
                <img
                    [src]="imgSrc"
                    [alt]="section.label || ('smartReport.image' | transloco)"
                    class="block h-full w-full object-contain"
                    draggable="false"
                />
            } @else if (imgSrc) {
                <img
                    [src]="imgSrc"
                    [alt]="section.label || ('smartReport.image' | transloco)"
                    class="max-h-32 inline-block rounded"
                    style="max-width: 100%"
                />
            } @else {
                <div
                    class="inline-flex items-center justify-center w-48 h-24 bg-gray-100 rounded-lg text-gray-300"
                >
                    <mat-icon class="!text-3xl">image</mat-icon>
                </div>
            }
        </div>
    }

    @if (section.type === 'divider') {
        <hr
            [style.margin-top.px]="dividerMargin(section)"
            [style.margin-bottom.px]="dividerMargin(section)"
            style="border: 0; height: 0"
            [style.border-top]="dividerBorderTop(section)"
        />
    }

    @if (section.type === 'shape' && shapeKind(section) === 'icon') {
        <div
            class="report-icon h-full w-full min-h-[12px] overflow-visible"
            data-report-icon
            [style.transform]="shapeRotateStyle(section)"
            style="transform-origin: center center; line-height: 0"
            [innerHTML]="iconMarkup(section)"
        ></div>
    }

    @if (section.type === 'shape' && shapeKind(section) === 'line') {
        <div class="flex h-full w-full min-h-[8px] items-center overflow-visible">
            <div class="w-full" [style.border-top]="lineStroke(section)"></div>
        </div>
    }

    @if (section.type === 'shape' && shapeKind(section) !== 'icon' && shapeKind(section) !== 'line') {
        <div
            class="h-full w-full min-h-[12px] overflow-visible"
            [style.transform]="shapeRotateStyle(section)"
            style="transform-origin: center center"
        >
            <svg
                viewBox="0 0 100 100"
                class="h-full w-full overflow-visible"
                [attr.preserveAspectRatio]="shapeKeepRatio(section) ? 'xMidYMid meet' : 'none'"
                aria-hidden="true"
            >
                @switch (shapeKind(section)) {
                    @case ('circle') {
                        <ellipse
                            cx="50"
                            cy="50"
                            rx="46"
                            ry="46"
                            [attr.fill]="shapeFill(section)"
                            [attr.stroke]="shapeStroke(section)"
                            [attr.stroke-width]="shapeStrokeWidth(section)"
                            vector-effect="non-scaling-stroke"
                        />
                    }
                    @case ('bullet') {
                        <ellipse
                            cx="50"
                            cy="50"
                            rx="46"
                            ry="46"
                            [attr.fill]="shapeFill(section)"
                            [attr.stroke]="shapeStroke(section)"
                            [attr.stroke-width]="shapeStrokeWidth(section)"
                            vector-effect="non-scaling-stroke"
                        />
                    }
                    @case ('star') {
                        <polygon
                            [attr.fill]="shapeFill(section)"
                            [attr.stroke]="shapeStroke(section)"
                            [attr.stroke-width]="shapeStrokeWidth(section)"
                            vector-effect="non-scaling-stroke"
                            points="50,4 61,38 97,38 68,59 79,95 50,74 21,95 32,59 3,38 39,38"
                        />
                    }
                    @case ('triangle') {
                        <polygon
                            [attr.fill]="shapeFill(section)"
                            [attr.stroke]="shapeStroke(section)"
                            [attr.stroke-width]="shapeStrokeWidth(section)"
                            vector-effect="non-scaling-stroke"
                            points="50,8 94,92 6,92"
                        />
                    }
                    @case ('diamond') {
                        <polygon
                            [attr.fill]="shapeFill(section)"
                            [attr.stroke]="shapeStroke(section)"
                            [attr.stroke-width]="shapeStrokeWidth(section)"
                            vector-effect="non-scaling-stroke"
                            points="50,4 96,50 50,96 4,50"
                        />
                    }
                    @default {
                        <rect
                            x="2"
                            y="2"
                            width="96"
                            height="96"
                            [attr.rx]="shapeRectRadius(section, 'x')"
                            [attr.ry]="shapeRectRadius(section, 'y')"
                            [attr.fill]="shapeFill(section)"
                            [attr.stroke]="shapeStroke(section)"
                            [attr.stroke-width]="shapeStrokeWidth(section)"
                            vector-effect="non-scaling-stroke"
                        />
                    }
                }
            </svg>
        </div>
    }

    @if (section.type === 'spacer') {
        <div [style.height.px]="section.style?.padding || 16"></div>
    }

    <!-- dataTable: derived headings plus two sample rows. -->
    @if (section.type === 'dataTable') {
        <div class="mb-4" [style.font-family]="roleFontFamily(section, 'title')" [style.text-align]="roleTextAlign(section, 'title')">
            @if (section.label && !flowContinuation(section, pageIndex)) {
                <h4
                    data-sheet-role="title"
                    class="mb-2 inline-block max-w-full tracking-wide"
                    [style.font-size.px]="roleFontSize(section, 'title')"
                    [style.font-weight]="roleFontWeight(section, 'title')"
                    [style.font-style]="roleFontStyle(section, 'title')" [style.text-decoration]="roleTextDecoration(section, 'title')"
                    [style.color]="roleColor(section, 'title')"
                [style.--report-link-color]="roleLinkColor(section, 'title')"
                    [class.ring-1]="isTitleSelected(section)"
                    [class.ring-inset]="isTitleSelected(section)"
                    [class.ring-indigo-400]="isTitleSelected(section)"
                    [class.rounded-sm]="isTitleSelected(section)"
                    (contextmenu)="onTitleContextMenu(section, $event)"
                >
                    <ng-container
                        [ngTemplateOutlet]="sheetText"
                        [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.label, measure)"
                    ></ng-container>
                </h4>
            }
            @if (structuralColumns(section).length > 0) {
                @let dtColumns = structuralColumns(section);
                @let dtRecords = structuralRecords(section);
                <table class="w-full max-w-full table-fixed border-collapse">
                    <colgroup>
                        @for (column of dtColumns; track column.key) {
                            <col [style.width]="columnShareWidth(section, dtColumns, '', column.key, dtRecords)" />
                        }
                    </colgroup>
                    <thead>
                        <tr [class.border-b-2]="sectionShowsRowLines(section)" [style.border-color]="primaryColor()">
                            @for (column of dtColumns; track column.key) {
                                <th
                                    class="relative min-w-0 text-left align-top leading-snug [overflow-wrap:break-word] [word-break:normal]"
                                    [class.ring-1]="isCellSelected(section, column.key, 'label')"
                                    [class.ring-lime-500]="isCellSelected(section, column.key, 'label')"
                                    [style.width]="columnShareWidth(section, dtColumns, '', column.key, dtRecords)"
                                    [style.padding-left.px]="tableDensityPadX(dtColumns.length)"
                                    [style.padding-right.px]="tableDensityPadX(dtColumns.length)"
                                    [style.padding-top.px]="tableDensityPadY(dtColumns.length)"
                                    [style.padding-bottom.px]="tableDensityPadY(dtColumns.length)"
                                    [style.font-family]="roleFontFamily(section, 'label')"
                                    [style.font-size.px]="tableDensityFontSize(section, 'label', dtColumns.length, '', column.key, roleFontSize(section, 'label'))"
                                    [style.font-weight]="roleFontWeight(section, 'label')"
                                    [style.font-style]="roleFontStyle(section, 'label')" [style.text-decoration]="roleTextDecoration(section, 'label')"
                                    [style.text-align]="roleTextAlign(section, 'label')"
                                    [style.color]="roleColor(section, 'label')"
                                [style.--report-link-color]="roleLinkColor(section, 'label')"
                                    (click)="onCellActivate(section, column.key, 'label', $event)"
                                    (contextmenu)="onCellContextMenu(section, column.key, $event)"
                                >
                                    <ng-container
                                        [ngTemplateOutlet]="sheetText"
                                        [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', entryLabel(section, column), measure, false, column.key, column.label)"
                                    ></ng-container>
                                </th>
                            }
                        </tr>
                    </thead>
                    <tbody>
                        @for (row of structuralSampleRows(section, pageIndex); track $index; let rowIndex = $index) {
                            <tr [attr.data-flow-row]="flowRowIndex(section, pageIndex, rowIndex)" [ngStyle]="rowLineBg(section)">
                                @for (cell of row; track $index; let colIndex = $index) {
                                    <td
                                        class="min-w-0 align-top leading-snug [overflow-wrap:break-word] [word-break:normal]"
                                        [class.ring-1]="isCellSelected(section, dtColumns[colIndex].key, 'value')"
                                        [class.ring-blue-500]="isCellSelected(section, dtColumns[colIndex].key, 'value')"
                                        [style.padding-left.px]="tableDensityPadX(dtColumns.length)"
                                        [style.padding-right.px]="tableDensityPadX(dtColumns.length)"
                                        [style.padding-top.px]="tableDensityPadY(dtColumns.length)"
                                        [style.padding-bottom.px]="tableDensityPadY(dtColumns.length)"
                                        [style.font-family]="roleFontFamily(section, 'value')"
                                        [style.font-size.px]="tableDensityFontSize(section, 'value', dtColumns.length, '', dtColumns[colIndex].key, roleFontSize(section, 'value'))"
                                        [style.font-weight]="roleFontWeight(section, 'value')"
                                        [style.font-style]="roleFontStyle(section, 'value')" [style.text-decoration]="roleTextDecoration(section, 'value')"
                                        [style.text-align]="roleTextAlign(section, 'value')"
                                        [style.color]="roleColor(section, 'value')"
                                [style.--report-link-color]="roleLinkColor(section, 'value')"
                                        (click)="onCellActivate(section, dtColumns[colIndex].key, 'value', $event)"
                                        (contextmenu)="onCellContextMenu(section, dtColumns[colIndex].key, $event)"
                                    >
                                        <ng-container
                                            [ngTemplateOutlet]="sheetText"
                                            [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, cellStoreKey(dtColumns[colIndex].key, flowRowIndex(section, pageIndex, rowIndex)), cell), measure, false, cellStoreKey(dtColumns[colIndex].key, flowRowIndex(section, pageIndex, rowIndex)), cell)"
                                        ></ng-container>
                                    </td>
                                }
                            </tr>
                        }
                    </tbody>
                </table>
            } @else {
                <div
                    class="rounded-lg border border-dashed border-gray-200 py-4 text-center text-xs text-gray-300"
                >
                    {{ 'smartReport.noDataAtPath' | transloco: { path: section.dataPath || '\u2014' } }}
                </div>
            }
        </div>
    }

    <!-- keyValueGrid: label/value pairs in the configured column count. -->
    @if (section.type === 'keyValueGrid') {
        <div class="mb-4" [style.font-family]="roleFontFamily(section, 'title')" [style.text-align]="roleTextAlign(section, 'title')">
            @if (section.label && !flowContinuation(section, pageIndex)) {
                <h4
                    data-sheet-role="title"
                    class="mb-2 inline-block max-w-full tracking-wide"
                    [style.font-size.px]="roleFontSize(section, 'title')"
                    [style.font-weight]="roleFontWeight(section, 'title')"
                    [style.font-style]="roleFontStyle(section, 'title')" [style.text-decoration]="roleTextDecoration(section, 'title')"
                    [style.color]="roleColor(section, 'title')"
                [style.--report-link-color]="roleLinkColor(section, 'title')"
                    [class.ring-1]="isTitleSelected(section)"
                    [class.ring-inset]="isTitleSelected(section)"
                    [class.ring-indigo-400]="isTitleSelected(section)"
                    [class.rounded-sm]="isTitleSelected(section)"
                    (contextmenu)="onTitleContextMenu(section, $event)"
                >
                    <ng-container
                        [ngTemplateOutlet]="sheetText"
                        [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.label, measure)"
                    ></ng-container>
                </h4>
            }
            @if (showsChart(section)) {
                @let box = chartBox(section);
                @let slices = chartSlices(section);
                <div class="report-chart mt-1 min-h-[140px]" [style.height.px]="box.height">
                    @if (chartKind(section) === 'pie') {
                        @let radius = chartPieRadius(section);
                        <svg
                            class="block h-full w-full overflow-visible"
                            [attr.viewBox]="'0 0 ' + box.width + ' ' + box.height"
                            role="img"
                        >
                            @for (arc of chartPieArcs(section); track arc.key) {
                                @if (arc.d) {
                                    <path [attr.d]="arc.d" [attr.fill]="arc.color"></path>
                                }
                            }
                            @if (chartIsEmpty(section)) {
                                <circle [attr.cx]="radius + 10" [attr.cy]="box.height / 2" [attr.r]="radius" fill="#e5e7eb"></circle>
                            }
                            @for (slice of slices; track slice.key; let i = $index) {
                                <rect
                                    [attr.x]="radius * 2 + 26"
                                    [attr.y]="6 + i * chartLegendStep(section)"
                                    width="10"
                                    height="10"
                                    rx="2"
                                    [attr.fill]="slice.color"
                                ></rect>
                                <text
                                    [attr.x]="radius * 2 + 42"
                                    [attr.y]="16 + i * chartLegendStep(section)"
                                    font-size="11"
                                    fill="#334155"
                                >
                                    {{ slice.label }} \xB7 {{ slice.value }}
                                </text>
                            }
                        </svg>
                    } @else {
                        <svg
                            class="block h-full w-full overflow-visible"
                            [attr.viewBox]="'0 0 ' + box.width + ' ' + box.height"
                            role="img"
                        >
                            @for (bar of chartBars(section); track bar.key) {
                                <rect
                                    [attr.x]="bar.x"
                                    [attr.y]="bar.y"
                                    [attr.width]="bar.width"
                                    [attr.height]="bar.height"
                                    rx="3"
                                    [attr.fill]="bar.color"
                                ></rect>
                                <text
                                    [attr.x]="bar.x + bar.width / 2"
                                    [attr.y]="box.height - 4"
                                    text-anchor="middle"
                                    font-size="9"
                                    fill="#64748b"
                                >
                                    {{ bar.label }}
                                </text>
                            }
                        </svg>
                    }
                </div>
            } @else if (sectionHasStructuredData(section)) {
                @for (chunk of sheetChunks(section); track chunk.kind === 'table' ? chunk.table.key : chunk.entries[0]?.key) {
                    @if (chunk.kind === 'fields' && !flowContinuation(section, pageIndex)) {
                        <div
                            class="grid gap-x-4 gap-y-1.5"
                            [style.grid-template-columns]="
                                'repeat(' + (section.columnsPerRow || 2) + ', minmax(0, 1fr))'
                            "
                        >
                            @for (entry of chunk.entries; track entry.key; let last = $last) {
                                <div
                                    data-report-cell
                                    [attr.data-cell-key]="entry.key"
                                    class="relative min-w-0 px-2 py-1.5"
                                    [class.flex]="isPairInline(section)"
                                    [class.flex-row]="isPairInline(section)"
                                    [class.items-baseline]="isPairInline(section)"
                                    [class.gap-2]="isPairInline(section)"
                                    [class.ring-1]="isCellSelected(section, entry.key)"
                                    [class.ring-inset]="isCellSelected(section, entry.key)"
                                    [class.ring-indigo-400]="isCellSelected(section, entry.key)"
                                    [class.cursor-pointer]="clickable() && !reorderable()"
                                    [class.report-move-hand]="showsCellMoveHand(section, entry.key)"
                                    [ngStyle]="rowLineBg(section, entry.key, last)"
                                    [style.grid-column]="cellGridColumn(section, entry.key, entry.value)"
                                    [style.min-height.px]="cellMinHeight(section, entry.key)"
                                    [style.background-color]="cellBackground(section, entry.key) || null"
                                    [style.border]="cellHasBox(section, entry.key) ? cellBorder(section, entry.key) : null"
                                    [style.border-radius.px]="cellRadius(section, entry.key)"
                                    (click)="onCellActivate(section, entry.key, 'cell', $event)"
                                    (pointerdown)="onCellPointerDown(section, entry.key, $event)"
                                    (contextmenu)="onCellContextMenu(section, entry.key, $event)"
                                >
                                    @if (showsCellMoveHand(section, entry.key)) {
                                        <ng-container
                                            [ngTemplateOutlet]="selectionMoveRing"
                                            [ngTemplateOutletContext]="{ mode: 'cell' }"
                                        ></ng-container>
                                    }
                                    <ng-container
                                        [ngTemplateOutlet]="cellResizeHandles"
                                        [ngTemplateOutletContext]="{ section: section, key: entry.key, axes: 'xy', measure: measure }"
                                    ></ng-container>
                                    <div
                                        data-cell-part="label"
                                        class="min-w-0 break-words tracking-wide"
                                        [class.shrink-0]="isPairInline(section)"
                                        [class.ring-1]="isCellSelected(section, entry.key, 'label')"
                                        [class.ring-lime-500]="isCellSelected(section, entry.key, 'label')"
                                        [class.rounded-sm]="isCellSelected(section, entry.key, 'label')"
                                        [style.font-family]="roleFontFamily(section, 'label', entry.key)"
                                        [style.font-size.px]="roleFontSize(section, 'label', entry.key)"
                                        [style.font-weight]="roleFontWeight(section, 'label', entry.key)"
                                        [style.font-style]="roleFontStyle(section, 'label', entry.key)" [style.text-decoration]="roleTextDecoration(section, 'label', entry.key)"
                                        [style.text-align]="roleTextAlign(section, 'label', entry.key)"
                                        [style.color]="roleColor(section, 'label', entry.key)"
                                        [style.--report-link-color]="roleLinkColor(section, 'label', entry.key)"
                                        (click)="onCellActivate(section, entry.key, 'label', $event)"
                                    >
                                        <ng-container
                                            [ngTemplateOutlet]="sheetText"
                                            [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', entryLabel(section, entry), measure, false, entry.key, entry.label)"
                                        ></ng-container>
                                    </div>
                                    <div
                                        data-cell-part="value"
                                        class="min-w-0 break-words"
                                        [class.flex-1]="isPairInline(section)"
                                        [class.ring-1]="isCellSelected(section, entry.key, 'value')"
                                        [class.ring-blue-500]="isCellSelected(section, entry.key, 'value')"
                                        [class.rounded-sm]="isCellSelected(section, entry.key, 'value')"
                                        [style.font-family]="roleFontFamily(section, 'value', entry.key)"
                                        [style.font-size.px]="roleFontSize(section, 'value', entry.key)"
                                        [style.font-weight]="roleFontWeight(section, 'value', entry.key)"
                                        [style.font-style]="roleFontStyle(section, 'value', entry.key)" [style.text-decoration]="roleTextDecoration(section, 'value', entry.key)"
                                        [style.text-align]="roleTextAlign(section, 'value', entry.key)"
                                        [style.color]="roleColor(section, 'value', entry.key)"
                                        [style.--report-link-color]="roleLinkColor(section, 'value', entry.key)"
                                        (click)="onCellActivate(section, entry.key, 'value', $event)"
                                    >
                                        <ng-container
                                            [ngTemplateOutlet]="sheetText"
                                            [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, entry.key, entry.value), measure, false, entry.key, entry.value)"
                                        ></ng-container>
                                    </div>
                                </div>
                            }
                        </div>
                    } @else if (chunk.kind === 'table' && flowChunkVisible(section, chunk.table, pageIndex)) {
                        <div
                            data-report-cell
                            [attr.data-cell-key]="chunk.table.key"
                            class="relative mt-3 overflow-x-auto rounded-lg border px-2 py-2"
                            [style.overflow]="showsCellMoveHand(section, chunk.table.key) ? 'visible' : null"
                            [class.ring-1]="isCellSelected(section, chunk.table.key)"
                            [class.ring-inset]="isCellSelected(section, chunk.table.key)"
                            [class.ring-indigo-400]="isCellSelected(section, chunk.table.key)"
                            [class.cursor-pointer]="clickable() && !reorderable()"
                            [class.report-move-hand]="showsCellMoveHand(section, chunk.table.key)"
                            [style.background-color]="tableFill(section, chunk.table.key)"
                            [style.width.px]="columnWidth(section, chunk.table.key)"
                            [style.min-height.px]="cellMinHeight(section, chunk.table.key)"
                            [style.border]="cellHasBox(section, chunk.table.key) ? cellBorder(section, chunk.table.key) : '1px solid ' + tableEdge(section, chunk.table.key)"
                            [style.border-radius.px]="cellRadius(section, chunk.table.key) || null"
                            (click)="onCellActivate(section, chunk.table.key, 'cell', $event)"
                            (pointerdown)="onCellPointerDown(section, chunk.table.key, $event)"
                            (contextmenu)="onCellContextMenu(section, chunk.table.key, $event)"
                        >
                            @if (showsCellMoveHand(section, chunk.table.key)) {
                                <ng-container
                                    [ngTemplateOutlet]="selectionMoveRing"
                                    [ngTemplateOutletContext]="{ mode: 'cell' }"
                                ></ng-container>
                            }
                            <ng-container
                                [ngTemplateOutlet]="cellResizeHandles"
                                [ngTemplateOutletContext]="{ section: section, key: chunk.table.key, axes: 'wy', measure: measure }"
                            ></ng-container>
                            @if (tableLabel(section, chunk.table); as tableTitle) {
                                <p
                                    class="mb-1.5 min-w-0 truncate tracking-wide"
                                    [style.font-family]="roleFontFamily(section, 'label')"
                                    [style.font-size.px]="roleFontSize(section, 'label')"
                                    [style.font-weight]="roleFontWeight(section, 'label')"
                                    [style.color]="roleColor(section, 'label')"
                                    [style.--report-link-color]="roleLinkColor(section, 'label')"
                                >
                                    <ng-container
                                        [ngTemplateOutlet]="sheetText"
                                        [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', tableTitle, measure, false, chunk.table.key, tableTitle)"
                                    ></ng-container>
                                </p>
                            }
                            <table class="w-full max-w-full table-fixed border-collapse">
                                <colgroup>
                                    @for (column of chunk.table.columns; track column.key) {
                                        <col [style.width]="columnShareWidth(section, chunk.table.columns, chunk.table.key, column.key, chunk.table.rows)" />
                                    }
                                </colgroup>
                                <thead>
                                    <tr [style.background-color]="tableHeaderFill(section, chunk.table.key)">
                                        @for (column of chunk.table.columns; track column.key) {
                                            <th
                                                class="relative min-w-0 text-left align-top leading-snug [overflow-wrap:break-word] [word-break:normal]"
                                                [class.border-b]="tableShowsRowLines(section, chunk.table.key)"
                                                [class.ring-1]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'label')"
                                                [class.ring-lime-500]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'label')"
                                                [style.width]="columnShareWidth(section, chunk.table.columns, chunk.table.key, column.key, chunk.table.rows)"
                                                [style.padding-left.px]="tableDensityPadX(chunk.table.columns.length)"
                                                [style.padding-right.px]="tableDensityPadX(chunk.table.columns.length)"
                                                [style.padding-top.px]="tableDensityPadY(chunk.table.columns.length)"
                                                [style.padding-bottom.px]="tableDensityPadY(chunk.table.columns.length)"
                                                [style.border-color]="tableEdge(section, chunk.table.key)"
                                                [style.font-family]="tableText(section, 'label', chunk.table.key, column.key).fontFamily"
                                                [style.font-size.px]="tableDensityFontSize(section, 'label', chunk.table.columns.length, chunk.table.key, column.key, tableText(section, 'label', chunk.table.key, column.key).fontSize)"
                                                [style.font-weight]="tableText(section, 'label', chunk.table.key, column.key).fontWeight"
                                                [style.font-style]="tableText(section, 'label', chunk.table.key, column.key).fontStyle" [style.text-decoration]="tableText(section, 'label', chunk.table.key, column.key).textDecoration"
                                                [style.text-align]="tableText(section, 'label', chunk.table.key, column.key).textAlign"
                                                [style.color]="tableText(section, 'label', chunk.table.key, column.key).color"
                                                [style.--report-link-color]="tableText(section, 'label', chunk.table.key, column.key).linkColor"
                                                (click)="onCellActivate(section, tableColumnKey(chunk.table.key, column.key), 'label', $event)"
                                                (contextmenu)="onCellContextMenu(section, tableColumnKey(chunk.table.key, column.key), $event)"
                                            >
                                                <ng-container
                                                    [ngTemplateOutlet]="sheetText"
                                                    [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', entryLabel(section, { key: tableColumnKey(chunk.table.key, column.key), label: column.label }), measure, false, tableColumnKey(chunk.table.key, column.key), column.label)"
                                                ></ng-container>
                                            </th>
                                        }
                                    </tr>
                                </thead>
                                <tbody>
                                    @for (row of flowChunkRows(section, chunk.table.rows, chunk.table.key, pageIndex); track $index; let last = $last; let rowIndex = $index) {
                                        <tr [attr.data-flow-row]="flowChunkRowIndex(section, pageIndex, chunk.table.key, rowIndex)" [class.border-b]="tableShowsRowLines(section, chunk.table.key) && !last" [style.border-color]="tableEdge(section, chunk.table.key)">
                                            @for (column of chunk.table.columns; track column.key) {
                                                <td
                                                    class="min-w-0 align-top leading-snug [overflow-wrap:break-word] [word-break:normal]"
                                                    [class.ring-1]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'value')"
                                                    [class.ring-blue-500]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'value')"
                                                    [style.padding-left.px]="tableDensityPadX(chunk.table.columns.length)"
                                                    [style.padding-right.px]="tableDensityPadX(chunk.table.columns.length)"
                                                    [style.padding-top.px]="tableDensityPadY(chunk.table.columns.length)"
                                                    [style.padding-bottom.px]="tableDensityPadY(chunk.table.columns.length)"
                                                    [style.font-family]="tableText(section, 'value', chunk.table.key, column.key).fontFamily"
                                                    [style.font-size.px]="tableDensityFontSize(section, 'value', chunk.table.columns.length, chunk.table.key, column.key, tableText(section, 'value', chunk.table.key, column.key).fontSize)"
                                                    [style.font-weight]="tableText(section, 'value', chunk.table.key, column.key).fontWeight"
                                                    [style.font-style]="tableText(section, 'value', chunk.table.key, column.key).fontStyle" [style.text-decoration]="tableText(section, 'value', chunk.table.key, column.key).textDecoration"
                                                    [style.text-align]="tableText(section, 'value', chunk.table.key, column.key).textAlign"
                                                    [style.color]="tableText(section, 'value', chunk.table.key, column.key).color"
                                                    [style.--report-link-color]="tableText(section, 'value', chunk.table.key, column.key).linkColor"
                                                    (click)="onCellActivate(section, tableColumnKey(chunk.table.key, column.key), 'value', $event)"
                                                    (contextmenu)="onCellContextMenu(section, tableColumnKey(chunk.table.key, column.key), $event)"
                                                >
                                                    <ng-container
                                                        [ngTemplateOutlet]="sheetText"
                                                        [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, cellStoreKey(tableColumnKey(chunk.table.key, column.key), rowIndex), row[column.key]), measure, false, cellStoreKey(tableColumnKey(chunk.table.key, column.key), rowIndex), row[column.key])"
                                                    ></ng-container>
                                                </td>
                                            }
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    }
                }
            } @else {
                <div
                    class="rounded-lg border border-dashed border-gray-200 py-4 text-center text-xs text-gray-300"
                >
                    {{ 'smartReport.noDataAtPath' | transloco: { path: section.dataPath || '\u2014' } }}
                </div>
            }
        </div>
    }

    <!-- badge: a pill in the static variant colour. -->
    @if (section.type === 'badge') {
        <div
            class="mb-3 flex items-center gap-2"
            [style.font-family]="roleFontFamily(section, 'title')"
            [style.text-align]="roleTextAlign(section, 'title')"
        >
            @if (section.label) {
                <span
                    class="tracking-wide"
                    [style.font-family]="roleFontFamily(section, 'label')"
                    [style.font-size.px]="roleFontSize(section, 'label')"
                    [style.font-weight]="roleFontWeight(section, 'label')"
                    [style.font-style]="roleFontStyle(section, 'label')" [style.text-decoration]="roleTextDecoration(section, 'label')"
                    [style.color]="roleColor(section, 'label')"
                                [style.--report-link-color]="roleLinkColor(section, 'label')"
                >
                    <ng-container
                        [ngTemplateOutlet]="sheetText"
                        [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.label, measure)"
                    ></ng-container>
                </span>
            }
            <span
                class="inline-flex items-center rounded-full border px-2.5 py-0.5"
                [style.font-family]="roleFontFamily(section, 'value')"
                [style.font-size.px]="roleFontSize(section, 'value')"
                [style.font-weight]="roleFontWeight(section, 'value')"
                [style.font-style]="roleFontStyle(section, 'value')" [style.text-decoration]="roleTextDecoration(section, 'value')"
                [ngClass]="variantClasses(section)"
            >
                <ng-container
                    [ngTemplateOutlet]="sheetText"
                    [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, '__value', resolveDataPath(section.dataPath) || '\u2014'), measure, false, '__value', resolveDataPath(section.dataPath) || '')"
                ></ng-container>
            </span>
        </div>
    }

    <!-- card: titled box with its copy and any resolved entries. -->
    @if (section.type === 'card') {
        <div
            class="mb-4 rounded-lg border p-3"
            [ngClass]="variantClasses(section)"
            [style.font-family]="roleFontFamily(section, 'title')"
            [style.text-align]="roleTextAlign(section, 'title')"
        >
            @if (section.label && !flowContinuation(section, pageIndex)) {
                <h4
                    data-sheet-role="title"
                    class="mb-1 inline-block max-w-full"
                    [style.font-size.px]="roleFontSize(section, 'title')"
                    [style.font-weight]="roleFontWeight(section, 'title')"
                    [style.font-style]="roleFontStyle(section, 'title')" [style.text-decoration]="roleTextDecoration(section, 'title')"
                    [style.color]="roleColor(section, 'title')"
                [style.--report-link-color]="roleLinkColor(section, 'title')"
                    [class.ring-1]="isTitleSelected(section)"
                    [class.ring-inset]="isTitleSelected(section)"
                    [class.ring-indigo-400]="isTitleSelected(section)"
                    [class.rounded-sm]="isTitleSelected(section)"
                    (contextmenu)="onTitleContextMenu(section, $event)"
                >
                    <ng-container
                        [ngTemplateOutlet]="sheetText"
                        [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.label, measure)"
                    ></ng-container>
                </h4>
            }
            @if (section.staticContent && !flowContinuation(section, pageIndex)) {
                <p
                    class="whitespace-pre-wrap opacity-90"
                    [style.font-family]="roleFontFamily(section, 'value')"
                    [style.font-size.px]="roleFontSize(section, 'value')"
                    [style.font-weight]="roleFontWeight(section, 'value')"
                    [style.font-style]="roleFontStyle(section, 'value')" [style.text-decoration]="roleTextDecoration(section, 'value')"
                    [style.text-align]="roleTextAlign(section, 'value')"
                    [style.color]="roleColor(section, 'value')"
                                [style.--report-link-color]="roleLinkColor(section, 'value')"
                >
                    <ng-container
                        [ngTemplateOutlet]="sheetText"
                        [ngTemplateOutletContext]="sheetTextContext(section, 'body', section.staticContent, measure, true)"
                    ></ng-container>
                </p>
            }
            @if (sectionHasStructuredData(section)) {
                @for (chunk of sheetChunks(section); track chunk.kind === 'table' ? chunk.table.key : chunk.entries[0]?.key) {
                    @if (chunk.kind === 'fields' && !flowContinuation(section, pageIndex)) {
                        <div class="mt-2 space-y-0.5">
                            @for (entry of chunk.entries; track entry.key; let last = $last) {
                                <div
                                    data-report-cell
                                    [attr.data-cell-key]="entry.key"
                                    class="relative px-2 py-1"
                                    [class.flex]="true"
                                    [class.flex-row]="isPairInline(section)"
                                    [class.items-baseline]="isPairInline(section)"
                                    [class.gap-2]="isPairInline(section)"
                                    [class.flex-col]="!isPairInline(section)"
                                    [class.ring-1]="isCellSelected(section, entry.key)"
                                    [class.ring-inset]="isCellSelected(section, entry.key)"
                                    [class.ring-indigo-400]="isCellSelected(section, entry.key)"
                                    [class.cursor-pointer]="clickable() && !reorderable()"
                                    [class.report-move-hand]="showsCellMoveHand(section, entry.key)"
                                    [ngStyle]="rowLineBg(section, entry.key, last)"
                                    [style.min-height.px]="cellMinHeight(section, entry.key)"
                                    [style.background-color]="cellBackground(section, entry.key) || null"
                                    [style.border]="cellHasBox(section, entry.key) ? cellBorder(section, entry.key) : null"
                                    [style.border-radius.px]="cellRadius(section, entry.key)"
                                    (click)="onCellActivate(section, entry.key, 'cell', $event)"
                                    (pointerdown)="onCellPointerDown(section, entry.key, $event)"
                                    (contextmenu)="onCellContextMenu(section, entry.key, $event)"
                                >
                                    @if (showsCellMoveHand(section, entry.key)) {
                                        <ng-container
                                            [ngTemplateOutlet]="selectionMoveRing"
                                            [ngTemplateOutletContext]="{ mode: 'cell' }"
                                        ></ng-container>
                                    }
                                    <ng-container
                                        [ngTemplateOutlet]="cellResizeHandles"
                                        [ngTemplateOutletContext]="{ section: section, key: entry.key, axes: 'y', measure: measure }"
                                    ></ng-container>
                                    <span
                                        data-cell-part="label"
                                        class="min-w-0 break-words"
                                        [class.shrink-0]="isPairInline(section)"
                                        [class.ring-1]="isCellSelected(section, entry.key, 'label')"
                                        [class.ring-lime-500]="isCellSelected(section, entry.key, 'label')"
                                        [style.font-family]="roleFontFamily(section, 'label', entry.key)"
                                        [style.font-size.px]="roleFontSize(section, 'label', entry.key)"
                                        [style.font-weight]="roleFontWeight(section, 'label', entry.key)"
                                        [style.font-style]="roleFontStyle(section, 'label', entry.key)" [style.text-decoration]="roleTextDecoration(section, 'label', entry.key)"
                                        [style.text-align]="roleTextAlign(section, 'label', entry.key)"
                                        [style.color]="roleColor(section, 'label', entry.key)"
                                        [style.--report-link-color]="roleLinkColor(section, 'label', entry.key)"
                                        (click)="onCellActivate(section, entry.key, 'label', $event)"
                                    >
                                        <ng-container
                                            [ngTemplateOutlet]="sheetText"
                                            [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', entryLabel(section, entry), measure, false, entry.key, entry.label)"
                                        ></ng-container>
                                    </span>
                                    <span
                                        data-cell-part="value"
                                        class="min-w-0 break-words"
                                        [class.flex-1]="isPairInline(section)"
                                        [class.ring-1]="isCellSelected(section, entry.key, 'value')"
                                        [class.ring-blue-500]="isCellSelected(section, entry.key, 'value')"
                                        [style.font-family]="roleFontFamily(section, 'value', entry.key)"
                                        [style.font-size.px]="roleFontSize(section, 'value', entry.key)"
                                        [style.font-weight]="roleFontWeight(section, 'value', entry.key)"
                                        [style.font-style]="roleFontStyle(section, 'value', entry.key)" [style.text-decoration]="roleTextDecoration(section, 'value', entry.key)"
                                        [style.text-align]="roleTextAlign(section, 'value', entry.key)"
                                        [style.color]="roleColor(section, 'value', entry.key)"
                                        [style.--report-link-color]="roleLinkColor(section, 'value', entry.key)"
                                        (click)="onCellActivate(section, entry.key, 'value', $event)"
                                        ><ng-container
                                            [ngTemplateOutlet]="sheetText"
                                            [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, entry.key, entry.value), measure, false, entry.key, entry.value)"
                                        ></ng-container></span
                                    >
                                </div>
                            }
                        </div>
                    } @else if (chunk.kind === 'table' && flowChunkVisible(section, chunk.table, pageIndex)) {
                        <div
                            data-report-cell
                            [attr.data-cell-key]="chunk.table.key"
                            class="relative mt-3 overflow-x-auto rounded-lg border px-2 py-2"
                            [style.overflow]="showsCellMoveHand(section, chunk.table.key) ? 'visible' : null"
                            [class.ring-1]="isCellSelected(section, chunk.table.key)"
                            [class.ring-inset]="isCellSelected(section, chunk.table.key)"
                            [class.ring-indigo-400]="isCellSelected(section, chunk.table.key)"
                            [class.cursor-pointer]="clickable() && !reorderable()"
                            [class.report-move-hand]="showsCellMoveHand(section, chunk.table.key)"
                            [style.background-color]="tableFill(section, chunk.table.key)"
                            [style.width.px]="columnWidth(section, chunk.table.key)"
                            [style.min-height.px]="cellMinHeight(section, chunk.table.key)"
                            [style.border]="cellHasBox(section, chunk.table.key) ? cellBorder(section, chunk.table.key) : '1px solid ' + tableEdge(section, chunk.table.key)"
                            [style.border-radius.px]="cellRadius(section, chunk.table.key) || null"
                            (click)="onCellActivate(section, chunk.table.key, 'cell', $event)"
                            (pointerdown)="onCellPointerDown(section, chunk.table.key, $event)"
                            (contextmenu)="onCellContextMenu(section, chunk.table.key, $event)"
                        >
                            @if (showsCellMoveHand(section, chunk.table.key)) {
                                <ng-container
                                    [ngTemplateOutlet]="selectionMoveRing"
                                    [ngTemplateOutletContext]="{ mode: 'cell' }"
                                ></ng-container>
                            }
                            <ng-container
                                [ngTemplateOutlet]="cellResizeHandles"
                                [ngTemplateOutletContext]="{ section: section, key: chunk.table.key, axes: 'wy', measure: measure }"
                            ></ng-container>
                            @if (tableLabel(section, chunk.table); as tableTitle) {
                                <p
                                    class="mb-1.5 min-w-0 truncate tracking-wide"
                                    [style.font-family]="roleFontFamily(section, 'label')"
                                    [style.font-size.px]="roleFontSize(section, 'label')"
                                    [style.font-weight]="roleFontWeight(section, 'label')"
                                    [style.color]="roleColor(section, 'label')"
                                    [style.--report-link-color]="roleLinkColor(section, 'label')"
                                >
                                    <ng-container
                                        [ngTemplateOutlet]="sheetText"
                                        [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', tableTitle, measure, false, chunk.table.key, tableTitle)"
                                    ></ng-container>
                                </p>
                            }
                            <table class="w-full max-w-full table-fixed border-collapse">
                                <colgroup>
                                    @for (column of chunk.table.columns; track column.key) {
                                        <col [style.width]="columnShareWidth(section, chunk.table.columns, chunk.table.key, column.key, chunk.table.rows)" />
                                    }
                                </colgroup>
                                <thead>
                                    <tr [style.background-color]="tableHeaderFill(section, chunk.table.key)">
                                        @for (column of chunk.table.columns; track column.key) {
                                            <th
                                                class="relative min-w-0 text-left align-top leading-snug [overflow-wrap:break-word] [word-break:normal]"
                                                [class.border-b]="tableShowsRowLines(section, chunk.table.key)"
                                                [class.ring-1]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'label')"
                                                [class.ring-lime-500]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'label')"
                                                [style.width]="columnShareWidth(section, chunk.table.columns, chunk.table.key, column.key, chunk.table.rows)"
                                                [style.padding-left.px]="tableDensityPadX(chunk.table.columns.length)"
                                                [style.padding-right.px]="tableDensityPadX(chunk.table.columns.length)"
                                                [style.padding-top.px]="tableDensityPadY(chunk.table.columns.length)"
                                                [style.padding-bottom.px]="tableDensityPadY(chunk.table.columns.length)"
                                                [style.border-color]="tableEdge(section, chunk.table.key)"
                                                [style.font-family]="tableText(section, 'label', chunk.table.key, column.key).fontFamily"
                                                [style.font-size.px]="tableDensityFontSize(section, 'label', chunk.table.columns.length, chunk.table.key, column.key, tableText(section, 'label', chunk.table.key, column.key).fontSize)"
                                                [style.font-weight]="tableText(section, 'label', chunk.table.key, column.key).fontWeight"
                                                [style.font-style]="tableText(section, 'label', chunk.table.key, column.key).fontStyle" [style.text-decoration]="tableText(section, 'label', chunk.table.key, column.key).textDecoration"
                                                [style.text-align]="tableText(section, 'label', chunk.table.key, column.key).textAlign"
                                                [style.color]="tableText(section, 'label', chunk.table.key, column.key).color"
                                                [style.--report-link-color]="tableText(section, 'label', chunk.table.key, column.key).linkColor"
                                                (click)="onCellActivate(section, tableColumnKey(chunk.table.key, column.key), 'label', $event)"
                                                (contextmenu)="onCellContextMenu(section, tableColumnKey(chunk.table.key, column.key), $event)"
                                            >
                                                <ng-container
                                                    [ngTemplateOutlet]="sheetText"
                                                    [ngTemplateOutletContext]="sheetTextContext(section, 'cellLabel', entryLabel(section, { key: tableColumnKey(chunk.table.key, column.key), label: column.label }), measure, false, tableColumnKey(chunk.table.key, column.key), column.label)"
                                                ></ng-container>
                                            </th>
                                        }
                                    </tr>
                                </thead>
                                <tbody>
                                    @for (row of flowChunkRows(section, chunk.table.rows, chunk.table.key, pageIndex); track $index; let last = $last; let rowIndex = $index) {
                                        <tr [attr.data-flow-row]="flowChunkRowIndex(section, pageIndex, chunk.table.key, rowIndex)" [class.border-b]="tableShowsRowLines(section, chunk.table.key) && !last" [style.border-color]="tableEdge(section, chunk.table.key)">
                                            @for (column of chunk.table.columns; track column.key) {
                                                <td
                                                    class="min-w-0 align-top leading-snug [overflow-wrap:break-word] [word-break:normal]"
                                                    [class.ring-1]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'value')"
                                                    [class.ring-blue-500]="isCellSelected(section, tableColumnKey(chunk.table.key, column.key), 'value')"
                                                    [style.padding-left.px]="tableDensityPadX(chunk.table.columns.length)"
                                                    [style.padding-right.px]="tableDensityPadX(chunk.table.columns.length)"
                                                    [style.padding-top.px]="tableDensityPadY(chunk.table.columns.length)"
                                                    [style.padding-bottom.px]="tableDensityPadY(chunk.table.columns.length)"
                                                    [style.font-family]="tableText(section, 'value', chunk.table.key, column.key).fontFamily"
                                                    [style.font-size.px]="tableDensityFontSize(section, 'value', chunk.table.columns.length, chunk.table.key, column.key, tableText(section, 'value', chunk.table.key, column.key).fontSize)"
                                                    [style.font-weight]="tableText(section, 'value', chunk.table.key, column.key).fontWeight"
                                                    [style.font-style]="tableText(section, 'value', chunk.table.key, column.key).fontStyle" [style.text-decoration]="tableText(section, 'value', chunk.table.key, column.key).textDecoration"
                                                    [style.text-align]="tableText(section, 'value', chunk.table.key, column.key).textAlign"
                                                    [style.color]="tableText(section, 'value', chunk.table.key, column.key).color"
                                                    [style.--report-link-color]="tableText(section, 'value', chunk.table.key, column.key).linkColor"
                                                    (click)="onCellActivate(section, tableColumnKey(chunk.table.key, column.key), 'value', $event)"
                                                    (contextmenu)="onCellContextMenu(section, tableColumnKey(chunk.table.key, column.key), $event)"
                                                >
                                                    <ng-container
                                                        [ngTemplateOutlet]="sheetText"
                                                        [ngTemplateOutletContext]="sheetTextContext(section, 'cellValue', boundValue(section, cellStoreKey(tableColumnKey(chunk.table.key, column.key), rowIndex), row[column.key]), measure, false, cellStoreKey(tableColumnKey(chunk.table.key, column.key), rowIndex), row[column.key])"
                                                    ></ng-container>
                                                </td>
                                            }
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    }
                }
            }
        </div>
    }

    <!-- repeater: one outlined item per record, capped for the canvas. -->
    @if (section.type === 'repeater') {
        <div class="mb-4" [style.font-family]="roleFontFamily(section, 'title')" [style.text-align]="roleTextAlign(section, 'title')">
            @if (section.label) {
                <h4
                    data-sheet-role="title"
                    class="mb-2 inline-block max-w-full tracking-wide"
                    [style.font-size.px]="roleFontSize(section, 'title')"
                    [style.font-weight]="roleFontWeight(section, 'title')"
                    [style.font-style]="roleFontStyle(section, 'title')" [style.text-decoration]="roleTextDecoration(section, 'title')"
                    [style.color]="roleColor(section, 'title')"
                [style.--report-link-color]="roleLinkColor(section, 'title')"
                    [class.ring-1]="isTitleSelected(section)"
                    [class.ring-inset]="isTitleSelected(section)"
                    [class.ring-indigo-400]="isTitleSelected(section)"
                    [class.rounded-sm]="isTitleSelected(section)"
                    (contextmenu)="onTitleContextMenu(section, $event)"
                >
                    <ng-container
                        [ngTemplateOutlet]="sheetText"
                        [ngTemplateOutletContext]="sheetTextContext(section, 'title', section.label, measure)"
                    ></ng-container>
                </h4>
            }
            @if (structuralRecords(section).length > 0) {
                @for (record of repeaterRecords(section, pageIndex); track $index; let rowIndex = $index) {
                    <div class="mb-1.5 rounded-lg border border-gray-200 px-3 py-2" data-repeat-item [attr.data-flow-row]="flowRowIndex(section, pageIndex, rowIndex)">
                        <div class="text-xs font-semibold text-gray-700">
                            <ng-container
                                [ngTemplateOutlet]="sheetText"
                                    [ngTemplateOutletContext]="sheetTextContext(section, 'itemTitle', section.itemTitle || ('smartReport.sectionNumber' | transloco: { num: flowRowIndex(section, pageIndex, rowIndex) + 1 }), measure, false, undefined, section.itemTitle || ('smartReport.sectionNumber' | transloco: { num: flowRowIndex(section, pageIndex, rowIndex) + 1 }))"
                            ></ng-container>
                        </div>
                        @if (section.itemTemplate || canInlineEdit(measure)) {
                            <p class="mt-0.5 whitespace-pre-wrap text-[11px] text-gray-500">
                                <ng-container
                                    [ngTemplateOutlet]="sheetText"
                                    [ngTemplateOutletContext]="sheetTextContext(section, 'itemTemplate', section.itemTemplate || '', measure, true, undefined, section.itemTemplate || '')"
                                ></ng-container>
                            </p>
                        }
                    </div>
                }
                <p class="text-[10px] text-gray-400">
                    {{
                        'smartReport.structuralRows'
                            | transloco: { count: structuralRecords(section).length }
                    }}
                </p>
            } @else {
                <div
                    class="rounded-lg border border-dashed border-gray-200 py-4 text-center text-xs text-gray-300"
                >
                    {{ 'smartReport.noDataAtPath' | transloco: { path: section.dataPath || '\u2014' } }}
                </div>
            }
        </div>
    }

    @if (section.type === 'reportBlocks') {
        @let resolved = reportBlocksSection(section);
        @if (resolved) {
            <div class="mb-4 space-y-4">
                @for (block of resolved.blocks; track block.blockId) {
                    <div class="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
                        <div
                            class="flex items-center justify-between gap-3 border-b border-stone-100 px-4 py-3"
                        >
                            <span
                                class="text-sm font-semibold text-stone-900"
                                [style.font-family]="roleFontFamily(section, 'title')"
                            >
                                {{ block.title }}
                            </span>
                            <span
                                class="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                                [ngClass]="reportBlockStatusClasses(block.statusVariant)"
                            >
                                {{ block.status }}
                            </span>
                        </div>
                        <div class="px-4 py-3">
                            @if (block.status === 'error') {
                                <p class="text-sm text-rose-700">{{ block.errorMessage }}</p>
                            } @else if (block.status === 'skipped') {
                                <p class="text-sm text-indigo-700">
                                    {{ block.skipMessage || 'No ejecutado para este registro.' }}
                                </p>
                            } @else {
                                @if (resolved.showDisplayRows && block.displayRows.length) {
                                    <div
                                        class="mb-3 grid gap-x-4 gap-y-2"
                                        [style.grid-template-columns]="'repeat(2, minmax(0, 1fr))'"
                                    >
                                        @for (row of block.displayRows; track row.label) {
                                            <div class="min-w-0 border-b border-stone-100 pb-2">
                                                <div
                                                    class="text-[11px] font-medium uppercase tracking-wide text-stone-500"
                                                >
                                                    {{ row.label }}
                                                </div>
                                                <div class="text-sm text-stone-900">{{ row.value }}</div>
                                            </div>
                                        }
                                    </div>
                                }
                                @for (table of block.tables; track table.id) {
                                    <div class="mb-3 last:mb-0">
                                        @if (table.title) {
                                            <div class="mb-2 text-xs font-semibold text-stone-700">
                                                {{ table.title }}
                                            </div>
                                        }
                                        @if (table.columns.length && table.rows.length) {
                                            <div class="overflow-x-auto">
                                                <table class="w-full max-w-full table-fixed border-collapse text-left text-sm">
                                                    <thead>
                                                        <tr class="border-b-2" [style.border-color]="primaryColor()">
                                                            @for (col of table.columns; track col.key) {
                                                                <th class="min-w-0 py-2 pr-3 align-top font-medium break-words text-stone-600 [overflow-wrap:anywhere]">
                                                                    {{ col.label }}
                                                                </th>
                                                            }
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        @for (row of table.rows; track $index) {
                                                            <tr class="border-b border-stone-100">
                                                                @for (cell of row; track $index) {
                                                                    <td class="min-w-0 py-2 pr-3 align-top break-words text-stone-900 [overflow-wrap:anywhere]">
                                                                        {{ cell }}
                                                                    </td>
                                                                }
                                                            </tr>
                                                        }
                                                    </tbody>
                                                </table>
                                            </div>
                                        }
                                    </div>
                                }
                                @if (
                                    block.status === 'empty' &&
                                    !block.displayRows.length &&
                                    !block.tables.length
                                ) {
                                    <p class="text-sm text-stone-400">Sin registros.</p>
                                }
                            }
                        </div>
                    </div>
                }
            </div>
        } @else if (!fullContent()) {
            <div
                class="mb-4 rounded-lg border border-dashed border-indigo-200 bg-indigo-50/40 px-3 py-4 text-center"
            >
                <mat-icon class="!h-5 !w-5 !text-xl text-indigo-400">dashboard_customize</mat-icon>
                <p class="text-xs font-medium text-indigo-700">
                    {{ 'smartReport.sectionReportBlocks' | transloco }}
                </p>
            </div>
        } @else {
            <div
                class="mb-4 rounded-lg border border-dashed border-stone-200 py-4 text-center text-xs text-stone-400"
            >
                {{ 'smartReport.noDataAtPath' | transloco: { path: section.dataPath || 'report' } }}
            </div>
        }
    }
</ng-template>

<ng-template
    #sheetText
    let-section="section"
    let-kind="kind"
    let-text="text"
    let-key="key"
    let-fallback="fallback"
    let-multiline="multiline"
    let-measure="measure"
>
    @if (canInlineEdit(measure) && isEditingText(section.id, kind, key)) {
        @if (multiline || isCanvasText(kind)) {
            @if (isRichTableEdit(section, kind, key)) {
                <div
                    data-inline-edit
                    data-rich-table
                    contenteditable="true"
                    class="m-0 min-h-[1em] w-full max-w-full select-text overflow-auto border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] leading-[inherit] text-inherit [text-align:inherit] [font-style:inherit] [font-weight:inherit] [text-decoration:inherit] whitespace-normal outline-none"
                    [style.--report-table-border]="richTableChrome(section).borderColor"
                    [style.--report-table-border-width]="richTableChrome(section).borderWidth + 'px'"
                    [style.--report-table-header-bg]="richTableChrome(section).headerBackground"
                    [style.--report-table-header-color]="richTableChrome(section).headerColor"
                    [style.--report-table-cell-bg]="richTableChrome(section).cellBackground"
                    [style.--report-table-cell-color]="richTableChrome(section).cellColor"
                    (input)="onInlineRichInput($event)"
                    (paste)="onInlinePaste($event, true)"
                    (blur)="commitInlineEdit()"
                    (keydown)="onInlineKeydown($event, true)"
                    (click)="$event.stopPropagation()"
                    (pointerdown)="$event.stopPropagation()"
                    (dblclick)="$event.stopPropagation()"
                ></div>
            } @else {
            <textarea
                data-inline-edit
                rows="1"
                class="hug-field m-0 min-h-[1em] resize-none select-text overflow-hidden border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] leading-[inherit] text-inherit [text-align:inherit] [font-style:inherit] [font-weight:inherit] [text-decoration:inherit] outline-none"
                [class.max-w-full]="!hugsText(section)"
                [style.max-width.px]="hugsText(section) ? textHugMaxCss(section) : null"
                [value]="inlineDraft()"
                (input)="onInlineDraftInput($event)"
                (paste)="onInlinePaste($event, true)"
                (blur)="commitInlineEdit()"
                (keydown)="onInlineKeydown($event, true)"
                (click)="$event.stopPropagation()"
                (pointerdown)="$event.stopPropagation()"
                (dblclick)="$event.stopPropagation()"
            ></textarea>
            }
        } @else {
            <input
                data-inline-edit
                type="text"
                class="m-0 min-w-[4rem] w-full select-text border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] leading-[inherit] text-inherit [text-align:inherit] [text-decoration:inherit] outline-none"
                [value]="inlineDraft()"
                (input)="onInlineDraftInput($event)"
                (blur)="commitInlineEdit()"
                (keydown)="onInlineKeydown($event, false)"
                (click)="$event.stopPropagation()"
                (pointerdown)="$event.stopPropagation()"
                (dblclick)="$event.stopPropagation()"
            />
        }
    } @else {
        @let rule = cellRule(section, kind, key, fallback);
        @if (rule) {
            <span
                data-sheet-text
                [attr.data-text-kind]="kind"
                data-value-rule
                class="inline-block max-w-full min-h-[1em] min-w-[1ch] whitespace-pre-wrap break-words [overflow-wrap:anywhere] [text-decoration:inherit]"
                [class.cursor-text]="showsTextCursor(kind, measure)"
                [style.color]="rule.color || null"
                [style.--report-link-color]="sheetLinkColor(section, kind, key)"
                [style.background-color]="rule.backgroundColor || null"
                [style.font-weight]="rule.bold ? 700 : null"
                [style.padding]="rule.backgroundColor ? '0.05em 0.5em' : null"
                [style.border-radius]="rule.backgroundColor ? '999px' : null"
                (pointerdown)="onSheetTextPointerDown(kind, $event)"
                (click)="onSheetTextClick(section, kind, $event, key, fallback)"
                (dblclick)="onSheetTextDoubleClick(section, kind, $event, key, fallback)"
                ><span data-rule-badge [innerHTML]="ruleBadge(rule)"></span><span [innerHTML]="autolinkSafeHtml(rule.text || sheetDisplayText(section, kind, key, fallback) || '\\u00a0', sheetLinkColor(section, kind, key))"></span></span
            >
        } @else if (sectionHasRichTable(section) && (kind === 'body' || kind === 'title')) {
            <div
                data-sheet-text
                [attr.data-text-kind]="kind"
                class="block min-h-[1em] w-full max-w-full whitespace-normal [text-decoration:inherit]"
                [style.--report-link-color]="sheetLinkColor(section, kind, key)"
                [style.--report-table-border]="richTableChrome(section).borderColor"
                [style.--report-table-border-width]="richTableChrome(section).borderWidth + 'px'"
                [style.--report-table-header-bg]="richTableChrome(section).headerBackground"
                [style.--report-table-header-color]="richTableChrome(section).headerColor"
                [style.--report-table-cell-bg]="richTableChrome(section).cellBackground"
                [style.--report-table-cell-color]="richTableChrome(section).cellColor"
                [class.cursor-text]="showsTextCursor(kind, measure)"
                (pointerdown)="onSheetTextPointerDown(kind, $event)"
                (click)="onSheetTextClick(section, kind, $event, key, fallback)"
                (dblclick)="onSheetTextDoubleClick(section, kind, $event, key, fallback)"
                [innerHTML]="sheetAutolinkHtml(section, kind, key, fallback)"
            ></div>
        } @else {
            <span
                data-sheet-text
                [attr.data-text-kind]="kind"
                class="inline-block max-w-full min-h-[1em] min-w-[1ch] whitespace-pre-wrap break-words [overflow-wrap:anywhere] [text-decoration:inherit]"
                [style.--report-link-color]="sheetLinkColor(section, kind, key)"
                [class.cursor-text]="showsTextCursor(kind, measure)"
                (pointerdown)="onSheetTextPointerDown(kind, $event)"
                (click)="onSheetTextClick(section, kind, $event, key, fallback)"
                (dblclick)="onSheetTextDoubleClick(section, kind, $event, key, fallback)"
                [innerHTML]="sheetAutolinkHtml(section, kind, key, fallback)"
            ></span>
        }
    }
</ng-template>
`, styles: ["/* src/app/modules/smart-batch/report-preview/report-preview.component.scss */\n.rp-page {\n  contain: layout style;\n}\n/*# sourceMappingURL=report-preview.component.css.map */\n", `/* angular:styles/component:scss;ba34e3587b5340a26e334d2b908db0dfc1c38d54d6a124b265b2d8c0e860d544;/private/tmp/verifik-sync-dev/frontend/src/app/modules/smart-batch/report-preview/report-preview.component.ts */
.layer-quiet,
.layer-quiet * {
  pointer-events: none !important;
}
table {
  table-layout: fixed !important;
  width: 100% !important;
  max-width: 100% !important;
}
th,
td {
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere !important;
  word-break: break-word !important;
}
td {
  overflow: hidden;
}
th [data-sheet-text],
td [data-sheet-text] {
  display: block !important;
  width: auto !important;
  max-width: 100% !important;
  min-width: 0 !important;
  white-space: pre-wrap !important;
  overflow-wrap: anywhere !important;
  word-break: break-word !important;
}
.rp-page,
[data-report-page] {
  contain: layout style;
  border-radius: 0 !important;
}
.selection-outline {
  outline: 1px solid rgba(129, 140, 248, 0.9);
  outline-offset: 6px;
  border-radius: 6px;
}
.selection-outline.selection-outline-tight {
  outline-offset: 2px;
  border-radius: 4px;
}
.selection-move-ring {
  position: absolute;
  z-index: 12;
  pointer-events: none;
  inset: -12px;
}
.selection-move-ring-tight {
  inset: -8px;
}
.selection-move-ring-cell {
  inset: -5px;
}
.selection-move-ring > span {
  position: absolute;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
}
.selection-move-ring > span:nth-child(1) {
  top: 0;
  right: 0;
  left: 0;
  height: 12px;
}
.selection-move-ring > span:nth-child(2) {
  right: 0;
  bottom: 0;
  left: 0;
  height: 12px;
}
.selection-move-ring > span:nth-child(3) {
  top: 12px;
  bottom: 12px;
  left: 0;
  width: 12px;
}
.selection-move-ring > span:nth-child(4) {
  top: 12px;
  right: 0;
  bottom: 12px;
  width: 12px;
}
.selection-move-ring-tight > span:nth-child(1),
.selection-move-ring-tight > span:nth-child(2) {
  height: 8px;
}
.selection-move-ring-tight > span:nth-child(3),
.selection-move-ring-tight > span:nth-child(4) {
  top: 8px;
  bottom: 8px;
  width: 8px;
}
.selection-move-ring-cell > span:nth-child(1),
.selection-move-ring-cell > span:nth-child(2) {
  height: 10px;
}
.selection-move-ring-cell > span:nth-child(3),
.selection-move-ring-cell > span:nth-child(4) {
  top: 10px;
  bottom: 10px;
  width: 10px;
}
.report-move-hand,
.report-move-hand :not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]) {
  cursor: grab;
}
.report-move-hand.is-grabbing,
.report-move-hand.is-grabbing :not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]),
.is-grabbing,
.is-grabbing :not([data-section-handle]):not([data-cell-handle]):not([data-overlay-handle]):not([data-inline-edit]) {
  cursor: grabbing;
}
[data-inline-edit] {
  cursor: text;
}
textarea.hug-field {
  display: inline-block;
  field-sizing: content;
  width: auto;
  max-width: 100%;
  min-width: 1ch;
  height: auto;
  white-space: pre-wrap;
  vertical-align: top;
  box-sizing: border-box;
}
[data-overlay-handle],
[data-section-handle],
[data-cell-handle],
[data-move-badge] {
  opacity: 0.72;
  transition: opacity 120ms ease, transform 120ms ease;
}
[data-overlay-handle]:hover,
[data-section-handle]:hover,
[data-cell-handle]:hover {
  opacity: 1;
}
.is-text-editing [data-cell-handle],
.is-text-editing [data-move-badge] {
  opacity: 0;
  pointer-events: none;
}
.is-marquee [data-report-page],
.is-marquee [data-report-page] * {
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Cpath d='M16 4v24M4 16h24' stroke='%23fff' stroke-width='4.2' stroke-linecap='round'/%3E%3Cpath d='M16 4v24M4 16h24' stroke='%23111827' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E") 16 16, crosshair !important;
}
.is-marquee.is-grabbing [data-report-page],
.is-marquee.is-grabbing [data-report-page] * {
  cursor: grabbing !important;
}
.marquee-box {
  position: fixed;
  z-index: 1008000;
  border: 1px solid rgb(67, 56, 202);
  background: rgba(79, 70, 229, 0.28);
  pointer-events: none;
}
a.report-autolink {
  color: var(--report-link-color, #2563eb);
  text-decoration: none !important;
  text-decoration-line: none !important;
  text-decoration-color: transparent !important;
  outline: none;
  background: transparent;
  box-shadow: none;
  -webkit-tap-highlight-color: transparent;
}
a.report-autolink:hover,
a.report-jump:hover {
  outline: none;
  background: transparent;
  box-shadow: none;
}
a.report-jump {
  position: absolute;
  inset: 0;
  z-index: 4;
  cursor: pointer;
  text-decoration: none !important;
  text-decoration-line: none !important;
  background: transparent;
}
a.report-jump.report-jump--edit {
  pointer-events: none;
  cursor: inherit;
}
:host table.report-rich-table {
  width: 100%;
  max-width: 100%;
  margin: 0.4em 0;
  border-collapse: collapse;
  table-layout: fixed;
  font: inherit;
  color: inherit;
}
:host table.report-rich-table th,
:host table.report-rich-table td {
  border: var(--report-table-border-width, 1px) solid var(--report-table-border, #d6d3d1) !important;
  background-color: var(--report-table-cell-bg, #ffffff) !important;
  color: var(--report-table-cell-color, #1c1917) !important;
  padding: 6px 8px;
  vertical-align: top;
  word-break: break-word;
  overflow-wrap: anywhere;
}
:host table.report-rich-table thead th,
:host table.report-rich-table thead td,
:host table.report-rich-table th,
:host table.report-rich-table:not(:has(thead)) tr:first-child > th,
:host table.report-rich-table:not(:has(thead)) tr:first-child > td {
  background-color: var(--report-table-header-bg, #f5f5f4) !important;
  color: var(--report-table-header-color, #1c1917) !important;
  font-weight: 600;
}
:host table.report-rich-table th *,
:host table.report-rich-table td * {
  color: inherit !important;
  background: transparent !important;
  background-color: transparent !important;
}
:host table.report-rich-table p {
  margin: 0;
}
:host [data-rich-table] {
  min-height: 1em;
  outline: none;
}
:host [data-rich-table] table.report-rich-table {
  -webkit-user-select: text;
  user-select: text;
}
/*# sourceMappingURL=report-preview.component.css.map */
`] }]
  }], () => [], { _reportPages: [{
    type: ViewChildren,
    args: ["reportPage"]
  }], _measureSections: [{
    type: ViewChildren,
    args: ["measureSection"]
  }], _measureLegend: [{
    type: ViewChild,
    args: ["measureLegend"]
  }], signaturePositionChange: [{
    type: Output
  }], signatureSizeChange: [{
    type: Output
  }], logoPositionChange: [{
    type: Output
  }], logoSizeChange: [{
    type: Output
  }], logoRotationChange: [{
    type: Output
  }], watermarkPositionChange: [{
    type: Output
  }], watermarkSizeChange: [{
    type: Output
  }], watermarkRotationChange: [{
    type: Output
  }], headerLogoAlignChange: [{
    type: Output
  }], headerLogoSizeChange: [{
    type: Output
  }], sheetImageChange: [{
    type: Output
  }], overlaySelect: [{
    type: Output
  }], lockedLayerLocate: [{
    type: Output
  }], backgroundClick: [{
    type: Output
  }], sectionContextMenu: [{
    type: Output
  }], overlayContextMenu: [{
    type: Output
  }], paperContextMenu: [{
    type: Output
  }], sectionReorder: [{
    type: Output
  }], sectionFramesChange: [{
    type: Output
  }], boxSelectionChange: [{
    type: Output
  }], groupOverlayMove: [{
    type: Output
  }], sectionFrameChange: [{
    type: Output
  }], sectionRotationChange: [{
    type: Output
  }], sectionFontSizeChange: [{
    type: Output
  }], cellSelect: [{
    type: Output
  }], cellContextMenu: [{
    type: Output
  }], cellPlace: [{
    type: Output
  }], inlineTextChange: [{
    type: Output
  }], themeInlineEdit: [{
    type: Output
  }], cellSizeChange: [{
    type: Output
  }], addPage: [{
    type: Output
  }], removePage: [{
    type: Output
  }], sheetDragChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportPreviewComponent, { className: "ReportPreviewComponent", filePath: "src/app/modules/smart-batch/report-preview/report-preview.component.ts", lineNumber: 418 });
})();

export {
  REPORT_LINK_COLOR,
  hasPastedTable,
  pasteTablesFromClipboard,
  insertHtmlAtPlainSelection,
  REPORT_TABLE_CHROME,
  withTableChromeDefaults,
  REPORT_DATE_STAMP_PATHS,
  LAYOUT_JUMP_URL_VALUE,
  sanitizeReportLinkUrl,
  REPORT_ICON_SETS,
  sanitizeIconSvg,
  listSpriteIcons,
  spriteIconSvg,
  searchIconify,
  iconifyPreviewUrl,
  iconifySvg,
  HEADER_LOGO_DEFAULT_WIDTH,
  HEADER_LOGO_DEFAULT_HEIGHT,
  HEADER_LOGO_MIN_HEIGHT,
  HEADER_LOGO_MAX_HEIGHT,
  fitHeaderLogoSize,
  ROW_LINE_WIDTH_MIN,
  ROW_LINE_WIDTH_MAX,
  ROW_LINE_MARK_MIN,
  ROW_LINE_MARK_MAX,
  clampRowLineWidth,
  defaultRowLineMark,
  clampRowLineMark,
  REPORT_FONT_STACKS,
  REPORT_TEXT_ALIGNS,
  MAX_CUSTOM_FONTS,
  MAX_FONT_FILE_BYTES,
  FONT_FILE_ACCEPT,
  isValidFontFamily,
  isValidFontUrl,
  googleFontUrl,
  googleFontWeightUrl,
  fontWeightCatalog,
  fontWeightStep,
  storedFontWeight,
  nearestFontWeight,
  regularFontWeight,
  boldFontWeight,
  availableFontWeights,
  weightFromFontName,
  fontNeedsWeightProbe,
  discoverGoogleFontWeights,
  discoverStylesheetWeights,
  customFontStack,
  familyFromFontUrl,
  familyFromFileName,
  readFontFile,
  sanitizeCustomFonts,
  registerReportFonts,
  REPORT_TEXT_CASES,
  resolveTextRole,
  materializeSectionTypography,
  iconSvgToReportImageUrl,
  scalableImageSrc,
  imageAspectRatio,
  REPORT_RULE_BADGES,
  isSafeReportImageUrl,
  RULE_OPERATOR_GROUPS,
  RULE_OPERATORS_WITHOUT_VALUE,
  MAX_VALUE_RULES,
  matchValueRule,
  ruleBadgeSvg,
  ruleIconMarkup,
  newRuleId,
  REPORT_RULE_PRESETS,
  sanitizeValueRules,
  resolveRuleImageSource,
  shapeRuleTestSamples,
  REPORT_UI_Z_BACKDROP,
  REPORT_UI_Z_PANEL,
  REPORT_UI_Z_TOOLBAR,
  REPORT_UI_Z_MENU,
  REPORT_UI_Z_CDK_OVERLAY,
  REPORT_DESIGN_BODY_CLASS,
  clampReportSheetZ,
  isReportPageAnchor,
  reportPaperSizeMm,
  reportPaperSizePx,
  ReportPreviewComponent
};
//# sourceMappingURL=chunk-JO7JQGMQ.js.map
