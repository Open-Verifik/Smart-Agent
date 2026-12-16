import {
  isClientVisibleBatchDependencyField
} from "./chunk-G5UUZJ6Q.js";
import {
  __objRest,
  __restKey,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/feature-group.util.ts
var FEATURE_GROUP_ICONS = {
  citizen: "person_search",
  vehicle: "directions_car",
  company: "business",
  other: "hub"
};
var featureGroupIcon = (feature) => FEATURE_GROUP_ICONS[featureGroup(feature)];
var featureGroup = (feature) => {
  const category = (feature.baseCategory ?? "").trim().toLowerCase();
  if (category === "business")
    return "company";
  if (category === "transit")
    return "vehicle";
  if (category === "identity" || category === "background_check" || category === "judicial" || category === "military") {
    return "citizen";
  }
  const blob = `${feature.code ?? ""} ${feature.name ?? ""} ${feature.url ?? ""} ${feature.description ?? ""}`.toLowerCase();
  if (/vehicle|vehículo|placa|plate|runt|simit|fasecolda|soat|transit/.test(blob)) {
    return "vehicle";
  }
  if (/rues|empresa|company|business|dian|nit|rut|camara|cámara|comercial/.test(blob)) {
    return "company";
  }
  if (/cedula|cédula|citizen|persona|registrad|pep|antecedent|procurad|policia|policía|contralor|inpec|migrac|rama|proceso|judicial|juzgado|expediente|abogado/.test(blob)) {
    return "citizen";
  }
  return "other";
};
var isSmartBatchCatalogFeature = (feature) => {
  const group = feature && typeof feature === "object" && "group" in feature ? feature.group : void 0;
  return !group || group === "apiRequest";
};

// src/app/modules/smart-batch/endpoint-param-highlight.util.ts
var normalizeField = (field) => field.replace(/[^a-z0-9]/gi, "").toLowerCase();
var classifyParamField = (field) => {
  const token = normalizeField(field);
  if (!token)
    return "other";
  if (/^(plate|placa|licenseplate|vehicleteplate|vehicleplate)$/.test(token) || token.includes("placa") || token.endsWith("plate")) {
    return "plate";
  }
  if (/date|fecha|expedic|emision|emission|birth|nacimiento|expir|issue/.test(token)) {
    return "date";
  }
  if (/^(documentnumber|documenttype|document|cedula|cédula|identificacion|identification|idnumber|nit)$/.test(token) || token.includes("document") || token.includes("cedula")) {
    return "document";
  }
  return "other";
};
var requiredVisibleFields = (feature) => {
  const fromDeps = (feature.dependencies ?? []).filter((dep) => {
    const field = dep.field ?? "";
    if (!isClientVisibleBatchDependencyField(field))
      return false;
    if (dep.requiredWhen)
      return false;
    return dep.required !== false;
  }).map((dep) => dep.field);
  if (fromDeps.length)
    return fromDeps;
  return (feature.requiredParams ?? []).filter((field) => isClientVisibleBatchDependencyField(field));
};
var requiredParamKinds = (feature) => {
  return new Set(requiredVisibleFields(feature).map(classifyParamField));
};
var PARAM_FIELD_ORDER = [
  "documentType",
  "documentNumber",
  "plate",
  "dateOfBirth",
  "fechaExpedicion",
  "expirationDate",
  "fullName"
];
var PARAM_FIELD_LABEL_KEYS = {
  documentType: "visitaGuide.paramFieldDocumentType",
  documentNumber: "visitaGuide.paramFieldDocumentNumber",
  plate: "visitaGuide.paramFieldPlate",
  dateOfBirth: "visitaGuide.paramFieldDateOfBirth",
  fechaExpedicion: "visitaGuide.paramFieldIssueDate",
  expirationDate: "visitaGuide.paramFieldExpirationDate",
  fullName: "visitaGuide.paramFieldFullName",
  vin: "visitaGuide.paramFieldVin"
};
var canonicalParamFilterId = (field) => {
  const token = normalizeField(field);
  if (!token)
    return field;
  if (/^(plate|placa|licenseplate|vehicleteplate|vehicleplate)$/.test(token) || token.includes("placa") || token.endsWith("plate")) {
    return "plate";
  }
  if (/documenttype|tipodocumento|doctype|idtype|typedocument/.test(token)) {
    return "documentType";
  }
  if (/documentnumber|documentid|idnumber|numerodocumento|nrodocumento|cedula|identificacion|identification/.test(token) || token === "nit" || token.endsWith("nit")) {
    return "documentNumber";
  }
  if (/dateofbirth|fechanacimiento|birth/.test(token))
    return "dateOfBirth";
  if (/fechaexpedic|expeditiondate|issuedate|emision|emission/.test(token))
    return "fechaExpedicion";
  if (/expir|vencim/.test(token))
    return "expirationDate";
  if (/^(fullname|nombrecompleto|name)$/.test(token))
    return "fullName";
  return field;
};
var uniqueFields = (fields) => {
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  for (const field of fields) {
    if (!field || seen.has(field))
      continue;
    seen.add(field);
    result.push(field);
  }
  return result;
};
var declaredVisibleFields = (feature) => {
  const fromDeps = (feature.dependencies ?? []).filter((dep) => {
    const field = dep.field ?? "";
    if (!isClientVisibleBatchDependencyField(field))
      return false;
    return dep.required !== false;
  }).map((dep) => dep.field);
  if (fromDeps.length)
    return uniqueFields(fromDeps);
  return uniqueFields((feature.requiredParams ?? []).filter((field) => isClientVisibleBatchDependencyField(field)));
};
var featureParamFilterIds = (feature) => uniqueFields(declaredVisibleFields(feature).map(canonicalParamFilterId));
var enumsForCanonicalParam = (feature, canonical) => {
  const values = (feature.dependencies ?? []).filter((dep) => dep.field && canonicalParamFilterId(dep.field) === canonical).flatMap((dep) => dep.enum ?? []);
  return uniqueFields(values.map((item) => String(item).trim()).filter(Boolean));
};
var isCanonicalParamRequired = (feature, canonical) => {
  const deps = (feature.dependencies ?? []).filter((dep) => dep.field && canonicalParamFilterId(dep.field) === canonical);
  if (deps.length)
    return deps.some((dep) => dep.required !== false && !dep.requiredWhen);
  return requiredVisibleFields(feature).map(canonicalParamFilterId).includes(canonical);
};
var featureParamChips = (feature) => featureParamFilterIds(feature).map((field) => ({
  field,
  required: isCanonicalParamRequired(feature, field),
  enums: enumsForCanonicalParam(feature, field)
}));
var requiredParamChipClass = (required) => required ? "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-800/60 dark:bg-orange-950/40 dark:text-orange-300" : "border-stone-200 bg-stone-50 text-stone-500 dark:border-gray-700 dark:bg-gray-950 dark:text-stone-400";
var paramEnumChipClass = "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/50 dark:bg-violet-900/20 dark:text-violet-300";
var humanizeParamField = (field) => field.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^./, (character) => character.toUpperCase()).trim();
var paramFieldLabelKey = (field) => PARAM_FIELD_LABEL_KEYS[field] ?? "visitaGuide.paramFieldOther";
var collectRequiredParamFields = (features) => {
  const seen = /* @__PURE__ */ new Set();
  for (const feature of features) {
    for (const field of featureParamFilterIds(feature))
      seen.add(field);
  }
  return [...seen].sort((left, right) => {
    const leftRank = PARAM_FIELD_ORDER.indexOf(left);
    const rightRank = PARAM_FIELD_ORDER.indexOf(right);
    if (leftRank === -1 && rightRank === -1)
      return left.localeCompare(right);
    if (leftRank === -1)
      return 1;
    if (rightRank === -1)
      return -1;
    return leftRank - rightRank;
  });
};
var matchesRequiredParamFilters = (feature, fields) => {
  if (!fields.length)
    return true;
  const required = featureParamFilterIds(feature);
  if (required.length !== fields.length)
    return false;
  const selected = new Set(fields);
  return required.every((field) => selected.has(field));
};
var matchesParamHighlight = (feature, highlight) => {
  if (!highlight)
    return false;
  const kinds = requiredParamKinds(feature);
  if (kinds.size === 0)
    return false;
  const only = !kinds.has("date") && !kinds.has("other") && kinds.size > 0;
  if (highlight === "plate-only") {
    return only && kinds.has("plate") && !kinds.has("document");
  }
  if (highlight === "document-only") {
    return only && kinds.has("document") && !kinds.has("plate") && featureGroup(feature) !== "company";
  }
  return only && kinds.has("document") && !kinds.has("plate") && featureGroup(feature) === "company";
};
var PARAM_HIGHLIGHT_TONES = {
  "document-only": {
    chipIdle: "border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-700 dark:bg-sky-950/40 dark:text-sky-200",
    chipActive: "border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500",
    card: "border-sky-500 bg-sky-50 ring-2 ring-sky-400 dark:border-sky-400 dark:bg-sky-950/40 dark:ring-sky-500",
    badge: "bg-sky-600 text-white",
    swatch: "bg-sky-500"
  },
  "plate-only": {
    chipIdle: "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200",
    chipActive: "border-amber-600 bg-amber-500 text-stone-950 dark:border-amber-400 dark:bg-amber-400",
    card: "border-amber-500 bg-amber-50 ring-2 ring-amber-400 dark:border-amber-400 dark:bg-amber-950/40 dark:ring-amber-500",
    badge: "bg-amber-500 text-stone-950",
    swatch: "bg-amber-500"
  },
  "nit-only": {
    chipIdle: "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200",
    chipActive: "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500",
    card: "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400 dark:border-emerald-400 dark:bg-emerald-950/40 dark:ring-emerald-500",
    badge: "bg-emerald-600 text-white",
    swatch: "bg-emerald-500"
  }
};
var paramHighlightChipClass = (highlight, active) => {
  const tone = PARAM_HIGHLIGHT_TONES[highlight];
  return active ? tone.chipActive : tone.chipIdle;
};
var paramHighlightCardClass = (highlight, matched) => {
  if (!highlight || !matched)
    return "";
  return PARAM_HIGHLIGHT_TONES[highlight].card;
};
var paramHighlightBadgeClass = (highlight) => {
  if (!highlight)
    return "";
  return PARAM_HIGHLIGHT_TONES[highlight].badge;
};
var paramHighlightSwatchClass = (highlight) => PARAM_HIGHLIGHT_TONES[highlight].swatch;

