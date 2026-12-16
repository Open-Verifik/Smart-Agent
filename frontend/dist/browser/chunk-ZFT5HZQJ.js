// src/app/modules/onboarding-wizard/onboarding-wizard.catalog.ts
var ONBOARDING_STORAGE_KEYS = {
  pinnedCountries: "postman.pinnedCountries",
  pinnedEndpoints: "postman.pinnedEndpoints",
  profileCache: "verifik.onboardingProfile",
  guestDraft: "verifik_guest_onboarding_draft"
};
var ONBOARDING_VOLUME_PRESETS = [250, 1500, 5e3, 15e3];
var ONBOARDING_GOALS = [
  {
    id: "smart_check_api",
    icon: "bolt",
    title: "Validate data via SmartCheck APIs",
    desc: "National IDs, criminal records, AML & 240+ official registries"
  },
  {
    id: "full_kyc",
    icon: "shield",
    title: "Run Full KYC Onboarding (SmartEnroll)",
    badge: "Most Popular",
    desc: "Scan Agent OCR, AI Document Liveness & zero-storage HumanID"
  },
  {
    id: "full_kyb",
    icon: "building",
    title: "Verify Businesses (Full KYB)",
    desc: "Company registries, tax IDs & legal representative checks"
  },
  {
    id: "vehicle_api",
    icon: "car",
    title: "Validate Vehicles via API or Fleet",
    desc: "Automate plate, VIN, RUNT, SIMIT & ownership checks"
  },
  {
    id: "vehicle_report_b2c",
    icon: "report",
    title: "Run a single Vehicle Report right now",
    badge: "No Coding",
    desc: "Personal car check: fines, accidents & history \u2014 instant PDF"
  },
  {
    id: "smart_access_auth",
    icon: "key",
    title: "Add Passwordless Login (SmartAccess)",
    desc: "Passkeys, Magic Links, OTPs & HumanID biometric login"
  }
];
var ONBOARDING_STAGES = [
  {
    id: "exploring_sandbox",
    badge: "$0.00 Sandbox",
    title: "Just experimenting & testing first",
    desc: "Try every endpoint in Free Sandbox Mode before spending credits"
  },
  {
    id: "integrating_now",
    title: "Building my integration right now",
    desc: "Give me API keys, interactive playground & SDK code snippets"
  },
  {
    id: "production_ready",
    title: "Ready to launch production traffic",
    desc: "Looking for clear credit discounts & Auto-Recharge safety"
  },
  {
    id: "enterprise_scale",
    title: "Migrating high-volume / enterprise traffic",
    desc: "10,000+ monthly checks with volume floors & dedicated support"
  }
];
var ONBOARDING_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "citizens", label: "Citizens" },
  { id: "vehicles", label: "Vehicles" },
  { id: "companies", label: "Companies" },
  { id: "background", label: "Background & Legal" },
  { id: "biometrics", label: "Biometrics & OCR" }
];
var ONBOARDING_COUNTRIES = [
  {
    "id": "Colombia",
    "iso": "CO",
    "label": "Colombia",
    "count": 91
  },
  {
    "id": "Mexico",
    "iso": "MX",
    "label": "Mexico",
    "count": 11
  },
  {
    "id": "Peru",
    "iso": "PE",
    "label": "Peru",
    "count": 13
  },
  {
    "id": "Chile",
    "iso": "CL",
    "label": "Chile",
    "count": 15
  },
  {
    "id": "Brazil",
    "iso": "BR",
    "label": "Brazil",
    "count": 8
  },
  {
    "id": "Argentina",
    "iso": "AR",
    "label": "Argentina",
    "count": 12
  },
  {
    "id": "United States",
    "iso": "US",
    "label": "United States",
    "count": 9
  },
  {
    "id": "Spain",
    "iso": "ES",
    "label": "Spain",
    "count": 6
  },
  {
    "id": "Global",
    "iso": "GL",
    "label": "Global / Multi",
    "count": 166
  },
  {
    "id": "Bolivia",
    "iso": "BO",
    "label": "Bolivia",
    "count": 6
  },
  {
    "id": "Costa Rica",
    "iso": "CR",
    "label": "Costa Rica",
    "count": 6
  },
  {
    "id": "Ecuador",
    "iso": "EC",
    "label": "Ecuador",
    "count": 6
  },
  {
    "id": "Panama",
    "iso": "PA",
    "label": "Panama",
    "count": 6
  },
  {
    "id": "Canada",
    "iso": "CA",
    "label": "Canada",
    "count": 4
  },
  {
    "id": "Paraguay",
    "iso": "PY",
    "label": "Paraguay",
    "count": 4
  },
  {
    "id": "Venezuela",
    "iso": "VE",
    "label": "Venezuela",
    "count": 4
  },
  {
    "id": "Estonia",
    "iso": "EE",
    "label": "Estonia",
    "count": 3
  },
  {
    "id": "France",
    "iso": "FR",
    "label": "France",
    "count": 3
  },
  {
    "id": "Guatemala",
    "iso": "GT",
    "label": "Guatemala",
    "count": 3
  },
  {
    "id": "Honduras",
    "iso": "HN",
    "label": "Honduras",
    "count": 3
  },
  {
    "id": "Norway",
    "iso": "NO",
    "label": "Norway",
    "count": 3
  },
  {
    "id": "Poland",
    "iso": "PL",
    "label": "Poland",
    "count": 3
  },
  {
    "id": "Uruguay",
    "iso": "UY",
    "label": "Uruguay",
    "count": 3
  },
  {
    "id": "Australia",
    "iso": "AU",
    "label": "Australia",
    "count": 2
  },
  {
    "id": "Belgium",
    "iso": "BE",
    "label": "Belgium",
    "count": 2
  },
  {
    "id": "Czechia",
    "iso": "CZ",
    "label": "Czechia",
    "count": 2
  },
  {
    "id": "Denmark",
    "iso": "DK",
    "label": "Denmark",
    "count": 2
  },
  {
    "id": "Dominican Republic",
    "iso": "DO",
    "label": "Dominican Republic",
    "count": 2
  },
  {
    "id": "El Salvador",
    "iso": "SV",
    "label": "El Salvador",
    "count": 2
  },
  {
    "id": "Finland",
    "iso": "FI",
    "label": "Finland",
    "count": 2
  },
  {
    "id": "India",
    "iso": "IN",
    "label": "India",
    "count": 2
  },
  {
    "id": "Latvia",
    "iso": "LV",
    "label": "Latvia",
    "count": 2
  },
  {
    "id": "Romania",
    "iso": "RO",
    "label": "Romania",
    "count": 2
  },
  {
    "id": "Slovakia",
    "iso": "SK",
    "label": "Slovakia",
    "count": 2
  },
  {
    "id": "European Union",
    "iso": "EU",
    "label": "European Union",
    "count": 1
  },
  {
    "id": "Germany",
    "iso": "DE",
    "label": "Germany",
    "count": 1
  },
  {
    "id": "Israel",
    "iso": "IL",
    "label": "Israel",
    "count": 1
  },
  {
    "id": "Japan",
    "iso": "JP",
    "label": "Japan",
    "count": 1
  },
  {
    "id": "Netherlands",
    "iso": "NL",
    "label": "Netherlands",
    "count": 1
  },
  {
    "id": "New Zealand",
    "iso": "NZ",
    "label": "New Zealand",
    "count": 1
  },
  {
    "id": "Nicaragua",
    "iso": "NI",
    "label": "Nicaragua",
    "count": 1
  },
  {
    "id": "Portugal",
    "iso": "PT",
    "label": "Portugal",
    "count": 1
  },
  {
    "id": "Puerto Rico",
    "iso": "PR",
    "label": "Puerto Rico",
    "count": 1
  },
  {
    "id": "Singapore",
    "iso": "SG",
    "label": "Singapore",
    "count": 1
  },
  {
    "id": "Sweden",
    "iso": "SE",
    "label": "Sweden",
    "count": 1
  },
  {
    "id": "Switzerland",
    "iso": "CH",
    "label": "Switzerland",
    "count": 1
  },
  {
    "id": "Taiwan",
    "iso": "TW",
    "label": "Taiwan",
    "count": 1
  },
  {
    "id": "Trinidad and Tobago",
    "iso": "TT",
    "label": "Trinidad and Tobago",
    "count": 1
  },
  {
    "id": "United Kingdom",
    "iso": "GB",
    "label": "United Kingdom",
    "count": 1
  }
];
var ONBOARDING_ENDPOINT_CATALOG = [
  {
    "id": "co__v2_co_cedula",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia ID Verification API (c\xE9dula / Registradur\xEDa)",
    "path": "GET /v2/co/cedula",
    "docsUrl": "https://docs.verifik.co/identity/colombia/",
    "popularityRank": 1,
    "isPopular": true
  },
  {
    "id": "pe__v3_pe_cedula",
    "country": "Peru",
    "iso": "PE",
    "cat": "citizens",
    "name": "Peruvian Citizen v3",
    "path": "GET /v3/pe/cedula",
    "docsUrl": "https://docs.verifik.co/identity/peru/",
    "popularityRank": 2,
    "isPopular": true
  },
  {
    "id": "pe__v3_pe_cedula_extra",
    "country": "Peru",
    "iso": "PE",
    "cat": "citizens",
    "name": "\u{1F1F5}\u{1F1EA} Peru - Full ID",
    "path": "GET /v3/pe/cedula/extra",
    "docsUrl": "https://docs.verifik.co/identity/peru-full-id/",
    "popularityRank": 3,
    "isPopular": true
  },
  {
    "id": "co__v2_co_simit_consultar",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIMIT - General query by identification document",
    "path": "GET /v2/co/simit/consultar",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/simit-general-query-by-document/",
    "popularityRank": 4,
    "isPopular": true
  },
  {
    "id": "co__v2_co_afiliaciones",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 Health & social security affiliations",
    "path": "GET /v2/co/afiliaciones",
    "docsUrl": "https://docs.verifik.co/legal/verify-colombian-affiliations/",
    "popularityRank": 5,
    "isPopular": true
  },
  {
    "id": "co__v2_co_runt_vehicle_by_vin",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Vehicle Records by VIN",
    "path": "GET /v2/co/runt/vehicle-by-vin",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-vehicle-by-vin/",
    "popularityRank": 6,
    "isPopular": true
  },
  {
    "id": "ve__v2_ve_cedula",
    "country": "Venezuela",
    "iso": "VE",
    "cat": "citizens",
    "name": "Venezuelan Citizen (CCVE)",
    "path": "GET /v2/ve/cedula",
    "docsUrl": "https://docs.verifik.co/identity/venezuela/",
    "popularityRank": 7,
    "isPopular": true
  },
  {
    "id": "co__v2_co_runt_conductor",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "RUNT - Driver's License (Premium)",
    "path": "GET /v2/co/runt/conductor",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-drivers-license/",
    "popularityRank": 8,
    "isPopular": true
  },
  {
    "id": "co__v3_co_rues_complete",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia - RUES Complete Business Validation (v3)",
    "path": "GET /v3/co/rues-complete",
    "docsUrl": "https://docs.verifik.co/business-validation/rues-complete-v3/",
    "popularityRank": 9,
    "isPopular": true
  },
  {
    "id": "co__v2_co_registraduria_votacion",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Retrieve Voting Information for Colombian Citizens",
    "path": "GET /v2/co/registraduria/votacion",
    "docsUrl": "https://docs.verifik.co/legal/voting/",
    "popularityRank": 10,
    "isPopular": true
  },
  {
    "id": "co__v2_co_runt_vehicle_by_plate",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Vehicle Records by Plate",
    "path": "GET /v2/co/runt/vehicle-by-plate",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-vehicle-by-plate/",
    "popularityRank": 11
  },
  {
    "id": "co__v2_co_procuraduria_antecedentes",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - Disciplinary Records in Colombia (attorney's office)",
    "path": "GET /v2/co/procuraduria/antecedentes",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-disciplinary-records-attorneys-office/",
    "popularityRank": 12,
    "isPopular": true
  },
  {
    "id": "co__v2_co_company_dian",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia DIAN Verification",
    "path": "GET /v2/co/company/dian",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-dian-verification/",
    "popularityRank": 13,
    "isPopular": true
  },
  {
    "id": "co__v2_co_cedula_rethus",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 RETHUS (health professionals registry)",
    "path": "GET /v2/co/cedula/rethus",
    "docsUrl": "https://docs.verifik.co/legal/colombia-rethus/",
    "popularityRank": 14
  },
  {
    "id": "co__v2_co_foreigner_id_ppt",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 PPT (Temporary Protection Permit)",
    "path": "GET /v2/co/foreigner-id/ppt",
    "docsUrl": "https://docs.verifik.co/identity/colombia-ppt/",
    "popularityRank": 15,
    "isPopular": true
  },
  {
    "id": "co__v2_co_runt_vehiculo",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SOAT and RTM Validation in RUNT",
    "path": "GET /v2/co/runt/vehiculo",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-vehicle-soat-rtm/",
    "popularityRank": 16
  },
  {
    "id": "co__v2_co_cedula_extra",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 National ID with extra data (CC)",
    "path": "GET /v2/co/cedula/extra",
    "docsUrl": "https://docs.verifik.co/identity/colombia-full-id/",
    "popularityRank": 17,
    "isPopular": true
  },
  {
    "id": "co__v2_co_rama_procesos",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 Judicial processes",
    "path": "GET /v2/co/rama/procesos",
    "docsUrl": "https://docs.verifik.co/legal/colombian-legal-processes/",
    "popularityRank": 18
  },
  {
    "id": "co__v2_co_simit_consultar_placa",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIMIT - General query by plate number",
    "path": "GET /v2/co/simit/consultar/placa",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/simit-general-query-by-plate/",
    "popularityRank": 19
  },
  {
    "id": "co__v2_co_cedula_premium",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 National ID premium lookup (CC)",
    "path": "GET /v2/co/cedula/premium",
    "docsUrl": "https://docs.verifik.co/identity-validation/colombia/colombian-cedula-premium/",
    "popularityRank": 20
  },
  {
    "id": "co__v2_co_fasecolda_values_by_plate",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Vehicle Values by Plate",
    "path": "GET /v2/co/fasecolda/values-by-plate",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia-fasecolda-values-by-plate/",
    "popularityRank": 21
  },
  {
    "id": "ec__v2_ec_cedula",
    "country": "Ecuador",
    "iso": "EC",
    "cat": "citizens",
    "name": "Ecuadorian Citizen",
    "path": "GET /v2/ec/cedula",
    "docsUrl": "https://docs.verifik.co/identity/ecuador/",
    "popularityRank": 22,
    "isPopular": true
  },
  {
    "id": "co__v2_co_cedula_vigencia",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 National ID status (CC)",
    "path": "GET /v2/co/cedula/vigencia",
    "docsUrl": "https://docs.verifik.co/identity/colombia-cedula-vigencia/",
    "popularityRank": 23
  },
  {
    "id": "cl__v2_cl_cedula",
    "country": "Chile",
    "iso": "CL",
    "cat": "citizens",
    "name": "Chilean Citizen",
    "path": "GET /v2/cl/cedula",
    "docsUrl": "https://docs.verifik.co/identity/chile/",
    "popularityRank": 24,
    "isPopular": true
  },
  {
    "id": "co__v3_co_rues",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 RUES business lookup (v3)",
    "path": "GET /v3/co/rues",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-rues-v3/",
    "popularityRank": 25,
    "isPopular": true
  },
  {
    "id": "co__v3_co_runt_conductor",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "RUNT - Driver's License (Basic)",
    "path": "GET /v3/co/runt/conductor",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-drivers-license-basic/",
    "popularityRank": 26
  },
  {
    "id": "sv__v2_sv_dui",
    "country": "El Salvador",
    "iso": "SV",
    "cat": "citizens",
    "name": "Salvadoran Citizen",
    "path": "GET /v2/sv/dui",
    "docsUrl": "https://docs.verifik.co/identity/el-salvador/",
    "popularityRank": 27,
    "isPopular": true
  },
  {
    "id": "co__v2_co_contraloria_certificado",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - Contralor\xEDa Certificate",
    "path": "GET /v2/co/contraloria/certificado",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-comptroller-certificate/",
    "popularityRank": 28
  },
  {
    "id": "py__v2_py_cic",
    "country": "Paraguay",
    "iso": "PY",
    "cat": "citizens",
    "name": "Paraguayan Citizen",
    "path": "GET /v2/py/cic",
    "docsUrl": "https://docs.verifik.co/identity/paraguay/",
    "popularityRank": 29,
    "isPopular": true
  },
  {
    "id": "co__v2_co_deudoresmorosos",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 Delinquent debtors (BDME)",
    "path": "GET /v2/co/deudoresmorosos",
    "docsUrl": "https://docs.verifik.co/finance/delinquent-debtors/",
    "popularityRank": 30
  },
  {
    "id": "ar__v2_ar_dnrec_antecedentes",
    "country": "Argentina",
    "iso": "AR",
    "cat": "background",
    "name": "Argentina - Criminal Record Certificate",
    "path": "GET /v2/ar/dnrec/antecedentes",
    "docsUrl": "https://docs.verifik.co/background-check/argentina-certificate-verify/",
    "popularityRank": 31,
    "isPopular": true
  },
  {
    "id": "gl__v2_look_ups_phone",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "Global - Phone Lookup",
    "path": "GET /v2/look-ups/phone",
    "docsUrl": "https://docs.verifik.co/identity/phone-lookup/",
    "popularityRank": 32,
    "isPopular": true
  },
  {
    "id": "co__v2_co_fasecolda_sinister",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Claims Verification",
    "path": "GET /v2/co/fasecolda/sinister",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia-fasecolda-claims-verification/",
    "popularityRank": 33
  },
  {
    "id": "gt__v2_gt_cedula",
    "country": "Guatemala",
    "iso": "GT",
    "cat": "citizens",
    "name": "Guatemalan Citizen",
    "path": "GET /v2/gt/cedula",
    "docsUrl": "https://docs.verifik.co/identity/guatemala/",
    "popularityRank": 34,
    "isPopular": true
  },
  {
    "id": "co__v2_co_policia_rnmc",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - Verify Police Compliance with Corrective Measures",
    "path": "GET /v2/co/policia/rnmc",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-police-compliance-corrective-measures/",
    "popularityRank": 35
  },
  {
    "id": "cr__v2_cr_cedula",
    "country": "Costa Rica",
    "iso": "CR",
    "cat": "citizens",
    "name": "Costa Rican Citizen (CCCR)",
    "path": "GET /v2/cr/cedula",
    "docsUrl": "https://docs.verifik.co/identity/costa-rica/",
    "popularityRank": 36,
    "isPopular": true
  },
  {
    "id": "gl__v2_ofac",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "OFAC Background Check",
    "path": "GET /v2/ofac",
    "docsUrl": "https://docs.verifik.co/background-check/international/ofac-background-check/",
    "popularityRank": 37,
    "isPopular": true
  },
  {
    "id": "co__v2_co_foreigner_id_ce",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 CE (C\xE9dula de Extranjer\xEDa)",
    "path": "GET /v2/co/foreigner-id/ce",
    "docsUrl": "https://docs.verifik.co/identity/colombia-ce/",
    "popularityRank": 38
  },
  {
    "id": "co__v2_co_policia_consultar",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - Colombian Police Record Check",
    "path": "GET /v2/co/policia/consultar",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-police-record-check/",
    "popularityRank": 39
  },
  {
    "id": "pe__v3_pe_company",
    "country": "Peru",
    "iso": "PE",
    "cat": "companies",
    "name": "Peruvian Business Verification",
    "path": "GET /v3/pe/company",
    "docsUrl": "https://docs.verifik.co/business-validation/peru/",
    "popularityRank": 40,
    "isPopular": true
  },
  {
    "id": "bo__v2_bo_cedula",
    "country": "Bolivia",
    "iso": "BO",
    "cat": "citizens",
    "name": "Bolivian Citizen",
    "path": "GET /v2/bo/cedula",
    "docsUrl": "https://docs.verifik.co/identity/bolivia/",
    "popularityRank": 41,
    "isPopular": true
  },
  {
    "id": "pe__v2_pe_vehiculo_placa",
    "country": "Peru",
    "iso": "PE",
    "cat": "vehicles",
    "name": "Peru - Vehicle Information",
    "path": "GET /v2/pe/vehiculo/placa",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/peru/vehicle-information/",
    "popularityRank": 42,
    "isPopular": true
  },
  {
    "id": "do__v2_do_cedula",
    "country": "Dominican Republic",
    "iso": "DO",
    "cat": "citizens",
    "name": "Dominican Citizen",
    "path": "GET /v2/do/cedula",
    "docsUrl": "https://docs.verifik.co/identity/dominican-republic/",
    "popularityRank": 43,
    "isPopular": true
  },
  {
    "id": "mx__v2_mx_ine",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico INE Verification API (lista nominal)",
    "path": "GET /v2/mx/ine",
    "docsUrl": "https://docs.verifik.co/identity/mexico-ine/",
    "popularityRank": 44,
    "isPopular": true
  },
  {
    "id": "hn__v2_hn_cedula",
    "country": "Honduras",
    "iso": "HN",
    "cat": "citizens",
    "name": "Honduran Citizen",
    "path": "GET /v2/hn/cedula",
    "docsUrl": "https://docs.verifik.co/identity/honduras/",
    "popularityRank": 45,
    "isPopular": true
  },
  {
    "id": "pa__v2_pa_cedula",
    "country": "Panama",
    "iso": "PA",
    "cat": "citizens",
    "name": "Panamanian Citizen",
    "path": "GET /v2/pa/cedula",
    "docsUrl": "https://docs.verifik.co/identity/panama/",
    "popularityRank": 46,
    "isPopular": true
  },
  {
    "id": "co__v2_co_simit_comparendos",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIMIT - Fines",
    "path": "GET /v2/co/simit/comparendos",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/simit-fines/",
    "popularityRank": 47
  },
  {
    "id": "co__v2_co_foreigner_id_pep",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 PEP (Special Stay Permit)",
    "path": "GET /v2/co/foreigner-id/pep",
    "docsUrl": "https://docs.verifik.co/identity/colombia-pep-id/",
    "popularityRank": 48
  },
  {
    "id": "cl__v2_cl_validate_documents",
    "country": "Chile",
    "iso": "CL",
    "cat": "citizens",
    "name": "Chile \u2014 Identity document validation",
    "path": "GET /v2/cl/validate/documents",
    "docsUrl": "https://docs.verifik.co/identity/chile-validate-documents/",
    "popularityRank": 49,
    "isPopular": true
  },
  {
    "id": "gt__v2_gt_cedula_extra",
    "country": "Guatemala",
    "iso": "GT",
    "cat": "citizens",
    "name": "Guatemala Extra",
    "path": "GET /v2/gt/cedula/extra",
    "docsUrl": "https://docs.verifik.co/identity/guatemala-extra/",
    "popularityRank": 50,
    "isPopular": true
  },
  {
    "id": "ar__v2_ar_cedula",
    "country": "Argentina",
    "iso": "AR",
    "cat": "citizens",
    "name": "Argentine Citizen",
    "path": "GET /v2/ar/cedula",
    "docsUrl": "https://docs.verifik.co/identity/argentina/",
    "popularityRank": 51,
    "isPopular": true
  },
  {
    "id": "co__v2_co_rui",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 RUI Classification",
    "path": "GET /v2/co/rui",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-rui/",
    "popularityRank": 52
  },
  {
    "id": "co__v2_co_runt_vehicle_by_plate_simplified",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Simplified Vehicle Records by Plate in RUNT",
    "path": "GET /v2/co/runt/vehicle-by-plate-simplified",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-vehicle-by-plate-simplified/",
    "popularityRank": 53
  },
  {
    "id": "uy__v2_uy_cedula",
    "country": "Uruguay",
    "iso": "UY",
    "cat": "citizens",
    "name": "Uruguayan Citizen",
    "path": "GET /v2/uy/cedula",
    "docsUrl": "https://docs.verifik.co/identity/uruguay/",
    "popularityRank": 54,
    "isPopular": true
  },
  {
    "id": "mx__v2_mx_company",
    "country": "Mexico",
    "iso": "MX",
    "cat": "companies",
    "name": "Mexico - Mexican Business Verification",
    "path": "GET /v2/mx/company",
    "docsUrl": "https://docs.verifik.co/business-validation/mexico/",
    "popularityRank": 55,
    "isPopular": true
  },
  {
    "id": "co__v2_co_registraduria_certificado",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Registradur\xEDa ID validity certificate (CC)",
    "path": "GET /v2/co/registraduria/certificado",
    "docsUrl": "https://docs.verifik.co/identity/colombia-registraduria-certificate/",
    "popularityRank": 56
  },
  {
    "id": "co__v2_co_sena_certificados",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 SENA Certificates",
    "path": "GET /v2/co/sena/certificados",
    "docsUrl": "https://docs.verifik.co/certificates/sena-certificates/",
    "popularityRank": 57
  },
  {
    "id": "hn__v2_hn_votacion",
    "country": "Honduras",
    "iso": "HN",
    "cat": "citizens",
    "name": "Honduras - Voting Location",
    "path": "GET /v2/hn/votacion",
    "docsUrl": "https://docs.verifik.co/identity/honduras/votacion/",
    "popularityRank": 58,
    "isPopular": true
  },
  {
    "id": "cl__v2_cl_taxpayer",
    "country": "Chile",
    "iso": "CL",
    "cat": "citizens",
    "name": "Chile \u2014 Taxpayer (RUT) lookup",
    "path": "GET /v2/cl/taxpayer",
    "docsUrl": "https://docs.verifik.co/identity/chile-taxpayer/",
    "popularityRank": 59,
    "isPopular": true
  },
  {
    "id": "co__v2_co_simit_resoluciones",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIMIT - Resolutions",
    "path": "GET /v2/co/simit/resoluciones",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/simit-resolutions/",
    "popularityRank": 60
  },
  {
    "id": "cl__v2_cl_registro_civil_certificado",
    "country": "Chile",
    "iso": "CL",
    "cat": "background",
    "name": "Chile - Civil Registry Certificate Verification",
    "path": "GET /v2/cl/registro-civil/certificado",
    "docsUrl": "https://docs.verifik.co/background-check/chile-certificate-verify/",
    "popularityRank": 61,
    "isPopular": true
  },
  {
    "id": "co__v2_co_bogota_taxi_drivers_card_controlcardnumber",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Bogot\xE1 Taxi Driver Information by Control Card",
    "path": "GET /v2/co/bogota/taxi-drivers/card/{controlcardnumber}",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card/",
    "popularityRank": 62
  },
  {
    "id": "co__v2_co_company_dian_invoicer",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia Legal Invoicer Verification",
    "path": "GET /v2/co/company/dian/invoicer",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-legal-invoicer-verification/",
    "popularityRank": 63
  },
  {
    "id": "co__v2_co_contracts",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - Public Contracts",
    "path": "GET /v2/co/contracts",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-public-contracts/",
    "popularityRank": 64
  },
  {
    "id": "gl__v2_interpol",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Interpol Background Check",
    "path": "GET /v2/interpol",
    "docsUrl": "https://docs.verifik.co/background-check/international/interpol-background-check/",
    "popularityRank": 65,
    "isPopular": true
  },
  {
    "id": "gl__v2_onu",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "UN Background Check",
    "path": "GET /v2/onu",
    "docsUrl": "https://docs.verifik.co/background-check/international/onu-background-check/",
    "popularityRank": 66,
    "isPopular": true
  },
  {
    "id": "cl__v2_cl_transport_vehicle",
    "country": "Chile",
    "iso": "CL",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Public Transport Vehicle",
    "path": "GET /v2/cl/transport-vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/chile/transport-vehicle/",
    "popularityRank": 67,
    "isPopular": true
  },
  {
    "id": "cr__v2_cr_company",
    "country": "Costa Rica",
    "iso": "CR",
    "cat": "companies",
    "name": "Costa Rican Business Verification (NITE)",
    "path": "GET /v2/cr/company",
    "docsUrl": "https://docs.verifik.co/business-validation/costa-rica/",
    "popularityRank": 68,
    "isPopular": true
  },
  {
    "id": "co__v2_co_adres",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 ADRES (BDUA affiliation)",
    "path": "GET /v2/co/adres",
    "docsUrl": "https://docs.verifik.co/legal/colombia-adres/",
    "popularityRank": 69
  },
  {
    "id": "ar__v2_ar_vehicle",
    "country": "Argentina",
    "iso": "AR",
    "cat": "vehicles",
    "name": "Argentina - Vehicle Information",
    "path": "GET /v2/ar/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/argentina/",
    "popularityRank": 70,
    "isPopular": true
  },
  {
    "id": "co__v2_co_bogota_taxi_drivers_plate",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Bogot\xE1 Taxi Driver Information by Plate",
    "path": "GET /v2/co/bogota/taxi-drivers/plate",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate/",
    "popularityRank": 71
  },
  {
    "id": "cl__v2_cl_vehicle",
    "country": "Chile",
    "iso": "CL",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Vehicle Information",
    "path": "GET /v2/cl/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/chile/",
    "popularityRank": 72,
    "isPopular": true
  },
  {
    "id": "bo__v2_bo_company",
    "country": "Bolivia",
    "iso": "BO",
    "cat": "companies",
    "name": "Bolivian Business Verification",
    "path": "GET /v2/bo/company",
    "docsUrl": "https://docs.verifik.co/business-validation/bolivia/",
    "popularityRank": 73,
    "isPopular": true
  },
  {
    "id": "ca__v2_ca_ontario_plate",
    "country": "Canada",
    "iso": "CA",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1E6} Canada - Ontario Plate Expiry",
    "path": "GET /v2/ca/ontario/plate",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/canada/ontario-plate/",
    "popularityRank": 74,
    "isPopular": true
  },
  {
    "id": "co__v2_co_cedula_by_name",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Citizen lookup by name (SCCRC)",
    "path": "GET /v2/co/cedula/by-name",
    "docsUrl": "https://docs.verifik.co/identity-validation/colombia/colombian-citizen-by-name/",
    "popularityRank": 75
  },
  {
    "id": "bo__v2_bo_votacion",
    "country": "Bolivia",
    "iso": "BO",
    "cat": "citizens",
    "name": "Bolivia - Voting Location",
    "path": "GET /v2/bo/votacion",
    "docsUrl": "https://docs.verifik.co/identity/bolivia/votacion/",
    "popularityRank": 76,
    "isPopular": true
  },
  {
    "id": "br__v2_br_vehicle",
    "country": "Brazil",
    "iso": "BR",
    "cat": "vehicles",
    "name": "Vehicle Information",
    "path": "GET /v2/br/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/brazil/",
    "popularityRank": 77,
    "isPopular": true
  },
  {
    "id": "co__v2_co_fasecolda_values_by_code",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Vehicle Values by Code",
    "path": "GET /v2/co/fasecolda/values-by-code",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia-fasecolda-vehicle-by-code/",
    "popularityRank": 78
  },
  {
    "id": "cr__v2_cr_votacion",
    "country": "Costa Rica",
    "iso": "CR",
    "cat": "citizens",
    "name": "Costa Rica - Voting Location",
    "path": "GET /v2/cr/votacion",
    "docsUrl": "https://docs.verifik.co/identity/costa-rica/votacion/",
    "popularityRank": 79,
    "isPopular": true
  },
  {
    "id": "br__v2_br_company",
    "country": "Brazil",
    "iso": "BR",
    "cat": "companies",
    "name": "Business Verification (CNPJ)",
    "path": "GET /v2/br/company",
    "docsUrl": "https://docs.verifik.co/business-validation/brazil/",
    "popularityRank": 80,
    "isPopular": true
  },
  {
    "id": "pe__v2_pe_vehiculo_soat",
    "country": "Peru",
    "iso": "PE",
    "cat": "vehicles",
    "name": "Peru - Vehicle Insurance",
    "path": "GET /v2/pe/vehiculo/soat",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/peru/vehicle-insurance/",
    "popularityRank": 81,
    "isPopular": true
  },
  {
    "id": "ca__v2_ca_company",
    "country": "Canada",
    "iso": "CA",
    "cat": "companies",
    "name": "Canadian Business Verification",
    "path": "GET /v2/ca/company",
    "docsUrl": "https://docs.verifik.co/business-validation/canada/",
    "popularityRank": 82,
    "isPopular": true
  },
  {
    "id": "mx__v2_mx_vehiculo_placa",
    "country": "Mexico",
    "iso": "MX",
    "cat": "vehicles",
    "name": "Mexico Vehicle by Plate",
    "path": "GET /v2/mx/vehiculo/placa",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/mexico/",
    "popularityRank": 83,
    "isPopular": true
  },
  {
    "id": "ar__v2_ar_company",
    "country": "Argentina",
    "iso": "AR",
    "cat": "companies",
    "name": "Argentine Business Verification",
    "path": "GET /v2/ar/company",
    "docsUrl": "https://docs.verifik.co/business-validation/argentina/",
    "popularityRank": 84,
    "isPopular": true
  },
  {
    "id": "ar__v2_ar_rto",
    "country": "Argentina",
    "iso": "AR",
    "cat": "vehicles",
    "name": "Argentina RTO",
    "path": "GET /v2/ar/rto",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/argentina/rto/",
    "popularityRank": 85,
    "isPopular": true
  },
  {
    "id": "gl__v2_fbi",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "FBI Background Check",
    "path": "GET /v2/fbi",
    "docsUrl": "https://docs.verifik.co/background-check/international/fbi-background-check/",
    "popularityRank": 86
  },
  {
    "id": "ar__v3_ar_vehicle",
    "country": "Argentina",
    "iso": "AR",
    "cat": "vehicles",
    "name": "Argentina - Vehicle v3",
    "path": "GET /v3/ar/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/argentina/vehicle-v3/",
    "popularityRank": 87,
    "isPopular": true
  },
  {
    "id": "gl__v2_ip_lookup",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "\u{1F310} IP Geolocation Lookup",
    "path": "GET /v2/ip-lookup",
    "docsUrl": "https://docs.verifik.co/identity/ip-lookup/",
    "popularityRank": 88,
    "isPopular": true
  },
  {
    "id": "gl__v2_dea",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "DEA Background Check",
    "path": "GET /v2/dea",
    "docsUrl": "https://docs.verifik.co/background-check/international/dea-background-check/",
    "popularityRank": 89
  },
  {
    "id": "co__v2_co_rama_juzgado_expedientes",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 Judicial records (court files / expedientes)",
    "path": "GET /v2/co/rama/juzgado/expedientes",
    "docsUrl": "https://docs.verifik.co/legal/colombia-judicial-records/",
    "popularityRank": 90
  },
  {
    "id": "co__v2_co_inpec",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - INPEC Prison Records Check",
    "path": "GET /v2/co/inpec",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-inpec/",
    "popularityRank": 91
  },
  {
    "id": "ve__v2_ve_foreigner_id",
    "country": "Venezuela",
    "iso": "VE",
    "cat": "citizens",
    "name": "\u{1F1FB}\u{1F1EA} Venezuela - Foreigner ID (CEVE)",
    "path": "GET /v2/ve/foreigner-id",
    "docsUrl": "https://docs.verifik.co/identity/venezuela-foreigner-id/",
    "popularityRank": 92,
    "isPopular": true
  },
  {
    "id": "in__v2_in_epic_votacion",
    "country": "India",
    "iso": "IN",
    "cat": "background",
    "name": "India EPIC (Voter ID) \u2014 Polling & voting location / Verifik",
    "path": "GET /v2/in/epic/votacion",
    "docsUrl": "https://docs.verifik.co/legal/voting-eci-epic/",
    "popularityRank": 93,
    "isPopular": true
  },
  {
    "id": "co__v2_co_vehiculo_pico_y_placa",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Pico y Placa",
    "path": "GET /v2/co/vehiculo/pico-y-placa",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa/",
    "popularityRank": 94
  },
  {
    "id": "co__v3_co_ministerio_de_trabajo_certificados",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Ministry of Labor certificates (v3)",
    "path": "GET /v3/co/ministerio-de-trabajo/certificados",
    "docsUrl": "https://docs.verifik.co/certificates/colombia-ministerio-trabajo-certificados-v3/",
    "popularityRank": 95
  },
  {
    "id": "co__v2_co_situacion_militar",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Military service status",
    "path": "GET /v2/co/situacion-militar",
    "docsUrl": "https://docs.verifik.co/identity/colombia-situacion-militar/",
    "popularityRank": 96
  },
  {
    "id": "cr__v2_cr_vehicle",
    "country": "Costa Rica",
    "iso": "CR",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1F7} Costa Rica - Vehicle Information",
    "path": "GET /v2/cr/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/costa-rica/",
    "popularityRank": 97,
    "isPopular": true
  },
  {
    "id": "cl__v2_cl_vehicle_soap",
    "country": "Chile",
    "iso": "CL",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Vehicle SOAP",
    "path": "GET /v2/cl/vehicle-soap",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/chile/vehicle-soap/",
    "popularityRank": 98,
    "isPopular": true
  },
  {
    "id": "py__v2_py_vehicle",
    "country": "Paraguay",
    "iso": "PY",
    "cat": "vehicles",
    "name": "\u{1F1F5}\u{1F1FE} Paraguay - Vehicle Information",
    "path": "GET /v2/py/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/paraguay/",
    "popularityRank": 99,
    "isPopular": true
  },
  {
    "id": "co__v2_co_bogota_vehicle_fines",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Vehicle Fines Check",
    "path": "GET /v2/co/bogota/vehicle/fines",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/bogota-vehicle-fines/",
    "popularityRank": 100
  },
  {
    "id": "cl__v3_cl_vehicle",
    "country": "Chile",
    "iso": "CL",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Vehicle Technical Review",
    "path": "GET /v3/cl/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/chile/vehicle-technical-review/",
    "popularityRank": 101
  },
  {
    "id": "pe__v3_pe_vehiculo_placa",
    "country": "Peru",
    "iso": "PE",
    "cat": "vehicles",
    "name": "Peru - Vehicle Information",
    "path": "GET /v3/pe/vehiculo/placa",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/peru/vehicle-v3/",
    "popularityRank": 102,
    "isPopular": true
  },
  {
    "id": "mx__v2_mx_curp",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico \u2014 CURP",
    "path": "GET /v2/mx/curp",
    "docsUrl": "https://docs.verifik.co/identity/mexico/",
    "popularityRank": 103,
    "isPopular": true
  },
  {
    "id": "ec__v2_ec_vehiculo_placa_multas",
    "country": "Ecuador",
    "iso": "EC",
    "cat": "vehicles",
    "name": "\u{1F1EA}\u{1F1E8} Ecuador - Vehicle Fines",
    "path": "GET /v2/ec/vehiculo/placa/multas",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/ecuador/",
    "popularityRank": 104,
    "isPopular": true
  },
  {
    "id": "ar__v2_ar_buenos_aires_technical_inspection",
    "country": "Argentina",
    "iso": "AR",
    "cat": "vehicles",
    "name": "Buenos Aires Technical Inspection",
    "path": "GET /v2/ar/buenos-aires/technical-inspection",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/argentina/buenos-aires-technical-inspection/",
    "popularityRank": 105
  },
  {
    "id": "es__v2_es_cedula",
    "country": "Spain",
    "iso": "ES",
    "cat": "citizens",
    "name": "Spanish Citizen",
    "path": "GET /v2/es/cedula",
    "docsUrl": "https://docs.verifik.co/identity/spain-citizen/",
    "popularityRank": 106,
    "isPopular": true
  },
  {
    "id": "co__v2_co_rama_abogados",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 Lawyer lookup",
    "path": "GET /v2/co/rama/abogados",
    "docsUrl": "https://docs.verifik.co/legal/lawyer-verification/",
    "popularityRank": 107
  },
  {
    "id": "gl__v2_europol",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Europol Background Check",
    "path": "GET /v2/europol",
    "docsUrl": "https://docs.verifik.co/background-check/international/europol-background-check/",
    "popularityRank": 108
  },
  {
    "id": "co__v2_co_simit_acuerdos",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIMIT - Agreements",
    "path": "GET /v2/co/simit/acuerdos",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/simit-agreements/",
    "popularityRank": 109
  },
  {
    "id": "co__v2_co_bogota_vehicle_tax",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Taxes in Bogot\xE1",
    "path": "GET /v2/co/bogota/vehicle/tax",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/bogota-taxes/",
    "popularityRank": 110
  },
  {
    "id": "pa__v2_pa_company",
    "country": "Panama",
    "iso": "PA",
    "cat": "companies",
    "name": "Panamanian Business Verification",
    "path": "GET /v2/pa/company",
    "docsUrl": "https://docs.verifik.co/business-validation/panama/",
    "popularityRank": 111,
    "isPopular": true
  },
  {
    "id": "cl__v2_cl_vehicle_soap_plate",
    "country": "Chile",
    "iso": "CL",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Vehicle SOAP (by plate)",
    "path": "GET /v2/cl/vehicle-soap-plate",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/chile/vehicle-soap-plate/",
    "popularityRank": 112
  },
  {
    "id": "ar__v2_ar_buenos_aires_traffic_infractions",
    "country": "Argentina",
    "iso": "AR",
    "cat": "vehicles",
    "name": "Buenos Aires Traffic Infractions",
    "path": "GET /v2/ar/buenos-aires/traffic-infractions",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/argentina/buenos-aires-traffic-infractions/",
    "popularityRank": 113
  },
  {
    "id": "co__v2_co_medellin_vehicle_fines",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Medell\xEDn - Transit Fines",
    "path": "GET /v2/co/medellin/vehicle/fines",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/medellin-vehicle-fines/",
    "popularityRank": 114
  },
  {
    "id": "pe__v2_pe_driver_license",
    "country": "Peru",
    "iso": "PE",
    "cat": "citizens",
    "name": "Peru - Driver License",
    "path": "GET /v2/pe/driver-license",
    "docsUrl": "https://docs.verifik.co/driver-validation/peru-driver-license/",
    "popularityRank": 115,
    "isPopular": true
  },
  {
    "id": "co__v2_co_rama_certificado_vigencia",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Certificate of Validity for Legal Professionals",
    "path": "GET /v2/co/rama/certificado/vigencia",
    "docsUrl": "https://docs.verifik.co/legal/certificate-of-validity-for-legal-professionals/",
    "popularityRank": 116
  },
  {
    "id": "in__v2_in_epic",
    "country": "India",
    "iso": "IN",
    "cat": "background",
    "name": "India EPIC (Voter ID) \u2014 Person & Name Lookup / Verifik",
    "path": "GET /v2/in/epic",
    "docsUrl": "https://docs.verifik.co/legal/epic-eci/",
    "popularityRank": 117,
    "isPopular": true
  },
  {
    "id": "py__v2_py_company",
    "country": "Paraguay",
    "iso": "PY",
    "cat": "companies",
    "name": "Paraguayan Business Verification",
    "path": "GET /v2/py/company",
    "docsUrl": "https://docs.verifik.co/business-validation/paraguay/",
    "popularityRank": 118,
    "isPopular": true
  },
  {
    "id": "co__v2_co_politically_exposed_persons",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Politically exposed persons (PEP) lookup",
    "path": "GET /v2/co/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/identity-validation/colombia/colombian-politically-exposed-persons/",
    "popularityRank": 119
  },
  {
    "id": "cl__v2_cl_company",
    "country": "Chile",
    "iso": "CL",
    "cat": "companies",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Business Validation",
    "path": "GET /v2/cl/company",
    "docsUrl": "https://docs.verifik.co/business-validation/chilean/",
    "popularityRank": 120,
    "isPopular": true
  },
  {
    "id": "co__v2_co_bogota_vehicle_accidentality",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "Vehicle Accidentality",
    "path": "GET /v2/co/bogota/vehicle/accidentality",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/bogota-vehicle-accidentality/",
    "popularityRank": 121
  },
  {
    "id": "co__v2_co_sisconmp_trainings",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SISCONMP Training Records",
    "path": "GET /v2/co/sisconmp/trainings",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/sisconmp-trainings/",
    "popularityRank": 122
  },
  {
    "id": "pe__v2_pe_foreigner_id_ce",
    "country": "Peru",
    "iso": "PE",
    "cat": "citizens",
    "name": "\u{1F1F5}\u{1F1EA} Peru - Foreigner ID",
    "path": "GET /v2/pe/foreigner-id/ce",
    "docsUrl": "https://docs.verifik.co/identity/peru-foreigner-id/",
    "popularityRank": 123
  },
  {
    "id": "cl__v2_cl_driver_license",
    "country": "Chile",
    "iso": "CL",
    "cat": "citizens",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Driver License",
    "path": "GET /v2/cl/driver-license",
    "docsUrl": "https://docs.verifik.co/driver-validation/chile-driver-license/",
    "popularityRank": 124
  },
  {
    "id": "co__v2_co_sigep_number",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 SIGEP lookup by document",
    "path": "GET /v2/co/sigep/number",
    "docsUrl": "https://docs.verifik.co/legal/sigep-public-servant-by-number/",
    "popularityRank": 125
  },
  {
    "id": "gl__v2_usa_florida_driver_license",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "Florida Driver License",
    "path": "GET /v2/usa/florida/driver-license",
    "docsUrl": "https://docs.verifik.co/driver-validation/florida-driver-license/",
    "popularityRank": 126,
    "isPopular": true
  },
  {
    "id": "bo__v2_bo_vehicle",
    "country": "Bolivia",
    "iso": "BO",
    "cat": "vehicles",
    "name": "\u{1F1E7}\u{1F1F4} Bolivia - Vehicle Information",
    "path": "GET /v2/bo/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/bolivia/",
    "popularityRank": 127,
    "isPopular": true
  },
  {
    "id": "us__v2_usa_vehicle_by_vin",
    "country": "United States",
    "iso": "US",
    "cat": "vehicles",
    "name": "United States - Vehicle by VIN",
    "path": "GET /v2/usa/vehicle-by-vin",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/united-states/vehicle-by-vin/",
    "popularityRank": 128,
    "isPopular": true
  },
  {
    "id": "cr__v2_cr_traffic_infractions",
    "country": "Costa Rica",
    "iso": "CR",
    "cat": "vehicles",
    "name": "Costa Rica \u2014 Traffic infractions",
    "path": "GET /v2/cr/traffic-infractions",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/costa-rica/traffic-infractions/",
    "popularityRank": 129,
    "isPopular": true
  },
  {
    "id": "us__v2_usa_company",
    "country": "United States",
    "iso": "US",
    "cat": "companies",
    "name": "United States - United States Business Verification",
    "path": "GET /v2/usa/company",
    "docsUrl": "https://docs.verifik.co/business-validation/united-states/",
    "popularityRank": 130,
    "isPopular": true
  },
  {
    "id": "br__v2_br_background_check",
    "country": "Brazil",
    "iso": "BR",
    "cat": "background",
    "name": "Background Check (CPF)",
    "path": "GET /v2/br/background-check",
    "docsUrl": "https://docs.verifik.co/background-check/brazil/",
    "popularityRank": 131,
    "isPopular": true
  },
  {
    "id": "co__v2_co_sigep_name",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 SIGEP lookup by full name",
    "path": "GET /v2/co/sigep/name",
    "docsUrl": "https://docs.verifik.co/legal/sigep-public-servant-by-name/",
    "popularityRank": 132
  },
  {
    "id": "bo__v2_bo_vehicle_soat",
    "country": "Bolivia",
    "iso": "BO",
    "cat": "vehicles",
    "name": "Bolivia - Vehicle SOAT",
    "path": "GET /v2/bo/vehicle-soat",
    "docsUrl": "https://docs.verifik.co/transit/bolivia/vehicle-soat/",
    "popularityRank": 133,
    "isPopular": true
  },
  {
    "id": "ec__v3_ec_company",
    "country": "Ecuador",
    "iso": "EC",
    "cat": "companies",
    "name": "Ecuadorian Business Verification",
    "path": "GET /v3/ec/company",
    "docsUrl": "https://docs.verifik.co/business-validation/ecuador/",
    "popularityRank": 134,
    "isPopular": true
  },
  {
    "id": "cl__v2_cl_vehicle_stolen",
    "country": "Chile",
    "iso": "CL",
    "cat": "vehicles",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Stolen Vehicle",
    "path": "GET /v2/cl/vehicle-stolen",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/chile/vehicle-stolen/",
    "popularityRank": 135
  },
  {
    "id": "ca__v2_ca_ontario_driver_license",
    "country": "Canada",
    "iso": "CA",
    "cat": "citizens",
    "name": "Ontario Driver License",
    "path": "GET /v2/ca/ontario/driver-license",
    "docsUrl": "https://docs.verifik.co/driver-validation/ontario-driver-license/",
    "popularityRank": 136,
    "isPopular": true
  },
  {
    "id": "co__v2_co_procuraduria",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Citizen lookup via Procuradur\xEDa",
    "path": "GET /v2/co/procuraduria",
    "docsUrl": "https://docs.verifik.co/identity/colombia-procuraduria/",
    "popularityRank": 137
  },
  {
    "id": "br__v2_br_cedula",
    "country": "Brazil",
    "iso": "BR",
    "cat": "citizens",
    "name": "Brazilian Citizen",
    "path": "GET /v2/br/cedula",
    "docsUrl": "https://docs.verifik.co/identity/brazil/",
    "popularityRank": 138,
    "isPopular": true
  },
  {
    "id": "co__v2_co_copnia",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 COPNIA professional licenses by document",
    "path": "GET /v2/co/copnia",
    "docsUrl": "https://docs.verifik.co/legal/colombia-copnia/",
    "popularityRank": 139
  },
  {
    "id": "co__v2_co_copnia_matricula",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 COPNIA professional license by matr\xEDcula",
    "path": "GET /v2/co/copnia/matricula",
    "docsUrl": "https://docs.verifik.co/legal/colombia-copnia-license/",
    "popularityRank": 140
  },
  {
    "id": "es__v2_es_company",
    "country": "Spain",
    "iso": "ES",
    "cat": "companies",
    "name": "Spanish Business Verification",
    "path": "GET /v2/es/company",
    "docsUrl": "https://docs.verifik.co/business-validation/spain/",
    "popularityRank": 141,
    "isPopular": true
  },
  {
    "id": "us__v2_usa_ssn",
    "country": "United States",
    "iso": "US",
    "cat": "citizens",
    "name": "United States SSN Verification",
    "path": "GET /v2/usa/ssn",
    "docsUrl": "https://docs.verifik.co/identity/united-states/",
    "popularityRank": 142,
    "isPopular": true
  },
  {
    "id": "mx__v2_mx_health_worker",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico \u2014 Health Worker License",
    "path": "GET /v2/mx/health-worker",
    "docsUrl": "https://docs.verifik.co/identity/mexico-health-worker/",
    "popularityRank": 143,
    "isPopular": true
  },
  {
    "id": "mx__v2_mx_cedula_profesional",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico \u2014 Professional License",
    "path": "GET /v2/mx/cedula-profesional",
    "docsUrl": "https://docs.verifik.co/identity/mexico-cedula-profesional/",
    "popularityRank": 144
  },
  {
    "id": "co__v2_co_runt_propietarios",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "RUNT - Vehicle owners by plate",
    "path": "GET /v2/co/runt/propietarios",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-vehicle-owners/",
    "popularityRank": 145
  },
  {
    "id": "cl__v2_cl_driver_license_block",
    "country": "Chile",
    "iso": "CL",
    "cat": "citizens",
    "name": "\u{1F1E8}\u{1F1F1} Chile - Driver License Block Register",
    "path": "GET /v2/cl/driver-license/block",
    "docsUrl": "https://docs.verifik.co/driver-validation/chile-driver-license-block/",
    "popularityRank": 146
  },
  {
    "id": "mx__v2_mx_rfc",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico \u2014 RFC & Tax Compliance (CURP \u2194 RFC)",
    "path": "GET /v2/mx/rfc",
    "docsUrl": "https://docs.verifik.co/identity/mexico-rfc/",
    "popularityRank": 147
  },
  {
    "id": "ar__v2_ar_cedula_extra",
    "country": "Argentina",
    "iso": "AR",
    "cat": "citizens",
    "name": "Argentina - Complete Argentine Citizen",
    "path": "GET /v2/ar/cedula/extra",
    "docsUrl": "https://docs.verifik.co/identity/argentina-extra/",
    "popularityRank": 148,
    "isPopular": true
  },
  {
    "id": "mx__v2_mx_siged_certificado",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico \u2014 Education Certificate (folio)",
    "path": "GET /v2/mx/siged/certificado",
    "docsUrl": "https://docs.verifik.co/identity/mexico-siged-certificado/",
    "popularityRank": 149
  },
  {
    "id": "mx__v2_mx_issste_affiliation",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico \u2014 ISSSTE Social Security Affiliation",
    "path": "GET /v2/mx/issste/affiliation",
    "docsUrl": "https://docs.verifik.co/identity/mexico-issste/",
    "popularityRank": 150
  },
  {
    "id": "co__v2_co_rama_proceso",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Retrieve Details of a Legal Process by Number",
    "path": "GET /v2/co/rama/proceso",
    "docsUrl": "https://docs.verifik.co/legal/retrieve-details-of-a-legal-process-by-number/",
    "popularityRank": 151
  },
  {
    "id": "co__v2_co_paco",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 PACO Anti-Corruption Observatory",
    "path": "GET /v2/co/paco",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-paco-anticorruption/",
    "popularityRank": 152
  },
  {
    "id": "co__v2_co_sibga_valuation",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIBGA - Vehicle Commercial Valuation",
    "path": "GET /v2/co/sibga/valuation",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/sibga-vehicle-valuation/",
    "popularityRank": 153
  },
  {
    "id": "co__v2_co_registraduria_matrimonio",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Marriage civil registry (SCCRC)",
    "path": "GET /v2/co/registraduria/matrimonio",
    "docsUrl": "https://docs.verifik.co/identity/colombia-registraduria-matrimonio/",
    "popularityRank": 154
  },
  {
    "id": "co__v2_co_jcc",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 Junta Central de Contadores (JCC) Sanctions",
    "path": "GET /v2/co/jcc",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-jcc-sanctions/",
    "popularityRank": 155
  },
  {
    "id": "co__v2_co_media_adverse",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - Adverse Media Screening",
    "path": "GET /v2/co/media/adverse",
    "docsUrl": "https://docs.verifik.co/background-check/adverse-media-google-rss/",
    "popularityRank": 156
  },
  {
    "id": "ar__v2_ar_health_worker",
    "country": "Argentina",
    "iso": "AR",
    "cat": "citizens",
    "name": "Argentina \u2014 Health Worker & Medical Professional Verification (SISA / REFEPS)",
    "path": "GET /v2/ar/health-worker",
    "docsUrl": "https://docs.verifik.co/identity/argentina-health-worker/",
    "popularityRank": 157,
    "isPopular": true
  },
  {
    "id": "eu__v2_eu_vat",
    "country": "European Union",
    "iso": "EU",
    "cat": "companies",
    "name": "European Union \u2014 VIES VAT Validation",
    "path": "GET /v2/eu/vat",
    "docsUrl": "https://docs.verifik.co/business-validation/european-union-vies-vat/",
    "popularityRank": 158,
    "isPopular": true
  },
  {
    "id": "fr__v2_fr_company",
    "country": "France",
    "iso": "FR",
    "cat": "companies",
    "name": "France \u2014 SIRENE Company Registry",
    "path": "GET /v2/fr/company",
    "docsUrl": "https://docs.verifik.co/business-validation/france-company-sirene/",
    "popularityRank": 159,
    "isPopular": true
  },
  {
    "id": "co__v2_co_rama_jepms",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 Sentence Execution Courts (JEPMS)",
    "path": "GET /v2/co/rama/jepms",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-rama-jepms/",
    "popularityRank": 160
  },
  {
    "id": "es__v2_es_tax_id_validate",
    "country": "Spain",
    "iso": "ES",
    "cat": "companies",
    "name": "Spain \u2014 Tax ID Validation (NIF / NIE / CIF)",
    "path": "GET /v2/es/tax-id/validate",
    "docsUrl": "https://docs.verifik.co/business-validation/spain-tax-id-validation/",
    "popularityRank": 161,
    "isPopular": true
  },
  {
    "id": "gl__v2_csl",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US Consolidated Screening List (CSL)",
    "path": "GET /v2/csl",
    "docsUrl": "https://docs.verifik.co/background-check/international/us-consolidated-screening-list/",
    "popularityRank": 162
  },
  {
    "id": "ar__v2_ar_politically_exposed_persons",
    "country": "Argentina",
    "iso": "AR",
    "cat": "background",
    "name": "Argentina \u2014 Politically Exposed Persons (PEP / UIF Res. 35/2023)",
    "path": "GET /v2/ar/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/argentina-politically-exposed-persons/",
    "popularityRank": 163,
    "isPopular": true
  },
  {
    "id": "br__v2_br_politically_exposed_persons",
    "country": "Brazil",
    "iso": "BR",
    "cat": "background",
    "name": "Brazil \u2014 Politically Exposed Persons (PEP / COAF Resolu\xE7\xE3o 40/2021)",
    "path": "GET /v2/br/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/brazil-politically-exposed-persons/",
    "popularityRank": 164,
    "isPopular": true
  },
  {
    "id": "gl__v2_world_lei",
    "country": "Global",
    "iso": "GL",
    "cat": "companies",
    "name": "Global \u2014 Legal Entity Identifier (GLEIF LEI)",
    "path": "GET /v2/world/lei",
    "docsUrl": "https://docs.verifik.co/business-validation/world-gleif-lei/",
    "popularityRank": 165,
    "isPopular": true
  },
  {
    "id": "gl__v2_eu_financial_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "EU Consolidated Financial Sanctions (FSF)",
    "path": "GET /v2/eu-financial-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/eu-financial-sanctions/",
    "popularityRank": 166
  },
  {
    "id": "br__v2_br_medical_professional",
    "country": "Brazil",
    "iso": "BR",
    "cat": "citizens",
    "name": "Brazil \u2014 Medical Professional (CRM)",
    "path": "GET /v2/br/medical-professional",
    "docsUrl": "https://docs.verifik.co/identity/brazil-medical-professional/",
    "popularityRank": 167,
    "isPopular": true
  },
  {
    "id": "co__v2_co_sicaac_cases",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 Pre-Litigation & Conciliation Cases",
    "path": "GET /v2/co/sicaac/cases",
    "docsUrl": "https://docs.verifik.co/legal/colombia-sicaac-cases/",
    "popularityRank": 168
  },
  {
    "id": "gl__v2_cia_world_leaders",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "CIA World Leaders (Foreign PEP Directory)",
    "path": "GET /v2/cia-world-leaders",
    "docsUrl": "https://docs.verifik.co/background-check/international/cia-world-leaders/",
    "popularityRank": 169
  },
  {
    "id": "cl__v2_cl_politically_exposed_persons",
    "country": "Chile",
    "iso": "CL",
    "cat": "background",
    "name": "Chile \u2014 Politically Exposed Persons (PEP / Ley 19.913 & UAF)",
    "path": "GET /v2/cl/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/chile-politically-exposed-persons/",
    "popularityRank": 170,
    "isPopular": true
  },
  {
    "id": "gl__v2_dss_most_wanted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Diplomatic Security Service (DSS) Most Wanted",
    "path": "GET /v2/dss-most-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/dss-most-wanted/",
    "popularityRank": 171
  },
  {
    "id": "gl__v2_offshore_leaks",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "ICIJ Offshore Leaks Database",
    "path": "GET /v2/offshore-leaks",
    "docsUrl": "https://docs.verifik.co/background-check/international/icij-offshore-leaks/",
    "popularityRank": 172
  },
  {
    "id": "gl__v2_sec",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "U.S. SEC Sanctions & Enforcement",
    "path": "GET /v2/sec",
    "docsUrl": "https://docs.verifik.co/background-check/international/sec-sanctions/",
    "popularityRank": 173
  },
  {
    "id": "gl__v2_secret_service",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "U.S. Secret Service Most Wanted",
    "path": "GET /v2/secret-service",
    "docsUrl": "https://docs.verifik.co/background-check/international/secret-service/",
    "popularityRank": 174
  },
  {
    "id": "gb__v2_gb_company",
    "country": "United Kingdom",
    "iso": "GB",
    "cat": "companies",
    "name": "United Kingdom \u2014 Company Lookup",
    "path": "GET /v2/gb/company",
    "docsUrl": "https://docs.verifik.co/business-validation/uk-company-lookup/",
    "popularityRank": 175,
    "isPopular": true
  },
  {
    "id": "us__v2_usa_driver_license_barcode",
    "country": "United States",
    "iso": "US",
    "cat": "citizens",
    "name": "United States \u2014 Driver License Barcode (AAMVA PDF417)",
    "path": "POST /v2/usa/driver-license/barcode",
    "docsUrl": "https://docs.verifik.co/identity-validation/united-states/driver-license-barcode/",
    "popularityRank": 176,
    "isPopular": true
  },
  {
    "id": "us__v2_usa_driver_license_cross_check",
    "country": "United States",
    "iso": "US",
    "cat": "citizens",
    "name": "United States \u2014 Driver License Barcode Cross-Check",
    "path": "POST /v2/usa/driver-license/cross-check",
    "docsUrl": "https://docs.verifik.co/identity-validation/united-states/driver-license-cross-check/",
    "popularityRank": 177,
    "isPopular": true
  },
  {
    "id": "us__v2_usa_vehicle_recalls",
    "country": "United States",
    "iso": "US",
    "cat": "vehicles",
    "name": "United States \u2014 Vehicle Safety Recalls",
    "path": "GET /v2/usa/vehicle/recalls",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/united-states/vehicle-safety-recalls/",
    "popularityRank": 178,
    "isPopular": true
  },
  {
    "id": "gl__v2_world_bank",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "World Bank Debarred Firms & Individuals",
    "path": "GET /v2/world-bank",
    "docsUrl": "https://docs.verifik.co/background-check/international/world-bank/",
    "popularityRank": 179
  },
  {
    "id": "gl__v2_eu_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "EU Terrorists Sanctions (CP931)",
    "path": "GET /v2/eu-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/eu-terrorists/",
    "popularityRank": 180
  },
  {
    "id": "gl__v2_iadb_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Inter-American Development Bank (IDB) Sanctions",
    "path": "GET /v2/iadb-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/iadb-sanctions/",
    "popularityRank": 181
  },
  {
    "id": "gl__v2_ofsi",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "UK OFSI Consolidated Sanctions",
    "path": "GET /v2/ofsi",
    "docsUrl": "https://docs.verifik.co/background-check/international/uk-ofsi-sanctions/",
    "popularityRank": 182
  },
  {
    "id": "gl__v2_us_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US State Department Terrorist Designations",
    "path": "GET /v2/us-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/us-state-terrorists/",
    "popularityRank": 183
  },
  {
    "id": "gl__v2_health_exclusions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "U.S. Health Exclusions (HHS OIG LEIE)",
    "path": "GET /v2/health-exclusions",
    "docsUrl": "https://docs.verifik.co/background-check/international/health-exclusions/",
    "popularityRank": 184
  },
  {
    "id": "co__v2_co_policia_rnmc_premium",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia - Police RNMC premium",
    "path": "GET /v2/co/policia/rnmc/premium",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-police-compliance-corrective-measures-premium/",
    "popularityRank": 185
  },
  {
    "id": "co__v2_co_runt_vehicle_by_plate_only",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "RUNT - Vehicle Records by Plate Only",
    "path": "GET /v2/co/runt/vehicle-by-plate-only",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/runt-vehicle-by-plate-only/",
    "popularityRank": 186
  },
  {
    "id": "ve__v2_ve_company",
    "country": "Venezuela",
    "iso": "VE",
    "cat": "companies",
    "name": "Venezuela \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/ve/company",
    "docsUrl": "https://docs.verifik.co/business-validation/venezuela-company-lookup/",
    "popularityRank": 187,
    "isPopular": true
  },
  {
    "id": "ec__v2_ec_votacion",
    "country": "Ecuador",
    "iso": "EC",
    "cat": "citizens",
    "name": "Ecuador \u2014 Voting location",
    "path": "GET /v2/ec/votacion",
    "docsUrl": "https://docs.verifik.co/identity/ecuador/votacion/",
    "popularityRank": 188,
    "isPopular": true
  },
  {
    "id": "co__v2_co_cedula_barcode",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 C\xE9dula barcode (PDF417)",
    "path": "POST /v2/co/cedula/barcode",
    "docsUrl": "https://docs.verifik.co/identity-validation/colombia/colombian-cedula-barcode/",
    "popularityRank": 189
  },
  {
    "id": "uy__v2_uy_company",
    "country": "Uruguay",
    "iso": "UY",
    "cat": "companies",
    "name": "Uruguay \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/uy/company",
    "docsUrl": "https://docs.verifik.co/business-validation/uruguay-company-lookup/",
    "popularityRank": 190,
    "isPopular": true
  },
  {
    "id": "fr__v2_fr_citizen",
    "country": "France",
    "iso": "FR",
    "cat": "citizens",
    "name": "France \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/fr/citizen",
    "docsUrl": "https://docs.verifik.co/identity/france-citizen/",
    "popularityRank": 191,
    "isPopular": true
  },
  {
    "id": "sk__v2_sk_citizen",
    "country": "Slovakia",
    "iso": "SK",
    "cat": "citizens",
    "name": "Slovakia \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/sk/citizen",
    "docsUrl": "https://docs.verifik.co/identity/slovakia-citizen/",
    "popularityRank": 192,
    "isPopular": true
  },
  {
    "id": "tw__v2_tw_company",
    "country": "Taiwan",
    "iso": "TW",
    "cat": "companies",
    "name": "Taiwan \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/tw/company",
    "docsUrl": "https://docs.verifik.co/business-validation/taiwan-company-lookup/",
    "popularityRank": 193,
    "isPopular": true
  },
  {
    "id": "ee__v2_ee_citizen",
    "country": "Estonia",
    "iso": "EE",
    "cat": "citizens",
    "name": "Estonia \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/ee/citizen",
    "docsUrl": "https://docs.verifik.co/identity/estonia-citizen/",
    "popularityRank": 194,
    "isPopular": true
  },
  {
    "id": "au__v2_au_citizen",
    "country": "Australia",
    "iso": "AU",
    "cat": "citizens",
    "name": "Australia \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/au/citizen",
    "docsUrl": "https://docs.verifik.co/identity/australia-citizen/",
    "popularityRank": 195,
    "isPopular": true
  },
  {
    "id": "cz__v2_cz_citizen",
    "country": "Czechia",
    "iso": "CZ",
    "cat": "citizens",
    "name": "Czechia \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/cz/citizen",
    "docsUrl": "https://docs.verifik.co/identity/czechia-citizen/",
    "popularityRank": 196,
    "isPopular": true
  },
  {
    "id": "no__v2_no_citizen",
    "country": "Norway",
    "iso": "NO",
    "cat": "citizens",
    "name": "Norway \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/no/citizen",
    "docsUrl": "https://docs.verifik.co/identity/norway-citizen/",
    "popularityRank": 197,
    "isPopular": true
  },
  {
    "id": "pl__v2_pl_citizen",
    "country": "Poland",
    "iso": "PL",
    "cat": "citizens",
    "name": "Poland \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/pl/citizen",
    "docsUrl": "https://docs.verifik.co/identity/poland-citizen/",
    "popularityRank": 198,
    "isPopular": true
  },
  {
    "id": "ro__v2_ro_citizen",
    "country": "Romania",
    "iso": "RO",
    "cat": "citizens",
    "name": "Romania \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/ro/citizen",
    "docsUrl": "https://docs.verifik.co/identity/romania-citizen/",
    "popularityRank": 199,
    "isPopular": true
  },
  {
    "id": "us__v2_us_citizen",
    "country": "United States",
    "iso": "US",
    "cat": "citizens",
    "name": "United States \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/us/citizen",
    "docsUrl": "https://docs.verifik.co/identity/united-states-citizen/",
    "popularityRank": 200
  },
  {
    "id": "ch__v2_ch_company",
    "country": "Switzerland",
    "iso": "CH",
    "cat": "companies",
    "name": "Switzerland \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/ch/company",
    "docsUrl": "https://docs.verifik.co/business-validation/switzerland-company-lookup/",
    "popularityRank": 201,
    "isPopular": true
  },
  {
    "id": "dk__v2_dk_citizen",
    "country": "Denmark",
    "iso": "DK",
    "cat": "citizens",
    "name": "Denmark \u2014 Citizen Identity & Sole Proprietor Verification (KYC)",
    "path": "GET /v2/dk/citizen",
    "docsUrl": "https://docs.verifik.co/identity/denmark-citizen/",
    "popularityRank": 202,
    "isPopular": true
  },
  {
    "id": "il__v2_il_company",
    "country": "Israel",
    "iso": "IL",
    "cat": "companies",
    "name": "Israel \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/il/company",
    "docsUrl": "https://docs.verifik.co/business-validation/israel-company-lookup/",
    "popularityRank": 203,
    "isPopular": true
  },
  {
    "id": "pt__v2_pt_company",
    "country": "Portugal",
    "iso": "PT",
    "cat": "companies",
    "name": "Portugal \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/pt/company",
    "docsUrl": "https://docs.verifik.co/business-validation/portugal-company-lookup/",
    "popularityRank": 204,
    "isPopular": true
  },
  {
    "id": "ee__v2_ee_company",
    "country": "Estonia",
    "iso": "EE",
    "cat": "companies",
    "name": "Estonia \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/ee/company",
    "docsUrl": "https://docs.verifik.co/business-validation/estonia-company-lookup/",
    "popularityRank": 205,
    "isPopular": true
  },
  {
    "id": "lv__v2_lv_company",
    "country": "Latvia",
    "iso": "LV",
    "cat": "companies",
    "name": "Latvia \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/lv/company",
    "docsUrl": "https://docs.verifik.co/business-validation/latvia-company-lookup/",
    "popularityRank": 206,
    "isPopular": true
  },
  {
    "id": "nz__v2_nz_company",
    "country": "New Zealand",
    "iso": "NZ",
    "cat": "companies",
    "name": "New Zealand \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/nz/company",
    "docsUrl": "https://docs.verifik.co/business-validation/new-zealand-company-lookup/",
    "popularityRank": 207,
    "isPopular": true
  },
  {
    "id": "sk__v2_sk_company",
    "country": "Slovakia",
    "iso": "SK",
    "cat": "companies",
    "name": "Slovakia \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/sk/company",
    "docsUrl": "https://docs.verifik.co/business-validation/slovakia-company-lookup/",
    "popularityRank": 208,
    "isPopular": true
  },
  {
    "id": "au__v2_au_company",
    "country": "Australia",
    "iso": "AU",
    "cat": "companies",
    "name": "Australia \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/au/company",
    "docsUrl": "https://docs.verifik.co/business-validation/australia-company-lookup/",
    "popularityRank": 209,
    "isPopular": true
  },
  {
    "id": "be__v2_be_company",
    "country": "Belgium",
    "iso": "BE",
    "cat": "companies",
    "name": "Belgium \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/be/company",
    "docsUrl": "https://docs.verifik.co/business-validation/belgium-company-lookup/",
    "popularityRank": 210,
    "isPopular": true
  },
  {
    "id": "cz__v2_cz_company",
    "country": "Czechia",
    "iso": "CZ",
    "cat": "companies",
    "name": "Czechia \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/cz/company",
    "docsUrl": "https://docs.verifik.co/business-validation/czechia-company-lookup/",
    "popularityRank": 211,
    "isPopular": true
  },
  {
    "id": "dk__v2_dk_company",
    "country": "Denmark",
    "iso": "DK",
    "cat": "companies",
    "name": "Denmark \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/dk/company",
    "docsUrl": "https://docs.verifik.co/business-validation/denmark-company-lookup/",
    "popularityRank": 212,
    "isPopular": true
  },
  {
    "id": "do__v2_do_company",
    "country": "Dominican Republic",
    "iso": "DO",
    "cat": "companies",
    "name": "Dominican Republic \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/do/company",
    "docsUrl": "https://docs.verifik.co/business-validation/dominican-republic-company-lookup/",
    "popularityRank": 213,
    "isPopular": true
  },
  {
    "id": "fi__v2_fi_company",
    "country": "Finland",
    "iso": "FI",
    "cat": "companies",
    "name": "Finland \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/fi/company",
    "docsUrl": "https://docs.verifik.co/business-validation/finland-company-lookup/",
    "popularityRank": 214,
    "isPopular": true
  },
  {
    "id": "jp__v2_jp_company",
    "country": "Japan",
    "iso": "JP",
    "cat": "companies",
    "name": "Japan \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/jp/company",
    "docsUrl": "https://docs.verifik.co/business-validation/japan-company-lookup/",
    "popularityRank": 215,
    "isPopular": true
  },
  {
    "id": "no__v2_no_company",
    "country": "Norway",
    "iso": "NO",
    "cat": "companies",
    "name": "Norway \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/no/company",
    "docsUrl": "https://docs.verifik.co/business-validation/norway-company-lookup/",
    "popularityRank": 216,
    "isPopular": true
  },
  {
    "id": "pl__v2_pl_company",
    "country": "Poland",
    "iso": "PL",
    "cat": "companies",
    "name": "Poland \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/pl/company",
    "docsUrl": "https://docs.verifik.co/business-validation/poland-company-lookup/",
    "popularityRank": 217,
    "isPopular": true
  },
  {
    "id": "pr__v2_pr_company",
    "country": "Puerto Rico",
    "iso": "PR",
    "cat": "companies",
    "name": "Puerto Rico \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/pr/company",
    "docsUrl": "https://docs.verifik.co/business-validation/puerto-rico-company-lookup/",
    "popularityRank": 218,
    "isPopular": true
  },
  {
    "id": "ro__v2_ro_company",
    "country": "Romania",
    "iso": "RO",
    "cat": "companies",
    "name": "Romania \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/ro/company",
    "docsUrl": "https://docs.verifik.co/business-validation/romania-company-lookup/",
    "popularityRank": 219,
    "isPopular": true
  },
  {
    "id": "sg__v2_sg_company",
    "country": "Singapore",
    "iso": "SG",
    "cat": "companies",
    "name": "Singapore \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/sg/company",
    "docsUrl": "https://docs.verifik.co/business-validation/singapore-company-lookup/",
    "popularityRank": 220,
    "isPopular": true
  },
  {
    "id": "co__v2_co_cedula_registraduria",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Citizen lookup via Registradur\xEDa (SCCRC)",
    "path": "GET /v2/co/cedula/registraduria",
    "docsUrl": "https://docs.verifik.co/identity/colombia-cedula-registraduria/",
    "popularityRank": 221
  },
  {
    "id": "co__v2_co_dian_proveedores_ficticios",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 Fictitious or insolvent suppliers (DIAN)",
    "path": "GET /v2/co/dian/proveedores-ficticios",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-fictitious-suppliers/",
    "popularityRank": 222
  },
  {
    "id": "co__v2_co_pep_candidatos",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 PEP electoral candidates",
    "path": "GET /v2/co/pep/candidatos",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-pep-electoral-candidates/",
    "popularityRank": 223
  },
  {
    "id": "co__v2_co_supersociedades_siis",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 Corporate information system (SIIS)",
    "path": "GET /v2/co/supersociedades/siis",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-siis/",
    "popularityRank": 224
  },
  {
    "id": "co__v2_co_consejo_profesional",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Electrical and mechanical engineering license",
    "path": "GET /v2/co/consejo-profesional",
    "docsUrl": "https://docs.verifik.co/identity/colombia-electrical-mechanical-license/",
    "popularityRank": 225
  },
  {
    "id": "co__v2_co_superfinanciera_concordatos",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 Financial insolvency and liquidation",
    "path": "GET /v2/co/superfinanciera/concordatos",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-financial-insolvency/",
    "popularityRank": 226
  },
  {
    "id": "co__v2_co_sst_licencia",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Occupational safety license (SST)",
    "path": "GET /v2/co/sst/licencia",
    "docsUrl": "https://docs.verifik.co/identity/colombia-sst-license/",
    "popularityRank": 227
  },
  {
    "id": "co__v2_co_pep_cuerpo_diplomatico",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 PEP diplomatic corps",
    "path": "GET /v2/co/pep/cuerpo-diplomatico",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-pep-diplomatic-corps/",
    "popularityRank": 228
  },
  {
    "id": "co__v2_co_pep_misiones_exterior",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 PEP foreign missions",
    "path": "GET /v2/co/pep/misiones-exterior",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-pep-foreign-missions/",
    "popularityRank": 229
  },
  {
    "id": "co__v2_co_pep_estructura_gobierno",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 PEP government structure",
    "path": "GET /v2/co/pep/estructura-gobierno",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-pep-government-structure/",
    "popularityRank": 230
  },
  {
    "id": "co__v2_co_pep_partidos_politicos",
    "country": "Colombia",
    "iso": "CO",
    "cat": "background",
    "name": "Colombia \u2014 PEP political party officials",
    "path": "GET /v2/co/pep/partidos-politicos",
    "docsUrl": "https://docs.verifik.co/background-check/colombia-pep-political-parties/",
    "popularityRank": 231
  },
  {
    "id": "co__v2_co_supersolidaria_sanciones",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 Solidarity-sector sanctions",
    "path": "GET /v2/co/supersolidaria/sanciones",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-solidarity-sanctions/",
    "popularityRank": 232
  },
  {
    "id": "co__v2_co_cpiq",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Chemical engineering license (CPIQ)",
    "path": "GET /v2/co/cpiq",
    "docsUrl": "https://docs.verifik.co/identity/colombia-chemical-engineering-license/",
    "popularityRank": 233
  },
  {
    "id": "pa__v2_pa_professional_jtia",
    "country": "Panama",
    "iso": "PA",
    "cat": "citizens",
    "name": "Panama \u2014 Engineering and architecture license (JTIA)",
    "path": "GET /v2/pa/professional/jtia",
    "docsUrl": "https://docs.verifik.co/identity/panama-jtia-license/",
    "popularityRank": 234,
    "isPopular": true
  },
  {
    "id": "pe__v2_pe_education_renacyt",
    "country": "Peru",
    "iso": "PE",
    "cat": "citizens",
    "name": "Peru \u2014 SUNEDU degrees and CONCYTEC RENACYT",
    "path": "GET /v2/pe/education/renacyt",
    "docsUrl": "https://docs.verifik.co/identity/peru-renacyt/",
    "popularityRank": 235
  },
  {
    "id": "co__v2_co_cpae",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Business administration license (CPAE)",
    "path": "GET /v2/co/cpae",
    "docsUrl": "https://docs.verifik.co/identity/colombia-cpae-license/",
    "popularityRank": 236
  },
  {
    "id": "co__v2_co_simit_comparendo",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIMIT - Subpoena Details",
    "path": "GET /v2/co/simit/comparendo",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/simit-comparendo-details/",
    "popularityRank": 237
  },
  {
    "id": "gl__v2_score_education",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "LATAM \u2014 Unified education and license score",
    "path": "GET /v2/score/education",
    "docsUrl": "https://docs.verifik.co/identity/latam-education-score/",
    "popularityRank": 238
  },
  {
    "id": "co__v2_co_simit_suspensiones",
    "country": "Colombia",
    "iso": "CO",
    "cat": "vehicles",
    "name": "SIMIT - License suspensions",
    "path": "GET /v2/co/simit/suspensiones",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/colombia/simit-suspensiones/",
    "popularityRank": 239
  },
  {
    "id": "co__v2_co_registraduria_serial",
    "country": "Colombia",
    "iso": "CO",
    "cat": "citizens",
    "name": "Colombia \u2014 Civil registry lookup by serial (SCCRC)",
    "path": "GET /v2/co/registraduria/serial",
    "docsUrl": "https://docs.verifik.co/identity/colombia-registraduria-serial/",
    "popularityRank": 240
  },
  {
    "id": "ec__v3_ec_vehiculo_placa",
    "country": "Ecuador",
    "iso": "EC",
    "cat": "vehicles",
    "name": "Ecuador \u2014 Vehicle by plate (v3)",
    "path": "GET /v3/ec/vehiculo/placa",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/ecuador/vehicle-by-plate-v3/",
    "popularityRank": 241,
    "isPopular": true
  },
  {
    "id": "gl__v2_look_ups_id_enrichment",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "Global - Phone Identity Enrichment",
    "path": "GET /v2/look-ups/id-enrichment",
    "docsUrl": "https://docs.verifik.co/identity/phone-identity-enrichment/",
    "popularityRank": 242
  },
  {
    "id": "us__v2_usa_vehicle",
    "country": "United States",
    "iso": "US",
    "cat": "vehicles",
    "name": "\u{1F1FA}\u{1F1F8} United States - Vehicle Information",
    "path": "GET /v2/usa/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/united-states/",
    "popularityRank": 243,
    "isPopular": true
  },
  {
    "id": "cl__v2_cl_health_worker",
    "country": "Chile",
    "iso": "CL",
    "cat": "citizens",
    "name": "Chile \u2014 Health Worker & Medical Professional Verification (SIS / RNPI)",
    "path": "GET /v2/cl/health-worker",
    "docsUrl": "https://docs.verifik.co/identity/chile-health-worker/",
    "popularityRank": 244
  },
  {
    "id": "gl__v2_eu_sanctions_map",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "EU Sanctions Map",
    "path": "GET /v2/eu-sanctions-map",
    "docsUrl": "https://docs.verifik.co/background-check/international/eu-sanctions-map/",
    "popularityRank": 245
  },
  {
    "id": "es__v2_es_vehicle",
    "country": "Spain",
    "iso": "ES",
    "cat": "vehicles",
    "name": "Spain",
    "path": "GET /v2/es/vehicle",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/spain/",
    "popularityRank": 246,
    "isPopular": true
  },
  {
    "id": "gl__v2_look_ups_phone_basic",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "Global - Phone Basic",
    "path": "GET /v2/look-ups/phone-basic",
    "docsUrl": "https://docs.verifik.co/identity/phone-basic/",
    "popularityRank": 247
  },
  {
    "id": "gl__v2_usa_kansas_driver_license",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "Kansas Driver License",
    "path": "GET /v2/usa/kansas/driver-license",
    "docsUrl": "https://docs.verifik.co/driver-validation/kansas-driver-license/",
    "popularityRank": 248
  },
  {
    "id": "pe__v2_pe_vehiculo_setare_arequipa",
    "country": "Peru",
    "iso": "PE",
    "cat": "vehicles",
    "name": "Peru - SETARE Arequipa Taxi Permit",
    "path": "GET /v2/pe/vehiculo/setare-arequipa",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/peru/setare-arequipa/",
    "popularityRank": 249
  },
  {
    "id": "gl__v2_look_ups_phone_social",
    "country": "Global",
    "iso": "GL",
    "cat": "citizens",
    "name": "Global - Phone Social",
    "path": "GET /v2/look-ups/phone-social",
    "docsUrl": "https://docs.verifik.co/identity/phone-social/",
    "popularityRank": 250
  },
  {
    "id": "pe__v2_pe_politically_exposed_persons",
    "country": "Peru",
    "iso": "PE",
    "cat": "background",
    "name": "Peru \u2014 Politically Exposed Persons (PEP / SBS 2660-2015 & 4349-2016)",
    "path": "GET /v2/pe/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/peru-politically-exposed-persons/",
    "popularityRank": 251,
    "isPopular": true
  },
  {
    "id": "gl__v2_crypto_fbi_lazarus",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Watchlist \u2014 FBI Lazarus crypto wallets",
    "path": "GET /v2/crypto/fbi-lazarus",
    "docsUrl": "https://docs.verifik.co/background-check/international/fbi-lazarus-crypto-wallets/",
    "popularityRank": 252
  },
  {
    "id": "gl__v2_anti_kleptocracy_visa",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Anti-Kleptocracy and Human Rights Visa Restrictions",
    "path": "GET /v2/anti-kleptocracy-visa",
    "docsUrl": "https://docs.verifik.co/background-check/international/anti-kleptocracy-visa/",
    "popularityRank": 253
  },
  {
    "id": "ar__v2_argentina_repet",
    "country": "Argentina",
    "iso": "AR",
    "cat": "background",
    "name": "Argentina RePET Sanctions",
    "path": "GET /v2/argentina-repet",
    "docsUrl": "https://docs.verifik.co/background-check/international/argentina-repet/",
    "popularityRank": 254
  },
  {
    "id": "gl__v2_australia_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Australian Sanctions Consolidated List",
    "path": "GET /v2/australia-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/australia-sanctions/",
    "popularityRank": 255
  },
  {
    "id": "gl__v2_austria_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Austrian National Bank Terrorism Financing Restrictions",
    "path": "GET /v2/austria-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/austria-sanctions/",
    "popularityRank": 256
  },
  {
    "id": "gl__v2_azerbaijan_fms_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Azerbaijan Domestic List",
    "path": "GET /v2/azerbaijan-fms-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/azerbaijan-fms-sanctions/",
    "popularityRank": 257
  },
  {
    "id": "gl__v2_by_politically_exposed_persons",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Belarus \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/by/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/belarus-politically-exposed-persons/",
    "popularityRank": 258
  },
  {
    "id": "gl__v2_belgium_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Belgian Financial Sanctions",
    "path": "GET /v2/belgium-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/belgium-sanctions/",
    "popularityRank": 259
  },
  {
    "id": "be__v2_be_politically_exposed_persons",
    "country": "Belgium",
    "iso": "BE",
    "cat": "background",
    "name": "Belgium \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/be/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/belgium-politically-exposed-persons/",
    "popularityRank": 260
  },
  {
    "id": "bo__v2_bo_politically_exposed_persons",
    "country": "Bolivia",
    "iso": "BO",
    "cat": "background",
    "name": "Bolivia \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/bo/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/bolivia-politically-exposed-persons/",
    "popularityRank": 261
  },
  {
    "id": "gl__v2_bulgaria_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Bulgarian Persons of Interest",
    "path": "GET /v2/bulgaria-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/bulgaria-sanctions/",
    "popularityRank": 262
  },
  {
    "id": "ca__v2_ca_politically_exposed_persons",
    "country": "Canada",
    "iso": "CA",
    "cat": "background",
    "name": "Canada \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/ca/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/canada-politically-exposed-persons/",
    "popularityRank": 263
  },
  {
    "id": "gl__v2_canada_autonomous_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Canadian Consolidated Autonomous Sanctions List",
    "path": "GET /v2/canada-autonomous-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/canada-autonomous-sanctions/",
    "popularityRank": 264
  },
  {
    "id": "gl__v2_canada_facfoa",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Canadian Freezing Assets of Corrupt Foreign Officials Act",
    "path": "GET /v2/canada-facfoa",
    "docsUrl": "https://docs.verifik.co/background-check/international/canada-facfoa/",
    "popularityRank": 265
  },
  {
    "id": "gl__v2_canada_terrorist_entities",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Canadian Listed Terrorist Entities",
    "path": "GET /v2/canada-terrorist-entities",
    "docsUrl": "https://docs.verifik.co/background-check/international/canada-terrorist-entities/",
    "popularityRank": 266
  },
  {
    "id": "gl__v2_canada_nro",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Canadian Named Research Organizations",
    "path": "GET /v2/canada-nro",
    "docsUrl": "https://docs.verifik.co/background-check/international/canada-nro/",
    "popularityRank": 267
  },
  {
    "id": "gl__v2_cbp_wro",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "CBP Withhold Release Orders and Findings",
    "path": "GET /v2/cbp-wro",
    "docsUrl": "https://docs.verifik.co/background-check/international/cbp-wro/",
    "popularityRank": 268
  },
  {
    "id": "gl__v2_china_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "China Sanctions Research",
    "path": "GET /v2/china-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/china-sanctions/",
    "popularityRank": 269
  },
  {
    "id": "co__v2_co_rues",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 RUES business lookup (v2 path)",
    "path": "GET /v2/co/rues",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-rues-v2/",
    "popularityRank": 270
  },
  {
    "id": "co__v2_co_rues_complete",
    "country": "Colombia",
    "iso": "CO",
    "cat": "companies",
    "name": "Colombia \u2014 RUES complete lookup (v2, legacy)",
    "path": "GET /v2/co/rues/complete",
    "docsUrl": "https://docs.verifik.co/business-validation/colombia-rues-complete-v2/",
    "popularityRank": 271
  },
  {
    "id": "cr__v2_cr_politically_exposed_persons",
    "country": "Costa Rica",
    "iso": "CR",
    "cat": "background",
    "name": "Costa Rica \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/cr/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/costa-rica-politically-exposed-persons/",
    "popularityRank": 272
  },
  {
    "id": "gl__v2_check_lists_post",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Create a checklist",
    "path": "POST /v2/check-lists",
    "docsUrl": "https://docs.verifik.co/check-list/create-a-check-list/",
    "popularityRank": 273
  },
  {
    "id": "gl__v2_cu_politically_exposed_persons",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Cuba \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/cu/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/cuba-politically-exposed-persons/",
    "popularityRank": 274
  },
  {
    "id": "gl__v2_czech_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Czech Republic National Sanctions",
    "path": "GET /v2/czech-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/czech-sanctions/",
    "popularityRank": 275
  },
  {
    "id": "gl__v2_check_lists_id",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Delete a checklist",
    "path": "DELETE /v2/check-lists/{id}",
    "docsUrl": "https://docs.verifik.co/check-list/delete-a-check-list/",
    "popularityRank": 276
  },
  {
    "id": "ec__v2_ec_politically_exposed_persons",
    "country": "Ecuador",
    "iso": "EC",
    "cat": "background",
    "name": "Ecuador \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/ec/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/ecuador-politically-exposed-persons/",
    "popularityRank": 277
  },
  {
    "id": "gl__v2_egypt_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Egypt Domestic Terrorist List",
    "path": "GET /v2/egypt-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/egypt-terrorists/",
    "popularityRank": 278
  },
  {
    "id": "sv__v2_sv_politically_exposed_persons",
    "country": "El Salvador",
    "iso": "SV",
    "cat": "background",
    "name": "El Salvador \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/sv/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/el-salvador-politically-exposed-persons/",
    "popularityRank": 279
  },
  {
    "id": "gl__v2_estonia_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Estonia International Sanctions Act List",
    "path": "GET /v2/estonia-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/estonia-sanctions/",
    "popularityRank": 280
  },
  {
    "id": "ee__v2_ee_politically_exposed_persons",
    "country": "Estonia",
    "iso": "EE",
    "cat": "background",
    "name": "Estonia \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/ee/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/estonia-politically-exposed-persons/",
    "popularityRank": 281
  },
  {
    "id": "gl__v2_eu_travel_bans",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "EU Consolidated Travel Bans",
    "path": "GET /v2/eu-travel-bans",
    "docsUrl": "https://docs.verifik.co/background-check/international/eu-travel-bans/",
    "popularityRank": 282
  },
  {
    "id": "gl__v2_eu_council_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "EU Council Official Journal Sanctioned Entities",
    "path": "GET /v2/eu-council-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/eu-council-sanctions/",
    "popularityRank": 283
  },
  {
    "id": "gl__v2_esma_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "EU ESMA Sanctions",
    "path": "GET /v2/esma-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/esma-sanctions/",
    "popularityRank": 284
  },
  {
    "id": "gl__v2_esma_suspensions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "EU ESMA Suspensions and Removals",
    "path": "GET /v2/esma-suspensions",
    "docsUrl": "https://docs.verifik.co/background-check/international/esma-suspensions/",
    "popularityRank": 285
  },
  {
    "id": "gl__v2_fincen_special_measures",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "FinCEN 311 and 9714 Special Measures",
    "path": "GET /v2/fincen-special-measures",
    "docsUrl": "https://docs.verifik.co/background-check/international/fincen-special-measures/",
    "popularityRank": 286
  },
  {
    "id": "fi__v2_fi_politically_exposed_persons",
    "country": "Finland",
    "iso": "FI",
    "cat": "background",
    "name": "Finland \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/fi/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/finland-politically-exposed-persons/",
    "popularityRank": 287
  },
  {
    "id": "gl__v2_france_amf_blacklist",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "France AMF Illegal Financial Services List",
    "path": "GET /v2/france-amf-blacklist",
    "docsUrl": "https://docs.verifik.co/background-check/international/france-amf-blacklist/",
    "popularityRank": 288
  },
  {
    "id": "gl__v2_france_amf_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "France AMF Regulatory Sanctions",
    "path": "GET /v2/france-amf-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/france-amf-sanctions/",
    "popularityRank": 289
  },
  {
    "id": "fr__v2_fr_politically_exposed_persons",
    "country": "France",
    "iso": "FR",
    "cat": "background",
    "name": "France \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/fr/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/france-politically-exposed-persons/",
    "popularityRank": 290
  },
  {
    "id": "gl__v2_france_gels_avoirs",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "French National Asset Freezing System",
    "path": "GET /v2/france-gels-avoirs",
    "docsUrl": "https://docs.verifik.co/background-check/international/france-gels-avoirs/",
    "popularityRank": 291
  },
  {
    "id": "gl__v2_georgia_otkhozoria_tatunashvili",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Georgian Otkhozoria\u2013Tatunashvili List",
    "path": "GET /v2/georgia-otkhozoria-tatunashvili",
    "docsUrl": "https://docs.verifik.co/background-check/international/georgia-otkhozoria-tatunashvili/",
    "popularityRank": 292
  },
  {
    "id": "gl__v2_bka_wanted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Germany BKA Wanted Fugitives",
    "path": "GET /v2/bka-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/bka-wanted/",
    "popularityRank": 293
  },
  {
    "id": "de__v2_de_politically_exposed_persons",
    "country": "Germany",
    "iso": "DE",
    "cat": "background",
    "name": "Germany \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/de/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/germany-politically-exposed-persons/",
    "popularityRank": 294
  },
  {
    "id": "gl__v2_world_pep",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Global \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/world/pep",
    "docsUrl": "https://docs.verifik.co/background-check/world-politically-exposed-persons/",
    "popularityRank": 295
  },
  {
    "id": "gt__v2_gt_politically_exposed_persons",
    "country": "Guatemala",
    "iso": "GT",
    "cat": "background",
    "name": "Guatemala \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/gt/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/guatemala-politically-exposed-persons/",
    "popularityRank": 296
  },
  {
    "id": "gl__v2_guernsey_gfsc_prohibitions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Guernsey FSC Prohibitions and Disqualified Directors",
    "path": "GET /v2/guernsey-gfsc-prohibitions",
    "docsUrl": "https://docs.verifik.co/background-check/international/guernsey-gfsc-prohibitions/",
    "popularityRank": 297
  },
  {
    "id": "hn__v2_hn_politically_exposed_persons",
    "country": "Honduras",
    "iso": "HN",
    "cat": "background",
    "name": "Honduras \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/hn/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/honduras-politically-exposed-persons/",
    "popularityRank": 298
  },
  {
    "id": "gl__v2_is_politically_exposed_persons",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Iceland \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/is/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/iceland-politically-exposed-persons/",
    "popularityRank": 299
  },
  {
    "id": "gl__v2_india_nse_debarred",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "India NSE Debarred Entities",
    "path": "GET /v2/india-nse-debarred",
    "docsUrl": "https://docs.verifik.co/background-check/international/india-nse-debarred/",
    "popularityRank": 300
  },
  {
    "id": "gl__v2_india_mha_banned",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Indian Ministry of Home Affairs Banned Organizations",
    "path": "GET /v2/india-mha-banned",
    "docsUrl": "https://docs.verifik.co/background-check/international/india-mha-banned/",
    "popularityRank": 301
  },
  {
    "id": "gl__v2_indonesia_dttot",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Indonesian List of Suspected Terrorists (DTTOT)",
    "path": "GET /v2/indonesia-dttot",
    "docsUrl": "https://docs.verifik.co/background-check/international/indonesia-dttot/",
    "popularityRank": 302
  },
  {
    "id": "gl__v2_iran_mfa_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Iran Sanctions List",
    "path": "GET /v2/iran-mfa-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/iran-mfa-sanctions/",
    "popularityRank": 303
  },
  {
    "id": "gl__v2_ireland_unlawful_organisations",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Ireland Unlawful Organisation Suppression Orders",
    "path": "GET /v2/ireland-unlawful-organisations",
    "docsUrl": "https://docs.verifik.co/background-check/international/ireland-unlawful-organisations/",
    "popularityRank": 304
  },
  {
    "id": "gl__v2_isle_of_man_disqualified",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Isle of Man FSA Disqualified Directors",
    "path": "GET /v2/isle-of-man-disqualified",
    "docsUrl": "https://docs.verifik.co/background-check/international/isle-of-man-disqualified/",
    "popularityRank": 305
  },
  {
    "id": "gl__v2_israel_crypto_seizures",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Israel Sanctioned Crypto Wallets List",
    "path": "GET /v2/israel-crypto-seizures",
    "docsUrl": "https://docs.verifik.co/background-check/international/israel-crypto-seizures/",
    "popularityRank": 306
  },
  {
    "id": "gl__v2_israel_mod_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Israel Terrorist Organizations and Unauthorized Associations",
    "path": "GET /v2/israel-mod-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/israel-mod-terrorists/",
    "popularityRank": 307
  },
  {
    "id": "gl__v2_israel_nbctf_wmd",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Israel WMD Distribution and Financing Designations",
    "path": "GET /v2/israel-nbctf-wmd",
    "docsUrl": "https://docs.verifik.co/background-check/international/israel-nbctf-wmd/",
    "popularityRank": 308
  },
  {
    "id": "gl__v2_japan_mof_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Japan Economic Sanctions and List of Eligible People",
    "path": "GET /v2/japan-mof-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/japan-mof-sanctions/",
    "popularityRank": 309
  },
  {
    "id": "gl__v2_japan_meti_end_user",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Japan METI End User List",
    "path": "GET /v2/japan-meti-end-user",
    "docsUrl": "https://docs.verifik.co/background-check/international/japan-meti-end-user/",
    "popularityRank": 310
  },
  {
    "id": "gl__v2_kazakhstan_afm_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Kazakh Terrorist and Terror Financing Lists",
    "path": "GET /v2/kazakhstan-afm-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/kazakhstan-afm-sanctions/",
    "popularityRank": 311
  },
  {
    "id": "gl__v2_kyrgyzstan_sfis_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Kyrgyz National List",
    "path": "GET /v2/kyrgyzstan-sfis-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/kyrgyzstan-sfis-sanctions/",
    "popularityRank": 312
  },
  {
    "id": "gl__v2_latvia_fiu_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Latvia FIU Sanctions",
    "path": "GET /v2/latvia-fiu-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/latvia-fiu-sanctions/",
    "popularityRank": 313
  },
  {
    "id": "gl__v2_latvia_magnitsky",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Latvia Magnitsky Law Sanctions List",
    "path": "GET /v2/latvia-magnitsky",
    "docsUrl": "https://docs.verifik.co/background-check/international/latvia-magnitsky/",
    "popularityRank": 314
  },
  {
    "id": "lv__v2_lv_politically_exposed_persons",
    "country": "Latvia",
    "iso": "LV",
    "cat": "background",
    "name": "Latvia \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/lv/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/latvia-politically-exposed-persons/",
    "popularityRank": 315
  },
  {
    "id": "gl__v2_check_lists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "List checklists",
    "path": "GET /v2/check-lists",
    "docsUrl": "https://docs.verifik.co/check-list/list-all-check-lists/",
    "popularityRank": 316
  },
  {
    "id": "gl__v2_lithuania_magnitsky",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Lithuania Designated Persons \u2013 Magnitsky Amendments",
    "path": "GET /v2/lithuania-magnitsky",
    "docsUrl": "https://docs.verifik.co/background-check/international/lithuania-magnitsky/",
    "popularityRank": 317
  },
  {
    "id": "gl__v2_lithuania_lb_blacklist",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Lithuania Illegal Financial Services",
    "path": "GET /v2/lithuania-lb-blacklist",
    "docsUrl": "https://docs.verifik.co/background-check/international/lithuania-lb-blacklist/",
    "popularityRank": 318
  },
  {
    "id": "gl__v2_lithuania_lpt_blocklist",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Lithuania Illegal Gambling Operators",
    "path": "GET /v2/lithuania-lpt-blocklist",
    "docsUrl": "https://docs.verifik.co/background-check/international/lithuania-lpt-blocklist/",
    "popularityRank": 319
  },
  {
    "id": "gl__v2_lt_politically_exposed_persons",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Lithuania \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/lt/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/lithuania-politically-exposed-persons/",
    "popularityRank": 320
  },
  {
    "id": "gl__v2_lithuania_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Lithuanian International Sanctions",
    "path": "GET /v2/lithuania-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/lithuania-sanctions/",
    "popularityRank": 321
  },
  {
    "id": "gl__v2_luxembourg_cssf_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Luxembourg Administrative Sanctions",
    "path": "GET /v2/luxembourg-cssf-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/luxembourg-cssf-sanctions/",
    "popularityRank": 322
  },
  {
    "id": "gl__v2_malaysia_bnm_fca",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Malaysia Financial Consumer Alert List",
    "path": "GET /v2/malaysia-bnm-fca",
    "docsUrl": "https://docs.verifik.co/background-check/international/malaysia-bnm-fca/",
    "popularityRank": 323
  },
  {
    "id": "gl__v2_malaysia_moha_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Malaysia MOHA Sanctions List",
    "path": "GET /v2/malaysia-moha-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/malaysia-moha-sanctions/",
    "popularityRank": 324
  },
  {
    "id": "gl__v2_malaysia_sc_aob",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Malaysia Securities Commission AOB Enforcements",
    "path": "GET /v2/malaysia-sc-aob",
    "docsUrl": "https://docs.verifik.co/background-check/international/malaysia-sc-aob/",
    "popularityRank": 325
  },
  {
    "id": "gl__v2_malaysia_sc_investor_alert",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Malaysia Securities Commission Investor Alert List",
    "path": "GET /v2/malaysia-sc-investor-alert",
    "docsUrl": "https://docs.verifik.co/background-check/international/malaysia-sc-investor-alert/",
    "popularityRank": 326
  },
  {
    "id": "mx__v2_mx_ine_ocr",
    "country": "Mexico",
    "iso": "MX",
    "cat": "citizens",
    "name": "Mexico \u2014 INE OCR",
    "path": "POST /v2/mx/ine/ocr",
    "docsUrl": "https://docs.verifik.co/identity/mexico-ine-ocr/",
    "popularityRank": 327
  },
  {
    "id": "mx__v2_mx_politically_exposed_persons",
    "country": "Mexico",
    "iso": "MX",
    "cat": "background",
    "name": "Mexico \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/mx/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/mexico-politically-exposed-persons/",
    "popularityRank": 328
  },
  {
    "id": "gl__v2_moldova_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Moldovan Sanctions \u2013 Terrorism and WMD",
    "path": "GET /v2/moldova-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/moldova-sanctions/",
    "popularityRank": 329
  },
  {
    "id": "gl__v2_monaco_gel_fonds",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Monaco National Fund Freezing List",
    "path": "GET /v2/monaco-gel-fonds",
    "docsUrl": "https://docs.verifik.co/background-check/international/monaco-gel-fonds/",
    "popularityRank": 330
  },
  {
    "id": "gl__v2_nepal_fiu_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Nepal Prohibited Persons or Groups",
    "path": "GET /v2/nepal-fiu-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/nepal-fiu-sanctions/",
    "popularityRank": 331
  },
  {
    "id": "gl__v2_netherlands_terrorist_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Netherlands National Sanctionlist Terrorism",
    "path": "GET /v2/netherlands-terrorist-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/netherlands-terrorist-sanctions/",
    "popularityRank": 332
  },
  {
    "id": "gl__v2_politie_opsporingslijst",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Netherlands Police Nationale Opsporingslijst",
    "path": "GET /v2/politie-opsporingslijst",
    "docsUrl": "https://docs.verifik.co/background-check/international/politie-opsporingslijst/",
    "popularityRank": 333
  },
  {
    "id": "nl__v2_nl_politically_exposed_persons",
    "country": "Netherlands",
    "iso": "NL",
    "cat": "background",
    "name": "Netherlands \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/nl/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/netherlands-politically-exposed-persons/",
    "popularityRank": 334
  },
  {
    "id": "gl__v2_new_zealand_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "New Zealand Designated Terrorist Entities",
    "path": "GET /v2/new-zealand-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/new-zealand-terrorists/",
    "popularityRank": 335
  },
  {
    "id": "gl__v2_new_zealand_russia_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "New Zealand Russia Sanctions",
    "path": "GET /v2/new-zealand-russia-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/new-zealand-russia-sanctions/",
    "popularityRank": 336
  },
  {
    "id": "ni__v2_ni_politically_exposed_persons",
    "country": "Nicaragua",
    "iso": "NI",
    "cat": "background",
    "name": "Nicaragua \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/ni/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/nicaragua-politically-exposed-persons/",
    "popularityRank": 337
  },
  {
    "id": "gl__v2_nigeria_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Nigeria Sanctions List",
    "path": "GET /v2/nigeria-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/nigeria-sanctions/",
    "popularityRank": 338
  },
  {
    "id": "gl__v2_norges_bank_exclusions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Norges Bank Observation and Exclusion",
    "path": "GET /v2/norges-bank-exclusions",
    "docsUrl": "https://docs.verifik.co/background-check/international/norges-bank-exclusions/",
    "popularityRank": 339
  },
  {
    "id": "no__v2_no_politically_exposed_persons",
    "country": "Norway",
    "iso": "NO",
    "cat": "background",
    "name": "Norway \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/no/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/norway-politically-exposed-persons/",
    "popularityRank": 340
  },
  {
    "id": "gl__v2_ohchr_settlements",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "OHCHR Companies Linked to Settlements in the West Bank",
    "path": "GET /v2/ohchr-settlements",
    "docsUrl": "https://docs.verifik.co/background-check/international/ohchr-settlements/",
    "popularityRank": 341
  },
  {
    "id": "gl__v2_pakistan_nacta_proscribed",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Pakistan NACTA Proscribed Persons",
    "path": "GET /v2/pakistan-nacta-proscribed",
    "docsUrl": "https://docs.verifik.co/background-check/international/pakistan-nacta-proscribed/",
    "popularityRank": 342
  },
  {
    "id": "gl__v2_palestine_pma_freezing",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Palestine Monetary Authority Local Freezing List",
    "path": "GET /v2/palestine-pma-freezing",
    "docsUrl": "https://docs.verifik.co/background-check/international/palestine-pma-freezing/",
    "popularityRank": 343
  },
  {
    "id": "pa__v2_pa_health_worker",
    "country": "Panama",
    "iso": "PA",
    "cat": "citizens",
    "name": "Panama \u2014 Health Worker & Medical Professional Verification (MINSA / Consejo T\xE9cnico de Salud)",
    "path": "GET /v2/pa/health-worker",
    "docsUrl": "https://docs.verifik.co/identity/panama-health-worker/",
    "popularityRank": 344
  },
  {
    "id": "pa__v2_pa_lawyer_idoneidad",
    "country": "Panama",
    "iso": "PA",
    "cat": "citizens",
    "name": "Panama \u2014 Lawyer idoneidad",
    "path": "GET /v2/pa/lawyer/idoneidad",
    "docsUrl": "https://docs.verifik.co/identity/panama-lawyer-idoneidad/",
    "popularityRank": 345
  },
  {
    "id": "pa__v2_pa_politically_exposed_persons",
    "country": "Panama",
    "iso": "PA",
    "cat": "background",
    "name": "Panama \u2014 Politically Exposed Persons (PEP / Ley 23 de 2015 & SBP 10-2015)",
    "path": "GET /v2/pa/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/panama-politically-exposed-persons/",
    "popularityRank": 346
  },
  {
    "id": "py__v2_py_politically_exposed_persons",
    "country": "Paraguay",
    "iso": "PY",
    "cat": "background",
    "name": "Paraguay \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/py/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/paraguay-politically-exposed-persons/",
    "popularityRank": 347
  },
  {
    "id": "pe__v2_pe_vehiculo_captura_lima",
    "country": "Peru",
    "iso": "PE",
    "cat": "vehicles",
    "name": "Peru - Vehicle Capture Order (SAT Lima)",
    "path": "GET /v2/pe/vehiculo/captura-lima",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/peru/captura-lima/",
    "popularityRank": 348
  },
  {
    "id": "pe__v2_pe_vehiculo_inspeccion_tecnica",
    "country": "Peru",
    "iso": "PE",
    "cat": "vehicles",
    "name": "Peru - Vehicle Technical Inspection (CITV)",
    "path": "GET /v2/pe/vehiculo/inspeccion-tecnica",
    "docsUrl": "https://docs.verifik.co/vehicle-validation/peru/inspeccion-tecnica/",
    "popularityRank": 349
  },
  {
    "id": "gl__v2_philippines_procor_wanted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Philippines Most Wanted \u2013 Cordillera Region",
    "path": "GET /v2/philippines-procor-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/philippines-procor-wanted/",
    "popularityRank": 350
  },
  {
    "id": "gl__v2_philippines_sec_advisories",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Philippines SEC Advisories",
    "path": "GET /v2/philippines-sec-advisories",
    "docsUrl": "https://docs.verifik.co/background-check/international/philippines-sec-advisories/",
    "popularityRank": 351
  },
  {
    "id": "pl__v2_pl_politically_exposed_persons",
    "country": "Poland",
    "iso": "PL",
    "cat": "background",
    "name": "Poland \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/pl/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/poland-politically-exposed-persons/",
    "popularityRank": 352
  },
  {
    "id": "gl__v2_poland_mswia_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Polish List of Persons and Entities Subject to Sanctions",
    "path": "GET /v2/poland-mswia-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/poland-mswia-sanctions/",
    "popularityRank": 353
  },
  {
    "id": "gl__v2_poland_giif_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Polish Sanctions \u2013 Money Laundering and Terror Financing",
    "path": "GET /v2/poland-giif-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/poland-giif-sanctions/",
    "popularityRank": 354
  },
  {
    "id": "gl__v2_qatar_natc_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Qatar Unified Record of Sanctioned Persons and Entities",
    "path": "GET /v2/qatar-natc-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/qatar-natc-sanctions/",
    "popularityRank": 355
  },
  {
    "id": "gl__v2_romania_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Romania Suspected Terrorists under Decision 1.272/2005",
    "path": "GET /v2/romania-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/romania-terrorists/",
    "popularityRank": 356
  },
  {
    "id": "gl__v2_serbia_apml_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Serbian Domestic List of Designated Persons",
    "path": "GET /v2/serbia-apml-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/serbia-apml-sanctions/",
    "popularityRank": 357
  },
  {
    "id": "gl__v2_singapore_mas_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Singapore Targeted Financial Sanctions",
    "path": "GET /v2/singapore-mas-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/singapore-mas-sanctions/",
    "popularityRank": 358
  },
  {
    "id": "gl__v2_south_africa_fic_tfs",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "South Africa Targeted Financial Sanctions",
    "path": "GET /v2/south-africa-fic-tfs",
    "docsUrl": "https://docs.verifik.co/background-check/international/south-africa-fic-tfs/",
    "popularityRank": 359
  },
  {
    "id": "gl__v2_south_africa_wanted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "South Africa Wanted Persons",
    "path": "GET /v2/south-africa-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/south-africa-wanted/",
    "popularityRank": 360
  },
  {
    "id": "es__v2_spain_police_wanted",
    "country": "Spain",
    "iso": "ES",
    "cat": "background",
    "name": "Spain National Police Most Wanted List",
    "path": "GET /v2/spain-police-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/spain-police-wanted/",
    "popularityRank": 361
  },
  {
    "id": "es__v2_es_politically_exposed_persons",
    "country": "Spain",
    "iso": "ES",
    "cat": "background",
    "name": "Spain \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/es/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/spain-politically-exposed-persons/",
    "popularityRank": 362
  },
  {
    "id": "gl__v2_cuba_restricted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "State Department Cuba Restricted List",
    "path": "GET /v2/cuba-restricted",
    "docsUrl": "https://docs.verifik.co/background-check/international/cuba-restricted/",
    "popularityRank": 363
  },
  {
    "id": "se__v2_se_politically_exposed_persons",
    "country": "Sweden",
    "iso": "SE",
    "cat": "background",
    "name": "Sweden \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/se/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/sweden-politically-exposed-persons/",
    "popularityRank": 364
  },
  {
    "id": "gl__v2_switzerland_finma_rulings",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Swiss FINMA Final Rulings",
    "path": "GET /v2/switzerland-finma-rulings",
    "docsUrl": "https://docs.verifik.co/background-check/international/switzerland-finma-rulings/",
    "popularityRank": 365
  },
  {
    "id": "gl__v2_switzerland_finma_warning",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Swiss FINMA Warning List",
    "path": "GET /v2/switzerland-finma-warning",
    "docsUrl": "https://docs.verifik.co/background-check/international/switzerland-finma-warning/",
    "popularityRank": 366
  },
  {
    "id": "gl__v2_switzerland_seco_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Swiss SECO Sanctions and Embargoes",
    "path": "GET /v2/switzerland-seco-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/switzerland-seco-sanctions/",
    "popularityRank": 367
  },
  {
    "id": "gl__v2_thailand_amlo_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Thailand Designated Persons List",
    "path": "GET /v2/thailand-amlo-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/thailand-amlo-sanctions/",
    "popularityRank": 368
  },
  {
    "id": "tt__v2_tt_company",
    "country": "Trinidad and Tobago",
    "iso": "TT",
    "cat": "companies",
    "name": "Trinidad and Tobago \u2014 Business & Corporate Registry Lookup (KYB)",
    "path": "GET /v2/tt/company",
    "docsUrl": "https://docs.verifik.co/business-validation/trinidad-and-tobago-company-lookup/",
    "popularityRank": 369
  },
  {
    "id": "gl__v2_turkey_masak_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "T\xFCrkiye Asset Freezing Sanctions List (MASAK)",
    "path": "GET /v2/turkey-masak-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/turkey-masak-sanctions/",
    "popularityRank": 370
  },
  {
    "id": "gl__v2_turkey_terror_wanted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "T\xFCrkiye Ministry of Interior Terrorist Wanted List",
    "path": "GET /v2/turkey-terror-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/turkey-terror-wanted/",
    "popularityRank": 371
  },
  {
    "id": "gl__v2_uk_disqualified_directors",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "UK Companies House Disqualified Directors",
    "path": "GET /v2/uk-disqualified-directors",
    "docsUrl": "https://docs.verifik.co/background-check/international/uk-disqualified-directors/",
    "popularityRank": 372
  },
  {
    "id": "gl__v2_ofsi_investment_bans",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "UK HMT/OFSI Investment Bans",
    "path": "GET /v2/ofsi-investment-bans",
    "docsUrl": "https://docs.verifik.co/background-check/international/ofsi-investment-bans/",
    "popularityRank": 373
  },
  {
    "id": "gl__v2_nca_most_wanted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "UK NCA Most Wanted",
    "path": "GET /v2/nca-most-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/nca-most-wanted/",
    "popularityRank": 374
  },
  {
    "id": "gl__v2_uk_proscribed_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "UK Proscribed Terrorist Groups or Organizations",
    "path": "GET /v2/uk-proscribed-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/uk-proscribed-terrorists/",
    "popularityRank": 375
  },
  {
    "id": "gl__v2_ukraine_nsdc_sanctions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Ukraine NSDC State Register of Sanctions",
    "path": "GET /v2/ukraine-nsdc-sanctions",
    "docsUrl": "https://docs.verifik.co/background-check/international/ukraine-nsdc-sanctions/",
    "popularityRank": 376
  },
  {
    "id": "gl__v2_ukraine_sfms_blacklist",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Ukraine SFMS Blacklist",
    "path": "GET /v2/ukraine-sfms-blacklist",
    "docsUrl": "https://docs.verifik.co/background-check/international/ukraine-sfms-blacklist/",
    "popularityRank": 377
  },
  {
    "id": "gl__v2_uae_local_terrorists",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "United Arab Emirates Local Terrorist List",
    "path": "GET /v2/uae-local-terrorists",
    "docsUrl": "https://docs.verifik.co/background-check/international/uae-local-terrorists/",
    "popularityRank": 378
  },
  {
    "id": "us__v2_passport_us_entries",
    "country": "United States",
    "iso": "US",
    "cat": "background",
    "name": "United States - Passport & U.S. entries",
    "path": "GET /v2/passport/us/entries",
    "docsUrl": "https://docs.verifik.co/background-check/united-states-passport-entries/",
    "popularityRank": 379
  },
  {
    "id": "uy__v2_uy_politically_exposed_persons",
    "country": "Uruguay",
    "iso": "UY",
    "cat": "background",
    "name": "Uruguay \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/uy/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/uruguay-politically-exposed-persons/",
    "popularityRank": 380
  },
  {
    "id": "gl__v2_ddtc_aeca_debarments",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US DDTC AECA Debarments",
    "path": "GET /v2/ddtc-aeca-debarments",
    "docsUrl": "https://docs.verifik.co/background-check/international/ddtc-aeca-debarments/",
    "popularityRank": 381
  },
  {
    "id": "gl__v2_ddtc_penalties",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US DDTC Penalties and Oversight Agreements",
    "path": "GET /v2/ddtc-penalties",
    "docsUrl": "https://docs.verifik.co/background-check/international/ddtc-penalties/",
    "popularityRank": 382
  },
  {
    "id": "gl__v2_dod_chinese_military_companies",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US DoD Chinese Military Companies",
    "path": "GET /v2/dod-chinese-military-companies",
    "docsUrl": "https://docs.verifik.co/background-check/international/dod-chinese-military-companies/",
    "popularityRank": 383
  },
  {
    "id": "gl__v2_fcc_covered_list",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US FCC Covered List",
    "path": "GET /v2/fcc-covered-list",
    "docsUrl": "https://docs.verifik.co/background-check/international/fcc-covered-list/",
    "popularityRank": 384
  },
  {
    "id": "gl__v2_fdic_failed_banks",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US FDIC Failed Banks",
    "path": "GET /v2/fdic-failed-banks",
    "docsUrl": "https://docs.verifik.co/background-check/international/fdic-failed-banks/",
    "popularityRank": 385
  },
  {
    "id": "gl__v2_fed_reserve_actions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US Federal Reserve Enforcement Actions",
    "path": "GET /v2/fed-reserve-actions",
    "docsUrl": "https://docs.verifik.co/background-check/international/fed-reserve-actions/",
    "popularityRank": 386
  },
  {
    "id": "gl__v2_finra_actions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US FINRA Enforcement Actions",
    "path": "GET /v2/finra-actions",
    "docsUrl": "https://docs.verifik.co/background-check/international/finra-actions/",
    "popularityRank": 387
  },
  {
    "id": "gl__v2_ice_most_wanted",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US ICE Most Wanted Fugitives",
    "path": "GET /v2/ice-most-wanted",
    "docsUrl": "https://docs.verifik.co/background-check/international/ice-most-wanted/",
    "popularityRank": 388
  },
  {
    "id": "gl__v2_occ_actions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US OCC Enforcement Actions",
    "path": "GET /v2/occ-actions",
    "docsUrl": "https://docs.verifik.co/background-check/international/occ-actions/",
    "popularityRank": 389
  },
  {
    "id": "gl__v2_bis_antiboycott_requesters",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US Office of Antiboycott Compliance Requester List",
    "path": "GET /v2/bis-antiboycott-requesters",
    "docsUrl": "https://docs.verifik.co/background-check/international/bis-antiboycott-requesters/",
    "popularityRank": 390
  },
  {
    "id": "gl__v2_sam_exclusions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US SAM Procurement Exclusions",
    "path": "GET /v2/sam-exclusions",
    "docsUrl": "https://docs.verifik.co/background-check/international/sam-exclusions/",
    "popularityRank": 391
  },
  {
    "id": "gl__v2_sam_special_exclusions",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "US Special Legislative Exclusions",
    "path": "GET /v2/sam-special-exclusions",
    "docsUrl": "https://docs.verifik.co/background-check/international/sam-special-exclusions/",
    "popularityRank": 392
  },
  {
    "id": "ve__v2_ve_politically_exposed_persons",
    "country": "Venezuela",
    "iso": "VE",
    "cat": "background",
    "name": "Venezuela \u2014 Politically Exposed Persons (PEP)",
    "path": "GET /v2/ve/politically-exposed-persons",
    "docsUrl": "https://docs.verifik.co/background-check/venezuela-politically-exposed-persons/",
    "popularityRank": 393
  },
  {
    "id": "br__v2_br_bcb_disqualified",
    "country": "Brazil",
    "iso": "BR",
    "cat": "background",
    "name": "Watchlist \u2014 Brazil BCB disqualified persons",
    "path": "GET /v2/br/bcb-disqualified",
    "docsUrl": "https://docs.verifik.co/background-check/international/brazil-bcb-disqualified/",
    "popularityRank": 394
  },
  {
    "id": "br__v2_br_tcu_disqualified",
    "country": "Brazil",
    "iso": "BR",
    "cat": "background",
    "name": "Watchlist \u2014 Brazil TCU public-service disqualification",
    "path": "GET /v2/br/tcu-disqualified",
    "docsUrl": "https://docs.verifik.co/background-check/international/brazil-tcu-disqualified/",
    "popularityRank": 395
  },
  {
    "id": "gl__v2_crypto_ransomwhere",
    "country": "Global",
    "iso": "GL",
    "cat": "background",
    "name": "Watchlist \u2014 ransomwhe.re ransomware addresses",
    "path": "GET /v2/crypto/ransomwhere",
    "docsUrl": "https://docs.verifik.co/background-check/international/ransomwhere-crypto-addresses/",
    "popularityRank": 396
  },
  {
    "id": "gl__v2_ocr_scan_agent",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Scan Agent",
    "path": "POST /v2/ocr/scan-agent",
    "docsUrl": "https://docs.verifik.co/ocr-engines/scan-agent/",
    "popularityRank": 1,
    "isPopular": true
  },
  {
    "id": "gl__v2_document_liveness",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Create a Document Liveness Validation",
    "path": "POST /v2/document-liveness",
    "docsUrl": "https://docs.verifik.co/resources/create-a-document-liveness/",
    "popularityRank": 2,
    "isPopular": true
  },
  {
    "id": "gl__v2_human_id_encrypt",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Encrypt HumanID",
    "path": "POST /v2/human-id/encrypt",
    "docsUrl": "https://docs.verifik.co/biometrics/humanID-encrypt/",
    "popularityRank": 3,
    "isPopular": true
  },
  {
    "id": "gl__v2_human_id_decrypt",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Decrypt HumanID",
    "path": "POST /v2/human-id/decrypt",
    "docsUrl": "https://docs.verifik.co/biometrics/humanID-decrypt/",
    "popularityRank": 4
  },
  {
    "id": "gl__v2_face_recognition_liveness",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Liveness Detection",
    "path": "POST /v2/face-recognition/liveness",
    "docsUrl": "https://docs.verifik.co/biometrics/liveness/",
    "popularityRank": 5
  },
  {
    "id": "gl__v2_face_recognition_compare_with_liveness",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Compare with Liveness (Sequential)",
    "path": "POST /v2/face-recognition/compare-with-liveness",
    "docsUrl": "https://docs.verifik.co/biometrics/compare-with-liveness/",
    "popularityRank": 6
  },
  {
    "id": "gl__v2_face_recognition_compare",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Comparison",
    "path": "POST /v2/face-recognition/compare",
    "docsUrl": "https://docs.verifik.co/biometrics/compare/",
    "popularityRank": 7
  },
  {
    "id": "gl__v2_face_recognition_verify",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Verify Face (1:1 vs enrolled person)",
    "path": "POST /v2/face-recognition/verify",
    "docsUrl": "https://docs.verifik.co/biometrics/verify-face/",
    "popularityRank": 8
  },
  {
    "id": "gl__v2_face_recognition_search",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Search (1:N)",
    "path": "POST /v2/face-recognition/search",
    "docsUrl": "https://docs.verifik.co/biometrics/search/",
    "popularityRank": 9
  },
  {
    "id": "gl__v2_communication_whatsapp",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "WhatsApp messaging",
    "path": "POST /v2/communication/whatsapp",
    "docsUrl": "https://docs.verifik.co/communication/whatsapp/",
    "popularityRank": 10
  },
  {
    "id": "gl__v2_communication_email",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Email OTP",
    "path": "POST /v2/communication/email",
    "docsUrl": "https://docs.verifik.co/communication/email-otp/",
    "popularityRank": 11
  },
  {
    "id": "gl__v2_face_recognition_compare_live",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Comparison (Live)",
    "path": "POST /v2/face-recognition/compare-live",
    "docsUrl": "https://docs.verifik.co/biometrics/compare-live/",
    "popularityRank": 12
  },
  {
    "id": "gl__v2_communication_sms",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "SMS messaging",
    "path": "POST /v2/communication/sms",
    "docsUrl": "https://docs.verifik.co/communication/sms/",
    "popularityRank": 13
  },
  {
    "id": "gl__v2_face_recognition_detect",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Detection",
    "path": "POST /v2/face-recognition/detect",
    "docsUrl": "https://docs.verifik.co/verifik-biometrics-apis/liveness/face-detection/",
    "popularityRank": 14
  },
  {
    "id": "gl__v2_face_recognition_search_live_face",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Search 1:N (Live)",
    "path": "POST /v2/face-recognition/search-live-face",
    "docsUrl": "https://docs.verifik.co/biometrics/search-live-face/",
    "popularityRank": 15
  },
  {
    "id": "gl__v2_face_recognition_search_active_user",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Search 1:N (Active User)",
    "path": "POST /v2/face-recognition/search-active-user",
    "docsUrl": "https://docs.verifik.co/biometrics/search-active-user/",
    "popularityRank": 16
  },
  {
    "id": "gl__v2_face_recognition_liveness_score",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Liveness Score",
    "path": "POST /v2/face-recognition/liveness-score",
    "docsUrl": "https://docs.verifik.co/biometrics/liveness-score/",
    "popularityRank": 17
  },
  {
    "id": "gl__v2_face_recognition_face_validation",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Detection",
    "path": "POST /v2/face-recognition/face-validation",
    "docsUrl": "https://docs.verifik.co/biometrics/face-validation/",
    "popularityRank": 18
  },
  {
    "id": "gl__v2_face_recognition_search_crops",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Face Search 1:N (Crops)",
    "path": "POST /v2/face-recognition/search/crops",
    "docsUrl": "https://docs.verifik.co/biometrics/search-crops/",
    "popularityRank": 19
  },
  {
    "id": "gl__v2_ocr_scan_prompt_template",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Create a Scan Prompt Template",
    "path": "POST /v2/ocr/scan-prompt/template",
    "docsUrl": "https://docs.verifik.co/ocr-engines/scan-prompt/create-a-scan-prompt-template/",
    "popularityRank": 20
  },
  {
    "id": "gl__v3_auth_step_up",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Create Action-Bound Step-Up Challenge",
    "path": "POST /v3/auth/step-up",
    "docsUrl": "https://docs.verifik.co/access/step-up-authentication/",
    "popularityRank": 21
  },
  {
    "id": "gl__v2_ocr_scan_prompt_template_id",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Delete a Scan Prompt Template",
    "path": "DELETE /v2/ocr/scan-prompt/template/{id}",
    "docsUrl": "https://docs.verifik.co/ocr-engines/scan-prompt/delete-a-scan-prompt-template/",
    "popularityRank": 22
  },
  {
    "id": "gl__v2_human_id_encrypt_qr_code",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Encrypt HumanID QR Code",
    "path": "POST /v2/human-id/encrypt-qr-code",
    "docsUrl": "https://docs.verifik.co/biometrics/humanID-encrypt-qr-code/",
    "popularityRank": 23
  },
  {
    "id": "gl__v2_ocr_scan_prompt_templates",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "List of Scan Prompt Templates",
    "path": "GET /v2/ocr/scan-prompt/templates",
    "docsUrl": "https://docs.verifik.co/ocr-engines/scan-prompt/list-of-scan-prompt-templates/",
    "popularityRank": 24
  },
  {
    "id": "gl__v2_human_id_preview",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Preview HumanID",
    "path": "POST /v2/human-id/preview",
    "docsUrl": "https://docs.verifik.co/biometrics/humanID-preview/",
    "popularityRank": 25
  },
  {
    "id": "gl__v2_ocr_scan_prompt",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Scan Prompt",
    "path": "POST /v2/ocr/scan-prompt",
    "docsUrl": "https://docs.verifik.co/ocr-engines/scan-prompt/",
    "popularityRank": 26
  },
  {
    "id": "gl__v3_ocr_scan_studio",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Scan Studio",
    "path": "POST /v3/ocr/scan-studio",
    "docsUrl": "https://docs.verifik.co/ocr-engines/scan-studio/",
    "popularityRank": 27
  },
  {
    "id": "gl__v2_ocr_scan_prompt_template_id_put",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Update a Scan Prompt Template",
    "path": "PUT /v2/ocr/scan-prompt/template/{id}",
    "docsUrl": "https://docs.verifik.co/ocr-engines/scan-prompt/update-a-scan-prompt-template/",
    "popularityRank": 28
  },
  {
    "id": "gl__v3_auth_step_up_verify",
    "country": "Global",
    "iso": "GL",
    "cat": "biometrics",
    "name": "Verify Step-Up Proof Token",
    "path": "POST /v3/auth/step-up/verify",
    "docsUrl": "https://docs.verifik.co/access/step-up-authentication/",
    "popularityRank": 29
  }
];

