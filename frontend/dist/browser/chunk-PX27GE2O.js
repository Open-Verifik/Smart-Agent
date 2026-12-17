// src/app/modules/smart-batch/smart-batch-country.util.ts
var ISO_TO_NAME = {
  co: "Colombia",
  col: "Colombia",
  pe: "Peru",
  mx: "Mexico",
  br: "Brazil",
  cl: "Chile",
  ar: "Argentina",
  ec: "Ecuador",
  ve: "Venezuela",
  us: "United States",
  usa: "United States",
  es: "Spain",
  pa: "Panama",
  cr: "Costa Rica",
  gt: "Guatemala",
  hn: "Honduras",
  sv: "El Salvador",
  do: "Dominican Republic",
  bo: "Bolivia",
  uy: "Uruguay",
  py: "Paraguay",
  ca: "Canada",
  in: "India",
  ind: "India",
  au: "Australia",
  aus: "Australia",
  by: "Belarus",
  blr: "Belarus",
  be: "Belgium",
  bel: "Belgium",
  cu: "Cuba",
  cub: "Cuba",
  cz: "Czechia",
  cze: "Czechia",
  dk: "Denmark",
  dnk: "Denmark",
  ee: "Estonia",
  est: "Estonia",
  eu: "European Union",
  fi: "Finland",
  fin: "Finland",
  fr: "France",
  fra: "France",
  de: "Germany",
  deu: "Germany",
  is: "Iceland",
  isl: "Iceland",
  il: "Israel",
  isr: "Israel",
  jp: "Japan",
  jpn: "Japan",
  lv: "Latvia",
  lva: "Latvia",
  lt: "Lithuania",
  ltu: "Lithuania",
  nl: "Netherlands",
  nld: "Netherlands",
  nz: "New Zealand",
  nzl: "New Zealand",
  ni: "Nicaragua",
  nic: "Nicaragua",
  no: "Norway",
  nor: "Norway",
  pl: "Poland",
  pol: "Poland",
  pt: "Portugal",
  prt: "Portugal",
  pr: "Puerto Rico",
  pri: "Puerto Rico",
  ro: "Romania",
  rou: "Romania",
  sg: "Singapore",
  sgp: "Singapore",
  sk: "Slovakia",
  svk: "Slovakia",
  se: "Sweden",
  swe: "Sweden",
  ch: "Switzerland",
  che: "Switzerland",
  tw: "Taiwan",
  twn: "Taiwan",
  tt: "Trinidad and Tobago",
  tto: "Trinidad and Tobago",
  gb: "United Kingdom",
  gbr: "United Kingdom",
  uk: "United Kingdom"
};
var NAME_ALIASES = {
  colombia: "Colombia",
  peru: "Peru",
  mexico: "Mexico",
  brazil: "Brazil",
  chile: "Chile",
  argentina: "Argentina",
  ecuador: "Ecuador",
  venezuela: "Venezuela",
  "united states": "United States",
  spain: "Spain",
  panama: "Panama",
  "costa rica": "Costa Rica",
  guatemala: "Guatemala",
  honduras: "Honduras",
  "el salvador": "El Salvador",
  "dominican republic": "Dominican Republic",
  "rep\xFAblica dominicana": "Dominican Republic",
  "republica dominicana": "Dominican Republic",
  bolivia: "Bolivia",
  uruguay: "Uruguay",
  paraguay: "Paraguay",
  canada: "Canada",
  india: "India",
  australia: "Australia",
  belarus: "Belarus",
  bielorrusia: "Belarus",
  belgium: "Belgium",
  belgica: "Belgium",
  b\u00E9lgica: "Belgium",
  cuba: "Cuba",
  czechia: "Czechia",
  "czech republic": "Czechia",
  chequia: "Czechia",
  denmark: "Denmark",
  dinamarca: "Denmark",
  estonia: "Estonia",
  "european union": "European Union",
  "union europea": "European Union",
  "uni\xF3n europea": "European Union",
  finland: "Finland",
  finlandia: "Finland",
  france: "France",
  francia: "France",
  germany: "Germany",
  alemania: "Germany",
  iceland: "Iceland",
  islandia: "Iceland",
  israel: "Israel",
  japan: "Japan",
  jap\u00F3n: "Japan",
  japon: "Japan",
  latvia: "Latvia",
  letonia: "Latvia",
  lithuania: "Lithuania",
  lituania: "Lithuania",
  netherlands: "Netherlands",
  "pa\xEDses bajos": "Netherlands",
  "paises bajos": "Netherlands",
  holanda: "Netherlands",
  "new zealand": "New Zealand",
  "nueva zelanda": "New Zealand",
  nicaragua: "Nicaragua",
  norway: "Norway",
  noruega: "Norway",
  poland: "Poland",
  polonia: "Poland",
  portugal: "Portugal",
  "puerto rico": "Puerto Rico",
  romania: "Romania",
  rumania: "Romania",
  singapore: "Singapore",
  singapur: "Singapore",
  slovakia: "Slovakia",
  eslovaquia: "Slovakia",
  sweden: "Sweden",
  suecia: "Sweden",
  switzerland: "Switzerland",
  suiza: "Switzerland",
  taiwan: "Taiwan",
  taiw\u00E1n: "Taiwan",
  "trinidad and tobago": "Trinidad and Tobago",
  "trinidad y tobago": "Trinidad and Tobago",
  "united kingdom": "United Kingdom",
  "reino unido": "United Kingdom",
  "great britain": "United Kingdom"
};
var COUNTRY_FLAGS = {
  colombia: "\u{1F1E8}\u{1F1F4}",
  peru: "\u{1F1F5}\u{1F1EA}",
  mexico: "\u{1F1F2}\u{1F1FD}",
  brazil: "\u{1F1E7}\u{1F1F7}",
  chile: "\u{1F1E8}\u{1F1F1}",
  argentina: "\u{1F1E6}\u{1F1F7}",
  ecuador: "\u{1F1EA}\u{1F1E8}",
  venezuela: "\u{1F1FB}\u{1F1EA}",
  "united states": "\u{1F1FA}\u{1F1F8}",
  spain: "\u{1F1EA}\u{1F1F8}",
  panama: "\u{1F1F5}\u{1F1E6}",
  "costa rica": "\u{1F1E8}\u{1F1F7}",
  guatemala: "\u{1F1EC}\u{1F1F9}",
  honduras: "\u{1F1ED}\u{1F1F3}",
  "el salvador": "\u{1F1F8}\u{1F1FB}",
  "dominican republic": "\u{1F1E9}\u{1F1F4}",
  bolivia: "\u{1F1E7}\u{1F1F4}",
  uruguay: "\u{1F1FA}\u{1F1FE}",
  paraguay: "\u{1F1F5}\u{1F1FE}",
  canada: "\u{1F1E8}\u{1F1E6}",
  india: "\u{1F1EE}\u{1F1F3}",
  australia: "\u{1F1E6}\u{1F1FA}",
  belarus: "\u{1F1E7}\u{1F1FE}",
  belgium: "\u{1F1E7}\u{1F1EA}",
  cuba: "\u{1F1E8}\u{1F1FA}",
  czechia: "\u{1F1E8}\u{1F1FF}",
  denmark: "\u{1F1E9}\u{1F1F0}",
  estonia: "\u{1F1EA}\u{1F1EA}",
  "european union": "\u{1F1EA}\u{1F1FA}",
  finland: "\u{1F1EB}\u{1F1EE}",
  france: "\u{1F1EB}\u{1F1F7}",
  germany: "\u{1F1E9}\u{1F1EA}",
  iceland: "\u{1F1EE}\u{1F1F8}",
  israel: "\u{1F1EE}\u{1F1F1}",
  japan: "\u{1F1EF}\u{1F1F5}",
  latvia: "\u{1F1F1}\u{1F1FB}",
  lithuania: "\u{1F1F1}\u{1F1F9}",
  netherlands: "\u{1F1F3}\u{1F1F1}",
  "new zealand": "\u{1F1F3}\u{1F1FF}",
  nicaragua: "\u{1F1F3}\u{1F1EE}",
  norway: "\u{1F1F3}\u{1F1F4}",
  poland: "\u{1F1F5}\u{1F1F1}",
  portugal: "\u{1F1F5}\u{1F1F9}",
  "puerto rico": "\u{1F1F5}\u{1F1F7}",
  romania: "\u{1F1F7}\u{1F1F4}",
  singapore: "\u{1F1F8}\u{1F1EC}",
  slovakia: "\u{1F1F8}\u{1F1F0}",
  sweden: "\u{1F1F8}\u{1F1EA}",
  switzerland: "\u{1F1E8}\u{1F1ED}",
  taiwan: "\u{1F1F9}\u{1F1FC}",
  "trinidad and tobago": "\u{1F1F9}\u{1F1F9}",
  "united kingdom": "\u{1F1EC}\u{1F1E7}",
  world: "\u{1F310}",
  global: "\u{1F310}"
};
var tokenize = (country) => (country || "").trim().toLowerCase().replace(/[-_]+/g, " ").replace(/\s+/g, " ");
var normalizeCountryName = (country) => {
  const key = tokenize(country);
  if (!key || key === "world" || key === "global")
    return key;
  return ISO_TO_NAME[key] || NAME_ALIASES[key] || country.trim();
};
var isWorldCountry = (country) => {
  const key = tokenize(country);
  return key === "world" || key === "global";
};
var countriesMatch = (left, right) => {
  if (isWorldCountry(left) || isWorldCountry(right))
    return tokenize(left) === tokenize(right);
  const normalizedLeft = tokenize(normalizeCountryName(left));
  const normalizedRight = tokenize(normalizeCountryName(right));
  return Boolean(normalizedLeft) && normalizedLeft === normalizedRight;
};
var isFeatureForCountry = (featureCountry, selectedCountry) => {
  if (!selectedCountry)
    return false;
  if (isWorldCountry(featureCountry))
    return true;
  return countriesMatch(featureCountry, selectedCountry);
};
var filterFeaturesForCountry = (features, selectedCountry) => {
  if (!selectedCountry)
    return [];
  return features.filter((feature) => isFeatureForCountry(feature.country, selectedCountry));
};
var filterFeaturesForCountries = (features, selectedCountries) => {
  const selected = (selectedCountries ?? []).map((country) => country.trim()).filter(Boolean);
  if (!selected.length)
    return [];
  const seen = /* @__PURE__ */ new Set();
  for (const country of selected) {
    for (const feature of filterFeaturesForCountry(features, country)) {
      seen.add(feature);
    }
  }
  return [...seen];
};
var compareFeaturesForSelectedCountry = (left, right) => {
  const rank = (feature) => isWorldCountry(feature.country) ? 1 : 0;
  const byCountry = rank(left) - rank(right);
  if (byCountry !== 0)
    return byCountry;
  return (left.name ?? "").localeCompare(right.name ?? "", void 0, { sensitivity: "base" });
};
var resolveDropdownCountry = (apiCountry, dropdownCodes) => {
  const raw = (apiCountry || "").trim();
  const canonical = normalizeCountryName(raw);
  const match = dropdownCodes.find((code) => tokenize(code) === tokenize(canonical) || tokenize(code) === tokenize(raw));
  return match || canonical || raw;
};
var getCountryFlag = (country) => {
  const canonical = normalizeCountryName(country);
  const key = tokenize(canonical);
  return COUNTRY_FLAGS[key] ?? "\u{1F3F3}\uFE0F";
};
var countryIso2 = (country) => {
  const key = tokenize(country);
  if (!key || key === "world" || key === "global")
    return null;
  if (key === "uk")
    return "gb";
  if (key.length === 2 && ISO_TO_NAME[key])
    return key;
  const name = tokenize(normalizeCountryName(country));
  const match = Object.entries(ISO_TO_NAME).find(([iso, display]) => iso.length === 2 && iso !== "uk" && tokenize(display) === name);
  if (match)
    return match[0];
  return /^[a-z]{2}$/.test(key) ? key : null;
};
var countryFlagImageUrl = (country) => {
  const iso = countryIso2(country);
  return iso ? `https://flagcdn.com/w40/${iso}.png` : null;
};

export {
  normalizeCountryName,
  isWorldCountry,
  isFeatureForCountry,
  filterFeaturesForCountry,
  filterFeaturesForCountries,
  compareFeaturesForSelectedCountry,
  resolveDropdownCountry,
  getCountryFlag,
  countryIso2,
  countryFlagImageUrl
};
//# sourceMappingURL=chunk-PX27GE2O.js.map