// src/app/modules/smart-batch/endpoint-io-catalog.ts
var ENDPOINT_IO_CATALOG = {
  "world_api_dea": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInDEA",
      "urlDEA"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "usa_api_vehicle": {
    "inputs": [
      "state",
      "plate"
    ],
    "outputs": [
      "bodyClass",
      "brakeSystemType",
      "displacement(CC)",
      "displacement(CI)",
      "displacement(L)",
      "doors",
      "driveType",
      "engineBrake(hp)From",
      "engineConfiguration",
      "engineNumberofCylinders",
      "grossVehicleWeightRatingFrom",
      "make",
      "manufacturerName",
      "model",
      "modelYear",
      "nCSABodyType",
      "nCSAModel",
      "plantCity",
      "plantCountry",
      "plantState",
      "plate",
      "seatBeltType",
      "state",
      "vehicleType",
      "vin"
    ],
    "inputEnums": {
      "state": [
        "AL",
        "AK",
        "AZ",
        "AR",
        "CA",
        "CO",
        "CT",
        "DE",
        "FL",
        "GA",
        "HI",
        "ID",
        "IL",
        "IN",
        "IA",
        "KS",
        "KY",
        "LA",
        "ME",
        "MD",
        "MA",
        "MI",
        "MN",
        "MS",
        "MO",
        "MT",
        "NE",
        "NV",
        "NH",
        "NJ",
        "NM",
        "NY",
        "NC",
        "ND",
        "OH",
        "OK",
        "OR",
        "PA",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VT",
        "VA",
        "WA",
        "WV",
        "WI",
        "WY"
      ]
    }
  },
  "colombia_api_simit_agreements": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "acuerdosPagos",
      "estadosResoluciones",
      "fechaComparendo",
      "fechaResolucion",
      "noComparendo",
      "nombresInfractores",
      "permitePago",
      "resoluciones",
      "secretarias",
      "total"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "RC",
        "TI"
      ]
    }
  },
  "feature_kyc_solution": {
    "inputs": [],
    "outputs": []
  },
  "peru_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "DNI"
      ]
    }
  },
  "colombia_api_vehicle_complete": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "colombia_api_driver": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "ANSVpayments",
      "aptitudeCertificates",
      "categoria",
      "descripcionTramite",
      "estadoDocumento",
      "fechaExpedicion",
      "fechaSolicitud",
      "fechaVencimiento",
      "idPersona",
      "nombreCea",
      "tipoCertificado",
      "citizenStatus",
      "consultationDateTime",
      "documentNumber",
      "documentType",
      "driverStatus",
      "fullName",
      "identityValidationAttempts",
      "estadoUsuario",
      "fechaDesbloqueo",
      "validaciones",
      "identityValidationRequests",
      "infractions",
      "nroPazYSalvo",
      "tieneMultas",
      "inscriptionDate",
      "inscriptionNumber",
      "licenses",
      "authorityTransit",
      "category",
      "dueDate",
      "endDateSuspension",
      "examExpirationDate",
      "expeditionDate",
      "licenceNumber",
      "otExpide",
      "resolutionNumber",
      "restrictions",
      "startDateSuspension",
      "substratum",
      "medicalCertificates",
      "requests",
      "descripcionTipoValidacion",
      "descripcionValidacion",
      "entidad",
      "estadoSolicitud",
      "estadoTramite",
      "identificador",
      "nombreTramite",
      "numeroSolicitud",
      "registro",
      "tramitesRealizados",
      "sicovRequests",
      "totalLicenses",
      "transitTaxes",
      "firstName",
      "lastName",
      "arrayName"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "PPT",
        "NIT"
      ]
    }
  },
  "colombia_api_registraduria_voting": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": []
  },
  "colombia_api_vehicle": {
    "inputs": [
      "documentType",
      "documentNumber",
      "plate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "plate",
      "vehicleInformation",
      "color",
      "brand",
      "line",
      "enrollmentDate",
      "soat",
      "valid",
      "expeditionDate",
      "dueDate",
      "coverageStartDate",
      "soatNumber",
      "techReview",
      "reviewNumber",
      "requireTechReview",
      "consultationDateTime"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "TI",
        "CE",
        "PA",
        "RC"
      ]
    }
  },
  "colombia_api_simit_suspensions": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "suspensiones",
      "numeroResolucion",
      "fechaSuspension",
      "estado",
      "motivo"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "RC",
        "TI"
      ]
    }
  },
  "chile_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "chasisNumber",
      "color",
      "engineNumber",
      "fines",
      "manufacturer",
      "mark",
      "model",
      "orderTheft",
      "origin",
      "owner",
      "plate",
      "publicTrans",
      "revision",
      "rut",
      "type",
      "typeTransPub",
      "year"
    ]
  },
  "chile_api_vehicle_v3": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "vehicle",
      "type",
      "mark",
      "model",
      "year",
      "engineNumber",
      "chasisNumber",
      "vin",
      "sealType",
      "history",
      "date",
      "plantCode",
      "plantName",
      "certificateNumber",
      "expirationDate"
    ]
  },
  "colombia_api_vehicle_complete_by_vin": {
    "inputs": [
      "vin"
    ],
    "outputs": [
      "datosTecnicos",
      "alto",
      "ancho",
      "capacidadCarga",
      "largo",
      "noEjes",
      "pasajerosSentados",
      "peso",
      "pesoBrutoVehicular",
      "rodaje",
      "documentNumber",
      "garantiasFavorDe",
      "garantiasMobiliarias",
      "informacionBlindaje",
      "blindado",
      "informacionGeneral",
      "cilindraje",
      "claseVehiculo",
      "clasicoAntiguo",
      "clasificacion",
      "color",
      "diasMatriculado",
      "esRegrabadoChasis",
      "esRegrabadoMotor",
      "esRegrabadoSerie",
      "esRegrabadoVin",
      "estadoDelVehiculo",
      "fechaMatricula",
      "idTipoServicio",
      "linea",
      "marca",
      "modelo",
      "mostrarSolicitudes",
      "noChasis",
      "noLicenciaTransito",
      "noMotor",
      "noPlaca",
      "noSerie",
      "noVin",
      "organismoTransito",
      "pesoBruto",
      "prendas",
      "puertas",
      "repotenciado",
      "seguridadEstado",
      "tarjetaServicio",
      "tieneGravamenes",
      "tieneLTImportacion",
      "tipoCarroceria",
      "tipoCombustible",
      "tipoServicio",
      "validacionDIAN",
      "vehiculoEnsenanza",
      "verValidaDIAN",
      "limitacionPropiedad",
      "normalizacionSaneamiento",
      "deficienciaMatriculaInicial",
      "vehiculoNormalizado",
      "fecha",
      "numeroActoAdministrativo",
      "descargaCertificado",
      "solicitudNormalizacion",
      "polizasResponsabilidadCivil",
      "idPoliza",
      "numeroPoliza",
      "fechaExpedicion",
      "fechaInicioVigencia",
      "fechaFinVigencia",
      "entidadExpide",
      "tipoPoliza",
      "estado",
      "tipoDocTomador",
      "nroDocTomador",
      "coberturas",
      "soat",
      "origen",
      "tipoTarifa",
      "noPoliza",
      "fechaExpediSoat",
      "fechaVigencia",
      "fechaVencimiento",
      "entidadExpideSoat",
      "estadoSoat",
      "placa",
      "nombrePais",
      "solicitudes",
      "noSolicitud",
      "fechaSolicitud",
      "tramitesRealizados",
      "entidad",
      "tarjetaOperacion",
      "tecnoMecanica",
      "cdaExpide",
      "tipoRevision",
      "vigente",
      "nroCertificado",
      "numeroPlaca",
      "informacionConsistente",
      "url",
      "vin"
    ]
  },
  "brasil_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "arrayName",
      "dateOfBirth",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName"
    ],
    "inputEnums": {
      "documentType": [
        "CPF"
      ]
    }
  },
  "communication_global_email_otp": {
    "inputs": [
      "email"
    ],
    "outputs": []
  },
  "colombia_api_rues": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "NIT"
      ]
    }
  },
  "colombia_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PPT",
        "NIT",
        "PEP"
      ]
    }
  },
  "colombia_api_rethus": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "rethus",
      "academic",
      "dataSSO"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "colombia_api_cedula_barcode": {
    "inputs": [
      "backImage",
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "gender",
      "dateOfBirth",
      "bloodType",
      "barcodeReadAttempts"
    ],
    "outputs": [
      "verdict",
      "barcode",
      "decoded",
      "attempts",
      "reason",
      "matchScores",
      "disagreements",
      "documentNumber",
      "primerNombre",
      "segundoNombre",
      "primerApellido",
      "segundoApellido",
      "gender",
      "dateOfBirth",
      "bloodType",
      "fullName"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "colombia_api_adres": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "affiliations",
      "affiliationType",
      "effectiveDate",
      "endDate",
      "entity",
      "regime",
      "arrayName",
      "department",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName",
      "municipality"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "PE",
        "PEP",
        "PPT"
      ]
    }
  },
  "colombia_api_contraloria_certificate": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "searchDate",
      "pdfBase64"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "TI",
        "PA",
        "PEP"
      ]
    }
  },
  "venezuela_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName"
    ],
    "inputEnums": {
      "documentType": [
        "CCVE"
      ]
    }
  },
  "mexico_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "make",
      "model",
      "modelYear",
      "vehicleType",
      "vin"
    ]
  },
  "world_api_interpol": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName",
      "foundInInterpol",
      "details",
      "totalCards",
      "cards"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_ofac": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInOFAC",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "mexico_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "dateOfBirth",
      "nationality"
    ],
    "inputEnums": {
      "documentType": [
        "CURP"
      ]
    }
  },
  "mexico_api_rfc_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "curp",
      "rfc",
      "homoclave",
      "personType",
      "checkDigitValid",
      "firstName",
      "lastName",
      "fullName",
      "paternalSurname",
      "maternalSurname",
      "dateOfBirth",
      "gender",
      "sex",
      "state",
      "stateCode",
      "country",
      "nationality",
      "satCompliance"
    ],
    "inputEnums": {
      "documentType": [
        "CURP",
        "RFC"
      ]
    }
  },
  "mexico_api_issste_affiliation": {
    "inputs": [
      "documentType",
      "documentNumber",
      "includePdf"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "curp",
      "firstName",
      "lastName",
      "fullName",
      "paternalSurname",
      "maternalSurname",
      "dateOfBirth",
      "gender",
      "sex",
      "affiliationStatus",
      "affiliationStatusDescription",
      "certificate"
    ],
    "inputEnums": {
      "documentType": [
        "CURP"
      ]
    }
  },
  "peru_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "use",
      "type",
      "brand",
      "model",
      "year",
      "engineSerial",
      "chasisSerial",
      "seats",
      "validFormat",
      "serial"
    ]
  },
  "peru_api_vehicle_v3": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "brand",
      "chasisSerial",
      "color",
      "engineSerial",
      "model",
      "office",
      "owners",
      "plate",
      "serial",
      "status",
      "technicalSheet",
      "engine",
      "engineDescription",
      "fuel",
      "powerHp",
      "performance",
      "cityConsumption",
      "highwayConsumption",
      "dimensions",
      "length",
      "width",
      "height",
      "wheelbase",
      "curbWeight",
      "fuelTank",
      "doors",
      "occupants",
      "vin",
      "year"
    ]
  },
  "peru_api_vehicle_setare_arequipa": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "hasActivePermit",
      "latestPermit",
      "permitNumber",
      "manufactureYear",
      "plate",
      "permitType",
      "companyName",
      "issueDate",
      "expirationDate",
      "status",
      "permits"
    ]
  },
  "peru_api_vehicle_citv": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "found",
      "hasValidCertificate",
      "latestCertificate",
      "certificateNumber",
      "status",
      "result",
      "validFrom",
      "validUntil",
      "certifyingCompany",
      "serviceType",
      "address",
      "certificates"
    ]
  },
  "peru_api_vehicle_sat_captura": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "hasCaptureOrder",
      "message",
      "reportDate",
      "orders",
      "concept",
      "amount",
      "status",
      "period",
      "documentNumber",
      "date"
    ]
  },
  "peru_api_vehicle_soat": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "soat",
      "ConsultarSoatResult",
      "NombreCompania",
      "FechaInicio",
      "FechaFin",
      "Placa",
      "N\xFAmeroPoliza",
      "NombreUsovehiculo",
      "NombreClasevehiculo",
      "Estado",
      "CodigoUnicoPoliza",
      "CodigoSBSAseguradora",
      "FechaControlPolicial"
    ]
  },
  "colombia_api_simit_subpoenas": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "comparendos",
      "tipovehiculo",
      "estadoComparendo",
      "fechaComparendo",
      "fotodeteccion",
      "N\xFAmeroComparendo",
      "placavehiculo",
      "secretariaComparendo",
      "total",
      "idOrganismoTransito",
      "codigoInfraccion",
      "descripcionInfraccion",
      "direccionComparendo",
      "infractorComparendo",
      "serviciovehiculo"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "RC",
        "TI"
      ]
    }
  },
  "colombia_api_min_trabajo": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PPT",
        "PEP",
        "PA"
      ]
    }
  },
  "colombia_api_criminal_history": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "citizen",
      "hasRecord",
      "isRequired",
      "legend",
      "antecedentes",
      "sanciones",
      "instancias",
      "delitos",
      "inhabilidades"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PPT",
        "NIT",
        "PEP"
      ]
    }
  },
  "costarica_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName"
    ],
    "inputEnums": {
      "documentType": [
        "CCCR"
      ]
    }
  },
  "chile_api_transport_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "brand",
      "model",
      "serviceType",
      "vehicleStatus",
      "capacity",
      "region",
      "serviceFolio",
      "serviceResponsibleName",
      "serviceStatus",
      "serviceExpiryDate"
    ]
  },
  "chile_api_vehicle_soap": {
    "inputs": [
      "plate",
      "policyNumber"
    ],
    "outputs": [
      "plate",
      "policyNumber",
      "vehicleType",
      "brand",
      "model",
      "manufactureYear",
      "engineNumber",
      "folioNumber",
      "insuranceCompany",
      "ownerName",
      "ownerRut",
      "validFrom",
      "validTo",
      "premium"
    ]
  },
  "panama_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "chile_api_business_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "activities",
      "currentEconomicActivities",
      "activity",
      "category",
      "affectIVA",
      "date",
      "documentNumber",
      "documentType",
      "fullRUT",
      "name",
      "stampedDocuments",
      "startDate"
    ],
    "inputEnums": {
      "documentType": [
        "RUT"
      ]
    }
  },
  "ecuador_api_vehicle_fines": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "camvCpn",
      "class",
      "cylinderCapacity",
      "information",
      "lastCheckUpDate",
      "lastPaymentYear",
      "lastRegistrationDate",
      "manufactureCountry",
      "model",
      "plate",
      "purchaseDate",
      "reasonMessage",
      "registrationCanton",
      "registrationExpirationDate",
      "remission",
      "service",
      "total",
      "usageType",
      "year",
      "multas",
      "infraccion",
      "entidad",
      "citacion",
      "placa",
      "documento",
      "fechaDeEmision",
      "fechaNotificacion",
      "fechaLimiteDePago",
      "puntos",
      "pag",
      "anu",
      "imp",
      "sancion",
      "multa",
      "remision",
      "totalAPagar",
      "articuloliteral",
      "tamanoImagen",
      "bloqueo"
    ]
  },
  "colombia_api_simit_subpoenas_details": {
    "inputs": [
      "documentType",
      "documentNumber",
      "numeroComparendo",
      "idOrganismoTransito"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "RC",
        "TI"
      ]
    }
  },
  "brasil_api_company_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "address",
      "city",
      "complement",
      "district",
      "state",
      "street",
      "zipCode",
      "businessName",
      "documentNumber",
      "documentType",
      "legalNature",
      "mainActivity",
      "description",
      "openingDate",
      "secondaryActivities",
      "taxId",
      "tradeName",
      "type"
    ],
    "inputEnums": {
      "documentType": [
        "CNPJ"
      ]
    }
  },
  "colombia_api_dian_invoicer": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "email",
      "nit"
    ],
    "inputEnums": {
      "documentType": [
        "NIT"
      ]
    }
  },
  "api_colombia_contracts": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "value",
      "contractor",
      "contracts"
    ],
    "inputEnums": {
      "documentType": [
        "NIT",
        "CC",
        "CE",
        "PA",
        "RC",
        "TI",
        "PEP",
        "CCVE",
        "CURP",
        "DNI",
        "CCEC"
      ]
    }
  },
  "colombia_api_police_rnmc": {
    "inputs": [
      "documentType",
      "documentNumber",
      "date"
    ],
    "outputs": [
      "arrayName",
      "correctiveMeasures",
      "attribution",
      "address",
      "measure",
      "referredTo",
      "date",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName",
      "records",
      "department",
      "file",
      "format",
      "identification",
      "municipality",
      "offender"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "TI",
        "PA"
      ]
    }
  },
  "colombia_api_dian": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "date",
      "descripcion",
      "estado",
      "nombreRazon",
      "nit"
    ],
    "inputEnums": {
      "documentType": [
        "NIT"
      ]
    }
  },
  "peru_api_company_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "businessName",
      "conditionTaxpayer",
      "stateTaxpayer",
      "address",
      "simpleaddress",
      "nameVia",
      "state",
      "province",
      "district",
      "zoneCode",
      "zoneType"
    ],
    "inputEnums": {
      "documentType": [
        "RUC"
      ]
    }
  },
  "colombia_api_judicial_process_details": {
    "inputs": [
      "processNumber"
    ],
    "outputs": [
      "actions",
      "actuacion",
      "anotacion",
      "cant",
      "codRegla",
      "consActuacion",
      "conDocumentos",
      "fechaActuacion",
      "fechaFinal",
      "fechaInicial",
      "fechaRegistro",
      "idRegActuacion",
      "llaveProceso",
      "details",
      "claseProceso",
      "contenidoRadicacion",
      "despacho",
      "esPrivado",
      "fechaConsulta",
      "fechaProceso",
      "idConexion",
      "idRegProceso",
      "ponente",
      "recurso",
      "subclaseProceso",
      "tipoProceso",
      "ubicacion",
      "ultimaActualizacion",
      "processNumber",
      "subjects",
      "esEmplazado",
      "idRegSujeto",
      "identificacion",
      "nombreRazonSocial",
      "tipoSujeto"
    ]
  },
  "colombia_api_vehicle_soat": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "colombia_api_simit_resolutions": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "resoluciones",
      "estadosResoluciones",
      "fechaComparendo",
      "fechaResolucion",
      "nombresInfractores",
      "N\xFAmeroComparendo",
      "secretarias",
      "total"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "RC",
        "TI"
      ]
    }
  },
  "world_api_covid": {
    "inputs": [],
    "outputs": []
  },
  "colombia_api_affiliations": {
    "inputs": [
      "documentType",
      "documentNumber",
      "date"
    ],
    "outputs": [
      "informaci\xF3nPersonal",
      "fechaCorte",
      "documentoIdentidad",
      "primerNombre",
      "segundoNombre",
      "primerApellido",
      "segundoApellido",
      "sexo",
      "eps",
      "regimen",
      "fechaAfiliacion",
      "estadoAfiliacion",
      "tipoAfiliado",
      "departamentoMunicipio",
      "ap",
      "pensiones",
      "arl",
      "riesgos",
      "cajaCompensacion",
      "cajas",
      "cesantias"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "PEP"
      ]
    }
  },
  "colombia_api_registraduria_certificate": {
    "inputs": [
      "documentType",
      "documentNumber",
      "date"
    ],
    "outputs": [
      "codigoVerificacion",
      "novedad",
      "pdfBase64",
      "documento",
      "cedula",
      "fechaExpedicion",
      "lugarExpedicion",
      "nombre"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "colombia_api_delinquent_debtors": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "reportingEntity",
      "reportedName",
      "phone",
      "city"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "NIT",
        "CE"
      ]
    }
  },
  "ecuador_api_identity_lookup": {
    "inputs": [
      "documentNumber",
      "documentType"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName"
    ]
  },
  "ecuador_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "brand",
      "model",
      "year",
      "vehicleType"
    ]
  },
  "ecuador_api_vehicle_v3": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "colombia_api_simit_complete": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "value"
    ],
    "inputEnums": {
      "documentType": [
        "NIT",
        "CC",
        "CE",
        "PA",
        "RC",
        "TI"
      ]
    }
  },
  "world_api_europol": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInEuropol",
      "urlEuropol"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "colombia_api_sicaac_cases": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "mechanism",
      "hasRecords",
      "totalCases",
      "summary",
      "cases"
    ]
  },
  "colombia_api_sicaac_insolvency": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "mechanism",
      "hasRecords",
      "totalCases",
      "summary",
      "cases"
    ]
  },
  "colombia_api_judicial_processes": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "consultedSubject",
      "documentNumber",
      "documentType",
      "list",
      "idProceso",
      "idConexion",
      "llaveProceso",
      "fechaProceso",
      "fechaUltimaActuacion",
      "despacho",
      "departamento",
      "sujetosProcesales",
      "esPrivado",
      "pagination",
      "records",
      "recordsPerPage",
      "pages",
      "page"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "NIT"
      ]
    }
  },
  "panama_api_identity_full_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CCPA"
      ]
    }
  },
  "ecuador_api_criminal_history": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CCEC"
      ]
    }
  },
  "panama_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName"
    ],
    "inputEnums": {
      "documentType": [
        "CCPA"
      ]
    }
  },
  "spain_api_identity_lookup": {
    "inputs": [
      "documentType",
      "expirationDate",
      "documentNumber",
      "date"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "names"
    ],
    "inputEnums": {
      "documentType": [
        "NIE",
        "DNIES"
      ]
    }
  },
  "peru_identity_extra_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "DNI"
      ]
    }
  },
  "peru_api_driver_license_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "bloodType",
      "departmentCode",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "hasLicensesA",
      "hasLicensesAIV",
      "hasLicensesB",
      "hasProcedureInProgress",
      "hasProcedureInProgressA",
      "hasProcedureInProgressB",
      "hasProvisionalPermit",
      "hasRegulatoryCourses",
      "hasSexualHarassmentCourse",
      "lastName",
      "licenses",
      "licenseNumber",
      "correlation",
      "licenseCategory",
      "expirationDate",
      "licenseStatus",
      "electronicLicense",
      "restrictions",
      "issuanceCenter",
      "issueDate",
      "maternalLastName",
      "organDonation",
      "paternalLastName",
      "procedures",
      "procedure",
      "category",
      "expeditionDate",
      "revalidationDate",
      "status",
      "restriction1",
      "restriction2",
      "proceduresAIV",
      "proceduresB",
      "provisionalPermit",
      "regulatoryCourses",
      "certificateStatus",
      "serviceType",
      "enrollmentDate",
      "startDate",
      "endDate",
      "hours",
      "sanctions",
      "sexualHarassmentCourses",
      "tickets"
    ],
    "inputEnums": {
      "documentType": [
        "DNI"
      ]
    }
  },
  "ar_certificate_verify": {
    "inputs": [
      "requestCode",
      "securityCode"
    ],
    "outputs": []
  },
  "cl_certificate_verify": {
    "inputs": [
      "folio",
      "verificationCode"
    ],
    "outputs": []
  },
  "usa_api_driver_license_lookup": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "designations",
      "documentNumber",
      "endorsements",
      "restrictions"
    ]
  },
  "communication_global_messaging_whatsapp": {
    "inputs": [
      "countryCode",
      "phone"
    ],
    "outputs": []
  },
  "brasil_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "bodyType",
      "brand",
      "chassis",
      "color",
      "country",
      "denatranWarning",
      "doors",
      "engine",
      "factory",
      "fipeCodes",
      "fuelType",
      "irregularitiesCount",
      "irregularityCode",
      "manufacturer",
      "model",
      "modelYear",
      "plate",
      "transmission",
      "vehicle",
      "version",
      "yearOfManufacture"
    ]
  },
  "argentina_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName"
    ],
    "inputEnums": {
      "documentType": [
        "DNIAR"
      ]
    }
  },
  "ecuador_api_company_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "legalName"
    ],
    "inputEnums": {
      "documentType": [
        "RUCEC"
      ]
    }
  },
  "ecuador_api_company_lookup_v3": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "RUCEC"
      ]
    }
  },
  "colombia_special_api_police_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "NIT"
      ]
    }
  },
  "colombia_api_military_situation": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "adress",
      "documentNumber",
      "documentType",
      "fullName",
      "place",
      "remissSince",
      "state"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "world_api_onu": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInONU"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "feature_passwordless_solution": {
    "inputs": [],
    "outputs": []
  },
  "colombia_api_sena": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CC",
        "TI",
        "CE",
        "PA",
        "RC",
        "PEP"
      ]
    }
  },
  "world_api_fbi": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInFBI",
      "urlFBI"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "colombia_api_pico_placa": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "placa",
      "causalExcepcion",
      "activoDesde",
      "estado",
      "detalles",
      "informaci\xF3nDeLaExcepcion",
      "observaciones",
      "informaci\xF3nDeLaPersonaEnCondicionDeDiscapacidad",
      "informaci\xF3nDelvehiculo"
    ]
  },
  "feature_pdf_generator": {
    "inputs": [],
    "outputs": []
  },
  "chile_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName"
    ],
    "inputEnums": {
      "documentType": [
        "RUN"
      ]
    }
  },
  "colombia_api_vehicle_complete_by_plate": {
    "inputs": [
      "documentType",
      "documentNumber",
      "plate"
    ],
    "outputs": [
      "informacionGeneral",
      "noLicenciaTransito",
      "estadoDelVehiculo",
      "tipoServicio",
      "claseVehiculo",
      "marca",
      "linea",
      "modelo",
      "color",
      "noMotor",
      "noChasis",
      "noVin",
      "cilidraje",
      "tipoCarroceria",
      "fechaMatricula",
      "tieneGravamenes",
      "organismoTransito",
      "prendas",
      "clasificacion",
      "tipoCombustible",
      "noPlaca",
      "puertas",
      "datosTecnicos",
      "pesoBrutoVehicular",
      "noEjes",
      "pasajerosSentados",
      "soat",
      "noPoliza",
      "fechaExpedicion",
      "fechaVigencia",
      "fechaVencimiento",
      "entidadExpideSoat",
      "estado",
      "tipoTarifa",
      "polizasResponsabilidadCivil",
      "tecnoMecanica",
      "vigente",
      "solicitudes",
      "noSolicitud",
      "fechaSolicitud",
      "tramitesRealizados",
      "entidad"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "NIT"
      ]
    }
  },
  "colombia_api_lawyers": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName",
      "contactId",
      "documentTypeId",
      "documentTypeName",
      "nonValidityReason",
      "numberOfRecords",
      "personalEmail",
      "statusName",
      "tarcarliceNumber"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP"
      ]
    }
  },
  "ip-lookup": {
    "inputs": [
      "ip"
    ],
    "outputs": []
  },
  "colombia_api_runt_owners": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "colombia_api_runt_vehicle_by_plate_only": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "communication_messaging_sms": {
    "inputs": [
      "countryCode",
      "phone"
    ],
    "outputs": []
  },
  "communication_colombia_messaging_whatsapp": {
    "inputs": [
      "countryCode",
      "phone"
    ],
    "outputs": []
  },
  "usa_api_ssn": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "firstYearIssued",
      "issuingState",
      "SSN",
      "valid"
    ]
  },
  "colombia_api_identity_lookup_extra": {
    "inputs": [
      "documentType",
      "documentNumber",
      "date"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "expeditionDate",
      "expeditionPlace",
      "municipio",
      "departamento",
      "dateOfBirth",
      "gender",
      "isAlive"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "world_api_phone_lookup": {
    "inputs": [
      "countryCode",
      "phone"
    ],
    "outputs": []
  },
  "colombia_special_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "credit_intent_kyc_passwordless": {
    "inputs": [],
    "outputs": []
  },
  "colombia_pep_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "detail",
      "declarant",
      "entity",
      "positionContractor",
      "publicationType",
      "declaration",
      "publicationDate",
      "declarationStatus"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "bolivia_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "dateOfBirth"
    ],
    "inputEnums": {
      "documentType": [
        "CI"
      ]
    }
  },
  "chile_api_driver_license": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "RUT",
      "address",
      "class",
      "controlDate",
      "documentNumber",
      "lastControlDate",
      "lastName",
      "license",
      "municipality",
      "names",
      "procedure",
      "restrictions"
    ]
  },
  "chile_api_driver_license_block": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "fullName",
      "hasBlock",
      "blockStatusText",
      "licenseNumber",
      "block"
    ]
  },
  "api_autodata_manufacturers": {
    "inputs": [],
    "outputs": []
  },
  "colombia_api_sisconmp": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "DIVcodigHeadquarters",
      "DIVnameHeadquarters",
      "NIDHeadquarters",
      "NIT_educationalInstitution",
      "class",
      "dateExpedition",
      "dateExpeditionLicense",
      "descriptionClass",
      "documentNumber",
      "documentType",
      "expirationDate",
      "expirationDateLicense",
      "inactive",
      "lastName",
      "licenseNumber",
      "nameFile",
      "nameHeadquarters",
      "nameTraining",
      "names",
      "numericalValueClass",
      "typeTraining",
      "typeVehicle"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE"
      ]
    }
  },
  "colombia_api_vehicle_complete_by_plate_simplified": {
    "inputs": [
      "documentType",
      "documentNumber",
      "plate"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "plate",
      "vehicle",
      "capacidadCarga",
      "cilindraje",
      "clasificacion",
      "color",
      "diasMatriculado",
      "esRegrabadoChasis",
      "esRegrabadoMotor",
      "esRegrabadoSerie",
      "esRegrabadoVin",
      "homologaciones",
      "idTipoServicio",
      "linea",
      "marca",
      "modelo",
      "mostrarSolicitudes",
      "noChasis",
      "noPlaca",
      "numRegraSerie",
      "organismoTransito",
      "pasajerosSentados",
      "pesoBruto",
      "prendas",
      "puertas",
      "repotenciado",
      "seguridadEstado",
      "tarjetaServicio",
      "tieneLTImportacion",
      "tipoCarroceria",
      "tipoCombustible",
      "tipoServicio",
      "toneladas",
      "validacionDIAN",
      "vehiculoEnsenanza",
      "verValidaDIAN"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "TI",
        "CE",
        "PA",
        "RC"
      ]
    }
  },
  "canada_api_driver_license_ontario": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "licenceStatus",
      "verificationNumber"
    ]
  },
  "canada_api_ontario_plate": {
    "inputs": [
      "plate",
      "permitNumber"
    ],
    "outputs": [
      "expired",
      "expiryDate",
      "permitNumber",
      "plateNumber"
    ]
  },
  "canada_api_driver_license_quebec": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "classLicense",
      "dateOfIssue",
      "confirmationNumber",
      "condition"
    ]
  },
  "ocr_scan_pro": {
    "inputs": [
      "documentType",
      "country",
      "image"
    ],
    "outputs": []
  },
  "ocr_scan_gpt": {
    "inputs": [
      "documentType",
      "country",
      "image"
    ],
    "outputs": []
  },
  "el_salvador_api_identity_lookup": {
    "inputs": [
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "documentNumber",
      "fullName"
    ]
  },
  "paraguay_api_identity_lookup": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "firstName",
      "lastName",
      "fullName"
    ]
  },
  "canada_api_driver_license_british-columbia": {
    "inputs": [
      "documentNumber",
      "lastName"
    ],
    "outputs": [
      "documentNumber",
      "lastName",
      "valid"
    ]
  },
  "colombia_api_identity_ce_foreigner_id": {
    "inputs": [
      "expeditionDate",
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "expirationDate",
      "firstName",
      "fullName",
      "lastName"
    ]
  },
  "colombia_api_identity_pep_foreigner_id": {
    "inputs": [
      "expeditionDate",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "expirationDate",
      "firstName",
      "fullName",
      "identification",
      "lastName"
    ]
  },
  "ocr_scan_studio": {
    "inputs": [
      "documentType",
      "country",
      "image"
    ],
    "outputs": [
      "age",
      "client",
      "documentCategory",
      "documentNumber",
      "documentType",
      "firstNameMatchPercentage",
      "fullNameMatchPercentage",
      "gender",
      "imageValidated",
      "infoValidationSupported",
      "inputMethod",
      "lastNameMatchPercentage",
      "namesMatch",
      "nationality",
      "OCRExtraction",
      "details",
      "docType",
      "boundingRegions",
      "spans",
      "fields",
      "confidence",
      "lastName",
      "firstName",
      "fullName",
      "requiresBackSide",
      "scoreValidated",
      "type",
      "url",
      "validationMethod",
      "updatedAt",
      "createdAt",
      "__v"
    ]
  },
  "canada_api_company": {
    "inputs": [
      "province",
      "business"
    ],
    "outputs": [
      "business",
      "businessNumber",
      "businessType",
      "compayName",
      "province",
      "regOfficeCity",
      "regOfficeProvince",
      "registryId",
      "statusDate"
    ],
    "inputEnums": {
      "province": [
        "AB",
        "BC",
        "MB",
        "NS",
        "ON",
        "QC",
        "SK"
      ]
    }
  },
  "face_recognition_search_live_face": {
    "inputs": [
      "image",
      "os",
      "liveness_min_score",
      "min_score",
      "search_mode",
      "collection_id"
    ],
    "outputs": [
      "persons",
      "score",
      "liveness_score"
    ]
  },
  "face_recognition_compare": {
    "inputs": [
      "search_mode",
      "gallery",
      "probe"
    ],
    "outputs": [
      "score"
    ]
  },
  "face_recognition_compare_live": {
    "inputs": [
      "search_mode",
      "gallery",
      "probe",
      "os",
      "liveness_min_score"
    ],
    "outputs": [
      "score",
      "liveness",
      "liveness_score",
      "min_score",
      "passed"
    ]
  },
  "face_recognition_liveness": {
    "inputs": [
      "image",
      "os"
    ],
    "outputs": [
      "passed",
      "min_score",
      "liveness_score"
    ]
  },
  "face_recognition_liveness_score": {
    "inputs": [
      "image",
      "os"
    ],
    "outputs": [
      "passed",
      "min_score",
      "liveness_score"
    ]
  },
  "face_recognition_persons_live": {
    "inputs": [
      "name",
      "images",
      "gender",
      "date_of_birth",
      "nationality",
      "collection_id",
      "liveness_min_score",
      "min_score",
      "search_mode"
    ],
    "outputs": [],
    "inputEnums": {
      "gender": [
        "M",
        "F"
      ],
      "search_mode": [
        "FAST",
        "ACCURATE"
      ]
    }
  },
  "face_recognition_persons": {
    "inputs": [
      "name",
      "images",
      "gender",
      "date_of_birth",
      "nationality",
      "collections"
    ],
    "outputs": [],
    "inputEnums": {
      "gender": [
        "M",
        "F"
      ]
    }
  },
  "face_recognition_persons_delete": {
    "inputs": [],
    "outputs": []
  },
  "face_recognition_collections": {
    "inputs": [
      "name",
      "description"
    ],
    "outputs": []
  },
  "face_recognition_verify": {
    "inputs": [
      "images",
      "min_score",
      "search_mode"
    ],
    "outputs": [
      "match",
      "name",
      "score",
      "gender",
      "date_of_birth",
      "thumbnails",
      "collections"
    ]
  },
  "face_recognition_detect": {
    "inputs": [
      "image",
      "collection_id",
      "max_results",
      "min_score",
      "search_mode"
    ],
    "outputs": [
      "faces",
      "bounding_box",
      "confidence",
      "landmarks",
      "attributes",
      "face_count"
    ]
  },
  "face_recognition_search_crops": {
    "inputs": [
      "images",
      "collection_id",
      "max_results",
      "min_score",
      "search_mode"
    ],
    "outputs": [
      "name",
      "score",
      "thumbnails",
      "thumbnail"
    ]
  },
  "face_recognition_search": {
    "inputs": [
      "images",
      "collection_id",
      "max_results",
      "min_score",
      "search_mode"
    ],
    "outputs": [
      "name",
      "score",
      "thumbnails",
      "thumbnail"
    ]
  },
  "mexico_api_company": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "business",
      "city",
      "detail",
      "acts",
      "businessLine",
      "companyDuration",
      "corporatePurpose",
      "curp",
      "federalEntity",
      "fme",
      "fmeStatus",
      "legalName",
      "legalRegime",
      "mainPartner",
      "municipality",
      "nationality",
      "personType",
      "registrationBackground",
      "registrationDate",
      "registrationOffice",
      "rfc",
      "socialAddress",
      "documentNumber",
      "documentType"
    ],
    "inputEnums": {
      "documentType": [
        "FME"
      ]
    }
  },
  "colombia_api_vehicle_valores_fasecolda_by_plate": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "absShow",
      "airbags",
      "airconditioningShow",
      "axles",
      "bcpp",
      "brakes",
      "capacityLoad",
      "capacityPassengers",
      "category",
      "class",
      "country",
      "cylinderCapacity",
      "doors",
      "electricChairs",
      "electricGlasses",
      "electricMirrors",
      "explorersShow",
      "foodSystem",
      "fuel",
      "groupUpdate",
      "homoloCode",
      "importedShow",
      "line1",
      "line2",
      "line3",
      "long",
      "marke",
      "novelty",
      "observation",
      "plate",
      "power",
      "rearSuspension",
      "reverseCameraShow",
      "segmentCylinder",
      "segmentSize",
      "sensorsShow",
      "service",
      "sunroofShow",
      "tachometer",
      "traction",
      "transmission",
      "typeAddress",
      "typeAirConditioning",
      "typeBox",
      "typeHeadlights",
      "typology",
      "upholsteryLeatherShow",
      "valueModel",
      "modelo",
      "valor",
      "estado",
      "modeloId",
      "idEstado",
      "weight"
    ]
  },
  "colombia_api_vehicle_valores_fasecolda_by_code": {
    "inputs": [
      "codeFasecolda"
    ],
    "outputs": [
      "absShow",
      "airbags",
      "airconditioningShow",
      "axles",
      "bcpp",
      "brakes",
      "capacityLoad",
      "capacityPassengers",
      "category",
      "class",
      "country",
      "cylinderCapacity",
      "doors",
      "electricChairs",
      "electricGlasses",
      "electricMirrors",
      "explorersShow",
      "foodSystem",
      "fuel",
      "groupUpdate",
      "homoloCode",
      "importedShow",
      "line1",
      "line2",
      "line3",
      "long",
      "marke",
      "novelty",
      "observation",
      "plate",
      "power",
      "rearSuspension",
      "reverseCameraShow",
      "segmentCylinder",
      "segmentSize",
      "sensorsShow",
      "service",
      "sunroofShow",
      "tachometer",
      "traction",
      "transmission",
      "typeAddress",
      "typeAirConditioning",
      "typeBox",
      "typeHeadlights",
      "typology",
      "upholsteryLeatherShow",
      "valueModel",
      "modelo",
      "valor",
      "estado",
      "modeloId",
      "idEstado",
      "weight"
    ]
  },
  "colombia_api_simit_plate": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "value"
    ]
  },
  "argentina_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "brand",
      "codeRegistrySectional",
      "isPlateMercosur",
      "model",
      "plate",
      "recordAddress",
      "registrationDenomination",
      "registrationLocality",
      "registrationProvince",
      "type",
      "version",
      "year"
    ]
  },
  "argentina_api_vehicle_v3": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "argentina_api_buenos_aires_traffic_infractions": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "argentina_api_buenos_aires_technical_inspection": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "argentina_api_rto": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "colombia_api_rues_full": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "NIT"
      ]
    }
  },
  "usa_api_company": {
    "inputs": [
      "business"
    ],
    "outputs": [
      "addresses",
      "mailing",
      "street1",
      "street2",
      "city",
      "stateOrCountry",
      "zipCode",
      "stateOrCountryDescription",
      "isForeignLocation",
      "foreignStateTerritory",
      "country",
      "countryCode",
      "business",
      "categor",
      "cik",
      "description",
      "ein",
      "entityType",
      "exchanges",
      "fiscalYearEnd",
      "flags",
      "formerNames",
      "name",
      "from",
      "to",
      "investorWebsite",
      "phone",
      "sic",
      "sicDescription",
      "stateOfIncorporation",
      "stateOfIncorporationDescription",
      "tickers",
      "website"
    ]
  },
  "usa_api_driver_license_lookup_kansas": {
    "inputs": [
      "documentNumber",
      "dateOfBirth",
      "firstName",
      "lastName"
    ],
    "outputs": [
      "cdlStatus",
      "currentCredentialInformation",
      "credentialType",
      "issueDate",
      "expirationDate",
      "dateOfBirth",
      "dlNumber",
      "dlStatus",
      "documentNumber",
      "firstName",
      "lastName",
      "systemGeneratedDl"
    ]
  },
  "colombia_api_vehicle_sinister_fasecolda_by_plate": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "sinister",
      "accidentDate",
      "protection"
    ]
  },
  "brasil_api_criminal_history": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "dateOfBirth",
      "certificationNumber",
      "canIssueReports",
      "associatedNames",
      "pdfReport"
    ],
    "inputEnums": {
      "documentType": [
        "CPF"
      ]
    }
  },
  "costa_rica_api_business_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "businessName",
      "documentNumber",
      "documentType"
    ],
    "inputEnums": {
      "documentType": [
        "NITE"
      ]
    }
  },
  "argentina_api_medical_professional": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "professionalId",
      "internalCode",
      "firstName",
      "lastName",
      "fullName",
      "displayName",
      "sex",
      "sexDescription",
      "dateOfBirth",
      "nationality",
      "ageRange",
      "professionType",
      "specialty",
      "publishedInSisa",
      "profileComplete",
      "matriculas",
      "number",
      "jurisdiction",
      "colegio",
      "specialtyDescription",
      "establishments",
      "province",
      "name",
      "role",
      "active"
    ]
  },
  "argentina_api_company_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "businessName",
      "contractDate",
      "documentNumber",
      "documentType",
      "economicActivities",
      "mainActivity",
      "secondaryActivity",
      "legalForm"
    ],
    "inputEnums": {
      "documentType": [
        "CUIT"
      ]
    }
  },
  "bolivia_api_business_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "businessName",
      "dateLastState",
      "documentNumber",
      "documentType"
    ],
    "inputEnums": {
      "documentType": [
        "NIT"
      ]
    }
  },
  "colombia_api_vehicle_accidentality_bogota": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "accident",
      "date",
      "form",
      "seriousness",
      "plate"
    ]
  },
  "colombia_api_vehicle_tax": {
    "inputs": [
      "documentType",
      "documentNumber",
      "plate"
    ],
    "outputs": [
      "details",
      "documentNumber",
      "documentType",
      "obligation",
      "vehicle",
      "plate"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "NIT"
      ]
    }
  },
  "colombia_api_lawyers_certificate": {
    "inputs": [
      "documentType",
      "quality",
      "documentNumber"
    ],
    "outputs": [
      "certificado",
      "documentNumber",
      "documentType",
      "encalidad",
      "estado",
      "fechaCreacion",
      "fechaExpedicion",
      "idHojaDeVida",
      "motivoNoVigencia",
      "numeroTarCarLice",
      "observacionesPenaAccesoria"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "NIT",
        "CE"
      ],
      "quality": [
        "ABG",
        "JUEZPAZ",
        "LT"
      ]
    }
  },
  "colombia_api_judicial_records": {
    "inputs": [
      "documentType",
      "city",
      "documentNumber"
    ],
    "outputs": [
      "appeal",
      "city",
      "codeRoom",
      "consOffice",
      "corporation",
      "court",
      "courtOfepms",
      "documentNumber",
      "documentType",
      "filingNumber",
      "municipality",
      "name",
      "receiptDate",
      "representative",
      "year"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ],
      "city": [
        "BOGOTA",
        "VILLAVICENCIO",
        "TUNJA",
        "QUIBDO",
        "CALI",
        "POPAYAN",
        "PASTO",
        "PALMIRA",
        "NEIVA",
        "MEDELLIN",
        "MANIZALES",
        "IBAGUE",
        "FLORENCIA",
        "BUGA",
        "BUCARAMANGA",
        "BARRANQUILLA",
        "ARMENIA"
      ]
    }
  },
  "paraguay_api_business_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "businessName",
      "documentNumber",
      "documentType",
      "fullRUC"
    ],
    "inputEnums": {
      "documentType": [
        "RUC"
      ]
    }
  },
  "chile_api_validate": {
    "inputs": [
      "documentType",
      "documentNumber",
      "serialNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "serialNumber"
    ],
    "inputEnums": {
      "documentType": [
        "RUT",
        "RUN"
      ]
    }
  },
  "chile_api_taxpayer_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName"
    ],
    "inputEnums": {
      "documentType": [
        "RUT"
      ]
    }
  },
  "paraguay_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "axles",
      "brand",
      "chassis",
      "owner",
      "plate",
      "service",
      "situation",
      "type",
      "year"
    ]
  },
  "costa_rica_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "currentOwner",
      "dataVehicle",
      "engineDisplacement",
      "estateValue",
      "grossWeight",
      "netWeight",
      "noVin",
      "occupants",
      "power",
      "traction",
      "infractions",
      "judicialAuthority",
      "summaryNumber",
      "ticketNumber",
      "type",
      "ownerHistory",
      "date",
      "fullName",
      "plate",
      "vehicle"
    ]
  },
  "usa_api_vehicle_lookup_by_vin": {
    "inputs": [
      "vin"
    ],
    "outputs": [
      "make",
      "model",
      "modelYear",
      "vehicleType",
      "vin"
    ]
  },
  "guatemala_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName"
    ],
    "inputEnums": {
      "documentType": [
        "CUI"
      ]
    }
  },
  "colombia_api_vehicle_fines_medellin": {
    "inputs": [
      "plate"
    ],
    "outputs": []
  },
  "colombia_api_vehicle_fines_bogota": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "fines",
      "type",
      "number",
      "plate",
      "impositionDate",
      "notificationDate",
      "balance",
      "discountValue",
      "pendingBalance",
      "interest",
      "total",
      "totalCollections",
      "impositionMedium",
      "courseAttendanceMessage",
      "installmentNumber",
      "installmentStatus",
      "installmentCount",
      "documentType",
      "documentNumber",
      "name",
      "moratoryInterest"
    ]
  },
  "honduras_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName"
    ],
    "inputEnums": {
      "documentType": [
        "DNIHN"
      ]
    }
  },
  "republica_dominicana_api_citizen_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName"
    ],
    "inputEnums": {
      "documentType": [
        "CIE"
      ]
    }
  },
  "venezuela_foreigner_api": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "lastName",
      "firstName",
      "arrayName"
    ]
  },
  "bolivia_api_vehicle": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "Policy",
      "brand",
      "clase",
      "declaratory",
      "plate",
      "service",
      "type"
    ]
  },
  "uruguay_api_identity_lookup": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName"
    ],
    "inputEnums": {
      "documentType": [
        "CCUY"
      ]
    }
  },
  "spain_api_company_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "companyName"
    ],
    "inputEnums": {
      "documentType": [
        "NIF"
      ]
    }
  },
  "panama_api_business_lookup": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dv"
    ],
    "outputs": [
      "address",
      "businessName",
      "capital",
      "currencyType",
      "currentStatus",
      "documentNumber",
      "documentType",
      "dv",
      "folioOrFincaOrFicha",
      "idFolio",
      "organizationType",
      "recordType",
      "registrationDate",
      "representatives",
      "director",
      "president",
      "representative",
      "residentAgent",
      "secretary",
      "subscriber",
      "treasurer",
      "secretarioAsistente",
      "tesoreroAsistente",
      "vicePresident",
      "validity"
    ],
    "inputEnums": {
      "documentType": [
        "RUC"
      ]
    }
  },
  "validate-document": {
    "inputs": [
      "anverso",
      "reverso"
    ],
    "outputs": []
  },
  "peru_api_identity_ce_foreigner_id": {
    "inputs": [
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "arrayName",
      "dateOfBirth",
      "documentNumber",
      "firstName",
      "foreignerIdExpiration",
      "foreignerIdLastIssuance",
      "fullName",
      "immigrationStatus",
      "lastName",
      "nationality",
      "residenceExpiration"
    ]
  },
  "colombia_api_rues_full_v3": {
    "inputs": [
      "documentType",
      "category",
      "documentNumber"
    ],
    "outputs": [
      "commercialRegistry",
      "NIT",
      "acronym",
      "businessName",
      "chamberCommerce",
      "commercialAddress",
      "companyLocation",
      "companyType",
      "email",
      "enrollmentDate",
      "idRm",
      "lastRenewedYear",
      "lastUpdatedDate",
      "legalRepresentatives",
      "faculty",
      "organizationType",
      "reasonForCancellation",
      "registrationNumber",
      "registrationStatus",
      "renewalDate",
      "economicActivities",
      "description",
      "name",
      "establishmentOwner",
      "abbreviation",
      "chamberCode",
      "chamberDescription",
      "codeClassIdentification",
      "companyTypeCode",
      "companyTypeDescription",
      "digitVerification",
      "lastYearRenewed",
      "legalOrganizationCode",
      "legalOrganizationDescription",
      "numberIdentification",
      "registration",
      "registrationCategory",
      "registrationCategoryCode",
      "registrationDate",
      "registrationStatusCode",
      "registrationStatusDescription"
    ],
    "inputEnums": {
      "documentType": [
        "NIT"
      ],
      "category": [
        "RM",
        "PROP",
        "RUNEOL",
        "RNT",
        "ESAL",
        "RESAL",
        "JUEGOS",
        "EXTRANJERAS"
      ]
    }
  },
  "colombia_api_rues_v3": {
    "inputs": [
      "documentType",
      "category",
      "documentNumber"
    ],
    "outputs": [
      "businessName",
      "documentNumber",
      "documentType",
      "fullNit",
      "location",
      "organizationType",
      "category",
      "registration",
      "chamberCode"
    ],
    "inputEnums": {
      "documentType": [
        "NIT"
      ],
      "category": [
        "RM",
        "PROP",
        "RUNEOL",
        "RNT",
        "ESAL",
        "RESAL",
        "JUEGOS",
        "EXTRANJERAS"
      ]
    }
  },
  "peru_identity_extra_lookup_v3": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "address",
      "arrayName",
      "civilStatus",
      "dateOfBirth",
      "documentNumber",
      "documentType",
      "expeditionDate",
      "expirationDate",
      "firstName",
      "fullName",
      "lastName",
      "photo",
      "sex",
      "ubigeoReniec",
      "verificationDigit"
    ],
    "inputEnums": {
      "documentType": [
        "DNI"
      ]
    }
  },
  "peru_identity_lookup_v3": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "address",
      "arrayName",
      "civilStatus",
      "dateOfBirth",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName",
      "sex",
      "ubigeoReniec",
      "verificationDigit"
    ],
    "inputEnums": {
      "documentType": [
        "DNI"
      ]
    }
  },
  "colombia_api_identity_ppt_foreigner_id": {
    "inputs": [
      "expeditionDate",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "expeditionDate",
      "expirationDate",
      "firstName",
      "fullName",
      "lastName"
    ]
  },
  "colombia_api_min_trabajo_v3": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "records"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PPT",
        "PEP",
        "PA"
      ]
    }
  },
  "colombia_sisben_api_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "city",
      "currentSurvey",
      "department",
      "detaliGroup",
      "documentNumber",
      "documentType",
      "file",
      "firstName",
      "fullName",
      "lastCitizenUpdate",
      "lastName",
      "sisbenGroup",
      "validity"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "PA"
      ]
    }
  },
  "face_recognition_detect_face": {
    "inputs": [
      "image"
    ],
    "outputs": []
  },
  "peru_api_company_lookup_v3": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "address",
      "businessName",
      "conditionTaxpayer",
      "district",
      "documentNumber",
      "documentType",
      "nameVia",
      "province",
      "simpleaddress",
      "state",
      "stateTaxpayer",
      "zoneCode",
      "zoneType"
    ],
    "inputEnums": {
      "documentType": [
        "RUC"
      ]
    }
  },
  "document-liveness": {
    "inputs": [],
    "outputs": []
  },
  "consultar_procesos_judiciales": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP"
      ]
    }
  },
  "credit_intent": {
    "inputs": [
      "externalDatabaseRefID",
      "category"
    ],
    "outputs": []
  },
  "Mexico_api_ine_model_e": {
    "inputs": [
      "cic",
      "idCitizen"
    ],
    "outputs": []
  },
  "Mexico_api_ine_model_d": {
    "inputs": [
      "cic",
      "ocr"
    ],
    "outputs": []
  },
  "Mexico_api_ine_model_c": {
    "inputs": [
      "keyElector",
      "issueNumber",
      "ocr"
    ],
    "outputs": []
  },
  "api_autodata_enginer": {
    "inputs": [],
    "outputs": []
  },
  "api_autodata_enginer_code": {
    "inputs": [],
    "outputs": []
  },
  "data_finance_incomestatement": {
    "inputs": [
      "symbols"
    ],
    "outputs": []
  },
  "data_finance_balancesheet": {
    "inputs": [
      "symbols"
    ],
    "outputs": []
  },
  "data_finance_cashflow": {
    "inputs": [
      "symbols"
    ],
    "outputs": []
  },
  "data_finance_stockprice": {
    "inputs": [
      "symbols"
    ],
    "outputs": []
  },
  "canada_api_driver_license_alberta": {
    "inputs": [
      "documentNumber",
      "acnNo"
    ],
    "outputs": []
  },
  "us_api_passport_entries": {
    "inputs": [
      "firstName",
      "passportCountry",
      "passportNumber",
      "lastName",
      "dateOfBirth"
    ],
    "outputs": []
  },
  "api_data_sheet_vehicle": {
    "inputs": [],
    "outputs": []
  },
  "api_data_sheet_vehicle_by-plate_br": {
    "inputs": [],
    "outputs": []
  },
  "face_recognition_search_active_user": {
    "inputs": [
      "image",
      "os",
      "min_score",
      "search_mode",
      "collection_id"
    ],
    "outputs": [
      "score"
    ]
  },
  "spain_api_vehicle_lookup": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "brand",
      "model",
      "year",
      "vehicleType"
    ]
  },
  "colombia_api_inpec": {
    "inputs": [
      "documentType",
      "documentNumber",
      "firstSurname"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "firstSurname",
      "legend",
      "records",
      "admissionStatus",
      "gender",
      "identification",
      "legalStatus",
      "name",
      "prison",
      "uniqueNumber"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "colombia_sigep_by_name": {
    "inputs": [
      "fullName"
    ],
    "outputs": [
      "fullName",
      "legend",
      "records",
      "name",
      "linkProfile",
      "position",
      "entity",
      "email",
      "phone",
      "location"
    ]
  },
  "colombia_sigep_by_number": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "lastName",
      "legend",
      "records",
      "name",
      "linkProfile",
      "position",
      "entity",
      "email",
      "phone",
      "location"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "NIT"
      ]
    }
  },
  "colombia_inpec_lookup": {
    "inputs": [
      "documentType",
      "documentNumber",
      "firstSurname"
    ],
    "outputs": [
      "documentNumber",
      "documentType",
      "firstSurname",
      "legend",
      "records",
      "admissionStatus",
      "gender",
      "identification",
      "legalStatus",
      "name",
      "prison",
      "uniqueNumber"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "zelf-proofs": {
    "inputs": [
      "publicData",
      "metadata",
      "faceBase64",
      "os",
      "identifier",
      "requireLiveness",
      "livenessDetectionPriorCreation",
      "tolerance",
      "password",
      "referenceFaceBase64",
      "verifierKey"
    ],
    "outputs": [
      "zelfProof",
      "ipfs",
      "url",
      "IpfsHash",
      "PinSize",
      "Timestamp",
      "ID",
      "Name",
      "NumberOfFiles",
      "MimeType",
      "GroupId",
      "pinned",
      "web3",
      "name",
      "metadata"
    ],
    "inputEnums": {
      "os": [
        "DESKTOP",
        "ANDROID",
        "IOS"
      ],
      "tolerance": [
        "SOFT",
        "REGULAR",
        "HARDENED",
        "REGULAR_HARD",
        "REGULAR_SOFT"
      ]
    }
  },
  "zelf-proof-liveness-active-user": {
    "inputs": [
      "publicData",
      "metadata",
      "faceBase64",
      "os",
      "identifier",
      "requireLiveness",
      "livenessDetectionPriorCreation",
      "tolerance",
      "password",
      "referenceFaceBase64",
      "verifierKey"
    ],
    "outputs": [],
    "inputEnums": {
      "os": [
        "DESKTOP",
        "ANDROID",
        "IOS"
      ],
      "tolerance": [
        "SOFT",
        "REGULAR",
        "HARDENED",
        "REGULAR_HARD",
        "REGULAR_SOFT"
      ]
    }
  },
  "zelf-proof-encrypt-qr": {
    "inputs": [
      "publicData",
      "metadata",
      "faceBase64",
      "os",
      "identifier",
      "requireLiveness",
      "livenessDetectionPriorCreation",
      "tolerance",
      "password",
      "referenceFaceBase64",
      "verifierKey"
    ],
    "outputs": [],
    "inputEnums": {
      "os": [
        "DESKTOP",
        "ANDROID",
        "IOS"
      ],
      "tolerance": [
        "SOFT",
        "REGULAR",
        "HARDENED",
        "REGULAR_HARD",
        "REGULAR_SOFT"
      ]
    }
  },
  "zelf-proof-decrypt": {
    "inputs": [
      "faceBase64",
      "os",
      "zelfProof",
      "password",
      "verifierKey"
    ],
    "outputs": [],
    "inputEnums": {
      "os": [
        "DESKTOP",
        "ANDROID",
        "IOS"
      ]
    }
  },
  "zelf-proof-preview": {
    "inputs": [
      "zelfProof",
      "verifierKey"
    ],
    "outputs": []
  },
  "guatemala_api_identity_extra_lookup": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "arrayName",
      "birthDate",
      "documentNumber",
      "documentType",
      "firstName",
      "fullName",
      "gender",
      "lastName"
    ],
    "inputEnums": {
      "documentType": [
        "CUI"
      ]
    }
  },
  "india_api_epic_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "arrayNameLocal",
      "documentNumber",
      "documentType",
      "firstName",
      "firstNameLocal",
      "fullName",
      "fullNameLocal",
      "lastName",
      "lastNameLocal",
      "relativeFullName",
      "relativeFullNameLocal"
    ],
    "inputEnums": {
      "documentType": [
        "EPIC"
      ]
    }
  },
  "india_api_epic_voting_lookup": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "sectionNo",
      "partNumber",
      "partName",
      "partNameLocal",
      "partSerialNumber",
      "assemblyName",
      "assemblyNameLocal",
      "acNumber",
      "districtName",
      "districtNameLocal",
      "stateName",
      "stateNameLocal",
      "parliamentName",
      "parliamentNameLocal",
      "parliamentNo",
      "buildingName",
      "buildingNameLocal",
      "buildingAddress",
      "buildingAddressLocal",
      "roomDetails"
    ],
    "inputEnums": {
      "documentType": [
        "EPIC"
      ]
    }
  },
  "co_bogota_taxi_plate": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "arl",
      "bloodType",
      "companyName",
      "companyNit",
      "controlCardNumber",
      "controlCardStatus",
      "driverDTO",
      "bloodGroup",
      "foto",
      "person",
      "address",
      "birthDate",
      "cellPhone",
      "documentIssueDate",
      "firstName",
      "identificationNumber",
      "identificationType",
      "identificationTypeDesc",
      "lastName",
      "photoUri",
      "rhFactor",
      "effectiveDate",
      "eps",
      "fixedPhoneType",
      "issueDate",
      "operationCardExpirationDate",
      "operationCardNumber",
      "paymentMethodName",
      "plate",
      "qualityFactor",
      "rtmExpirationDate",
      "rtmNumber",
      "soatExpirationDate",
      "soatNumber",
      "validityDate"
    ]
  },
  "co_bogota_taxi_driver_card": {
    "inputs": [
      "card"
    ],
    "outputs": []
  },
  "colombia_api_identity_lookup_premium": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "arrayName",
      "dateOfBirth",
      "documentNumber",
      "documentType",
      "expeditionDate",
      "date",
      "expeditionPlace",
      "municipio",
      "departamento",
      "firstName",
      "fullName",
      "gender",
      "isAlive",
      "lastName"
    ]
  },
  "bolivia_api_vehicle_soat": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "managementYear",
      "validFrom",
      "validTo",
      "vehicleType",
      "useType",
      "department"
    ]
  },
  "bolivia_api_voting_location": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dateOfBirth"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "votingStatus",
      "country",
      "department",
      "locality",
      "election",
      "pollingPlace",
      "pollingTable",
      "isJury",
      "jurySortDate",
      "politicalMembership",
      "latitude",
      "longitude"
    ],
    "inputEnums": {
      "documentType": [
        "CI"
      ]
    }
  },
  "chile_api_vehicle_soap_plate": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "soap",
      "policyNumber",
      "insuranceCompany",
      "validFrom",
      "validTo",
      "folioNumber",
      "ownerName",
      "ownerRut",
      "premium",
      "vehicle",
      "brand",
      "model",
      "year",
      "type",
      "engineNumber"
    ]
  },
  "honduras_api_voting_location": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "gender",
      "department",
      "municipality",
      "electoralSector",
      "pollingPlace",
      "pollingTable",
      "lineNumber",
      "enabled",
      "fullAddress"
    ],
    "inputEnums": {
      "documentType": [
        "DNIHN"
      ]
    }
  },
  "costarica_api_voting_location": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "firstLastName",
      "secondLastName",
      "gender",
      "province",
      "canton",
      "district",
      "pollingPlace",
      "pollingTable",
      "electoralCode",
      "electorNumber",
      "schoolAddress",
      "latitude",
      "longitude"
    ],
    "inputEnums": {
      "documentType": [
        "CCCR"
      ]
    }
  },
  "mexico_api_cedula_profesional": {
    "inputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName",
      "matchMethod",
      "ambiguous",
      "matchNote",
      "cedulas"
    ],
    "inputEnums": {
      "documentType": [
        "CURP",
        "CEDULA"
      ]
    }
  },
  "mexico_api_health_worker": {
    "inputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName",
      "matchMethod",
      "ambiguous",
      "matchNote",
      "cedulas",
      "isHealthWorker",
      "nonHealthCount"
    ],
    "inputEnums": {
      "documentType": [
        "CURP",
        "CEDULA"
      ]
    }
  },
  "mexico_api_siged_certificado": {
    "inputs": [
      "folio",
      "fullName",
      "curp"
    ],
    "outputs": [
      "folio",
      "curp",
      "fullName",
      "firstName",
      "lastName",
      "institution",
      "career",
      "level",
      "federalEntity",
      "issueDate",
      "status",
      "matchMethod"
    ]
  },
  "mexico_api_ine_validate": {
    "inputs": [
      "documentType",
      "documentNumber",
      "citizenIdentifier",
      "emissionNumber",
      "model"
    ],
    "outputs": [
      "cic",
      "documentNumber",
      "documentType",
      "electorKey",
      "emissionNumber",
      "emissionYear",
      "federalDistrict",
      "identifierType",
      "localDistrict",
      "messageCode",
      "ocr",
      "registrationYear",
      "validity"
    ],
    "inputEnums": {
      "documentType": [
        "INE"
      ],
      "model": [
        "C",
        "D",
        "E",
        "F",
        "G",
        "H"
      ]
    }
  },
  "mexico_api_ine_ocr": {
    "inputs": [
      "front",
      "back"
    ],
    "outputs": [
      "ocr",
      "cic",
      "citizenIdentifier",
      "curp",
      "documentType",
      "electorKey",
      "fullName",
      "subType",
      "type",
      "validation",
      "documentNumber",
      "validity",
      "validateParamsUsed",
      "model"
    ]
  },
  "costa_rica_api_traffic_infractions": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "totalRecords",
      "infractions",
      "series",
      "number",
      "date",
      "competentAuthority",
      "lien",
      "fineAmount",
      "lateFeeAmount",
      "paniAmount",
      "paniLateFeeAmount",
      "totalAmount"
    ]
  },
  "colombia_api_identity_lookup_by_name": {
    "inputs": [
      "primerNombre",
      "primerApellido",
      "sexo",
      "fecha",
      "segundoNombre",
      "segundoApellido"
    ],
    "outputs": [
      "matches",
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName",
      "sexo",
      "serial",
      "oficina",
      "recordType"
    ],
    "inputEnums": {
      "sexo": [
        "MASCULINO",
        "FEMENINO",
        "M",
        "F"
      ]
    }
  },
  "colombia_api_registraduria_serial": {
    "inputs": [
      "serial"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName",
      "sexo",
      "serial",
      "oficina",
      "recordType"
    ]
  },
  "colombia_api_registraduria_matrimonio": {
    "inputs": [
      "documentNumber",
      "primerNombre",
      "primerApellido",
      "segundoNombre",
      "segundoApellido",
      "fecha",
      "serial",
      "sexo"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName",
      "sexo",
      "serial",
      "recordType"
    ],
    "inputEnums": {
      "sexo": [
        "MASCULINO",
        "FEMENINO",
        "M",
        "F"
      ]
    }
  },
  "colombia_api_identity_lookup_registraduria": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName",
      "sexo",
      "serial",
      "oficina",
      "recordType"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "colombia_api_identity_lookup_procuraduria": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "firstName",
      "lastName",
      "fullName",
      "arrayName"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PPT",
        "NIT",
        "PEP"
      ]
    }
  },
  "colombia_api_driver_basic": {
    "inputs": [
      "documentType",
      "documentNumber",
      "primerApellido"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "PPT"
      ]
    }
  },
  "chile_api_vehicle_stolen": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "description",
      "hasTheftReport",
      "plate",
      "theftReport",
      "typeCode",
      "plateOriginal",
      "plateFormatted",
      "reportDate",
      "partiallyResolved",
      "items"
    ]
  },
  "smart_enroll_identity_check": {
    "inputs": [],
    "outputs": []
  },
  "smart_enroll_background_check": {
    "inputs": [],
    "outputs": []
  },
  "colombia_api_identity_lookup_vigencia": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "exists",
      "isAlive",
      "documentStatus"
    ]
  },
  "colombia_api_copnia": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "PEP",
        "PE",
        "PPT",
        "TI",
        "NIT"
      ]
    }
  },
  "colombia_api_copnia_license": {
    "inputs": [
      "licenseNumber"
    ],
    "outputs": []
  },
  "colombia_api_jcc_sanctions": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "hasSanctions",
      "totalSanctions",
      "sanctions"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "NIT"
      ]
    }
  },
  "colombia_api_paco_sanctions": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "contractorName",
      "hasSanctions",
      "summary",
      "contractsCount",
      "reportPdfUrl"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "NIT"
      ]
    }
  },
  "colombia_api_rama_jepms": {
    "inputs": [
      "documentType",
      "documentNumber",
      "city"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "city",
      "courtOfEPMS",
      "filingNumber",
      "name",
      "representative",
      "court",
      "receiptDate",
      "year"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE"
      ]
    }
  },
  "colombia_api_adverse_media": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "country",
      "lang"
    ],
    "outputs": [
      "query",
      "riskScore",
      "riskLevel",
      "totalArticles",
      "articles"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "NIT",
        "TI",
        "PAS"
      ]
    }
  },
  "world_api_adverse_media": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "country",
      "lang"
    ],
    "outputs": [
      "query",
      "riskScore",
      "riskLevel",
      "totalArticles",
      "articles"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ",
        "PPT"
      ]
    }
  },
  "world_api_cia_world_leaders": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInCIAWorldLeaders",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_eu_terrorists": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInEUTerrorists",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_csl": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInCSL",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_dss_most_wanted": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInDSS",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_iadb": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInIADB",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_us_terrorists": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInUSTerrorists",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_secret_service": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInSecretService",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_ofsi": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInOFSI",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_offshore_leaks": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInOffshoreLeaks",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_eu_fsf": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInEUFinancialSanctions",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_sec": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInSEC",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_world_bank": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInWorldBank",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "world_api_health_exclusions": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber",
      "dateOfBirth",
      "expirationDate"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "foundInHealthExclusions",
      "details"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PEP",
        "PPT",
        "NIT",
        "CCVE",
        "CCEC",
        "DNI",
        "DNIAR",
        "DNIHN",
        "CIC",
        "CIE",
        "RUN",
        "CURP",
        "CUI",
        "CCPA",
        "CI",
        "CPF",
        "DUI",
        "CCUY",
        "CUIT",
        "RUCEC",
        "FME",
        "RUC",
        "RUT",
        "CNPJ"
      ]
    }
  },
  "eu_api_vies_vat": {
    "inputs": [
      "countryCode",
      "vatNumber"
    ],
    "outputs": [
      "countryCode",
      "vatNumber",
      "isValid",
      "name",
      "address",
      "requestDate"
    ],
    "inputEnums": {
      "countryCode": [
        "AT",
        "BE",
        "BG",
        "CY",
        "CZ",
        "DE",
        "DK",
        "EE",
        "EL",
        "ES",
        "FI",
        "FR",
        "HR",
        "HU",
        "IE",
        "IT",
        "LT",
        "LU",
        "LV",
        "MT",
        "NL",
        "PL",
        "PT",
        "RO",
        "SE",
        "SI",
        "SK"
      ]
    }
  },
  "france_api_company_sirene": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "siren",
      "siret",
      "companyName",
      "legalForm",
      "activityCode",
      "activityDescription",
      "address",
      "postalCode",
      "city",
      "status",
      "creationDate"
    ]
  },
  "uk_api_company_lookup": {
    "inputs": [
      "companyNumber"
    ],
    "outputs": [
      "companyNumber",
      "companyName",
      "companyStatus",
      "companyType",
      "jurisdiction",
      "dateOfCreation",
      "registeredOfficeAddress",
      "hasInsolvencyHistory"
    ]
  },
  "spain_api_tax_id_validate": {
    "inputs": [
      "documentNumber"
    ],
    "outputs": [
      "documentNumber",
      "companyName",
      "documentType",
      "valid",
      "status"
    ]
  },
  "world_api_gleif_lei": {
    "inputs": [
      "lei"
    ],
    "outputs": [
      "lei",
      "legalName",
      "jurisdiction",
      "legalAddress",
      "headquartersAddress",
      "status",
      "initialRegistrationDate"
    ]
  },
  "usa_api_driver_license_barcode": {
    "inputs": [
      "licenseNumber",
      "state",
      "backImage",
      "rawBarcode"
    ],
    "outputs": [
      "verdict",
      "licenseNumber",
      "firstName",
      "lastName",
      "dateOfBirth",
      "expirationDate",
      "state",
      "country",
      "iin",
      "isRealIdCompliant",
      "aamvaVersion"
    ]
  },
  "usa_api_driver_license_crosscheck": {
    "inputs": [
      "licenseNumber",
      "firstName",
      "lastName",
      "dateOfBirth",
      "state",
      "backImage",
      "rawBarcode"
    ],
    "outputs": [
      "verdict",
      "isAuthentic",
      "matchScore",
      "licenseNumber",
      "firstName",
      "lastName",
      "dateOfBirth",
      "state",
      "discrepancies"
    ]
  },
  "usa_api_vehicle_recalls": {
    "inputs": [
      "vin"
    ],
    "outputs": [
      "vin",
      "make",
      "model",
      "modelYear",
      "manufacturer",
      "recallsCount",
      "hasRecalls",
      "recalls"
    ]
  },
  "colombia_api_police_rnmc_premium": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "date",
      "legend",
      "correctiveMeasures",
      "records"
    ],
    "inputEnums": {
      "documentType": [
        "CC"
      ]
    }
  },
  "ecuador_api_voting_location": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "birthDate",
      "gender",
      "province",
      "canton",
      "parish",
      "pollingTable",
      "registryStatus"
    ],
    "inputEnums": {
      "documentType": [
        "CCEC"
      ]
    }
  },
  "colombia_api_vehicle_valuation_sibga": {
    "inputs": [
      "plate",
      "documentType",
      "documentNumber",
      "period"
    ],
    "outputs": [
      "plate",
      "period",
      "model",
      "valuation",
      "valuesByModel",
      "matched",
      "confidence",
      "needsReview",
      "reviewReason",
      "certificateUrl",
      "runtSource",
      "source"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "PA",
        "NIT"
      ]
    }
  },
  "colombia_api_rui": {
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "nombre",
      "edad",
      "sexo",
      "departamento",
      "municipio",
      "codMpio",
      "grupRui",
      "grupoIngresos",
      "nivelRui"
    ],
    "inputEnums": {
      "documentType": [
        "CC",
        "CE",
        "TI",
        "PPT",
        "PEP",
        "RC"
      ]
    }
  },
  "colombia_api_vehicle_owners": {
    "inputs": [
      "plate"
    ],
    "outputs": [
      "plate",
      "brand",
      "line",
      "model",
      "owners"
    ]
  },
  "peru_api_pep": {
    "inputs": [
      "fullName",
      "documentType",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "isPEP",
      "includeFormer",
      "lookbackYears",
      "matchCount",
      "matches",
      "checkedSources",
      "dateTime"
    ],
    "inputEnums": {
      "documentType": [
        "DNI",
        "CE"
      ]
    }
  },
  "brazil_api_pep": {
    "inputs": [
      "fullName",
      "documentType",
      "cpf",
      "documentNumber"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "isPep",
      "isActivePep",
      "isFormerPep",
      "totalMatches",
      "categories",
      "includeFormer",
      "matches",
      "regulation",
      "valid",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "CPF"
      ]
    }
  },
  "brazil_api_medical_professional": {
    "inputs": [
      "documentType",
      "documentNumber",
      "uf",
      "cpf",
      "dateOfBirth",
      "fullName"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "crm",
      "uf",
      "fullName",
      "firstName",
      "lastName",
      "arrayName",
      "status",
      "statusCode",
      "statusDescription",
      "registrationType",
      "registrationTypeCode",
      "isActive",
      "isHealthWorker",
      "specialties",
      "identityValidated",
      "cpf",
      "dateOfBirth",
      "updatedAtDate",
      "matchMethod",
      "ambiguous",
      "licenses",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "CRM"
      ],
      "uf": [
        "AC",
        "AL",
        "AM",
        "AP",
        "BA",
        "CE",
        "DF",
        "ES",
        "GO",
        "MA",
        "MG",
        "MS",
        "MT",
        "PA",
        "PB",
        "PE",
        "PI",
        "PR",
        "RJ",
        "RN",
        "RO",
        "RR",
        "RS",
        "SC",
        "SE",
        "SP",
        "TO"
      ]
    }
  },
  "panama_api_health_worker": {
    "inputs": [
      "documentType",
      "documentNumber",
      "cedula",
      "fullName"
    ],
    "outputs": [
      "cedula",
      "cedulaPadded",
      "documentType",
      "documentNumber",
      "fullName",
      "position",
      "professionCategory",
      "entity",
      "startDate",
      "contractStatus",
      "isHealthWorker",
      "isActive",
      "totalRegistrations",
      "registrations",
      "checkedSources",
      "valid",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "CEDULA",
        "CCPA"
      ]
    }
  },
  "panama_api_pep": {
    "inputs": [
      "documentType",
      "documentNumber",
      "cedula",
      "fullName",
      "includeFormer"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "isPep",
      "isActivePep",
      "isFormerPep",
      "totalMatches",
      "categories",
      "matches",
      "regulation",
      "valid",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "CEDULA",
        "CCPA"
      ]
    }
  },
  "chile_api_health_worker": {
    "inputs": [
      "documentType",
      "documentNumber",
      "rut",
      "fullName"
    ],
    "outputs": [
      "rut",
      "documentType",
      "documentNumber",
      "fullName",
      "profession",
      "specialty",
      "region",
      "city",
      "isHealthWorker",
      "isActive",
      "totalRegistrations",
      "registrations",
      "checkedSources",
      "valid",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "RUT"
      ]
    }
  },
  "chile_api_pep": {
    "inputs": [
      "documentType",
      "documentNumber",
      "rut",
      "fullName",
      "includeFormer"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "isPep",
      "isActivePep",
      "isFormerPep",
      "totalMatches",
      "categories",
      "matches",
      "regulation",
      "valid",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "RUT"
      ]
    }
  },
  "argentina_api_health_worker": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dni",
      "fullName",
      "matricula"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "profession",
      "specialty",
      "jurisdiction",
      "licenseNumber",
      "isHealthWorker",
      "isActive",
      "totalRegistrations",
      "registrations",
      "checkedSources",
      "valid",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "DNI"
      ]
    }
  },
  "argentina_api_pep": {
    "inputs": [
      "documentType",
      "documentNumber",
      "dni",
      "fullName",
      "includeFormer"
    ],
    "outputs": [
      "documentType",
      "documentNumber",
      "fullName",
      "isPep",
      "isActivePep",
      "isFormerPep",
      "totalMatches",
      "categories",
      "matches",
      "regulation",
      "valid",
      "signature"
    ],
    "inputEnums": {
      "documentType": [
        "DNI",
        "CUIT",
        "CUIL"
      ]
    }
  }
};

