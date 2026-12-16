// src/app/modules/postman/postman-country.util.ts
var POSTMAN_COUNTRY_ISO = {
  world: "world",
  Global: "world",
  World: "world",
  Argentina: "ar",
  Australia: "au",
  Austria: "at",
  Azerbaijan: "az",
  Belarus: "by",
  Belgium: "be",
  Bolivia: "bo",
  Brazil: "br",
  Bulgaria: "bg",
  Canada: "ca",
  Chile: "cl",
  China: "cn",
  Colombia: "co",
  "Costa Rica": "cr",
  Croatia: "hr",
  Cuba: "cu",
  Cyprus: "cy",
  "Czech Republic": "cz",
  Czechia: "cz",
  Denmark: "dk",
  "Dominican Republic": "do",
  "Rep\xFAblica Dominicana": "do",
  "Republica Dominicana": "do",
  Ecuador: "ec",
  Egypt: "eg",
  "El Salvador": "sv",
  Estonia: "ee",
  "European Union": "eu",
  Europe: "eu",
  Finland: "fi",
  France: "fr",
  Georgia: "ge",
  Germany: "de",
  Greece: "gr",
  Guatemala: "gt",
  Guernsey: "gg",
  Honduras: "hn",
  "Hong Kong": "hk",
  Hungary: "hu",
  Iceland: "is",
  India: "in",
  Indonesia: "id",
  Iran: "ir",
  Ireland: "ie",
  "Isle of Man": "im",
  Israel: "il",
  Italy: "it",
  Jamaica: "jm",
  Japan: "jp",
  Kazakhstan: "kz",
  Kenya: "ke",
  Kyrgyzstan: "kg",
  Latvia: "lv",
  Lithuania: "lt",
  Luxembourg: "lu",
  Malaysia: "my",
  Malta: "mt",
  Mexico: "mx",
  Moldova: "md",
  Monaco: "mc",
  Morocco: "ma",
  Nepal: "np",
  Netherlands: "nl",
  "The Netherlands": "nl",
  "New Zealand": "nz",
  Nicaragua: "ni",
  Nigeria: "ng",
  Norway: "no",
  Pakistan: "pk",
  Palestine: "ps",
  Panama: "pa",
  Paraguay: "py",
  Peru: "pe",
  Philippines: "ph",
  Poland: "pl",
  Portugal: "pt",
  "Puerto Rico": "pr",
  Qatar: "qa",
  Romania: "ro",
  Russia: "ru",
  "Saudi Arabia": "sa",
  Serbia: "rs",
  Singapore: "sg",
  Slovakia: "sk",
  Slovenia: "si",
  "South Africa": "za",
  "South Korea": "kr",
  Spain: "es",
  Sweden: "se",
  Switzerland: "ch",
  Taiwan: "tw",
  Thailand: "th",
  "Trinidad and Tobago": "tt",
  "Trinidad & Tobago": "tt",
  Turkey: "tr",
  T\u00FCrkiye: "tr",
  Ukraine: "ua",
  "United Arab Emirates": "ae",
  UAE: "ae",
  "United Kingdom": "gb",
  UK: "gb",
  "Great Britain": "gb",
  "United States": "us",
  USA: "us",
  Uruguay: "uy",
  Venezuela: "ve",
  Vietnam: "vn"
};
function normalizeCountryToken(value) {
  return value.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase().trim();
}
var NORMALIZED_COUNTRY_TO_ISO = (() => {
  const map = /* @__PURE__ */ new Map();
  for (const [name, iso] of Object.entries(POSTMAN_COUNTRY_ISO)) {
    const normalized = normalizeCountryToken(name);
    if (normalized && !map.has(normalized)) {
      map.set(normalized, iso.toLowerCase());
    }
  }
  return map;
})();
var ISO_TO_CANONICAL_NAME = (() => {
  const map = /* @__PURE__ */ new Map();
  for (const [name, iso] of Object.entries(POSTMAN_COUNTRY_ISO)) {
    const code = iso.toLowerCase();
    if (!map.has(code)) {
      map.set(code, name);
    }
  }
  return map;
})();
var COUNTRY_TITLE_PREFIX_EXTRAS = {
  Australia: ["AU"],
  Belarus: ["Bielorrusia", "BY"],
  Belgium: ["B\xE9lgica", "Belgique", "BE", "\u30D9\u30EB\u30AE\u30FC", "\uBCA8\uAE30\uC5D0", "\u6BD4\u5229\u65F6"],
  Bolivia: ["\u73BB\u5229\u7EF4\u4E9A", "BO"],
  Brazil: ["Brasil", "Br\xE9sil", "\u30D6\u30E9\u30B8\u30EB", "\uBE0C\uB77C\uC9C8", "\u5DF4\u897F", "BR"],
  Canada: ["Canad\xE1", "CA"],
  "Czech Republic": ["Rep\xFAblica Checa", "Czechia", "CZ"],
  Denmark: ["Dinamarca", "DK"],
  "Dominican Republic": ["Rep\xFAblica Dominicana", "Republica Dominicana", "DO"],
  Ecuador: ["\u5384\u74DC\u591A\u5C14", "EC"],
  Estonia: ["EE"],
  "European Union": ["EU", "Europe", "Uni\xF3n Europea", "Union Europ\xE9enne"],
  Europe: ["European Union", "EU", "Uni\xF3n Europea", "Union Europ\xE9enne"],
  Finland: ["Finlandia", "FI"],
  France: ["Francia", "FR"],
  Germany: ["Alemania", "Deutschland", "DE"],
  Iceland: ["Islandia", "IS"],
  Japan: ["Jap\xF3n", "JP"],
  Latvia: ["Letonia", "LV"],
  Lithuania: ["Lituania", "LT"],
  Mexico: ["M\xE9xico", "MX"],
  Netherlands: ["Pa\xEDses Bajos", "Holanda", "NL"],
  "New Zealand": ["Nueva Zelanda", "NZ"],
  Norway: ["Noruega", "NO"],
  Peru: ["Per\xFA", "PE"],
  Poland: ["Polonia", "PL"],
  Portugal: ["PT"],
  "Puerto Rico": ["PR"],
  Romania: ["Rumania", "Ruman\xEDa", "RO"],
  Singapore: ["Singapur", "SG"],
  Slovakia: ["Eslovaquia", "SK"],
  Spain: ["Espa\xF1a", "ES"],
  Sweden: ["Suecia", "SE"],
  Switzerland: ["Suiza", "CH"],
  Taiwan: ["Taiw\xE1n", "TW"],
  "Trinidad and Tobago": ["Trinidad y Tobago", "Trinidad & Tobago", "TT"],
  "United Kingdom": ["UK", "Reino Unido", "Great Britain", "GB"],
  "United States": ["USA", "Estados Unidos", "US"]
};
function postmanCountryFlagUi(country) {
  const code = countryNameToIso(country);
  if (code === "world") {
    return { k: "globe" };
  }
  if (typeof code === "string" && code.length === 2) {
    return { k: "img", src: `https://flagcdn.com/w40/${code}.png` };
  }
  return { k: "initials", text: postmanCountryInitials(country) };
}
function postmanCountryInitials(name) {
  const trim = name.trim();
  if (!trim) {
    return "?";
  }
  const words = trim.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return trim.slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}