// src/app/modules/onboarding-wizard/onboarding-wizard.logic.ts
var DEFAULT_SMART_ENROLL_BASE_URL = "https://access.verifik.co";
var DEFAULT_SMART_ENROLL_SIGNUP_PROJECT_ID = "6332941ccde4f719d9c00f9e";
var GUEST_DRAFT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1e3;
var EXCLUDED_ROUTE_PREFIXES = [
  "/sign-in",
  "/sign-up",
  "/auth",
  "/public",
  "/forgot-password",
  "/reset-password",
  "/bridge",
  "/proposal",
  "/pay/return",
  "/payment-return",
  "/smart-access-callback",
  "/smart-access-preview",
  "/reporte-placa",
  "/informe-vehicular",
  "/smart-monitor/status-check",
  "/status-check"
];
var SUPER_ADMIN_ROLES = /* @__PURE__ */ new Set(["superadmin", "super_admin", "admin"]);
function normalizePathname(url) {
  if (!url)
    return "/";
  const stripped = url.split("?")[0].split("#")[0].trim().toLowerCase();
  if (!stripped)
    return "/";
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}
function isWizardExcludedRoute(url) {
  const path = normalizePathname(url);
  return EXCLUDED_ROUTE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
function isSuperAdminOrImpersonating(user, jwtPayload) {
  if (user?.isSuperAdmin === true || user?.impersonating === true) {
    return true;
  }
  const roles = [user?.role, user?.canonicalRole, jwtPayload?.["role"]];
  for (const rawRole of roles) {
    if (typeof rawRole === "string" && SUPER_ADMIN_ROLES.has(rawRole.trim().toLowerCase())) {
      return true;
    }
  }
  if (jwtPayload) {
    if (Boolean(jwtPayload["superAdminId"]) || Boolean(jwtPayload["impersonatedBy"]) || Boolean(jwtPayload["impersonatorId"]) || jwtPayload["isImpersonating"] === true) {
      return true;
    }
  }
  return false;
}
function isInvitedStaffUser(user, jwtPayload) {
  if (user?.isStaff === true || Boolean(user?.staff)) {
    return true;
  }
  const roles = [user?.role, user?.canonicalRole, jwtPayload?.["role"]];
  for (const rawRole of roles) {
    if (typeof rawRole === "string" && rawRole.trim().toLowerCase() === "staff") {
      return true;
    }
  }
  if (jwtPayload && Boolean(jwtPayload["staffId"])) {
    return true;
  }
  return false;
}
function shouldShowOnboardingGate(input) {
  if (input.completedLocally || input.authModalOpen || input.autoSyncingDraft) {
    return false;
  }
  if (isWizardExcludedRoute(input.currentUrl)) {
    return false;
  }
  if (!input.isAuthenticated) {
    if (input.hasPendingSessionToken) {
      return false;
    }
    return true;
  }
  if (!input.sessionHydrated || !input.settingsChecked) {
    return false;
  }
  if (isSuperAdminOrImpersonating(input.user, input.jwtPayload)) {
    return false;
  }
  if (isInvitedStaffUser(input.user, input.jwtPayload)) {
    return false;
  }
  const settingsCandidates = [
    input.settingsMeta,
    input.user?.settings,
    input.user?.clientSettings
  ].filter(Boolean);
  for (const settings of settingsCandidates) {
    if (settings?.onboardingProfile?.completedAt) {
      return false;
    }
    if (settings?.onboardingBypassEligible === true || settings?.hasActiveLegacyPlan === true || settings?.hasPriorActivity === true) {
      return false;
    }
  }
  return true;
}
function buildSmartEnrollSignupUrl(kycBaseUrl, projectId) {
  const base = (kycBaseUrl || DEFAULT_SMART_ENROLL_BASE_URL).trim().replace(/\/+$/, "");
  const pid = (projectId || DEFAULT_SMART_ENROLL_SIGNUP_PROJECT_ID).trim();
  return `${base}/sign-up/${encodeURIComponent(pid)}`;
}
function isGuestDraftStale(savedAt, nowMs = Date.now()) {
  if (!savedAt)
    return true;
  const parsed = Date.parse(savedAt);
  if (!Number.isFinite(parsed))
    return true;
  return nowMs - parsed > GUEST_DRAFT_MAX_AGE_MS || parsed - nowMs > GUEST_DRAFT_MAX_AGE_MS;
}
function saveGuestOnboardingDraft(payload, nowMs = Date.now()) {
  const landing = resolveSmartLandingRoute(payload.primaryGoal, payload.primaryCountry);
  const draft = {
    version: 1,
    savedAt: new Date(nowMs).toISOString(),
    payload,
    landingDisplayPath: landing.displayPath
  };
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEYS.guestDraft, JSON.stringify(draft));
    } catch {
    }
  }
  return draft;
}
function readGuestOnboardingDraft(nowMs = Date.now()) {
  if (typeof localStorage === "undefined") {
    return null;
  }
  try {
    const raw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.guestDraft);
    if (!raw)
      return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.payload || typeof parsed.payload !== "object" || !parsed.payload.primaryGoal) {
      clearGuestOnboardingDraft();
      return null;
    }
    if (isGuestDraftStale(parsed.savedAt, nowMs)) {
      clearGuestOnboardingDraft();
      return null;
    }
    return parsed;
  } catch {
    clearGuestOnboardingDraft();
    return null;
  }
}
function clearGuestOnboardingDraft() {
  if (typeof localStorage === "undefined") {
    return;
  }
  try {
    localStorage.removeItem(ONBOARDING_STORAGE_KEYS.guestDraft);
  } catch {
  }
}
function evaluateGuestDraftAutoSync(input) {
  if (!input.draft) {
    return "wait";
  }
  if (isGuestDraftStale(input.draft.savedAt, input.nowMs)) {
    return "discard";
  }
  if (!input.isAuthenticated || !input.sessionHydrated || !input.settingsChecked) {
    return "wait";
  }
  if (isSuperAdminOrImpersonating(input.user, input.jwtPayload) || isInvitedStaffUser(input.user, input.jwtPayload)) {
    return "discard";
  }
  const settingsCandidates = [
    input.settingsMeta,
    input.user?.settings,
    input.user?.clientSettings
  ].filter(Boolean);
  for (const settings of settingsCandidates) {
    if (settings?.onboardingProfile?.completedAt || settings?.onboardingBypassEligible === true || settings?.hasActiveLegacyPlan === true || settings?.hasPriorActivity === true) {
      return "discard";
    }
  }
  return "sync";
}
function defaultCategoryForGoal(goal) {
  if (goal === "vehicle_api")
    return "vehicles";
  if (goal === "full_kyb")
    return "companies";
  if (goal === "full_kyc" || goal === "smart_access_auth")
    return "biometrics";
  return "all";
}
function filterOnboardingCountries(searchQuery, showAll, countries = ONBOARDING_COUNTRIES) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = q ? countries.filter((c) => `${c.label} ${c.id} ${c.iso}`.toLowerCase().includes(q)) : [...countries];
  if (q || showAll) {
    return filtered;
  }
  return filtered.slice(0, 9);
}
function getCountryEndpoints(selectedCountries, goal, activeCat, catalog = ONBOARDING_ENDPOINT_CATALOG) {
  const selected = selectedCountries.length ? selectedCountries : ["Colombia"];
  const selectedSet = new Set(selected);
  const local = catalog.filter((ep) => selectedSet.has(ep.country));
  const merged = [...local];
  if (goal === "full_kyc" || goal === "smart_access_auth" || activeCat === "biometrics") {
    const seen = new Set(merged.map((m) => m.id));
    for (const ep of catalog) {
      if (ep.country === "Global" && ep.cat === "biometrics" && !seen.has(ep.id)) {
        merged.push(ep);
        seen.add(ep.id);
      }
    }
  }
  return merged;
}
function getCategoryEndpoints(selectedCountries, goal, activeCat, catalog = ONBOARDING_ENDPOINT_CATALOG) {
  const pool = getCountryEndpoints(selectedCountries, goal, activeCat, catalog);
  if (activeCat === "all") {
    return pool;
  }
  return pool.filter((ep) => ep.cat === activeCat);
}
function getVisibleEndpoints(selectedCountries, goal, activeCat, searchQuery, catalog = ONBOARDING_ENDPOINT_CATALOG) {
  const base = getCategoryEndpoints(selectedCountries, goal, activeCat, catalog);
  const q = searchQuery.trim().toLowerCase();
  if (!q) {
    return base;
  }
  return base.filter((ep) => `${ep.name} ${ep.path} ${ep.country} ${ep.iso} ${ep.cat}`.toLowerCase().includes(q));
}
function getRequiredEndpointMin(categoryAvailableLength) {
  if (categoryAvailableLength <= 0) {
    return 0;
  }
  return Math.min(3, categoryAvailableLength);
}
function getCategoryCounts(selectedCountries, goal, catalog = ONBOARDING_ENDPOINT_CATALOG) {
  const allPool = getCountryEndpoints(selectedCountries, goal, "all", catalog);
  const counts = {
    all: allPool.length,
    citizens: 0,
    vehicles: 0,
    companies: 0,
    background: 0,
    biometrics: 0
  };
  for (const meta of ONBOARDING_CATEGORIES) {
    if (meta.id === "all") {
      counts.all = allPool.length;
    } else if (meta.id === "biometrics") {
      counts.biometrics = catalog.filter((e) => e.cat === "biometrics").length;
    } else {
      counts[meta.id] = allPool.filter((e) => e.cat === meta.id).length;
    }
  }
  return counts;
}
function mapVolumeCountToBucket(volume) {
  if (volume >= 1e4)
    return "over_10000";
  if (volume >= 2500)
    return "2500_to_10000";
  if (volume >= 500)
    return "500_to_2500";
  return "under_500";
}
var GLOBAL_TIER_SPECS = [
  {
    recommendation: {
      key: "free_plan",
      name: "Pay-as-you-go",
      shortName: "PAYG",
      monthlyUsd: 0,
      includedCreditsUsd: 0,
      sub: "$0/mo \xB7 top up anytime",
      smartCheckDiscount: "List price",
      api: "$0.30",
      kyc: "$0.200",
      human: "$0.100",
      mau: "500 free MAU"
    },
    smartCheckRate: 0.3,
    kycRate: 0.2,
    accessRate: 0.1
  },
  {
    recommendation: {
      key: "smartBasic",
      name: "SmartBasic",
      shortName: "Basic",
      monthlyUsd: 129,
      includedCreditsUsd: 129,
      sub: "$129/mo \xB7 incl. $129 credits",
      smartCheckDiscount: "\u2212$0.05 / req",
      api: "$0.25",
      kyc: "$0.180",
      human: "$0.095",
      mau: "1,000 free MAU"
    },
    smartCheckRate: 0.25,
    kycRate: 0.18,
    accessRate: 0.095
  },
  {
    recommendation: {
      key: "smartPlus",
      name: "SmartPlus",
      shortName: "Plus",
      monthlyUsd: 299,
      includedCreditsUsd: 299,
      sub: "$299/mo \xB7 incl. $299 credits",
      smartCheckDiscount: "\u2212$0.10 / req",
      api: "$0.20",
      kyc: "$0.155",
      human: "$0.085",
      mau: "2,500 free MAU"
    },
    smartCheckRate: 0.2,
    kycRate: 0.155,
    accessRate: 0.085
  },
  {
    recommendation: {
      key: "smartBusiness",
      name: "SmartBusiness",
      shortName: "Business",
      monthlyUsd: 649,
      includedCreditsUsd: 649,
      sub: "$649/mo \xB7 incl. $649 credits",
      smartCheckDiscount: "\u2212$0.15 / req",
      api: "$0.15",
      kyc: "$0.130",
      human: "$0.075",
      mau: "5,000 free MAU"
    },
    smartCheckRate: 0.15,
    kycRate: 0.13,
    accessRate: 0.075
  },
  {
    recommendation: {
      key: "smartEnterprise",
      name: "SmartEnterprise",
      shortName: "Enterprise",
      monthlyUsd: 1300,
      includedCreditsUsd: 1300,
      sub: "$1,300/mo \xB7 incl. $1,300 credits",
      smartCheckDiscount: "\u2212$0.20 / req",
      api: "$0.10",
      kyc: "$0.105",
      human: "$0.070",
      mau: "10,000 free MAU"
    },
    smartCheckRate: 0.1,
    kycRate: 0.105,
    accessRate: 0.07
  }
];
function roundCurrency(amount) {
  return Math.round(amount * 100) / 100;
}
function formatUsdWholeOrCents(amount) {
  const rounded = roundCurrency(Math.max(0, amount));
  if (Number.isInteger(rounded)) {
    return `$${rounded.toLocaleString("en-US")}`;
  }
  return `$${rounded.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}
function formatUnitRateUsd(rate, unitKind) {
  const decimals = unitKind === "check" ? 2 : 3;
  return `$${rate.toFixed(decimals)}`;
}
function resolveUnitKindForGoal(primaryGoal) {
  if (primaryGoal === "full_kyc")
    return "kyc";
  if (primaryGoal === "smart_access_auth")
    return "auth";
  return "check";
}
function getSpecUnitRate(spec, unitKind) {
  if (unitKind === "kyc")
    return spec.kycRate;
  if (unitKind === "auth")
    return spec.accessRate;
  return spec.smartCheckRate;
}
function estimateMonthlyVolumeCost(rawVolume, primaryGoal) {
  const volume = Number.isFinite(rawVolume) && rawVolume > 0 ? Math.round(rawVolume) : 0;
  const unitKind = resolveUnitKindForGoal(primaryGoal);
  const paygSpec = GLOBAL_TIER_SPECS[0];
  const paygUnitRate = getSpecUnitRate(paygSpec, unitKind);
  const paygTotal = roundCurrency(volume * paygUnitRate);
  let bestSpec = paygSpec;
  let bestTotal = paygTotal;
  for (const spec of GLOBAL_TIER_SPECS) {
    const rate = getSpecUnitRate(spec, unitKind);
    const total = roundCurrency(Math.max(spec.recommendation.monthlyUsd, volume * rate));
    if (total <= bestTotal) {
      bestTotal = total;
      bestSpec = spec;
    }
  }
  const bestUnitRate = getSpecUnitRate(bestSpec, unitKind);
  const includedCredits = bestSpec.recommendation.monthlyUsd;
  const rawUsageCost = roundCurrency(volume * bestUnitRate);
  const extraTopUpNeeded = roundCurrency(Math.max(0, rawUsageCost - includedCredits));
  const monthlySavings = roundCurrency(Math.max(0, paygTotal - bestTotal));
  const savingsPercent = paygTotal > 0 ? Math.round(monthlySavings / paygTotal * 100) : 0;
  const checksIncludedInPlan = includedCredits > 0 ? Math.floor(includedCredits / bestUnitRate) : 0;
  const ladder = GLOBAL_TIER_SPECS.map((spec) => {
    const rate = getSpecUnitRate(spec, unitKind);
    return {
      key: spec.recommendation.key,
      shortName: spec.recommendation.shortName,
      name: spec.recommendation.name,
      monthlyPrice: spec.recommendation.monthlyUsd,
      unitRate: rate,
      unitRateLabel: formatUnitRateUsd(rate, unitKind),
      active: spec.recommendation.key === bestSpec.recommendation.key
    };
  });
  return {
    volume,
    unitKind,
    tier: bestSpec.recommendation,
    unitRate: bestUnitRate,
    unitRateLabel: formatUnitRateUsd(bestUnitRate, unitKind),
    paygUnitRate,
    paygTotal,
    bestTotal,
    monthlySavings,
    savingsPercent,
    includedCredits,
    extraTopUpNeeded,
    checksIncludedInPlan,
    ladder
  };
}
function getTierRecommendationForVolume(volume, primaryGoal) {
  return estimateMonthlyVolumeCost(volume, primaryGoal).tier;
}
function isLowVolumePersonalCandidate(volume) {
  return volume <= 100;
}
function buildReportsRedirectUrl(source, primaryCountry) {
  const params = new URLSearchParams({
    utm_source: "smart_agent",
    utm_medium: "onboarding",
    utm_campaign: source
  });
  if (primaryCountry && primaryCountry.trim()) {
    params.set("country", primaryCountry.trim());
  }
  return `https://reports.verifik.co?${params.toString()}`;
}
function resolveSmartLandingRoute(goal, primaryCountry) {
  if (goal === "full_kyc") {
    return {
      commands: ["/smart-enroll/projects"],
      displayPath: "/smart-enroll/projects"
    };
  }
  if (goal === "full_kyb") {
    return {
      commands: ["/smart-business/projects"],
      displayPath: "/smart-business/projects"
    };
  }
  if (goal === "smart_access_auth") {
    return {
      commands: ["/smart-access/projects"],
      displayPath: "/smart-access/projects"
    };
  }
  const country = primaryCountry?.trim() || "Colombia";
  return {
    commands: ["/postman"],
    queryParams: { country },
    displayPath: `/postman?country=${encodeURIComponent(country)}`
  };
}
function buildOnboardingSavePayload(params) {
  const catalog = params.catalog ?? ONBOARDING_ENDPOINT_CATALOG;
  const chosenSet = new Set(params.endpointIds);
  const chosenCategories = Array.from(new Set(catalog.filter((e) => chosenSet.has(e.id)).map((e) => e.cat)));
  const tier = getTierRecommendationForVolume(params.volume, params.goal);
  const targetCountries = [...params.countries];
  const primaryCountry = targetCountries[0] ?? "Colombia";
  return {
    primaryGoal: params.goal,
    secondaryGoals: [],
    userStage: params.stage ?? "integrating_now",
    targetCountries,
    primaryCountry,
    targetEndpointCategories: chosenCategories,
    targetEndpoints: [...params.endpointIds],
    expectedMonthlyVolume: mapVolumeCountToBucket(params.volume),
    expectedMonthlyCount: params.volume,
    recommendedTier: tier.key,
    isCompanyConfirmed: true,
    enableSandbox: params.enableSandbox
  };
}
function buildReportsHandoffPayload(params) {
  const secondaryGoals = params.priorGoal && params.priorGoal !== "vehicle_report_b2c" ? [params.priorGoal] : [];
  return {
    primaryGoal: "vehicle_report_b2c",
    secondaryGoals,
    targetCountries: [],
    targetEndpointCategories: [],
    targetEndpoints: [],
    redirectedToReportsAt: params.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(),
    isCompanyConfirmed: false
  };
}
function persistOnboardingWorkspaceHints(profile) {
  if (!profile || typeof localStorage === "undefined") {
    return;
  }
  try {
    localStorage.setItem(ONBOARDING_STORAGE_KEYS.profileCache, JSON.stringify(profile));
    const targetCountries = Array.isArray(profile.targetCountries) ? profile.targetCountries.filter((c) => typeof c === "string" && Boolean(c.trim())) : [];
    if (targetCountries.length > 0) {
      const existingRaw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.pinnedCountries);
      let existing = [];
      try {
        const parsed = JSON.parse(existingRaw || "[]");
        if (Array.isArray(parsed)) {
          existing = parsed.filter((x) => typeof x === "string");
        }
      } catch {
        existing = [];
      }
      const merged = Array.from(/* @__PURE__ */ new Set([...targetCountries, ...existing]));
      localStorage.setItem(ONBOARDING_STORAGE_KEYS.pinnedCountries, JSON.stringify(merged));
    }
    const targetEndpoints = Array.isArray(profile.targetEndpoints) ? profile.targetEndpoints.filter((e) => typeof e === "string" && Boolean(e.trim())) : [];
    if (targetEndpoints.length > 0) {
      localStorage.setItem(ONBOARDING_STORAGE_KEYS.pinnedEndpoints, JSON.stringify(targetEndpoints));
    }
  } catch {
  }
}
function readCachedOnboardingProfile() {
  if (typeof localStorage === "undefined") {
    return null;
  }
  try {
    const raw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.profileCache);
    if (!raw)
      return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}