// src/app/modules/smart-batch/endpoint-chain.util.ts
var SKIP_KEYS = /* @__PURE__ */ new Set([
  "signature",
  "message",
  "status",
  "code",
  "error",
  "errors",
  "meta",
  "success",
  "id",
  "_id"
]);
var tokenOf = (field) => field.replace(/[^a-z0-9]/gi, "").toLowerCase();
var canonicalChainField = (field) => {
  const token = tokenOf(field);
  if (/^(vin|niv|bin|bim|chasis|chassis|bastidor|numerovin|vinnumber|numerochasis|numerobastidor|chasisnumber|chassisnumber)$/.test(token) || token.includes("chasis") || token.includes("chassis") || token.includes("bastidor") || token.endsWith("vin")) {
    return "vin";
  }
  if (/^(owner|propietario|titular|rut)$/.test(token) || token.includes("propietario") || token.includes("ownerdocument") || token.includes("cedulaprop")) {
    return "documentNumber";
  }
  return canonicalParamFilterId(field);
};
var uniqueCanonical = (fields) => [
  ...new Set(fields.filter(Boolean).map(canonicalChainField))
];
var uniqueEnumValues = (values) => [
  ...new Set(values.map((value) => value.trim().toUpperCase()).filter(Boolean))
];
var SEED_FIELDS = /* @__PURE__ */ new Set(["documentNumber", "documentType", "plate", "vin", "fullName", "processNumber"]);
var inputKeysForFeature = (feature) => uniqueCanonical(featureParamFilterIds(feature));
var catalogEntryForCode = (code) => code ? ENDPOINT_IO_CATALOG[code] : void 0;
var enumsFromDependencies = (feature) => {
  const out = {};
  for (const dependency of feature.dependencies ?? []) {
    if (!dependency.field || !dependency.enum?.length)
      continue;
    const key = canonicalChainField(dependency.field);
    out[key] = uniqueEnumValues([...out[key] ?? [], ...dependency.enum.map(String)]);
  }
  return out;
};
var enumsFromCatalog = (entry) => {
  const out = {};
  for (const [field, values] of Object.entries(entry?.inputEnums ?? {})) {
    if (!values?.length)
      continue;
    const key = canonicalChainField(field);
    out[key] = uniqueEnumValues(values.map(String));
  }
  return out;
};
var mergeInputEnums = (live, catalog) => {
  const out = {};
  for (const key of /* @__PURE__ */ new Set([...Object.keys(live), ...Object.keys(catalog)])) {
    const preferred = live[key]?.length ? live[key] : catalog[key];
    if (preferred?.length)
      out[key] = preferred;
  }
  return out;
};
var enumsOverlap = (left, right) => {
  if (!left?.length || !right?.length)
    return true;
  const allowed = new Set(left);
  return right.some((value) => allowed.has(value));
};
var accumulatedInputEnums = (profiles) => {
  const out = {};
  for (const profile of profiles) {
    for (const [field, values] of Object.entries(profile.inputEnums ?? {})) {
      if (!values.length)
        continue;
      out[field] = field in out ? values.filter((value) => out[field].includes(value)) : [...values];
    }
  }
  return out;
};
var sharedFieldsWithCompatibleEnums = (names, sourceEnums, targetEnums) => names.filter((field) => enumsOverlap(sourceEnums?.[field], targetEnums?.[field]));
var enumConflicts = (sourceEnums, targetEnums, fields) => fields.filter((field) => !enumsOverlap(sourceEnums?.[field], targetEnums?.[field])).map((field) => ({
  field,
  source: sourceEnums?.[field] ?? [],
  target: targetEnums?.[field] ?? []
}));
var enrichChainProfile = (feature, profile) => {
  const inputs = profile.inputs;
  const outputs = new Set(profile.outputs);
  for (const field of inputs) {
    if (SEED_FIELDS.has(field))
      outputs.add(field);
  }
  const group = featureGroup(feature);
  if (group === "vehicle" && (inputs.includes("plate") || inputs.includes("vin"))) {
    outputs.add("plate");
    outputs.add("vin");
    outputs.add("documentNumber");
    outputs.add("documentType");
    outputs.add("fullName");
  }
  return { inputs, outputs: [...outputs], inputEnums: profile.inputEnums ?? {} };
};
var chainProfileForFeature = (feature, docs) => {
  const entry = catalogEntryForCode(feature.code);
  return enrichChainProfile(feature, {
    inputs: uniqueCanonical([...inputKeysForFeature(feature), ...entry?.inputs ?? []]),
    outputs: uniqueCanonical([
      ...entry?.outputs ?? [],
      ...outputKeysFromDocs(docs ?? feature.docs)
    ]),
    inputEnums: mergeInputEnums(enumsFromDependencies(feature), enumsFromCatalog(entry))
  });
};
var sharedChainFields = (outputs, inputs) => {
  const available = new Set(outputs);
  return inputs.filter((field) => available.has(field));
};
var outputFeedingInput = (outputs, input) => {
  const want = canonicalChainField(input);
  const available = [...new Set(outputs.map((field) => canonicalChainField(field)))];
  if (available.includes(want))
    return want;
  if (want === "date" && available.includes("fechaExpedicion"))
    return "fechaExpedicion";
  if (want === "fechaExpedicion" && available.includes("date"))
    return "date";
  return null;
};
var accumulatedChainFields = (profiles) => {
  const fields = /* @__PURE__ */ new Set();
  for (const profile of profiles) {
    for (const field of profile.inputs)
      fields.add(field);
    for (const field of profile.outputs)
      fields.add(field);
  }
  return [...fields];
};
var linkFieldsToTarget = (chain, target) => {
  if (!target)
    return [];
  const names = sharedChainFields(accumulatedChainFields(chain), target.inputs);
  const sourceEnums = accumulatedInputEnums(chain);
  if (enumConflicts(sourceEnums, target.inputEnums, names).length)
    return [];
  return sharedFieldsWithCompatibleEnums(names, sourceEnums, target.inputEnums);
};
var canAppendToChain = (chain, target) => {
  if (!target)
    return false;
  if (!chain.length)
    return true;
  return linkFieldsToTarget(chain, target).length > 0;
};
var neededInputsForFeature = (feature, profile) => {
  const declared = uniqueCanonical(inputKeysForFeature(feature));
  return declared.length ? declared : profile.inputs;
};
var seedParamFieldsForFeatures = (features) => {
  const seed = [];
  const seen = /* @__PURE__ */ new Set();
  let cascade = [];
  const available = /* @__PURE__ */ new Set();
  const resetCascade = () => {
    cascade = [];
    available.clear();
  };
  for (const feature of features) {
    const profile = chainProfileForFeature(feature);
    if (cascade.length && !canAppendToChain(cascade, profile))
      resetCascade();
    for (const field of neededInputsForFeature(feature, profile)) {
      if (available.has(field) || seen.has(field))
        continue;
      seen.add(field);
      seed.push(field);
    }
    for (const field of profile.outputs)
      available.add(field);
    cascade.push(profile);
  }
  return seed;
};
var chainStepFeedTemplates = (features) => {
  const templates = features.map(() => ({}));
  const profiles = features.map((feature) => chainProfileForFeature(feature));
  let cascade = [];
  let start = 0;
  for (let index = 0; index < features.length; index += 1) {
    const profile = profiles[index];
    if (cascade.length && !canAppendToChain(cascade, profile)) {
      cascade = [];
      start = index;
    }
    if (cascade.length) {
      for (const field of linkFieldsToTarget(cascade, profile)) {
        for (let prior = index - 1; prior >= start; prior -= 1) {
          if (profiles[prior].outputs.includes(field) || profiles[prior].inputs.includes(field)) {
            templates[index][field] = `{{results.${prior + 1}.${field}}}`;
            break;
          }
        }
      }
    }
    cascade.push(profile);
  }
  return templates;
};
var collectCanonicalScalarValues = (value) => {
  const out = {};
  const walk = (node, depth) => {
    if (!node || typeof node !== "object" || depth > 6)
      return;
    if (Array.isArray(node)) {
      for (const item of node.slice(0, 8))
        walk(item, depth + 1);
      return;
    }
    for (const [key, child] of Object.entries(node)) {
      if (SKIP_KEYS.has(key))
        continue;
      const canonical = canonicalChainField(key);
      if ((typeof child === "string" || typeof child === "number") && String(child).trim() && !(canonical in out)) {
        out[canonical] = String(child).trim();
        continue;
      }
      walk(child, depth + 1);
    }
  };
  walk(value, 0);
  return out;
};
var unwrapPayload = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return value;
  const record = value;
  for (const key of ["data", "result", "results"]) {
    const child = record[key];
    if (Array.isArray(child))
      return child[0] ?? null;
    if (child && typeof child === "object")
      return child;
  }
  return value;
};
var collectOutputKeys = (value, into, depth) => {
  if (!value || typeof value !== "object" || depth > 2)
    return;
  if (Array.isArray(value)) {
    if (value.length)
      collectOutputKeys(value[0], into, depth + 1);
    return;
  }
  for (const [key, child] of Object.entries(value)) {
    if (SKIP_KEYS.has(key))
      continue;
    if (key === "data" || key === "result" || key === "results") {
      collectOutputKeys(child, into, depth + 1);
      continue;
    }
    into.add(canonicalChainField(key));
    if (child && typeof child === "object")
      collectOutputKeys(child, into, depth + 1);
  }
};
var parseResponseBody = (body) => {
  if (body && typeof body === "object")
    return body;
  if (typeof body !== "string" || !body.trim())
    return null;
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
};
var firstSuccessBody = (docs) => {
  if (!docs || typeof docs !== "object")
    return null;
  for (const locale of Object.values(docs)) {
    const responses = locale?.responses;
    if (!Array.isArray(responses))
      continue;
    const sample = responses.find((item) => String(item?.status) === "200") ?? responses[0];
    const parsed = parseResponseBody(sample?.body);
    if (parsed)
      return parsed;
  }
  return null;
};
var outputKeysFromDocs = (docs) => {
  const body = firstSuccessBody(docs);
  if (!body)
    return [];
  const keys = /* @__PURE__ */ new Set();
  collectOutputKeys(unwrapPayload(body), keys, 0);
  return [...keys];
};