function countryNameToIso(name) {
  if (!name)
    return null;
  const trimmed = name.trim();
  if (!trimmed)
    return null;
  const direct = POSTMAN_COUNTRY_ISO[trimmed];
  if (typeof direct === "string" && direct.length > 0) {
    return direct.toLowerCase();
  }
  const normalized = normalizeCountryToken(trimmed);
  const fromNormalized = NORMALIZED_COUNTRY_TO_ISO.get(normalized);
  if (fromNormalized) {
    return fromNormalized;
  }
  if (/^[a-z]{2}$/i.test(trimmed)) {
    const lower = trimmed.toLowerCase();
    if (ISO_TO_CANONICAL_NAME.has(lower)) {
      return lower;
    }
  }
  for (const [canonicalName, extras] of Object.entries(COUNTRY_TITLE_PREFIX_EXTRAS)) {
    for (const extra of extras) {
      if (normalizeCountryToken(extra) === normalized) {
        const iso = POSTMAN_COUNTRY_ISO[canonicalName];
        if (iso)
          return iso.toLowerCase();
      }
    }
  }
  return null;
}
function canonicalPostmanCountryName(country) {
  const trimmed = country?.trim() ?? "";
  if (!trimmed)
    return "";
  const iso = countryNameToIso(trimmed);
  if (!iso)
    return trimmed;
  return ISO_TO_CANONICAL_NAME.get(iso) ?? trimmed;
}
function expandPostmanCountryQueryVariants(countries) {
  const out = /* @__PURE__ */ new Set();
  for (const raw of countries) {
    const trimmed = raw?.trim();
    if (!trimmed)
      continue;
    out.add(trimmed);
    const canonical = canonicalPostmanCountryName(trimmed);
    if (canonical) {
      out.add(canonical);
    }
    const iso = countryNameToIso(trimmed);
    if (!iso)
      continue;
    if (iso === "world") {
      out.add("world");
      out.add("World");
      out.add("Global");
      continue;
    }
    out.add(iso.toUpperCase());
    for (const [alias, code] of Object.entries(POSTMAN_COUNTRY_ISO)) {
      if (code.toLowerCase() === iso) {
        out.add(alias);
      }
    }
  }
  return [...out];
}
function areSamePostmanCountry(left, right) {
  const a = left?.trim() ?? "";
  const b = right?.trim() ?? "";
  if (!a || !b)
    return false;
  if (a === b)
    return true;
  const isoA = countryNameToIso(a);
  const isoB = countryNameToIso(b);
  if (isoA && isoB) {
    return isoA === isoB;
  }
  return normalizeCountryToken(a) === normalizeCountryToken(b);
}
function formatPostmanCountryDisplayName(country, locale = "en", worldLabel = "World") {
  const trimmed = country?.trim() ?? "";
  if (!trimmed)
    return "";
  const iso = countryNameToIso(trimmed);
  if (iso === "world") {
    return worldLabel;
  }
  const canonical = canonicalPostmanCountryName(trimmed);
  const lang = (locale || "en").split("-")[0].toLowerCase();
  if (lang === "en") {
    return canonical;
  }
  if (iso && iso.length === 2 && typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
    try {
      const displayNames = new Intl.DisplayNames([lang, "en"], { type: "region" });
      const localized = displayNames.of(iso.toUpperCase());
      if (localized && localized.toUpperCase() !== iso.toUpperCase()) {
        return localized;
      }
    } catch {
    }
  }
  return canonical;
}
function resolveCountryNameFromIso(iso, endpoints) {
  if (!iso)
    return null;
  const target = iso.trim().toLowerCase();
  if (!target)
    return null;
  const targetIso = countryNameToIso(target) ?? target;
  for (const ep of endpoints) {
    if (!ep.country)
      continue;
    const epIso = countryNameToIso(ep.country);
    if (epIso && epIso === targetIso) {
      return ep.country;
    }
  }
  return ISO_TO_CANONICAL_NAME.get(targetIso) ?? null;
}
function getCountryTitlePrefixVariants(country) {
  if (!country) {
    return [];
  }
  const canonical = canonicalPostmanCountryName(country);
  const variants = /* @__PURE__ */ new Set([country, canonical]);
  const iso = countryNameToIso(country);
  if (iso) {
    for (const [name, code] of Object.entries(POSTMAN_COUNTRY_ISO)) {
      if (code === iso) {
        variants.add(name);
      }
    }
  }
  if (country === "world" || iso === "world") {
    variants.add("Global");
    variants.add("World");
  }
  for (const extra of COUNTRY_TITLE_PREFIX_EXTRAS[canonical] ?? COUNTRY_TITLE_PREFIX_EXTRAS[country] ?? []) {
    variants.add(extra);
  }
  return [...variants];
}
function stripCountryPrefixFromTitle(title, country) {
  let trimmed = title?.trim();
  if (!trimmed) {
    return "";
  }
  if (/^undefined\s*(?:[-–—:]\s*|\s+|$)/i.test(trimmed)) {
    trimmed = trimmed.replace(/^undefined\s*(?:[-–—:]\s*|\s+|$)/i, "").trim();
  }
  if (!country || !trimmed) {
    return trimmed ?? "";
  }
  const match = trimmed.match(/^(.+?)\s*(?:[-–—]\s+|:\s+)/);
  if (!match) {
    return trimmed;
  }
  const prefix = match[1];
  const normalizedPrefix = normalizeCountryToken(prefix);
  const variantTokens = getCountryTitlePrefixVariants(country).map(normalizeCountryToken);
  if (variantTokens.includes(normalizedPrefix)) {
    return trimmed.slice(match[0].length).trim();
  }
  return trimmed;
}

export {
  POSTMAN_COUNTRY_ISO,
  normalizeCountryToken,
  postmanCountryFlagUi,
  countryNameToIso,
  canonicalPostmanCountryName,
  expandPostmanCountryQueryVariants,
  areSamePostmanCountry,
  formatPostmanCountryDisplayName,
  resolveCountryNameFromIso,
  getCountryTitlePrefixVariants,
  stripCountryPrefixFromTitle
};
//# sourceMappingURL=chunk-OP3KD47S.js.map
