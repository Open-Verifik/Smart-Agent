import {
  postman_endpoints_io_default
} from "./chunk-3ACM4HNT.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-enroll/projects/setup/steps/documents/criminal-check-catalog.util.ts
var DOCS_BASE_URL = "https://docs.verifik.co";
var criminalCheckDocs = {
  colombia_api_inpec: {
    en: "/background-check/colombia-inpec",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-inpec"
  },
  colombia_api_identity_lookup_procuraduria: {
    en: "/background-check/colombia-disciplinary-records-attorneys-office",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-procuraduria"
  },
  colombia_api_police_rnmc: {
    en: "/background-check/colombia-police-compliance-corrective-measures",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial"
  },
  colombia_special_api_police_identity_lookup: {
    en: "/background-check/colombia-police-record-check",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-policia"
  },
  world_api_interpol: {
    en: "/background-check/international/interpol-background-check",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-interpol"
  },
  world_api_fbi: {
    en: "/background-check/international/fbi-background-check",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-fbi"
  },
  world_api_dea: {
    en: "/background-check/international/dea-background-check",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-dea"
  },
  world_api_europol: {
    en: "/background-check/international/europol-background-check",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-europol"
  },
  world_api_ofac: {
    en: "/background-check/international/ofac-background-check",
    es: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-ofac"
  },
  world_api_onu: {
    en: "/background-check/international/onu-background-check",
    es: "/verifik-es/verificacion-de-antecedentes/internacional/verificacion-de-antecedentes-onu"
  },
  world_api_csl: {
    en: "/background-check/international/us-consolidated-screening-list",
    es: "/verifik-es/background-check/international/us-consolidated-screening-list"
  },
  world_api_dss_most_wanted: {
    en: "/background-check/international/dss-most-wanted",
    es: "/verifik-es/background-check/international/dss-most-wanted"
  },
  world_api_us_terrorists: {
    en: "/background-check/international/us-state-terrorists",
    es: "/verifik-es/background-check/international/us-state-terrorists"
  },
  world_api_secret_service: {
    en: "/background-check/international/secret-service",
    es: "/verifik-es/background-check/international/secret-service"
  },
  world_api_sec: {
    en: "/background-check/international/sec-sanctions",
    es: "/verifik-es/background-check/international/sec-sanctions"
  },
  world_api_health_exclusions: {
    en: "/background-check/international/health-exclusions",
    es: "/verifik-es/background-check/international/health-exclusions"
  },
  world_api_cia_world_leaders: {
    en: "/background-check/international/cia-world-leaders",
    es: "/verifik-es/background-check/international/cia-world-leaders"
  },
  world_api_eu_terrorists: {
    en: "/background-check/international/eu-terrorists",
    es: "/verifik-es/background-check/international/eu-terrorists"
  },
  world_api_eu_fsf: {
    en: "/background-check/international/eu-financial-sanctions",
    es: "/verifik-es/background-check/international/eu-financial-sanctions"
  },
  world_api_ofsi: {
    en: "/background-check/international/uk-ofsi-sanctions",
    es: "/verifik-es/background-check/international/uk-ofsi-sanctions"
  },
  world_api_world_bank: {
    en: "/background-check/international/world-bank",
    es: "/verifik-es/background-check/international/world-bank"
  },
  world_api_iadb: {
    en: "/background-check/international/iadb-sanctions",
    es: "/verifik-es/background-check/international/iadb-sanctions"
  },
  world_api_offshore_leaks: {
    en: "/background-check/international/icij-offshore-leaks",
    es: "/verifik-es/background-check/international/icij-offshore-leaks"
  },
  colombia_api_jcc_sanctions: {
    en: "/background-check/colombia-jcc-sanctions",
    es: "/verifik-es/background-check/colombia-jcc-sanctions"
  },
  colombia_api_paco_sanctions: {
    en: "/background-check/colombia-paco-anticorruption",
    es: "/verifik-es/background-check/colombia-paco-anticorruption"
  },
  colombia_api_rama_jepms: {
    en: "/background-check/colombia-rama-jepms",
    es: "/verifik-es/background-check/colombia-rama-jepms"
  },
  colombia_api_adverse_media: {
    en: "/background-check/adverse-media-google-rss",
    es: "/verifik-es/background-check/adverse-media-google-rss"
  },
  colombia_api_sicaac_cases: {
    en: "/legal/colombia-sicaac-cases",
    es: "/verifik-es/legal/colombia-sicaac-cases"
  },
  colombia_api_sicaac_insolvency: {
    en: "/legal/colombia-sicaac-cases",
    es: "/verifik-es/legal/colombia-sicaac-cases"
  },
  peru_api_pep: {
    en: "/background-check/peru-politically-exposed-persons",
    es: "/verifik-es/background-check/peru-politically-exposed-persons"
  },
  brazil_api_pep: {
    en: "/background-check/brazil-politically-exposed-persons",
    es: "/verifik-es/background-check/brazil-politically-exposed-persons"
  }
};
var criminalCheckDocsUrl = (docs, lang) => {
  const path = lang?.toLowerCase().startsWith("es") ? docs.es : docs.en;
  return `${DOCS_BASE_URL}${path}`;
};
var buildCountryCheckSections = (countries, checksByCountry) => [...new Set(countries.map((country) => String(country || "").trim()).filter(Boolean))].map((country) => ({
  country,
  checks: checksByCountry[country.toLowerCase()] || []
}));
var isCountryCheckSelected = (current, endpoint, countryCodes, legacyCodes) => {
  const explicit = current.filter((code) => countryCodes.includes(code));
  if (explicit.length)
    return explicit.includes(endpoint);
  if (!current.includes("local_api"))
    return false;
  return legacyCodes.includes(endpoint);
};
var toggleCountryCheck = (current, endpoint, countryCodes, legacyCodes) => {
  const explicit = current.filter((code) => countryCodes.includes(code));
  const base = explicit.length ? explicit : current.includes("local_api") ? legacyCodes : [];
  const nextCountry = base.includes(endpoint) ? base.filter((code) => code !== endpoint) : [...base, endpoint];
  const unaffected = current.filter((code) => code !== "local_api" && !countryCodes.includes(code));
  return [...unaffected, ...nextCountry];
};
var getExtractionHint = (field, lang = "en") => {
  const isEs = lang.toLowerCase().startsWith("es");
  switch (field) {
    case "documentNumber":
      return isEs ? "Extra\xEDdo autom\xE1ticamente del documento / c\xE9dula escaneada" : "Auto-extracted from verified identity document scan";
    case "documentType":
      return isEs ? "Tipo de documento detectado (CC, CE, DNI, etc.)" : "Auto-detected document type (CC, CE, DNI, etc.)";
    case "firstSurname":
      return isEs ? "Primer apellido extra\xEDdo del documento del titular" : "Applicant first surname extracted from document";
    case "fullName":
      return isEs ? "Nombre completo reconstruido de nombres y apellidos verificados" : "Full name reconstructed from verified first & last names";
    case "dateOfBirth":
      return isEs ? "Fecha de nacimiento extra\xEDda del c\xF3digo de barras / OCR" : "Date of birth extracted from document barcode / MRZ";
    case "expirationDate":
      return isEs ? "Fecha de vencimiento extra\xEDda del documento" : "Expiration date extracted from document";
    case "issueDate":
    case "expeditionDate":
      return isEs ? "Fecha de expedici\xF3n extra\xEDda del documento" : "Issue date extracted from identity document";
    default:
      return isEs ? "Par\xE1metro mapeado autom\xE1ticamente en la sesi\xF3n" : "Auto-mapped from applicant verification session";
  }
};
var NAME_FIELDS = /* @__PURE__ */ new Set([
  "fullName",
  "primerNombre",
  "primerApellido",
  "segundoNombre",
  "segundoApellido",
  "firstName",
  "lastName"
]);
var DOCUMENT_FIELDS = /* @__PURE__ */ new Set(["documentType", "documentNumber"]);
var SERIAL_FIELDS = /* @__PURE__ */ new Set(["serial"]);
var DOCUMENT_FIELD_ORDER = [
  "documentType",
  "documentNumber",
  "dateOfBirth",
  "expirationDate",
  "issueDate",
  "expeditionDate"
];
var NAME_FIELD_ORDER = [
  "fullName",
  "primerNombre",
  "primerApellido",
  "segundoNombre",
  "segundoApellido",
  "firstName",
  "lastName"
];
var buildCriminalCheckParamGroups = (params, rawDeps = [], lang = "en") => {
  const isEs = lang.toLowerCase().startsWith("es");
  const validGroupIds = new Set(rawDeps.map((d) => d.dependencyGroup != null ? String(d.dependencyGroup).trim() : "").filter((g) => g.length > 0));
  if (validGroupIds.size < 2) {
    return {
      hasSearchGroups: false,
      groups: [
        {
          id: "all",
          groupType: "flat",
          titleKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.title",
          titleFallback: isEs ? "Par\xE1metros enviados al registro oficial" : "Parameters submitted to the official record",
          icon: "tune",
          params
        }
      ]
    };
  }
  const depMap = new Map(rawDeps.map((d) => [d.field, d]));
  const docGroupIds = /* @__PURE__ */ new Set();
  const nameGroupIds = /* @__PURE__ */ new Set();
  const serialGroupIds = /* @__PURE__ */ new Set();
  for (const d of rawDeps) {
    const gid = d.dependencyGroup != null ? String(d.dependencyGroup).trim() : "";
    if (!gid)
      continue;
    if (DOCUMENT_FIELDS.has(d.field))
      docGroupIds.add(gid);
    if (NAME_FIELDS.has(d.field))
      nameGroupIds.add(gid);
    if (SERIAL_FIELDS.has(d.field))
      serialGroupIds.add(gid);
  }
  const nameParams = [];
  const docParams = [];
  const serialParams = [];
  const otherParams = [];
  for (const p of params) {
    const dep = depMap.get(p.field);
    const gid = dep?.dependencyGroup != null ? String(dep.dependencyGroup).trim() : "";
    if (gid && nameGroupIds.has(gid)) {
      nameParams.push(__spreadProps(__spreadValues({}, p), {
        requirementKind: "required",
        required: true
      }));
    } else if (gid && docGroupIds.has(gid)) {
      const isConditional = !!dep?.requiredWhen?.in?.length;
      docParams.push(__spreadProps(__spreadValues({}, p), {
        requirementKind: isConditional ? "conditional" : "required",
        required: !isConditional
      }));
    } else if (gid && serialGroupIds.has(gid)) {
      serialParams.push(__spreadProps(__spreadValues({}, p), {
        requirementKind: "required",
        required: true
      }));
    } else {
      otherParams.push(p);
    }
  }
  const docOrder = (key) => {
    const i = DOCUMENT_FIELD_ORDER.indexOf(key);
    return i === -1 ? 1e3 : i;
  };
  const nameOrder = (key) => {
    const i = NAME_FIELD_ORDER.indexOf(key);
    return i === -1 ? 1e3 : i;
  };
  docParams.sort((a, b) => docOrder(a.field) - docOrder(b.field) || a.field.localeCompare(b.field));
  nameParams.sort((a, b) => nameOrder(a.field) - nameOrder(b.field) || a.field.localeCompare(b.field));
  const groups = [];
  if (nameParams.length > 0) {
    groups.push({
      id: "option-name",
      groupType: "name",
      titleKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.optionFullName",
      titleFallback: isEs ? "Opci\xF3n A \u2014 B\xFAsqueda por nombre completo" : "Option A \u2014 Search by full name",
      hintKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.optionFullNameHint",
      hintFallback: isEs ? "Se utiliza al buscar a la persona en listas de control por sus nombres y apellidos verificados." : "Used when screening the individual across watchlists using verified first and last names.",
      badgeKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.xorModeBadge",
      badgeFallback: isEs ? "Modo Alternativo" : "Alternative Mode",
      icon: "person_search",
      params: nameParams
    });
  }
  if (docParams.length > 0) {
    groups.push({
      id: "option-doc",
      groupType: "document",
      titleKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.optionDocument",
      titleFallback: isEs ? "Opci\xF3n B \u2014 B\xFAsqueda por documento" : "Option B \u2014 Search by document",
      hintKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.optionDocumentHint",
      hintFallback: isEs ? "Se utiliza al consultar el registro oficial directamente con el tipo y n\xFAmero del documento escaneado." : "Used when querying official records directly with the document type and number from the ID scan.",
      badgeKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.xorModeBadge",
      badgeFallback: isEs ? "Modo Alternativo" : "Alternative Mode",
      icon: "badge",
      params: docParams
    });
  }
  if (serialParams.length > 0) {
    groups.push({
      id: "option-serial",
      groupType: "serial",
      titleKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.optionSerial",
      titleFallback: isEs ? "Opci\xF3n C \u2014 B\xFAsqueda por serial" : "Option C \u2014 Search by serial",
      hintKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.optionSerialHint",
      hintFallback: isEs ? "Se utiliza al consultar registros civiles con el n\xFAmero serial del documento." : "Used when querying civil registries with the document serial number.",
      badgeKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.xorModeBadge",
      badgeFallback: isEs ? "Modo Alternativo" : "Alternative Mode",
      icon: "confirmation_number",
      params: serialParams
    });
  }
  if (otherParams.length > 0) {
    groups.push({
      id: "other",
      groupType: "other",
      titleKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.otherParamsTitle",
      titleFallback: isEs ? "Otros par\xE1metros" : "Other parameters",
      hintKey: "smartEnrollProjects.setup.documents.screening.detailsModal.params.otherParamsHint",
      hintFallback: isEs ? "Par\xE1metros contextuales adicionales que acepta este endpoint." : "Additional contextual parameters accepted by this endpoint.",
      icon: "tune",
      params: otherParams
    });
  }
  return {
    hasSearchGroups: groups.length > 1,
    groups
  };
};
var getCriminalCheckEndpointDetail = (code, lang = "en") => {
  const ep = postman_endpoints_io_default.endpoints.find((e) => e.code === code);
  if (!ep)
    return null;
  const isEs = lang.toLowerCase().startsWith("es");
  const documented = ep.input?.documentedParams || [];
  const deps = ep.input?.dependencies || [];
  const byField = /* @__PURE__ */ new Map();
  for (const d of deps) {
    byField.set(d.field, d);
  }
  const params = [];
  for (const doc of documented) {
    const dep = byField.get(doc.field);
    const reqWhen = dep?.requiredWhen;
    const isConditional = !!reqWhen?.in?.length;
    const conditionalHint = isConditional ? isEs ? `Requerido para: ${reqWhen.in.join(", ")}` : `Required for: ${reqWhen.in.join(", ")}` : void 0;
    params.push({
      field: doc.field,
      type: dep?.type || "String",
      required: dep ? !!dep.required : false,
      requirementKind: isConditional ? "conditional" : dep?.required ? "required" : "optional",
      conditionalHint,
      allowed: dep?.enum,
      dateFormat: dep?.dateFormat,
      description: doc.description || dep?.description || "",
      sourceHint: getExtractionHint(doc.field, lang),
      dependencyGroup: dep?.dependencyGroup != null ? String(dep.dependencyGroup).trim() : void 0
    });
    byField.delete(doc.field);
  }
  for (const [field, dep] of byField.entries()) {
    const reqWhen = dep.requiredWhen;
    const isConditional = !!reqWhen?.in?.length;
    const conditionalHint = isConditional ? isEs ? `Requerido para: ${reqWhen.in.join(", ")}` : `Required for: ${reqWhen.in.join(", ")}` : void 0;
    params.push({
      field,
      type: dep.type || "String",
      required: !!dep.required,
      requirementKind: isConditional ? "conditional" : dep.required ? "required" : "optional",
      conditionalHint,
      allowed: dep.enum,
      dateFormat: dep.dateFormat,
      description: dep.description || "",
      sourceHint: getExtractionHint(field, lang),
      dependencyGroup: dep.dependencyGroup != null ? String(dep.dependencyGroup).trim() : void 0
    });
  }
  const { groups: paramGroups, hasSearchGroups } = buildCriminalCheckParamGroups(params, deps, lang);
  const responses = (ep.responses || []).map((r) => {
    let formattedJson = "";
    try {
      formattedJson = typeof r.body === "string" ? JSON.stringify(JSON.parse(r.body), null, 2) : JSON.stringify(r.body, null, 2);
    } catch {
      formattedJson = typeof r.body === "string" ? r.body : JSON.stringify(r.body, null, 2);
    }
    const status = String(r.status || "");
    const bodyStr = formattedJson;
    const isHit = status.includes("found") || status === "200" && (bodyStr.includes("Se encontr\xF3") || bodyStr.includes("foundIn") || bodyStr.includes("totalCards"));
    const isClean = status.includes("not-found") || status.includes("no-records") || bodyStr.includes("No se encontraron") || bodyStr.includes("No se encuentra");
    return {
      status,
      label: r.label || status,
      body: bodyStr,
      formattedJson,
      isHit: isHit && !isClean,
      isClean
    };
  });
  const endpointPath = ep.url ? ep.url.startsWith("/") ? ep.url : `/${ep.url}` : "";
  const method = ep.method || "GET";
  const primaryParams = hasSearchGroups ? paramGroups.find((g) => g.groupType === "document")?.params ?? paramGroups.find((g) => g.groupType === "name")?.params ?? params : params;
  const queryString = primaryParams.filter((p) => p.requirementKind === "required" || p.required || primaryParams.length <= 3).map((p) => `${p.field}=${p.allowed?.[0] || (p.field === "fullName" ? "John Doe" : "12345678")}`).join("&");
  const fullUrl = `https://api.verifik.co${endpointPath}${queryString ? `?${queryString}` : ""}`;
  const requestExamples = [
    {
      lang: "curl",
      label: "cURL",
      language: "bash",
      code: `curl -X ${method} "${fullUrl}" \\
  -H "Accept: application/json" \\
  -H "Authorization: Bearer <your_token>"`
    },
    {
      lang: "javascript",
      label: "JavaScript",
      language: "javascript",
      code: `const response = await fetch("${fullUrl}", {
  method: "${method}",
  headers: {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>"
  }
});
const result = await response.json();
console.log(result);`
    },
    {
      lang: "python",
      label: "Python",
      language: "python",
      code: `import requests

url = "${fullUrl}"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>"
}

response = requests.${method.toLowerCase()}(url, headers=headers)
print(response.json())`
    }
  ];
  return {
    code: ep.code,
    name: lang.toLowerCase().startsWith("es") && ep.nameES ? ep.nameES : ep.name,
    nameES: ep.nameES,
    method,
    url: ep.url,
    endpointPath,
    description: ep.description || "",
    price: ep.price,
    headers: ep.headers || [],
    params,
    paramGroups,
    hasSearchGroups,
    responses,
    requestExamples
  };
};

export {
  criminalCheckDocs,
  criminalCheckDocsUrl,
  buildCountryCheckSections,
  isCountryCheckSelected,
  toggleCountryCheck,
  getCriminalCheckEndpointDetail
};
//# sourceMappingURL=chunk-C4CSWF75.js.map