// src/app/modules/smart-batch/query-modes.util.ts
var FIELD_ORDER = [
  "documentType",
  "documentNumber",
  "fullName",
  "firstName",
  "lastName",
  "name",
  "dateOfBirth",
  "expirationDate",
  "plate",
  "vin"
];
var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var readCondition = (value) => {
  if (!value || typeof value !== "object")
    return void 0;
  const row = value;
  const field = typeof row.field === "string" ? row.field.trim() : "";
  const values = Array.isArray(row.in) ? row.in.map((item) => String(item).trim()).filter(Boolean) : [];
  if (!field || !values.length)
    return void 0;
  return { field, values };
};
var readField = (value) => {
  if (!value || typeof value !== "object")
    return null;
  const row = value;
  const field = typeof row.field === "string" ? row.field.trim() : "";
  if (!field || !isClientVisibleBatchDependencyField(field))
    return null;
  return {
    field,
    required: row.required === true,
    enums: Array.isArray(row.enum) ? row.enum.map((item) => String(item)) : [],
    description: typeof row.description === "string" ? row.description : "",
    dateFormat: typeof row.dateFormat === "string" ? row.dateFormat : void 0,
    requiredWhen: readCondition(row.requiredWhen),
    group: row.dependencyGroup == null ? "" : String(row.dependencyGroup).trim()
  };
};
var fieldRank = (field) => {
  const rank = FIELD_ORDER.indexOf(canonicalChainField(field));
  return rank === -1 ? FIELD_ORDER.length : rank;
};
var sortFields = (fields) => [...fields].sort((left, right) => fieldRank(left.field) - fieldRank(right.field) || left.field.localeCompare(right.field));
var groupRank = (fields) => {
  const names = new Set(fields.map((field) => canonicalChainField(field.field)));
  if (names.has("fullName") || names.has("name") || names.has("firstName"))
    return 0;
  if (names.has("documentType") || names.has("documentNumber"))
    return 1;
  return 2;
};
var queryModesForFeature = (feature) => {
  const rows = (feature?.dependencies ?? []).map(readField).filter((row) => !!row);
  const grouped = /* @__PURE__ */ new Map();
  const shared = [];
  for (const row of rows) {
    const _a = row, { group } = _a, field = __objRest(_a, ["group"]);
    if (!group) {
      shared.push(field);
      continue;
    }
    const current = grouped.get(group) ?? [];
    current.push(field);
    grouped.set(group, current);
  }
  if (grouped.size < 2)
    return [];
  const ordered = [...grouped.entries()].sort((left, right) => {
    const rank = groupRank(left[1]) - groupRank(right[1]);
    return rank || left[0].localeCompare(right[0]);
  });
  return ordered.map(([id, fields], index) => ({
    id,
    letter: LETTERS[index] ?? String(index + 1),
    fields: sortFields([...fields, ...shared])
  }));
};
var allowedQueryFields = (feature, modeId) => {
  const modes = queryModesForFeature(feature);
  if (modes.length < 2)
    return null;
  const mode = modes.find((item) => item.id === modeId) ?? modes[0];
  return new Set(mode.fields.map((field) => canonicalChainField(field.field)));
};