function readPinnedOnboardingEndpoints() {
  if (typeof localStorage === "undefined") {
    return [];
  }
  try {
    const raw = localStorage.getItem(ONBOARDING_STORAGE_KEYS.pinnedEndpoints);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string" && Boolean(item.trim())) : [];
  } catch {
    return [];
  }
}
function matchOnboardingEndpointToPostman(endpointIds, postmanEndpoint, catalog = ONBOARDING_ENDPOINT_CATALOG) {
  if (!endpointIds.length) {
    return false;
  }
  const idSet = new Set(endpointIds);
  const epCode = (postmanEndpoint.code || "").trim().toLowerCase();
  const epUrl = (postmanEndpoint.url || "").trim().toLowerCase();
  if (epCode && idSet.has(epCode)) {
    return true;
  }
  for (const item of catalog) {
    if (!idSet.has(item.id))
      continue;
    const catalogPath = item.path.replace(/^(GET|POST|PUT|DELETE|PATCH)\s+/i, "").trim().toLowerCase();
    if (catalogPath && epUrl && (epUrl.endsWith(catalogPath) || epUrl.includes(`${catalogPath}?`))) {
      return true;
    }
    const normalizedId = item.id.replace(/^[a-z]{2}__v\d+_/, "").replace(/_/g, "-");
    if (epCode && (epCode === item.id.toLowerCase() || epCode.replace(/_/g, "-").includes(normalizedId))) {
      return true;
    }
  }
  return false;
}

export {
  ONBOARDING_VOLUME_PRESETS,
  ONBOARDING_GOALS,
  ONBOARDING_STAGES,
  ONBOARDING_CATEGORIES,
  ONBOARDING_COUNTRIES,
  ONBOARDING_ENDPOINT_CATALOG,
  isWizardExcludedRoute,
  isSuperAdminOrImpersonating,
  isInvitedStaffUser,
  shouldShowOnboardingGate,
  buildSmartEnrollSignupUrl,
  saveGuestOnboardingDraft,
  readGuestOnboardingDraft,
  clearGuestOnboardingDraft,
  evaluateGuestDraftAutoSync,
  defaultCategoryForGoal,
  filterOnboardingCountries,
  getCountryEndpoints,
  getCategoryEndpoints,
  getVisibleEndpoints,
  getRequiredEndpointMin,
  getCategoryCounts,
  formatUsdWholeOrCents,
  estimateMonthlyVolumeCost,
  isLowVolumePersonalCandidate,
  buildReportsRedirectUrl,
  resolveSmartLandingRoute,
  buildOnboardingSavePayload,
  buildReportsHandoffPayload,
  persistOnboardingWorkspaceHints,
  readCachedOnboardingProfile,
  readPinnedOnboardingEndpoints,
  matchOnboardingEndpointToPostman
};
//# sourceMappingURL=chunk-ZFT5HZQJ.js.map