// src/app/modules/smart-batch/endpoint-flow-graph.util.ts
var FLOW_START_ID = "flow-start";
var FLOW_MERGE_ID = "flow-merge";
var FLOW_RESULT_ID = "flow-result";
var FLOW_NODE_WIDTH = 288;
var FLOW_COMPACT_WIDTH = 220;
var FLOW_HEADER_HEIGHT = 58;
var FLOW_PORT_HEIGHT = 32;
var FLOW_NODE_FOOTER = 28;
var FLOW_COL_GAP = 160;
var FLOW_ROW_GAP = 28;
var emptyFlowGraph = () => ({
  nodes: [
    { id: FLOW_START_ID, kind: "start", x: 48, y: 160 },
    { id: FLOW_RESULT_ID, kind: "result", x: 920, y: 200 }
  ],
  edges: [],
  fixed: {},
  ports: {}
});
var endpointNodes = (graph) => graph.nodes.filter((node) => node.kind === "endpoint" && node.feature);
var flattenFlowGraph = (graph) => {
  const nodes = endpointNodes(graph);
  const ids = new Set(nodes.map((node) => node.id));
  const incoming = /* @__PURE__ */ new Map();
  for (const node of nodes)
    incoming.set(node.id, 0);
  for (const edge of graph.edges) {
    if (!ids.has(edge.from) || !ids.has(edge.to))
      continue;
    incoming.set(edge.to, (incoming.get(edge.to) ?? 0) + 1);
  }
  const ready = nodes.filter((node) => !incoming.get(node.id)).sort((a, b) => a.y - b.y || a.x - b.x);
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  while (ready.length) {
    const current = ready.shift();
    if (seen.has(current.id) || !current.feature)
      continue;
    seen.add(current.id);
    out.push(current.feature);
    for (const edge of graph.edges) {
      if (edge.from !== current.id || !ids.has(edge.to))
        continue;
      const nextCount = (incoming.get(edge.to) ?? 1) - 1;
      incoming.set(edge.to, nextCount);
      if (nextCount <= 0) {
        const next = nodes.find((node) => node.id === edge.to);
        if (next)
          ready.push(next);
      }
    }
  }
  for (const node of nodes) {
    if (!seen.has(node.id) && node.feature)
      out.push(node.feature);
  }
  return out;
};
var usedFeatureIds = (graph) => flattenFlowGraph(graph).map((feature) => feature._id).filter(Boolean);
var incomingEdge = (graph, nodeId, port) => graph.edges.find((edge) => edge.to === nodeId && edge.toPort === port);
var incomingEdgeForField = (graph, nodeId, field) => {
  const exact = incomingEdge(graph, nodeId, field);
  if (exact)
    return exact;
  const want = canonicalChainField(field);
  return graph.edges.find((edge) => edge.to === nodeId && edge.toPort !== "*" && canonicalChainField(edge.toPort) === want);
};
var outgoingEdges = (graph, nodeId, port) => graph.edges.filter((edge) => edge.from === nodeId && (port == null || edge.fromPort === port));
var nodeById = (graph, id) => graph.nodes.find((node) => node.id === id);
var fieldsLikelyCompatible = (fromPort, toPort) => canonicalChainField(fromPort) === canonicalChainField(toPort);
var fieldIsCompatible = (field, source, target) => {
  const toPort = canonicalChainField(field);
  const fromPort = outputFeedingInput(source?.outputs ?? [], field);
  if (!fromPort)
    return false;
  return enumsOverlap(source?.inputEnums?.[fromPort] ?? source?.inputEnums?.[toPort], target?.inputEnums?.[toPort]);
};
var compatibleInputWires = (from, to, needed, sourceProfile, targetProfile) => {
  if (to.kind !== "endpoint" || from.kind !== "start" && from.kind !== "endpoint" || !needed.length)
    return [];
  const fields = from.kind === "start" ? needed : needed.filter((field) => fieldIsCompatible(field, sourceProfile, targetProfile));
  return fields.flatMap((field) => {
    const toPort = canonicalChainField(field);
    const fromPort = from.kind === "start" ? toPort : outputFeedingInput(sourceProfile?.outputs ?? [], field);
    if (!fromPort)
      return [];
    return [{ from: from.id, fromPort, to: to.id, toPort }];
  });
};
var endpointLinkWouldCycle = (graph, fromId, toId) => {
  if (fromId === toId)
    return true;
  const seen = /* @__PURE__ */ new Set();
  const stack = [toId];
  while (stack.length) {
    const current = stack.pop();
    if (!current || seen.has(current))
      continue;
    if (current === fromId)
      return true;
    seen.add(current);
    for (const edge of graph.edges) {
      if (edge.from !== current || edge.to === FLOW_START_ID || edge.to === FLOW_RESULT_ID || edge.to === FLOW_MERGE_ID) {
        continue;
      }
      stack.push(edge.to);
    }
  }
  return false;
};
var planEndpointLink = (graph, from, to, needed, sourceProfile, targetProfile) => {
  if (from.kind === "endpoint" && endpointLinkWouldCycle(graph, from.id, to.id)) {
    return { status: "cycle", wires: [], pending: needed };
  }
  const wires = compatibleInputWires(from, to, needed, sourceProfile, targetProfile);
  const covered = new Set(wires.map((wire) => canonicalChainField(wire.toPort)));
  const pending = needed.filter((field) => !covered.has(canonicalChainField(field)));
  if (from.kind === "endpoint" && pending.length)
    return { status: "none", wires: [], pending };
  if (!wires.length)
    return { status: "none", wires: [], pending };
  return { status: "full", wires, pending: [] };
};
var restoreUnfedInputs = (graph, nodeId, needed) => needed.reduce((next, field) => {
  const port = canonicalChainField(field);
  if (incomingEdgeForField(next, nodeId, port))
    return next;
  if ((next.fixed[nodeId]?.[port] ?? "").trim())
    return next;
  if (!nodeById(next, FLOW_START_ID))
    return next;
  return connectPorts(next, FLOW_START_ID, port, nodeId, port);
}, graph);
var pruneInvalidEndpointWires = (graph, profiles) => {
  const dropped = [];
  const edges = graph.edges.filter((edge) => {
    if (edge.from === FLOW_START_ID || edge.toPort === "*" || edge.fromPort === "*" || edge.to === FLOW_RESULT_ID || edge.to === FLOW_MERGE_ID) {
      return true;
    }
    const source = profiles[edge.from];
    const target = profiles[edge.to];
    if (!source || !target)
      return true;
    const toPort = canonicalChainField(edge.toPort);
    const fromPort = canonicalChainField(edge.fromPort);
    const mapped = fromPort === toPort || fromPort === "fechaExpedicion" && toPort === "date" || fromPort === "date" && toPort === "fechaExpedicion";
    if (!mapped)
      return true;
    const feed = outputFeedingInput(source.outputs, edge.toPort);
    if (feed && canonicalChainField(feed) === fromPort)
      return true;
    dropped.push({ from: edge.from, to: edge.to, field: edge.toPort });
    return false;
  });
  return { graph: __spreadProps(__spreadValues({}, graph), { edges }), dropped };
};
var nextEdgeId = () => `e-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
var addEndpointNode = (graph, feature, x, y) => {
  if (!feature._id || usedFeatureIds(graph).includes(feature._id))
    return graph;
  return ensureResultSinks(__spreadProps(__spreadValues({}, graph), {
    nodes: [...graph.nodes, { id: feature._id, kind: "endpoint", feature, x, y }]
  }));
};
var connectPorts = (graph, from, fromPort, to, toPort, fromIndex, fromPath) => {
  if (from === to)
    return graph;
  const index = Number.isInteger(fromIndex) && fromIndex >= 0 ? fromIndex : void 0;
  const path = typeof fromPath === "string" && fromPath && fromPath !== fromPort ? fromPath : void 0;
  const existing = graph.edges.find((edge) => edge.from === from && edge.fromPort === fromPort && edge.to === to && edge.toPort === toPort);
  if (existing && existing.fromIndex === index && existing.fromPath === path)
    return graph;
  const withoutTarget = graph.edges.filter((edge) => !(edge.to === to && edge.toPort === toPort));
  return __spreadProps(__spreadValues({}, graph), {
    edges: [
      ...withoutTarget,
      __spreadValues(__spreadValues({
        id: nextEdgeId(),
        from,
        fromPort,
        to,
        toPort
      }, index != null ? { fromIndex: index } : {}), path ? { fromPath: path } : {})
    ],
    fixed: __spreadProps(__spreadValues({}, graph.fixed), {
      [to]: Object.fromEntries(Object.entries(graph.fixed[to] ?? {}).filter(([field]) => field !== toPort))
    })
  });
};
var removeFlowNode = (graph, id) => {
  if (id === FLOW_START_ID || id === FLOW_RESULT_ID)
    return graph;
  const _a = graph.fixed, { [id]: _removed } = _a, fixed = __objRest(_a, [__restKey(id)]);
  return {
    nodes: graph.nodes.filter((node) => node.id !== id),
    edges: graph.edges.filter((edge) => edge.from !== id && edge.to !== id),
    fixed
  };
};
var removeFlowEdge = (graph, id) => __spreadProps(__spreadValues({}, graph), {
  edges: graph.edges.filter((edge) => edge.id !== id)
});
var moveFlowNode = (graph, id, x, y) => __spreadProps(__spreadValues({}, graph), {
  nodes: graph.nodes.map((node) => node.id === id ? __spreadProps(__spreadValues({}, node), { x, y }) : node)
});
var hiddenKey = (side) => side === "inputs" ? "hiddenInputs" : "hiddenOutputs";
var extraPortsFor = (graph, nodeId, side) => graph.ports?.[nodeId]?.[side] ?? [];
var hiddenPortsFor = (graph, nodeId, side) => graph.ports?.[nodeId]?.[hiddenKey(side)] ?? [];
var patchNodePorts = (graph, nodeId, patch) => __spreadProps(__spreadValues({}, graph), {
  ports: __spreadProps(__spreadValues({}, graph.ports ?? {}), {
    [nodeId]: __spreadValues(__spreadValues({}, graph.ports?.[nodeId] ?? {}), patch)
  })
});
var addExtraPort = (graph, nodeId, side, port) => {
  const current = extraPortsFor(graph, nodeId, side);
  const hidden = hiddenPortsFor(graph, nodeId, side).filter((item) => item !== port);
  return patchNodePorts(graph, nodeId, {
    [side]: current.includes(port) ? current : [...current, port],
    [hiddenKey(side)]: hidden
  });
};
var hidePort = (graph, nodeId, side, port) => {
  const extras = extraPortsFor(graph, nodeId, side).filter((item) => item !== port);
  const hidden = hiddenPortsFor(graph, nodeId, side);
  const next = patchNodePorts(graph, nodeId, {
    [side]: extras,
    [hiddenKey(side)]: hidden.includes(port) ? hidden : [...hidden, port]
  });
  if (side === "inputs") {
    const _a = next.fixed[nodeId] ?? {}, { [port]: _dropped } = _a, restFixed = __objRest(_a, [__restKey(port)]);
    return __spreadProps(__spreadValues({}, next), {
      edges: next.edges.filter((edge) => !(edge.to === nodeId && edge.toPort === port)),
      fixed: __spreadProps(__spreadValues({}, next.fixed), { [nodeId]: restFixed })
    });
  }
  return __spreadProps(__spreadValues({}, next), {
    edges: next.edges.filter((edge) => {
      if (edge.from !== nodeId || edge.fromPort !== port)
        return true;
      return port === "*" && edge.to === FLOW_RESULT_ID;
    })
  });
};
var setFixedValue = (graph, nodeId, port, value) => {
  const nextFixed = __spreadValues({}, graph.fixed[nodeId] ?? {});
  if (value.trim())
    nextFixed[port] = value.trim();
  else
    delete nextFixed[port];
  const edges = graph.edges.filter((edge) => !(edge.to === nodeId && edge.toPort === port));
  return __spreadProps(__spreadValues({}, graph), { edges, fixed: __spreadProps(__spreadValues({}, graph.fixed), { [nodeId]: nextFixed }) });
};
var queryModeFor = (graph, nodeId) => graph.ports?.[nodeId]?.queryMode;
var setQueryMode = (graph, nodeId, modeId) => patchNodePorts(graph, nodeId, { queryMode: modeId });
var nodeQueryInputs = (graph, node) => {
  const modes = node.feature ? queryModesForFeature(node.feature) : [];
  if (modes.length < 2)
    return null;
  const mode = modes.find((item) => item.id === queryModeFor(graph, node.id)) ?? modes[0];
  const hidden = new Set(hiddenPortsFor(graph, node.id, "inputs"));
  const fixed = graph.fixed[node.id] ?? {};
  const required = [];
  const optional = [];
  for (const field of mode.fields) {
    const name = canonicalChainField(field.field);
    if (hidden.has(name) || hidden.has(field.field))
      continue;
    const when = field.requiredWhen;
    if (!when?.values.length) {
      required.push(name);
      continue;
    }
    const whenName = canonicalChainField(when.field);
    const fixedValue = (fixed[whenName] ?? fixed[when.field] ?? "").trim().toUpperCase();
    if (fixedValue && when.values.some((value) => value.toUpperCase() === fixedValue))
      required.push(name);
    else
      optional.push(name);
  }
  return { required: [...new Set(required)], optional: [...new Set(optional)] };
};
var applyQueryMode = (graph, nodeId, modeId, modes) => {
  const mode = modes.find((item) => item.id === modeId);
  if (!mode)
    return graph;
  const keep = new Set(mode.fields.map((field) => canonicalChainField(field.field)));
  const drop = [
    ...new Set(modes.flatMap((item) => item.fields.map((field) => canonicalChainField(field.field))))
  ].filter((field) => !keep.has(field));
  let next = setQueryMode(graph, nodeId, modeId);
  for (const field of drop)
    next = hidePort(next, nodeId, "inputs", field);
  for (const field of keep)
    next = addExtraPort(next, nodeId, "inputs", field);
  return next;
};
var pushSeedField = (graph, node, field, seed, seen) => {
  const canonical = canonicalChainField(field);
  if (seen.has(canonical))
    return;
  const fixed = graph.fixed[node.id] ?? {};
  if ((fixed[field] ?? fixed[canonical] ?? "").trim())
    return;
  const edge = incomingEdgeForField(graph, node.id, field);
  if (edge && edge.from !== FLOW_START_ID)
    return;
  seen.add(canonical);
  seed.push(canonical);
};
var seedFieldsForNode = (graph, node, profile, optional) => {
  const plan = nodeQueryInputs(graph, node);
  if (plan)
    return optional ? plan.optional : plan.required;
  return optional ? [] : profile?.inputs ?? [];
};
var pushUniqueSeed = (field, seed, seen) => {
  const canonical = canonicalChainField(field);
  if (seen.has(canonical))
    return;
  seen.add(canonical);
  seed.push(canonical);
};
var flowSeedFields = (graph, profiles) => {
  const seed = [];
  const seen = /* @__PURE__ */ new Set();
  for (const node of endpointNodes(graph)) {
    for (const field of seedFieldsForNode(graph, node, profiles[node.id], false)) {
      pushSeedField(graph, node, field, seed, seen);
    }
  }
  for (const field of extraPortsFor(graph, FLOW_START_ID, "outputs"))
    pushUniqueSeed(field, seed, seen);
  return seed;
};
var flowOptionalSeedFields = (graph, profiles) => {
  const seed = [];
  const seen = /* @__PURE__ */ new Set();
  for (const node of endpointNodes(graph)) {
    for (const field of seedFieldsForNode(graph, node, profiles[node.id], true)) {
      pushSeedField(graph, node, field, seed, seen);
    }
  }
  return seed;
};
var startOutputPorts = (graph, profiles) => flowSeedFields(graph, profiles);
var ensureResultSinks = (graph) => {
  let next = __spreadProps(__spreadValues({}, graph), {
    nodes: graph.nodes.filter((node) => node.kind !== "merge" && node.id !== FLOW_MERGE_ID),
    edges: graph.edges.filter((edge) => edge.from !== FLOW_MERGE_ID && edge.to !== FLOW_MERGE_ID).map((edge) => edge)
  });
  if (!next.nodes.some((node) => node.id === FLOW_RESULT_ID && node.kind === "result")) {
    next = __spreadProps(__spreadValues({}, next), {
      nodes: [...next.nodes, { id: FLOW_RESULT_ID, kind: "result", x: 920, y: 200 }]
    });
  }
  for (const node of endpointNodes(next)) {
    if (outgoingEdges(next, node.id, "*").some((edge) => edge.to === FLOW_RESULT_ID))
      continue;
    next = connectPorts(next, node.id, "*", FLOW_RESULT_ID, node.id);
  }
  return next;
};
var flowNodeWidth = (node) => node.kind === "endpoint" ? FLOW_NODE_WIDTH : FLOW_COMPACT_WIDTH;
var flowNodeHeight = (node, rows) => {
  const extra = node.kind === "endpoint" ? FLOW_NODE_FOOTER : 16;
  return FLOW_HEADER_HEIGHT + Math.max(1, rows) * FLOW_PORT_HEIGHT + extra;
};
var layoutFlowGraph = (graph, rowsFor, sizeOf) => {
  const endpoints = endpointNodes(graph);
  const depth = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  const walk = (id, value) => {
    if (seen.has(id) && (depth.get(id) ?? 0) >= value)
      return;
    seen.add(id);
    depth.set(id, Math.max(depth.get(id) ?? 0, value));
    for (const edge of graph.edges) {
      if (edge.from !== id)
        continue;
      if (edge.to === FLOW_MERGE_ID || edge.to === FLOW_RESULT_ID)
        continue;
      walk(edge.to, value + 1);
    }
  };
  walk(FLOW_START_ID, 0);
  for (const node of endpoints) {
    if (!depth.has(node.id))
      depth.set(node.id, 1);
  }
  const maxDepth = Math.max(1, ...depth.values());
  const columns = /* @__PURE__ */ new Map();
  for (const node of endpoints) {
    const column = depth.get(node.id) ?? 1;
    columns.set(column, [...columns.get(column) ?? [], node]);
  }
  for (const [column, siblings] of columns) {
    columns.set(column, [...siblings].sort((a, b) => a.y - b.y || a.x - b.x || a.id.localeCompare(b.id)));
  }
  const rowsOf = (node) => {
    if (rowsFor)
      return Math.max(1, rowsFor(node));
    if (node.kind === "result") {
      return Math.max(1, graph.edges.filter((edge) => edge.to === FLOW_RESULT_ID).length);
    }
    if (node.kind === "start")
      return 3;
    return 4;
  };
  const measured = (node) => sizeOf?.(node) ?? { width: flowNodeWidth(node), height: flowNodeHeight(node, rowsOf(node)) };
  const heightOf = (node) => measured(node).height;
  const widthAt = (index) => {
    if (index === 0) {
      const start = graph.nodes.find((node) => node.kind === "start");
      return start ? measured(start).width : FLOW_COMPACT_WIDTH;
    }
    const siblings = columns.get(index) ?? [];
    if (!siblings.length)
      return FLOW_NODE_WIDTH;
    return Math.max(...siblings.map((node) => measured(node).width));
  };
  const columnX = (column) => {
    let x = 40;
    for (let index = 0; index < column; index += 1) {
      x += widthAt(index) + FLOW_COL_GAP;
    }
    return x;
  };
  const originY = 48;
  const placedById = /* @__PURE__ */ new Map();
  let contentTop = originY;
  let contentBottom = originY;
  for (let column = 1; column <= maxDepth; column += 1) {
    const siblings = columns.get(column) ?? [];
    let y = originY;
    const x = columnX(column);
    for (const node of siblings) {
      placedById.set(node.id, { x, y });
      const bottom = y + heightOf(node);
      contentTop = Math.min(contentTop, y);
      contentBottom = Math.max(contentBottom, bottom);
      y = bottom + FLOW_ROW_GAP;
    }
  }
  if (!endpoints.length)
    contentBottom = originY + 120;
  const mid = (contentTop + contentBottom) / 2;
  const placeBand = (node, column) => {
    if (!node)
      return;
    const h = heightOf(node);
    placedById.set(node.id, {
      x: columnX(column),
      y: Math.max(originY, Math.round(mid - h / 2))
    });
  };
  placeBand(graph.nodes.find((node) => node.kind === "start"), 0);
  placeBand(graph.nodes.find((node) => node.kind === "result"), maxDepth + 1);
  const placed = graph.nodes.filter((node) => node.kind !== "merge" && node.id !== FLOW_MERGE_ID).map((node) => {
    const spot = placedById.get(node.id);
    return spot ? __spreadProps(__spreadValues({}, node), { x: spot.x, y: spot.y }) : node;
  });
  return __spreadProps(__spreadValues({}, graph), { nodes: placed });
};
var graphFromLinearChain = (features, _profiles = {}) => {
  let graph = emptyFlowGraph();
  features.forEach((feature, index) => {
    graph = addEndpointNode(graph, feature, 80 + (index + 1) * 340, 160);
  });
  return layoutFlowGraph(graph);
};
var sameFlowFeatures = (graph, features) => {
  const current = usedFeatureIds(graph);
  const next = features.map((feature) => feature._id).filter(Boolean);
  return current.length === next.length && current.every((id, index) => id === next[index]);
};
var sameFlowFeatureSet = (graph, features) => {
  const current = new Set(usedFeatureIds(graph));
  const next = features.map((feature) => feature._id).filter(Boolean);
  return current.size === next.length && next.every((id) => current.has(id));
};
var layoutSnapshot = (graph) => ({
  nodes: graph.nodes.map((node) => ({
    id: node.id,
    kind: node.kind,
    x: node.x,
    y: node.y,
    featureId: node.feature?._id ?? null
  })),
  edges: graph.edges.map((edge) => __spreadValues(__spreadValues({
    from: edge.from,
    fromPort: edge.fromPort,
    to: edge.to,
    toPort: edge.toPort
  }, Number.isInteger(edge.fromIndex) ? { fromIndex: edge.fromIndex } : {}), edge.fromPath ? { fromPath: edge.fromPath } : {})),
  fixed: Object.fromEntries(Object.entries(graph.fixed ?? {}).filter(([, fields]) => Object.keys(fields).length)),
  ports: graph.ports ?? {}
});
var sameFlowLayout = (left, right) => JSON.stringify(layoutSnapshot(left)) === JSON.stringify(layoutSnapshot(right));
var isRecord = (value) => Boolean(value && typeof value === "object" && !Array.isArray(value));
var parseFlowGraph = (value) => {
  if (!isRecord(value) || !Array.isArray(value["nodes"]) || !Array.isArray(value["edges"]))
    return null;
  const nodes = [];
  for (const raw of value["nodes"]) {
    if (!isRecord(raw) || typeof raw["id"] !== "string" || typeof raw["kind"] !== "string")
      return null;
    if (raw["kind"] === "merge" || raw["id"] === FLOW_MERGE_ID)
      continue;
    if (raw["kind"] !== "start" && raw["kind"] !== "endpoint" && raw["kind"] !== "result") {
      return null;
    }
    const x = Number(raw["x"]);
    const y = Number(raw["y"]);
    if (!Number.isFinite(x) || !Number.isFinite(y))
      return null;
    const feature = raw["feature"];
    nodes.push(__spreadValues({
      id: raw["id"],
      kind: raw["kind"],
      x,
      y
    }, isRecord(feature) && typeof feature["_id"] === "string" ? { feature } : {}));
  }
  if (!nodes.some((node) => node.id === FLOW_START_ID && node.kind === "start"))
    return null;
  const edges = [];
  for (const raw of value["edges"]) {
    if (!isRecord(raw))
      return null;
    const id = typeof raw["id"] === "string" ? raw["id"] : nextEdgeId();
    let from = raw["from"];
    let fromPort = raw["fromPort"];
    let to = raw["to"];
    let toPort = raw["toPort"];
    if (typeof from !== "string" || typeof fromPort !== "string" || typeof to !== "string" || typeof toPort !== "string") {
      return null;
    }
    if (from === FLOW_MERGE_ID)
      continue;
    const dest = to === FLOW_MERGE_ID ? FLOW_RESULT_ID : to;
    const destPort = to === FLOW_MERGE_ID ? from : toPort;
    const fromIndex = Number(raw["fromIndex"]);
    const fromPath = typeof raw["fromPath"] === "string" && raw["fromPath"] && raw["fromPath"] !== fromPort ? raw["fromPath"] : void 0;
    edges.push(__spreadValues(__spreadValues({
      id,
      from,
      fromPort,
      to: dest,
      toPort: destPort
    }, Number.isInteger(fromIndex) && fromIndex >= 0 ? { fromIndex } : {}), fromPath ? { fromPath } : {}));
  }
  const fixed = {};
  if (isRecord(value["fixed"])) {
    for (const [nodeId, fields] of Object.entries(value["fixed"])) {
      if (!isRecord(fields))
        continue;
      const next = {};
      for (const [field, item] of Object.entries(fields)) {
        if (typeof item === "string")
          next[field] = item;
      }
      if (Object.keys(next).length)
        fixed[nodeId] = next;
    }
  }
  const ports = {};
  if (isRecord(value["ports"])) {
    for (const [nodeId, rawPorts] of Object.entries(value["ports"])) {
      if (!isRecord(rawPorts))
        continue;
      const readList = (key) => Array.isArray(rawPorts[key]) ? rawPorts[key].filter((item) => typeof item === "string") : [];
      const inputs = readList("inputs");
      const outputs = readList("outputs");
      const hiddenInputs = readList("hiddenInputs");
      const hiddenOutputs = readList("hiddenOutputs");
      const queryMode = typeof rawPorts["queryMode"] === "string" && rawPorts["queryMode"].trim() ? rawPorts["queryMode"].trim() : void 0;
      if (inputs.length || outputs.length || hiddenInputs.length || hiddenOutputs.length || queryMode) {
        ports[nodeId] = __spreadValues({
          inputs,
          outputs,
          hiddenInputs,
          hiddenOutputs
        }, queryMode ? { queryMode } : {});
      }
    }
  }
  return ensureResultSinks({ nodes, edges, fixed, ports });
};
var hydrateFlowGraph = (graph, features) => {
  const byId = new Map(features.filter((feature) => feature._id).map((feature) => [feature._id, feature]));
  return ensureResultSinks(__spreadProps(__spreadValues({}, graph), {
    nodes: graph.nodes.map((node) => {
      if (node.kind !== "endpoint" || !node.feature?._id)
        return node;
      const fresh = byId.get(node.feature._id);
      return fresh ? __spreadProps(__spreadValues({}, node), { feature: fresh }) : node;
    })
  }));
};
var chainStepFeedTemplatesFromGraph = (graph, features) => {
  const seqByFeatureId = new Map(features.map((feature, index) => [feature._id, index + 1]));
  const indexById = new Map(features.map((feature, index) => [feature._id, index]));
  const templates = features.map(() => ({}));
  for (const edge of graph.edges) {
    if (edge.from === FLOW_START_ID || edge.from === FLOW_MERGE_ID)
      continue;
    if (edge.to === FLOW_MERGE_ID || edge.to === FLOW_RESULT_ID)
      continue;
    if (edge.toPort === "*" || edge.fromPort === "*")
      continue;
    const fromId = nodeById(graph, edge.from)?.feature?._id ?? edge.from;
    const toId = nodeById(graph, edge.to)?.feature?._id ?? edge.to;
    const fromSeq = seqByFeatureId.get(fromId);
    const toIndex = indexById.get(toId);
    if (!fromSeq || toIndex == null)
      continue;
    const item = Number.isInteger(edge.fromIndex) ? `.${edge.fromIndex}` : "";
    const path = edge.fromPath || edge.fromPort;
    templates[toIndex][edge.toPort] = `{{results.${fromSeq}.${path}${item}}}`;
  }
  return templates;
};
var portCenter = (node, side, index, offsetRows = 0) => {
  const width = flowNodeWidth(node);
  const y = node.y + FLOW_HEADER_HEIGHT + (offsetRows + index) * FLOW_PORT_HEIGHT + FLOW_PORT_HEIGHT / 2;
  const x = side === "in" ? node.x : node.x + width;
  return { x, y };
};
var cubicWire = (from, to) => {
  const dx = Math.max(48, Math.abs(to.x - from.x) / 2);
  return `M ${from.x} ${from.y} C ${from.x + dx} ${from.y}, ${to.x - dx} ${to.y}, ${to.x} ${to.y}`;
};
var FLOW_WIRE_COLORS = [
  "#0284c7",
  "#7c3aed",
  "#e11d48",
  "#d97706",
  "#059669",
  "#c026d3",
  "#0d9488",
  "#ea580c",
  "#4f46e5",
  "#65a30d",
  "#db2777",
  "#0891b2"
];
var wireColorForIndex = (index) => FLOW_WIRE_COLORS[(index % FLOW_WIRE_COLORS.length + FLOW_WIRE_COLORS.length) % FLOW_WIRE_COLORS.length];

// src/app/modules/smart-batch/batch-required-fields.util.ts
var BATCH_INPUT_META_SKIPPED_STEPS_KEY = "__batchSkippedSteps";
var CHAIN_TEMPLATE = /^\{\{\s*[^}]+\s*\}\}$/;
var normalizeEnumToken = (value) => String(value).trim().toLowerCase();
var featureIdOf = (step) => {
  const feature = step.appFeature;
  return typeof feature === "object" ? feature?._id || "" : String(feature || "");
};
var queryModeForBatchStep = (step, config) => {
  const direct = typeof step.queryMode === "string" ? step.queryMode.trim() : "";
  if (direct)
    return direct;
  const featureId = featureIdOf(step);
  const graph = parseFlowGraph(config?.visitaFlow);
  const stored = graph?.ports?.[featureId]?.queryMode?.trim();
  if (stored)
    return stored;
  const feature = typeof step.appFeature === "object" ? step.appFeature : void 0;
  if (!feature || !graph?.nodes.some((node) => node.id === featureId || node.feature?._id === featureId)) {
    return "";
  }
  const modes = queryModesForFeature(feature);
  return modes.length > 1 ? modes[0].id : "";
};
var isPinnedDefaultValue = (value) => {
  if (value === null || value === void 0)
    return false;
  if (typeof value === "string")
    return value.trim().length > 0;
  return true;
};
var suppliedByChain = (step, config) => {
  const supplied = /* @__PURE__ */ new Set();
  const defaults = step.parameterDefaults && typeof step.parameterDefaults === "object" ? step.parameterDefaults : {};
  for (const [key, value] of Object.entries(defaults)) {
    if (typeof value === "string" && CHAIN_TEMPLATE.test(value.trim())) {
      supplied.add(canonicalChainField(key));
    } else if (isPinnedDefaultValue(value)) {
      supplied.add(canonicalChainField(key));
    }
  }
  const graph = parseFlowGraph(config?.visitaFlow);
  const featureId = featureIdOf(step);
  if (!graph || !featureId)
    return supplied;
  const nodeId = graph.nodes.find((node) => node.id === featureId || node.feature?._id === featureId)?.id ?? featureId;
  for (const edge of graph.edges) {
    if (edge.to !== nodeId || edge.toPort === "*" || edge.from === FLOW_START_ID)
      continue;
    supplied.add(canonicalChainField(edge.toPort));
  }
  return supplied;
};
var modeSuppliedByChain = (dependencies, supplied) => {
  const groups = /* @__PURE__ */ new Set();
  for (const dependency of dependencies) {
    const group = (dependency.dependencyGroup ?? "").trim();
    if (group && supplied.has(canonicalChainField(dependency.field)))
      groups.add(group);
  }
  return groups.size === 1 ? [...groups][0] : "";
};
var dependenciesAskedOfTheUser = (step, config) => {
  const dependencies = getStepDependencies(step);
  const supplied = suppliedByChain(step, config);
  const mode = queryModeForBatchStep(step, config) || modeSuppliedByChain(dependencies, supplied);
  return dependencies.filter((dependency) => {
    const group = (dependency.dependencyGroup ?? "").trim();
    if (mode && group && group !== mode)
      return false;
    return !supplied.has(canonicalChainField(dependency.field));
  }).map((dependency) => __spreadProps(__spreadValues({}, dependency), {
    required: mode && !dependency.requiredWhen?.field ? true : Boolean(dependency.required)
  }));
};
var usesFlowInputPlan = (config) => {
  if (!config)
    return false;
  if (getEnabledSteps(config).some((step) => Boolean(queryModeForBatchStep(step, config)) || Object.values(step.parameterDefaults && typeof step.parameterDefaults === "object" ? step.parameterDefaults : {}).some((value) => isPinnedDefaultValue(value)))) {
    return true;
  }
  const graph = parseFlowGraph(config.visitaFlow);
  return Boolean(graph?.nodes.some((node) => node.kind === "endpoint"));
};
var prepareStepsForRun = (steps, config) => {
  const enabled = [...steps].filter((step) => step.enabled !== false);
  const sequenceByFeature = new Map(enabled.map((step) => [featureIdOf(step), step.sequence]));
  const graph = parseFlowGraph(config?.visitaFlow);
  return steps.map((step) => {
    const mode = queryModeForBatchStep(step, config);
    const chained = {};
    const featureId = featureIdOf(step);
    if (graph && featureId) {
      const nodeId = graph.nodes.find((node) => node.id === featureId || node.feature?._id === featureId)?.id ?? featureId;
      for (const edge of graph.edges) {
        if (edge.to !== nodeId || edge.toPort === "*" || edge.fromPort === "*" || edge.from === FLOW_START_ID) {
          continue;
        }
        const fromNode = graph.nodes.find((node) => node.id === edge.from);
        const fromFeature = fromNode?.feature?._id || edge.from;
        const fromSequence = sequenceByFeature.get(fromFeature);
        if (!fromSequence)
          continue;
        const path = edge.fromPath || edge.fromPort;
        const item = Number.isInteger(edge.fromIndex) && edge.fromIndex >= 0 ? `.${edge.fromIndex}` : "";
        chained[edge.toPort] = `{{results.${fromSequence}.${path}${item}}}`;
      }
    }
    return __spreadProps(__spreadValues(__spreadValues({}, step), mode ? { queryMode: mode } : {}), {
      parameterDefaults: __spreadValues(__spreadValues({}, step.parameterDefaults ?? {}), chained)
    });
  });
};
var mergeEnumValues = (prev, next) => {
  const combined = [...prev ?? [], ...next ?? []];
  if (combined.length === 0)
    return void 0;
  const seen = /* @__PURE__ */ new Set();
  const merged = [];
  for (const value of combined) {
    const token = normalizeEnumToken(value);
    if (!token || seen.has(token))
      continue;
    seen.add(token);
    merged.push(String(value).trim());
  }
  return merged.sort((a, b) => a.localeCompare(b));
};
var getStepFeature = (step) => step.appFeature;
var getStepDependencies = (step) => {
  const dependencies = getStepFeature(step)?.dependencies ?? [];
  return dependencies.filter((dep) => dep?.field && typeof dep.field === "string" && isClientVisibleBatchDependencyField(dep.field)).map((dep) => ({
    field: String(dep.field),
    required: Boolean(dep.required),
    enum: dep.enum ?? void 0,
    type: dep.type ?? void 0,
    description: dep.description ?? void 0,
    dependencyGroup: dep.dependencyGroup,
    requiredWhen: dep.requiredWhen,
    dateFormat: dep.dateFormat ?? void 0
  }));
};
var getEnabledSteps = (config) => [...config?.steps ?? []].filter((step) => step.enabled !== false).sort((a, b) => a.sequence - b.sequence);
var getEnumValuesForStepField = (step, fieldName) => {
  const dep = getStepDependencies(step).find((d) => d.field === fieldName);
  const enums = dep?.enum;
  return enums?.length ? enums : void 0;
};
var getUnionEnumValuesForField = (config, fieldName) => {
  let union;
  for (const step of getEnabledSteps(config)) {
    union = mergeEnumValues(union, getEnumValuesForStepField(step, fieldName));
  }
  return union;
};
var extractRequiredFieldsFromConfig = (config) => {
  if (!config?.steps?.length)
    return [];
  const fieldsMap = /* @__PURE__ */ new Map();
  const planned = usesFlowInputPlan(config);
  getEnabledSteps(config).forEach((step) => {
    const feature = getStepFeature(step);
    const dependencies = planned ? dependenciesAskedOfTheUser(step, config) : getStepDependencies(step);
    dependencies.forEach((dep) => {
      const prev = fieldsMap.get(dep.field);
      const stepEnum = dep.enum?.length ? dep.enum : void 0;
      const enumValuesByStep = [...prev?.enumValuesByStep ?? []];
      if (stepEnum) {
        enumValuesByStep.push({
          stepSequence: step.sequence,
          stepName: feature?.name || "Unknown Step",
          stepCode: feature?.code,
          values: stepEnum
        });
      }
      fieldsMap.set(dep.field, {
        field: dep.field,
        required: Boolean(dep.required) || Boolean(prev?.required),
        enumValues: mergeEnumValues(prev?.enumValues, stepEnum),
        enumValuesByStep,
        type: dep.type || prev?.type || "string",
        description: dep.description || prev?.description
      });
    });
  });
  return Array.from(fieldsMap.values()).sort((a, b) => {
    if (a.required !== b.required)
      return a.required ? -1 : 1;
    return a.field.localeCompare(b.field);
  });
};
var getStepIncompatibilityReason = (step, inputData, config) => {
  const input = inputData ?? {};
  const dependencies = config && usesFlowInputPlan(config) ? dependenciesAskedOfTheUser(step, config) : getStepDependencies(step);
  for (const dep of dependencies) {
    const enums = dep.enum;
    if (!enums?.length)
      continue;
    const raw = input[dep.field];
    if (raw == null || String(raw).trim() === "")
      continue;
    const normalizedValue = normalizeEnumToken(raw);
    const validValues = enums.map((v) => String(v).trim());
    const validTokens = validValues.map((v) => normalizeEnumToken(v));
    if (!validTokens.includes(normalizedValue)) {
      return {
        field: dep.field,
        value: String(raw).trim(),
        allowedValues: validValues
      };
    }
  }
  return null;
};
var getStepCompatibilityViews = (config, inputData) => getEnabledSteps(config).map((step) => {
  const feature = getStepFeature(step);
  const skipReason = getStepIncompatibilityReason(step, inputData, config) ?? void 0;
  return {
    sequence: step.sequence,
    stepName: feature?.name || "Unknown Step",
    stepCode: feature?.code,
    compatible: !skipReason,
    skipReason
  };
});
var getBatchSkippedStepsFromInput = (inputData) => {
  const raw = inputData?.[BATCH_INPUT_META_SKIPPED_STEPS_KEY];
  if (!Array.isArray(raw))
    return [];
  return raw.filter((item) => item && typeof item === "object");
};
var RESULT_REF_RE = /(?:results|steps)\.(\d+)/g;
var stripInlineMarkdown = (text) => {
  if (!text)
    return "";
  return String(text).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/__([^_]+)__/g, "$1").replace(/\s+/g, " ").trim();
};
var autoFilledFieldsForStep = (step, config) => {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const defaults = step.parameterDefaults && typeof step.parameterDefaults === "object" ? step.parameterDefaults : {};
  for (const [key, value] of Object.entries(defaults)) {
    if (!key)
      continue;
    const canonical = canonicalChainField(key);
    if (typeof value === "string" && CHAIN_TEMPLATE.test(value.trim())) {
      const fromSteps = [...new Set([...value.matchAll(RESULT_REF_RE)].map((m) => Number(m[1])).filter(Number.isFinite))];
      seen.add(canonical);
      out.push({ field: key, source: "chain", fromSteps });
    } else if (isPinnedDefaultValue(value)) {
      seen.add(canonical);
      out.push({ field: key, source: "default", defaultValue: String(value).trim() });
    }
  }
  const graph = parseFlowGraph(config?.visitaFlow);
  const featureId = featureIdOf(step);
  if (graph && featureId) {
    const enabled = getEnabledSteps(config);
    const seqByFeature = new Map(enabled.map((s) => [featureIdOf(s), s.sequence]));
    const nodeId = graph.nodes.find((node) => node.id === featureId || node.feature?._id === featureId)?.id ?? featureId;
    for (const edge of graph.edges) {
      if (edge.to !== nodeId || edge.toPort === "*" || edge.from === FLOW_START_ID)
        continue;
      const canonical = canonicalChainField(edge.toPort);
      if (seen.has(canonical))
        continue;
      const fromNode = graph.nodes.find((node) => node.id === edge.from);
      const fromSeq = seqByFeature.get(fromNode?.feature?._id || edge.from);
      seen.add(canonical);
      out.push({
        field: edge.toPort,
        source: "chain",
        fromSteps: fromSeq ? [fromSeq] : []
      });
    }
  }
  return out;
};
var getPresetStepCount = (template) => {
  if (template.presetSteps?.length)
    return template.presetSteps.length;
  return template.sections?.length ?? 0;
};

export {
  ENDPOINT_IO_CATALOG,
  FEATURE_GROUP_ICONS,
  featureGroupIcon,
  featureGroup,
  isSmartBatchCatalogFeature,
  requiredVisibleFields,
  canonicalParamFilterId,
  declaredVisibleFields,
  featureParamChips,
  requiredParamChipClass,
  paramEnumChipClass,
  humanizeParamField,
  paramFieldLabelKey,
  collectRequiredParamFields,
  matchesRequiredParamFilters,
  matchesParamHighlight,
  paramHighlightChipClass,
  paramHighlightCardClass,
  paramHighlightBadgeClass,
  paramHighlightSwatchClass,
  canonicalChainField,
  chainProfileForFeature,
  outputFeedingInput,
  seedParamFieldsForFeatures,
  chainStepFeedTemplates,
  collectCanonicalScalarValues,
  queryModesForFeature,
  allowedQueryFields,
  FLOW_START_ID,
  FLOW_RESULT_ID,
  emptyFlowGraph,
  endpointNodes,
  flattenFlowGraph,
  usedFeatureIds,
  incomingEdge,
  incomingEdgeForField,
  outgoingEdges,
  nodeById,
  fieldsLikelyCompatible,
  planEndpointLink,
  restoreUnfedInputs,
  pruneInvalidEndpointWires,
  addEndpointNode,
  connectPorts,
  removeFlowNode,
  removeFlowEdge,
  moveFlowNode,
  extraPortsFor,
  hiddenPortsFor,
  addExtraPort,
  hidePort,
  setFixedValue,
  queryModeFor,
  nodeQueryInputs,
  applyQueryMode,
  flowSeedFields,
  flowOptionalSeedFields,
  startOutputPorts,
  ensureResultSinks,
  flowNodeWidth,
  layoutFlowGraph,
  graphFromLinearChain,
  sameFlowFeatures,
  sameFlowFeatureSet,
  sameFlowLayout,
  parseFlowGraph,
  hydrateFlowGraph,
  chainStepFeedTemplatesFromGraph,
  portCenter,
  cubicWire,
  wireColorForIndex,
  dependenciesAskedOfTheUser,
  prepareStepsForRun,
  mergeEnumValues,
  getUnionEnumValuesForField,
  extractRequiredFieldsFromConfig,
  getStepCompatibilityViews,
  getBatchSkippedStepsFromInput,
  stripInlineMarkdown,
  autoFilledFieldsForStep,
  getPresetStepCount
};
//# sourceMappingURL=chunk-YMHSGNKW.js.map
