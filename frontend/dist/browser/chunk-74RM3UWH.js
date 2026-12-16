import {
  MatIcon,
  MatIconModule
} from "./chunk-QDSYXO72.js";
import {
  HttpWrapperService
} from "./chunk-VSMCVSAC.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgModel
} from "./chunk-XSG62WKF.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-QWSFT3VT.js";
import {
  environment
} from "./chunk-E7WJJ6NH.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  ElementRef,
  EventEmitter,
  Injectable,
  Input,
  NgClass,
  Output,
  ViewChild,
  catchError,
  forwardRef,
  inject,
  map,
  setClassMetadata,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵcomponentInstance,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-QFOMXKRG.js";
import {
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/support-tickets/support-ticket-smartcheck-apis.constants.ts
var SUPPORT_TICKET_API_TYPE_OPTIONS = [
  { value: "identity", labelKey: "supportTickets.quickChat.createDialog.apiTypes.identity" },
  { value: "vehicle", labelKey: "supportTickets.quickChat.createDialog.apiTypes.vehicle" },
  { value: "business", labelKey: "supportTickets.quickChat.createDialog.apiTypes.business" },
  { value: "background", labelKey: "supportTickets.quickChat.createDialog.apiTypes.background" }
];
var SUPPORT_TICKET_SMARTCHECK_APIS = [
  // Identity APIs
  {
    type: "identity",
    value: "argentina_api_identity_lookup",
    label: "data-api.argentina_api_identity_lookup",
    endpoint: "POST /v2/ar/cedula",
    country: "Argentina"
  },
  {
    type: "identity",
    value: "bolivia_api_identity_lookup",
    label: "data-api.bolivia_api_identity_lookup",
    endpoint: "POST /v2/bo/cedula",
    country: "Bolivia"
  },
  {
    type: "identity",
    value: "brasil_api_identity_lookup",
    label: "data-api.brasil_api_identity_lookup",
    endpoint: "POST /v2/br/cpf",
    country: "Brasil"
  },
  {
    type: "identity",
    value: "chile_api_identity_lookup",
    label: "data-api.chile_api_identity_lookup",
    endpoint: "POST /v2/cl/rut",
    country: "Chile"
  },
  {
    type: "identity",
    value: "colombia_api_identity_lookup",
    label: "data-api.colombia_api_identity_lookup",
    endpoint: "POST /v2/co/cedula",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_cedula_barcode",
    label: "data-api.colombia_api_cedula_barcode",
    endpoint: "POST /v2/co/cedula/barcode",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_identity_lookup_procuraduria",
    label: "data-api.colombia_api_identity_lookup_procuraduria",
    endpoint: "GET /v2/co/procuraduria",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_identity_lookup_extra",
    label: "data-api.colombia_api_identity_lookup_extra",
    endpoint: "POST /v2/co/cedula-extra",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_identity_pep_foreigner_id",
    label: "data-api.colombia_api_identity_pep_foreigner_id",
    endpoint: "POST /v2/co/pep",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_identity_ce_foreigner_id",
    label: "data-api.colombia_api_identity_ce_foreigner_id",
    endpoint: "POST /v2/co/ce",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_special_api_police_identity_lookup",
    label: "data-api.colombia_special_api_police_identity_lookup",
    endpoint: "POST /v2/co/police",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "costarica_api_identity_lookup",
    label: "data-api.costarica_api_identity_lookup",
    endpoint: "POST /v2/cr/cedula",
    country: "Costa Rica"
  },
  {
    type: "identity",
    value: "ecuador_api_identity_lookup",
    label: "data-api.ecuador_api_identity_lookup",
    endpoint: "POST /v2/ec/cedula",
    country: "Ecuador"
  },
  {
    type: "identity",
    value: "el_salvador_api_identity_lookup",
    label: "data-api.el_salvador_api_identity_lookup",
    endpoint: "POST /v2/sv/dui",
    country: "El Salvador"
  },
  {
    type: "identity",
    value: "guatemala_api_identity_lookup",
    label: "data-api.guatemala_api_identity_lookup",
    endpoint: "POST /v2/gt/dpi",
    country: "Guatemala"
  },
  {
    type: "identity",
    value: "guatemala_api_identity_lookup_extra",
    label: "data-api.guatemala_api_identity_lookup_extra",
    endpoint: "POST /v2/gt/dpi-extra",
    country: "Guatemala"
  },
  {
    type: "identity",
    value: "honduras_api_identity_lookup",
    label: "data-api.honduras_api_identity_lookup",
    endpoint: "POST /v2/hn/dni",
    country: "Honduras"
  },
  {
    type: "identity",
    value: "mexico_identity_lookup",
    label: "data-api.mexico_identity_lookup",
    endpoint: "POST /v2/mx/curp",
    country: "M\xE9xico"
  },
  {
    type: "identity",
    value: "panama_api_identity_lookup",
    label: "data-api.panama_api_identity_lookup",
    endpoint: "POST /v2/pa/cedula",
    country: "Panam\xE1"
  },
  {
    type: "identity",
    value: "panama_api_identity_full_lookup",
    label: "data-api.panama_api_identity_full_lookup",
    endpoint: "POST /v2/pa/cedula-full",
    country: "Panam\xE1"
  },
  {
    type: "identity",
    value: "paraguay_api_identity_lookup",
    label: "data-api.paraguay_api_identity_lookup",
    endpoint: "POST /v2/py/cedula",
    country: "Paraguay"
  },
  {
    type: "identity",
    value: "peru_identity_lookup",
    label: "data-api.peru_identity_lookup",
    endpoint: "POST /v2/pe/dni",
    country: "Per\xFA"
  },
  {
    type: "identity",
    value: "peru_identity_extra_lookup",
    label: "data-api.peru_identity_extra_lookup",
    endpoint: "POST /v2/pe/dni-extra",
    country: "Per\xFA"
  },
  {
    type: "identity",
    value: "peru_identity_extra_lookup_v3",
    label: "data-api.peru_identity_extra_lookup_v3",
    endpoint: "POST /v3/pe/dni-extra",
    country: "Per\xFA"
  },
  {
    type: "identity",
    value: "peru_identity_lookup_v3",
    label: "data-api.peru_identity_lookup_v3",
    endpoint: "POST /v3/pe/dni",
    country: "Per\xFA"
  },
  {
    type: "identity",
    value: "peru_identity_verify",
    label: "data-api.peru_identity_verify",
    endpoint: "POST /v2/pe/verify",
    country: "Per\xFA"
  },
  {
    type: "identity",
    value: "republica_dominicana_api_citizen_lookup",
    label: "data-api.republica_dominicana_api_citizen_lookup",
    endpoint: "POST /v2/do/cedula",
    country: "Rep\xFAblica Dominicana"
  },
  {
    type: "identity",
    value: "spain_api_identity_lookup",
    label: "data-api.spain_api_identity_lookup",
    endpoint: "POST /v2/es/dni",
    country: "Espa\xF1a"
  },
  {
    type: "identity",
    value: "uruguay_api_identity_lookup",
    label: "data-api.uruguay_api_identity_lookup",
    endpoint: "POST /v2/uy/cedula",
    country: "Uruguay"
  },
  {
    type: "identity",
    value: "venezuela_api_identity_lookup",
    label: "data-api.venezuela_api_identity_lookup",
    endpoint: "POST /v2/ve/cedula",
    country: "Venezuela"
  },
  {
    type: "identity",
    value: "venezuela_foreigner_api",
    label: "data-api.venezuela_foreigner_api",
    endpoint: "POST /v2/ve/foreigner",
    country: "Venezuela"
  },
  {
    type: "identity",
    value: "chile_api_validate",
    label: "data-api.chile_api_validate",
    endpoint: "POST /v2/cl/validate",
    country: "Chile"
  },
  {
    type: "identity",
    value: "chile_api_taxpayer_lookup",
    label: "data-api.chile_api_taxpayer_lookup",
    endpoint: "POST /v2/cl/taxpayer",
    country: "Chile"
  },
  {
    type: "identity",
    value: "consultar_cedula_ecuador",
    label: "data-api.consultar_cedula_ecuador",
    endpoint: "GET /v1/ec/cedula",
    country: "Ecuador"
  },
  {
    type: "identity",
    value: "consultar_cedula_peru",
    label: "data-api.consultar_cedula_peru",
    endpoint: "GET /v1/pe/cedula",
    country: "Per\xFA"
  },
  {
    type: "identity",
    value: "consultar_nombre_argentino",
    label: "data-api.consultar_nombre_argentino",
    endpoint: "GET /v1/ar/nombre",
    country: "Argentina"
  },
  {
    type: "identity",
    value: "consultar_nombre_brasile\xF1o",
    label: "data-api.consultar_nombre_brasile\xF1o",
    endpoint: "GET /v1/br/nombre",
    country: "Brasil"
  },
  {
    type: "identity",
    value: "consultar_nombre_chileno",
    label: "data-api.consultar_nombre_chileno",
    endpoint: "GET /v1/cl/nombre",
    country: "Chile"
  },
  {
    type: "identity",
    value: "consultar_nombre_colombiano",
    label: "data-api.consultar_nombre_colombiano",
    endpoint: "GET /v1/co/nombre",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "consultar_nombre_mexicano",
    label: "data-api.consultar_nombre_mexicano",
    endpoint: "GET /v1/mx/nombre",
    country: "M\xE9xico"
  },
  {
    type: "identity",
    value: "consultar_nombre_panama",
    label: "data-api.consultar_nombre_panama",
    endpoint: "GET /v1/pa/nombre",
    country: "Panam\xE1"
  },
  {
    type: "identity",
    value: "consultar_nombre_panama_extra",
    label: "data-api.consultar_nombre_panama_extra",
    endpoint: "GET /v1/pa/nombre-extra",
    country: "Panam\xE1"
  },
  {
    type: "identity",
    value: "consultar_nombre_venezolano",
    label: "data-api.consultar_nombre_venezolano",
    endpoint: "GET /v1/ve/nombre",
    country: "Venezuela"
  },
  {
    type: "identity",
    value: "usa_api_ssn",
    label: "data-api.usa_api_ssn",
    endpoint: "POST /v2/us/ssn",
    country: "USA"
  },
  {
    type: "identity",
    value: "verificar_ssn_usa",
    label: "data-api.verificar_ssn_usa",
    endpoint: "GET /v1/us/ssn/verify",
    country: "USA"
  },
  {
    type: "identity",
    value: "world_api_passport",
    label: "data-api.world_api_passport",
    endpoint: "POST /v2/world/passport",
    country: "Global"
  },
  {
    type: "identity",
    value: "world_api_passport_entries",
    label: "data-api.world_api_passport_entries",
    endpoint: "POST /v2/world/passport-entries",
    country: "Global"
  },
  {
    type: "identity",
    value: "us_api_passport_entries",
    label: "data-api.us_api_passport_entries",
    endpoint: "POST /v2/us/passport-entries",
    country: "USA"
  },
  // Vehicle APIs
  {
    type: "vehicle",
    value: "api_autodata_enginer_code",
    label: "data-api.api_autodata_enginer_code",
    endpoint: "/v2/autodata/engine-code",
    country: "Global"
  },
  {
    type: "vehicle",
    value: "api_autodata_enginer",
    label: "data-api.api_autodata_enginer",
    endpoint: "/v2/autodata/engine",
    country: "Global"
  },
  {
    type: "vehicle",
    value: "api_autodata_manufacturers",
    label: "data-api.api_autodata_manufacturers",
    endpoint: "/v2/autodata/manufacturers",
    country: "Global"
  },
  {
    type: "vehicle",
    value: "api_autodata_selection",
    label: "data-api.api_autodata_selection",
    endpoint: "/v2/autodata/selection",
    country: "Global"
  },
  {
    type: "vehicle",
    value: "api_data_seheet_vehicle_br",
    label: "data-api.api_data_seheet_vehicle_br",
    endpoint: "/v2/br/vehicle-datasheet",
    country: "Brasil"
  },
  {
    type: "vehicle",
    value: "api_data_seheet_vehicle",
    label: "data-api.api_data_seheet_vehicle",
    endpoint: "/v2/vehicle/datasheet",
    country: "Global"
  },
  {
    type: "vehicle",
    value: "api_data_sheet_b",
    label: "data-api.api_data_sheet_b",
    endpoint: "/v2/vehicle/datasheet-b",
    country: "Global"
  },
  {
    type: "vehicle",
    value: "api_data_sheet_vehicle",
    label: "data-api.api_data_sheet_vehicle",
    endpoint: "/v2/vehicle/datasheet",
    country: "Global"
  },
  {
    type: "vehicle",
    value: "argentina_api_vehicle",
    label: "data-api.argentina_api_vehicle",
    endpoint: "/v2/ar/vehicle",
    country: "Argentina"
  },
  { type: "vehicle", value: "bolivia_api_vehicle", label: "data-api.bolivia_api_vehicle", endpoint: "/v2/bo/vehicle", country: "Bolivia" },
  { type: "vehicle", value: "brasil_api_vehicle", label: "data-api.brasil_api_vehicle", endpoint: "/v2/br/vehicle", country: "Brasil" },
  { type: "vehicle", value: "chile_api_vehicle", label: "data-api.chile_api_vehicle", endpoint: "/v2/cl/vehicle", country: "Chile" },
  {
    type: "vehicle",
    value: "colombia_api_vehicle",
    label: "data-api.colombia_api_vehicle",
    endpoint: "/v2/co/vehicle",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_complete",
    label: "data-api.colombia_api_vehicle_complete",
    endpoint: "/v2/co/vehicle-complete",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_complete_by_plate",
    label: "data-api.colombia_api_vehicle_complete_by_plate",
    endpoint: "/v2/co/vehicle-by-plate",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_complete_by_vin",
    label: "data-api.colombia_api_vehicle_complete_by_vin",
    endpoint: "/v2/co/vehicle-by-vin",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_complete_by_plate_simplified",
    label: "data-api.colombia_api_vehicle_complete_by_plate_simplified",
    endpoint: "/v2/co/vehicle-simplified",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_soat",
    label: "data-api.colombia_api_vehicle_soat",
    endpoint: "/v2/co/vehicle-soat",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_accidentality_bogota",
    label: "data-api.colombia_api_vehicle_accidentality_bogota",
    endpoint: "/v2/co/vehicle-accidents",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_tax",
    label: "data-api.colombia_api_vehicle_tax",
    endpoint: "/v2/co/vehicle-tax",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_valores_fasecolda_by_plate",
    label: "data-api.colombia_api_vehicle_valores_fasecolda_by_plate",
    endpoint: "/v2/co/fasecolda-plate",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_valores_fasecolda_by_code",
    label: "data-api.colombia_api_vehicle_valores_fasecolda_by_code",
    endpoint: "/v2/co/fasecolda-code",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_vehicle_sinister_fasecolda_by_plate",
    label: "data-api.colombia_api_vehicle_sinister_fasecolda_by_plate",
    endpoint: "/v2/co/fasecolda-sinister",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "colombia_api_pico_placa",
    label: "data-api.colombia_api_pico_placa",
    endpoint: "/v2/co/pico-placa",
    country: "Colombia"
  },
  {
    type: "vehicle",
    value: "costa_rica_api_vehicle",
    label: "data-api.costa_rica_api_vehicle",
    endpoint: "/v2/cr/vehicle",
    country: "Costa Rica"
  },
  { type: "vehicle", value: "ecuador_api_vehicle", label: "data-api.ecuador_api_vehicle", endpoint: "/v2/ec/vehicle", country: "Ecuador" },
  {
    type: "vehicle",
    value: "ecuador_api_vehicle_fines",
    label: "data-api.ecuador_api_vehicle_fines",
    endpoint: "/v2/ec/vehicle-fines",
    country: "Ecuador"
  },
  { type: "vehicle", value: "mexico_api_vehicle", label: "data-api.mexico_api_vehicle", endpoint: "/v2/mx/vehicle", country: "M\xE9xico" },
  { type: "vehicle", value: "panama_api_vehicle", label: "data-api.panama_api_vehicle", endpoint: "/v2/pa/vehicle", country: "Panam\xE1" },
  {
    type: "vehicle",
    value: "paraguay_api_vehicle",
    label: "data-api.paraguay_api_vehicle",
    endpoint: "/v2/py/vehicle",
    country: "Paraguay"
  },
  { type: "vehicle", value: "peru_api_vehicle", label: "data-api.peru_api_vehicle", endpoint: "/v2/pe/vehicle", country: "Per\xFA" },
  {
    type: "vehicle",
    value: "peru_api_vehicle_soat",
    label: "data-api.peru_api_vehicle_soat",
    endpoint: "/v2/pe/vehicle-soat",
    country: "Per\xFA"
  },
  {
    type: "vehicle",
    value: "spain_api_vehicle_lookup",
    label: "data-api.spain_api_vehicle_lookup",
    endpoint: "/v2/es/vehicle",
    country: "Espa\xF1a"
  },
  {
    type: "vehicle",
    value: "usa_api_vehicle_lookup_by_vin",
    label: "data-api.usa_api_vehicle_lookup_by_vin",
    endpoint: "/v2/usa/vehicle-by-vin",
    country: "USA"
  },
  {
    type: "vehicle",
    value: "consultar_vehicle_chile",
    label: "data-api.consultar_vehicle_chile",
    endpoint: "/v1/cl/vehicle",
    country: "Chile"
  },
  {
    type: "vehicle",
    value: "consultar_vehicle_ecuador",
    label: "data-api.consultar_vehicle_ecuador",
    endpoint: "/v1/ec/vehicle",
    country: "Ecuador"
  },
  {
    type: "vehicle",
    value: "consultar_vehicle_mexico",
    label: "data-api.consultar_vehicle_mexico",
    endpoint: "/v1/mx/vehicle",
    country: "M\xE9xico"
  },
  {
    type: "vehicle",
    value: "consultar_vehiculo_brasil",
    label: "data-api.consultar_vehiculo_brasil",
    endpoint: "/v1/br/vehicle",
    country: "Brasil"
  },
  {
    type: "vehicle",
    value: "consultar_vehiculo_placa_peru",
    label: "data-api.consultar_vehiculo_placa_peru",
    endpoint: "/v1/pe/vehicle-plate",
    country: "Per\xFA"
  },
  {
    type: "vehicle",
    value: "consultar_vehiculo_placa_usa",
    label: "data-api.consultar_vehiculo_placa_usa",
    endpoint: "/v1/us/vehicle-plate",
    country: "USA"
  },
  {
    type: "vehicle",
    value: "consultar_vehiculo_soat_peru",
    label: "data-api.consultar_vehiculo_soat_peru",
    endpoint: "/v1/pe/vehicle-soat",
    country: "Per\xFA"
  },
  { type: "vehicle", value: "consultar_vehiculo", label: "data-api.consultar_vehiculo", endpoint: "/v1/co/vehicle", country: "Colombia" },
  {
    type: "vehicle",
    value: "chile_api_driver_license",
    label: "data-api.chile_api_driver_license",
    endpoint: "/v2/cl/driver-license",
    country: "Chile"
  },
  { type: "vehicle", value: "colombia_api_driver", label: "data-api.colombia_api_driver", endpoint: "/v2/co/driver", country: "Colombia" },
  {
    type: "vehicle",
    value: "usa_api_driver_license_lookup",
    label: "data-api.usa_api_driver_license_lookup",
    endpoint: "/v2/us/driver-license",
    country: "USA"
  },
  {
    type: "vehicle",
    value: "usa_api_driver_license_lookup_georgia",
    label: "data-api.usa_api_driver_license_lookup_georgia",
    endpoint: "/v2/us/driver-license/georgia",
    country: "USA"
  },
  {
    type: "vehicle",
    value: "usa_api_driver_license_lookup_kansas",
    label: "data-api.usa_api_driver_license_lookup_kansas",
    endpoint: "/v2/us/driver-license/kansas",
    country: "USA"
  },
  {
    type: "vehicle",
    value: "canada_api_driver_license_alberta",
    label: "data-api.canada_api_driver_license_alberta",
    endpoint: "/v2/ca/driver-license/alberta",
    country: "Canad\xE1"
  },
  {
    type: "vehicle",
    value: "canada_api_driver_license_ontario",
    label: "data-api.canada_api_driver_license_ontario",
    endpoint: "/v2/ca/driver-license/ontario",
    country: "Canad\xE1"
  },
  {
    type: "vehicle",
    value: "canada_api_driver_license_quebec",
    label: "data-api.canada_api_driver_license_quebec",
    endpoint: "/v2/ca/driver-license/quebec",
    country: "Canad\xE1"
  },
  {
    type: "vehicle",
    value: "canada_api_driver_license_british-columbia",
    label: "data-api.canada_api_driver_license_british-columbia",
    endpoint: "/v2/ca/driver-license/bc",
    country: "Canad\xE1"
  },
  {
    type: "vehicle",
    value: "consultar-license-florida",
    label: "data-api.consultar-license-florida",
    endpoint: "/v1/us/driver-license/florida",
    country: "USA"
  },
  // Business APIs
  {
    type: "business",
    value: "argentina_api_company_lookup",
    label: "data-api.argentina_api_company_lookup",
    endpoint: "/v2/ar/company",
    country: "Argentina"
  },
  {
    type: "business",
    value: "bolivia_api_business_lookup",
    label: "data-api.bolivia_api_business_lookup",
    endpoint: "/v2/bo/company",
    country: "Bolivia"
  },
  {
    type: "business",
    value: "brasil_api_company_lookup",
    label: "data-api.brasil_api_company_lookup",
    endpoint: "/v2/br/company",
    country: "Brasil"
  },
  { type: "business", value: "canada_api_company", label: "data-api.canada_api_company", endpoint: "/v2/ca/company", country: "Canad\xE1" },
  {
    type: "business",
    value: "chile_api_business_lookup",
    label: "data-api.chile_api_business_lookup",
    endpoint: "/v2/cl/company",
    country: "Chile"
  },
  { type: "business", value: "colombia_api_rues", label: "data-api.colombia_api_rues", endpoint: "/v2/co/rues", country: "Colombia" },
  { type: "business", value: "colombia_api_rues_v3", label: "data-api.colombia_api_rues_v3", endpoint: "/v3/co/rues", country: "Colombia" },
  {
    type: "business",
    value: "colombia_api_rues_full_v3",
    label: "data-api.colombia_api_rues_full_v3",
    endpoint: "/v3/co/rues-full",
    country: "Colombia"
  },
  { type: "business", value: "colombia_api_dian", label: "data-api.colombia_api_dian", endpoint: "/v2/co/dian", country: "Colombia" },
  {
    type: "business",
    value: "colombia_api_dian_invoicer",
    label: "data-api.colombia_api_dian_invoicer",
    endpoint: "/v2/co/dian-invoicer",
    country: "Colombia"
  },
  {
    type: "business",
    value: "costa_rica_api_business_lookup",
    label: "data-api.costa_rica_api_business_lookup",
    endpoint: "/v2/cr/company",
    country: "Costa Rica"
  },
  {
    type: "business",
    value: "ecuador_api_company_lookup",
    label: "data-api.ecuador_api_company_lookup",
    endpoint: "/v2/ec/company",
    country: "Ecuador"
  },
  { type: "business", value: "mexico_api_company", label: "data-api.mexico_api_company", endpoint: "/v2/mx/company", country: "M\xE9xico" },
  {
    type: "business",
    value: "panama_api_business_lookup",
    label: "data-api.panama_api_business_lookup",
    endpoint: "/v2/pa/company",
    country: "Panam\xE1"
  },
  {
    type: "business",
    value: "paraguay_api_business_lookup",
    label: "data-api.paraguay_api_business_lookup",
    endpoint: "/v2/py/company",
    country: "Paraguay"
  },
  {
    type: "business",
    value: "peru_api_company_lookup",
    label: "data-api.peru_api_company_lookup",
    endpoint: "/v2/pe/company",
    country: "Per\xFA"
  },
  {
    type: "business",
    value: "spain_api_company_lookup",
    label: "data-api.spain_api_company_lookup",
    endpoint: "/v2/es/company",
    country: "Espa\xF1a"
  },
  { type: "business", value: "usa_api_company", label: "data-api.usa_api_company", endpoint: "/v2/us/company", country: "USA" },
  {
    type: "business",
    value: "api_colombia_contracts",
    label: "data-api.api_colombia_contracts",
    endpoint: "/v2/co/contracts",
    country: "Colombia"
  },
  {
    type: "business",
    value: "colombia_api_lawyers",
    label: "data-api.colombia_api_lawyers",
    endpoint: "/v2/co/lawyers",
    country: "Colombia"
  },
  {
    type: "business",
    value: "colombia_api_lawyers_certificate",
    label: "data-api.colombia_api_lawyers_certificate",
    endpoint: "/v2/co/lawyers-certificate",
    country: "Colombia"
  },
  {
    type: "business",
    value: "consultar_empresa_brasil",
    label: "data-api.consultar_empresa_brasil",
    endpoint: "/v1/br/company",
    country: "Brasil"
  },
  {
    type: "business",
    value: "consultar_empresa_ecuador",
    label: "data-api.consultar_empresa_ecuador",
    endpoint: "/v1/ec/company",
    country: "Ecuador"
  },
  {
    type: "business",
    value: "consultar_empresa_peru",
    label: "data-api.consultar_empresa_peru",
    endpoint: "/v1/pe/company",
    country: "Per\xFA"
  },
  // Background APIs
  {
    type: "background",
    value: "background_check",
    label: "data-api.background_check",
    endpoint: "/v2/background-check",
    country: "Global"
  },
  {
    type: "background",
    value: "brasil_api_criminal_history",
    label: "data-api.brasil_api_criminal_history",
    endpoint: "/v2/br/criminal",
    country: "Brasil"
  },
  {
    type: "background",
    value: "colombia_api_criminal_history",
    label: "data-api.colombia_api_criminal_history",
    endpoint: "/v2/co/criminal",
    country: "Colombia"
  },
  {
    type: "background",
    value: "ecuador_api_criminal_history",
    label: "data-api.ecuador_api_criminal_history",
    endpoint: "/v2/ec/criminal",
    country: "Ecuador"
  },
  {
    type: "background",
    value: "colombia_special_api_police_identity_lookup",
    label: "data-api.colombia_special_api_police_identity_lookup",
    endpoint: "/v2/co/police",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_judicial_records",
    label: "data-api.colombia_api_judicial_records",
    endpoint: "/v2/co/judicial-records",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_judicial_processes",
    label: "data-api.colombia_api_judicial_processes",
    endpoint: "/v2/co/judicial-processes",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_judicial_process_details",
    label: "data-api.colombia_api_judicial_process_details",
    endpoint: "/v2/co/judicial-details",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_delinquent_debtors",
    label: "data-api.colombia_api_delinquent_debtors",
    endpoint: "/v2/co/delinquent-debtors",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_military_situation",
    label: "data-api.colombia_api_military_situation",
    endpoint: "/v2/co/military",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_police_rnmc",
    label: "data-api.colombia_api_police_rnmc",
    endpoint: "/v2/co/police-rnmc",
    country: "Colombia"
  },
  { type: "background", value: "colombia_pep_lookup", label: "data-api.colombia_pep_lookup", endpoint: "/v2/co/pep", country: "Colombia" },
  {
    type: "background",
    value: "colombia_api_affiliations",
    label: "data-api.colombia_api_affiliations",
    endpoint: "/v2/co/affiliations",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_rethus",
    label: "data-api.colombia_api_rethus",
    endpoint: "/v2/co/rethus",
    country: "Colombia"
  },
  { type: "background", value: "colombia_api_sena", label: "data-api.colombia_api_sena", endpoint: "/v2/co/sena", country: "Colombia" },
  {
    type: "background",
    value: "colombia_api_sisconmp",
    label: "data-api.colombia_api_sisconmp",
    endpoint: "/v2/co/sisconmp",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_min_trabajo",
    label: "data-api.colombia_api_min_trabajo",
    endpoint: "/v2/co/min-trabajo",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_contraloria_certificate",
    label: "data-api.colombia_api_contraloria_certificate",
    endpoint: "/v2/co/contraloria",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_registraduria_certificate",
    label: "data-api.colombia_api_registraduria_certificate",
    endpoint: "/v2/co/registraduria",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_identity_lookup_by_name",
    label: "data-api.colombia_api_identity_lookup_by_name",
    endpoint: "GET /v2/co/cedula/by-name",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_registraduria_serial",
    label: "data-api.colombia_api_registraduria_serial",
    endpoint: "GET /v2/co/registraduria/serial",
    country: "Colombia"
  },
  {
    type: "identity",
    value: "colombia_api_registraduria_matrimonio",
    label: "data-api.colombia_api_registraduria_matrimonio",
    endpoint: "GET /v2/co/registraduria/matrimonio",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_registraduria_voting",
    label: "data-api.colombia_api_registraduria_voting",
    endpoint: "/v2/co/voting",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_runt_owners",
    label: "data-api.colombia_api_runt_owners",
    endpoint: "/v2/co/runt-owners",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_simit_agreements",
    label: "data-api.colombia_api_simit_agreements",
    endpoint: "/v2/co/simit-agreements",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_simit_plate",
    label: "data-api.colombia_api_simit_plate",
    endpoint: "/v2/co/simit-plate",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_simit_suspensions",
    label: "data-api.colombia_api_simit_suspensions",
    endpoint: "/v2/co/simit-suspensions",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_vehicle_accidentality_bogota",
    label: "data-api.colombia_api_vehicle_accidentality_bogota",
    endpoint: "/v2/co/accidents-bogota",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_vehicle_tax",
    label: "data-api.colombia_api_vehicle_tax",
    endpoint: "/v2/co/vehicle-tax",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_vehicle_fines_bogota",
    label: "data-api.colombia_api_vehicle_fines_bogota",
    endpoint: "/v2/co/fines-bogota",
    country: "Colombia"
  },
  {
    type: "background",
    value: "colombia_api_vehicle_fines_medellin",
    label: "data-api.colombia_api_vehicle_fines_medellin",
    endpoint: "/v2/co/fines-medellin",
    country: "Colombia"
  },
  { type: "background", value: "world_api_dea", label: "data-api.world_api_dea", endpoint: "/v2/world/dea", country: "Global" },
  {
    type: "background",
    value: "world_api_dea_by_name",
    label: "data-api.world_api_dea_by_name",
    endpoint: "/v2/world/dea/name",
    country: "Global"
  },
  { type: "background", value: "world_api_europol", label: "data-api.world_api_europol", endpoint: "/v2/world/europol", country: "Global" },
  {
    type: "background",
    value: "world_api_europol_by_name",
    label: "data-api.world_api_europol_by_name",
    endpoint: "/v2/world/europol/name",
    country: "Global"
  },
  { type: "background", value: "world_api_fbi", label: "data-api.world_api_fbi", endpoint: "/v2/world/fbi", country: "Global" },
  {
    type: "background",
    value: "world_api_fbi_by_name",
    label: "data-api.world_api_fbi_by_name",
    endpoint: "/v2/world/fbi/name",
    country: "Global"
  },
  {
    type: "background",
    value: "world_api_interpol",
    label: "data-api.world_api_interpol",
    endpoint: "/v2/world/interpol",
    country: "Global"
  },
  {
    type: "background",
    value: "world_api_interpol_by_name",
    label: "data-api.world_api_interpol_by_name",
    endpoint: "/v2/world/interpol/name",
    country: "Global"
  },
  { type: "background", value: "world_api_ofac", label: "data-api.world_api_ofac", endpoint: "/v2/world/ofac", country: "Global" },
  {
    type: "background",
    value: "world_api_ofac_by_name",
    label: "data-api.world_api_ofac_by_name",
    endpoint: "/v2/world/ofac/name",
    country: "Global"
  },
  { type: "background", value: "world_api_onu", label: "data-api.world_api_onu", endpoint: "/v2/world/onu", country: "Global" },
  {
    type: "background",
    value: "world_api_onu_by_name",
    label: "data-api.world_api_onu_by_name",
    endpoint: "/v2/world/onu/name",
    country: "Global"
  },
  {
    type: "background",
    value: "consultar_abogados",
    label: "data-api.consultar_abogados",
    endpoint: "/v1/co/lawyers",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_antecedentes",
    label: "data-api.consultar_antecedentes",
    endpoint: "/v1/co/background",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_comparendos",
    label: "data-api.consultar_comparendos",
    endpoint: "/v1/co/comparendos",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_conductor",
    label: "data-api.consultar_conductor",
    endpoint: "/v1/co/driver",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_detalle_procesos",
    label: "data-api.consultar_detalle_procesos",
    endpoint: "/v1/co/process-details",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_deudores_moroso",
    label: "data-api.consultar_deudores_moroso",
    endpoint: "/v1/co/debtors",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_procesos_judiciales",
    label: "data-api.consultar_procesos_judiciales",
    endpoint: "/v1/co/judicial",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_procesos_judiciales_expedientes",
    label: "data-api.consultar_procesos_judiciales_expedientes",
    endpoint: "/v1/co/judicial-files",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_situacion_militar",
    label: "data-api.consultar_situacion_militar",
    endpoint: "/v1/co/military",
    country: "Colombia"
  },
  {
    type: "background",
    value: "consultar_rethus_colombia",
    label: "data-api.consultar_rethus_colombia",
    endpoint: "/v1/co/rethus",
    country: "Colombia"
  },
  { type: "background", value: "consultar_rues", label: "data-api.consultar_rues", endpoint: "/v1/co/rues", country: "Colombia" },
  { type: "background", value: "consultar_sena", label: "data-api.consultar_sena" },
  {
    type: "background",
    value: "consultar_simit_con_captcha",
    label: "data-api.consultar_simit_con_captcha"
  },
  { type: "background", value: "consultar_suspenciones", label: "data-api.consultar_suspenciones" },
  { type: "background", value: "consultar_vehicle_chile", label: "data-api.consultar_vehicle_chile" },
  { type: "background", value: "consultar_vehicle_ecuador", label: "data-api.consultar_vehicle_ecuador" },
  { type: "background", value: "consultar_vehicle_mexico", label: "data-api.consultar_vehicle_mexico" },
  { type: "background", value: "consultar_vehiculo_brasil", label: "data-api.consultar_vehiculo_brasil" },
  {
    type: "background",
    value: "consultar_vehiculo_placa_peru",
    label: "data-api.consultar_vehiculo_placa_peru"
  },
  {
    type: "background",
    value: "consultar_vehiculo_placa_usa",
    label: "data-api.consultar_vehiculo_placa_usa"
  },
  {
    type: "background",
    value: "consultar_vehiculo_soat_peru",
    label: "data-api.consultar_vehiculo_soat_peru"
  },
  { type: "background", value: "consultar_vehiculo", label: "data-api.consultar_vehiculo" },
  { type: "background", value: "world_api_covid", label: "data-api.world_api_covid" },
  { type: "background", value: "world_api_phone_lookup", label: "data-api.world_api_phone_lookup" },
  { type: "background", value: "ip-lookup", label: "data-api.ip-lookup" },
  { type: "background", value: "validate-document", label: "data-api.validate-document" }
];

// src/app/modules/support-tickets/support-ticket-smartcheck-api-display.ts
var SUPPORT_TICKET_TOPIC_OPTIONS = [
  { id: "smartCheck", labelKey: "supportTickets.quickChat.categories.smartCheck" },
  { id: "smartScan", labelKey: "supportTickets.quickChat.categories.smartScan" },
  { id: "smartEnroll", labelKey: "supportTickets.quickChat.categories.smartEnroll" },
  { id: "smartAccess", labelKey: "supportTickets.quickChat.categories.smartAccess" },
  { id: "billing", labelKey: "supportTickets.quickChat.categories.billing" },
  { id: "integration", labelKey: "supportTickets.quickChat.categories.integration" },
  { id: "other", labelKey: "supportTickets.quickChat.categories.other" }
];
var ticketCategoryUsesApiPicker = (category) => category === "smartCheck" || category === "integration";
var ticketSubjectSubtitle = (ticket) => {
  const s = ticket?.subject?.trim();
  if (!s)
    return null;
  if (s === (ticket?.title ?? "").trim())
    return null;
  return s;
};
var humanizeFeatureCode = (code) => code.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
var fallbackSmartCheckApiLabel = (api) => {
  const parts = [api.endpoint?.replace(/^POST\s+/i, ""), api.country].filter(Boolean);
  return parts.length ? parts.join(" \xB7 ") : humanizeFeatureCode(api.value);
};
var findSmartCheckApi = (value) => {
  const v = value?.trim();
  if (!v)
    return null;
  return SUPPORT_TICKET_SMARTCHECK_APIS.find((a) => a.value === v) ?? null;
};
var readAppFeatureTitleFromTranslations = (translations, apiValue) => {
  if (!translations || !apiValue)
    return null;
  const appFeatures = translations["appFeatures"];
  if (!appFeatures || typeof appFeatures !== "object" || Array.isArray(appFeatures))
    return null;
  const block = appFeatures[apiValue];
  if (!block || typeof block !== "object" || Array.isArray(block))
    return null;
  const title = block["title"];
  return typeof title === "string" && title.trim() ? title.trim() : null;
};
var resolveSmartCheckApiDisplayLabel = (translations, apiCode) => {
  const code = apiCode?.trim();
  if (!code)
    return "";
  const meta = findSmartCheckApi(code);
  if (meta) {
    const title = readAppFeatureTitleFromTranslations(translations, meta.value);
    if (title)
      return title;
    return fallbackSmartCheckApiLabel(meta);
  }
  return humanizeFeatureCode(code);
};
var filterSmartCheckApis = (apis, searchTerm, selectedTypes, resolveTitle) => {
  let list = apis;
  const q = searchTerm.trim().toLowerCase();
  if (q) {
    list = list.filter((a) => {
      const localizedTitle = resolveTitle ? resolveTitle(a).toLowerCase() : "";
      return a.value.toLowerCase().includes(q) || String(a.label).toLowerCase().includes(q) || localizedTitle && localizedTitle.includes(q) || a.country && a.country.toLowerCase().includes(q) || a.endpoint && a.endpoint.toLowerCase().includes(q);
    });
  }
  if (selectedTypes.length > 0) {
    list = list.filter((a) => selectedTypes.includes(String(a.type)));
  }
  return list;
};
var resolveSupportTicketEndpointPrefill = (liveEndpoints, explicitApi) => {
  const direct = findSmartCheckApi(explicitApi);
  if (direct)
    return direct.value;
  for (const ep of liveEndpoints ?? []) {
    const byCode = findSmartCheckApi(ep?.code);
    if (byCode)
      return byCode.value;
    const rawUrl = (ep?.url || "").trim().toLowerCase();
    if (!rawUrl)
      continue;
    const normalizedUrl = rawUrl.replace(/^https?:\/\/[^/]+/, "");
    const byEndpoint = SUPPORT_TICKET_SMARTCHECK_APIS.find((candidate) => {
      const pathOnly = (candidate.endpoint || "").replace(/^(GET|POST|PUT|PATCH|DELETE)\s+/i, "").trim().toLowerCase();
      return pathOnly && normalizedUrl.includes(pathOnly);
    });
    if (byEndpoint)
      return byEndpoint.value;
  }
  return explicitApi?.trim() || "";
};

// src/app/modules/support-tickets/api-picker/support-ticket-api-picker.component.ts
var _c0 = ["triggerBtn"];
var _c1 = ["searchInput"];
var _c2 = (a0) => ({ count: a0 });
var _c3 = (a0, a1) => [a0, a1];
var _forTrack0 = ($index, $item) => $item.value;
function SupportTicketApiPickerComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function SupportTicketApiPickerComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 3);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275template(3, SupportTicketApiPickerComponent_Conditional_1_Conditional_3_Template, 2, 0, "span", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "supportTickets.quickChat.createDialog.api.label"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.required ? 3 : -1);
  }
}
function SupportTicketApiPickerComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 12);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.compact ? "text-xs" : "text-sm");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 4, "supportTickets.quickChat.createDialog.api.selectHeading"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.compact ? "text-[11px]" : "text-xs");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 6, "supportTickets.quickChat.createDialog.api.selectHint"), " ");
  }
}
function SupportTicketApiPickerComponent_Conditional_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const rowEp_r3 = \u0275\u0275readContextLet(7);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.compact ? "text-[11px]" : "text-xs");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rowEp_r3, " ");
  }
}
function SupportTicketApiPickerComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 13)(2, "span", 14);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275declareLet(7);
    \u0275\u0275template(8, SupportTicketApiPickerComponent_Conditional_7_Conditional_8_Template, 2, 2, "span", 16);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const sel_r4 = ctx_r1.selected;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.compact ? "text-xs" : "text-sm");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.displayTitle(sel_r4), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "supportTickets.quickChat.createDialog.apiTypes." + sel_r4.type), " ");
    \u0275\u0275advance(2);
    const rowEp_r5 = \u0275\u0275storeLet(ctx_r1.endpointLine(sel_r4));
    \u0275\u0275advance();
    \u0275\u0275conditional(rowEp_r5 ? 8 : -1);
  }
}
function SupportTicketApiPickerComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function SupportTicketApiPickerComponent_Conditional_9_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSelection($event));
    });
    \u0275\u0275element(2, "mat-icon", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "supportTickets.quickChat.createDialog.api.clearSearch"));
  }
}
function SupportTicketApiPickerComponent_Conditional_10_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("click", function SupportTicketApiPickerComponent_Conditional_10_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275element(2, "mat-icon", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 2, "supportTickets.quickChat.createDialog.api.clearSearch"));
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:x-mark");
  }
}
function SupportTicketApiPickerComponent_Conditional_10_For_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-icon", 32);
  }
  if (rf & 2) {
    \u0275\u0275property("svgIcon", "heroicons_outline:x-mark");
  }
}
function SupportTicketApiPickerComponent_Conditional_10_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function SupportTicketApiPickerComponent_Conditional_10_For_10_Template_button_click_0_listener() {
      const t_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleTypeFilter(t_r10.value));
    });
    \u0275\u0275element(1, "mat-icon", 32);
    \u0275\u0275elementStart(2, "span", 33);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SupportTicketApiPickerComponent_Conditional_10_For_10_Conditional_5_Template, 1, 1, "mat-icon", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("filter-chip-active", ctx_r1.chipActive(t_r10.value));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(9, _c3, ctx_r1.badgeClass(t_r10.value), ctx_r1.compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"));
    \u0275\u0275attribute("aria-pressed", ctx_r1.chipActive(t_r10.value));
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", ctx_r1.chipIconSvg(t_r10.value));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, t_r10.labelKey));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.chipActive(t_r10.value) ? 5 : -1);
  }
}
function SupportTicketApiPickerComponent_Conditional_10_For_16_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const line_r13 = \u0275\u0275readContextLet(10);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.compact ? "text-[11px]" : "text-xs");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", line_r13, " ");
  }
}
function SupportTicketApiPickerComponent_Conditional_10_For_16_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275element(1, "mat-icon", 42);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const api_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("svgIcon", "heroicons_outline:globe-alt");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(api_r12.country);
  }
}
function SupportTicketApiPickerComponent_Conditional_10_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function SupportTicketApiPickerComponent_Conditional_10_For_16_Template_button_click_0_listener() {
      const api_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectApi(api_r12));
    });
    \u0275\u0275elementStart(1, "div", 35);
    \u0275\u0275element(2, "mat-icon", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 37)(4, "div", 13)(5, "span", 38);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 39);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275declareLet(10);
    \u0275\u0275template(11, SupportTicketApiPickerComponent_Conditional_10_For_16_Conditional_11_Template, 2, 2, "div", 40)(12, SupportTicketApiPickerComponent_Conditional_10_For_16_Conditional_12_Template, 4, 2, "div", 41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const api_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("api-list-row-selected", ctx_r1.selected && ctx_r1.selected.value === api_r12.value);
    \u0275\u0275property("ngClass", ctx_r1.compact ? "px-2.5 py-2" : "px-3 py-2.5 gap-3");
    \u0275\u0275attribute("aria-selected", (ctx_r1.selected == null ? null : ctx_r1.selected.value) === api_r12.value);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(18, _c3, ctx_r1.badgeClass(api_r12.type), ctx_r1.compact ? "p-1.5" : "p-2"));
    \u0275\u0275advance();
    \u0275\u0275classProp("icon-size-4", ctx_r1.compact)("opacity-75", true);
    \u0275\u0275property("svgIcon", ctx_r1.chipIconSvg(api_r12.type));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.compact ? "text-xs" : "text-sm");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.displayTitle(api_r12), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 15, "supportTickets.quickChat.createDialog.apiTypes." + api_r12.type), " ");
    \u0275\u0275advance(2);
    const line_r14 = \u0275\u0275storeLet(ctx_r1.endpointLine(api_r12));
    \u0275\u0275advance();
    \u0275\u0275conditional(line_r14 ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(api_r12.country ? 12 : -1);
  }
}
function SupportTicketApiPickerComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 19)(2, "div", 20);
    \u0275\u0275element(3, "mat-icon", 21);
    \u0275\u0275elementStart(4, "input", 22, 1);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275listener("ngModelChange", function SupportTicketApiPickerComponent_Conditional_10_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSearchInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, SupportTicketApiPickerComponent_Conditional_10_Conditional_7_Template, 3, 4, "button", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 24);
    \u0275\u0275repeaterCreate(9, SupportTicketApiPickerComponent_Conditional_10_For_10_Template, 6, 12, "button", 25, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 26);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 27);
    \u0275\u0275repeaterCreate(15, SupportTicketApiPickerComponent_Conditional_10_For_16_Template, 13, 21, "button", 28, \u0275\u0275componentInstance().trackByApiValue, true);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.compact ? "max-h-[min(300px,44vh)]" : "max-h-[min(460px,62vh)]");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.compact ? "p-2.5" : "p-3");
    \u0275\u0275advance(2);
    \u0275\u0275property("svgIcon", "heroicons_outline:magnifying-glass");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.compact ? "py-1.5 text-xs" : "py-2 text-sm")("placeholder", \u0275\u0275pipeBind1(6, 10, "supportTickets.quickChat.createDialog.api.searchPlaceholder"))("ngModel", ctx_r1.searchTerm);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.searchTerm ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.compact ? "mt-2" : "mt-3 gap-2");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.apiTypes);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 12, "supportTickets.quickChat.createDialog.api.apisFound", \u0275\u0275pureFunction1(15, _c2, ctx_r1.filteredApis.length)), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("id", ctx_r1.listboxId);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredApis);
  }
}
var nextApiPickerId = 0;
var SupportTicketApiPickerComponent = class _SupportTicketApiPickerComponent {
  constructor() {
    this._transloco = inject(TranslocoService);
    this._cdr = inject(ChangeDetectorRef);
    this._host = inject(ElementRef);
    this.listboxId = `support-api-picker-listbox-${++nextApiPickerId}`;
    this.compact = false;
    this.showClear = true;
    this.required = false;
    this.hideLabel = false;
    this.valueChange = new EventEmitter();
    this._value = "";
    this.searchTerm = "";
    this.selectedTypes = [];
    this.menuOpen = false;
    this.filteredApis = [...SUPPORT_TICKET_SMARTCHECK_APIS];
    this.disabled = false;
    this.apiTypes = SUPPORT_TICKET_API_TYPE_OPTIONS;
    this.allApis = SUPPORT_TICKET_SMARTCHECK_APIS;
    this._onChange = () => {
    };
    this._onTouched = () => {
    };
    this._outsideListenerCleanup = null;
  }
  get value() {
    return this._value;
  }
  set value(next) {
    this._value = next ?? "";
    this.filteredApis = this._computeFiltered();
    this._cdr.markForCheck();
  }
  get selected() {
    const v = this._value?.trim();
    if (!v)
      return null;
    return this.allApis.find((a) => a.value === v) ?? null;
  }
  ngOnDestroy() {
    this._clearOutsideClick();
  }
  writeValue(value) {
    this._value = value ?? "";
    this.filteredApis = this._computeFiltered();
    this._cdr.markForCheck();
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    if (isDisabled) {
      this.menuOpen = false;
      this._clearOutsideClick();
    }
    this._cdr.markForCheck();
  }
  displayTitle(api) {
    const lang = this._transloco.getActiveLang();
    const tr = this._transloco.getTranslation(lang);
    const fromBundle = readAppFeatureTitleFromTranslations(tr, api.value);
    if (fromBundle)
      return fromBundle;
    return fallbackSmartCheckApiLabel(api);
  }
  trackByApiValue(_index, api) {
    return api.value;
  }
  toggleMenu() {
    if (this.disabled)
      return;
    if (this.menuOpen) {
      this.closeMenu();
      return;
    }
    this.menuOpen = true;
    this.searchTerm = "";
    this.selectedTypes = [];
    this.filteredApis = this._computeFiltered();
    setTimeout(() => {
      this._clearOutsideClick();
      const clickHandler = (ev) => {
        if (this._host.nativeElement.contains(ev.target))
          return;
        this.closeMenu(false);
      };
      const keyHandler = (ev) => {
        if (ev.key !== "Escape")
          return;
        ev.preventDefault();
        ev.stopPropagation();
        this.closeMenu(true);
      };
      document.addEventListener("click", clickHandler, true);
      document.addEventListener("keydown", keyHandler, true);
      this._outsideListenerCleanup = () => {
        document.removeEventListener("click", clickHandler, true);
        document.removeEventListener("keydown", keyHandler, true);
      };
      this._searchInput?.nativeElement?.focus();
    }, 0);
    this._cdr.markForCheck();
  }
  closeMenu(restoreFocus = false) {
    if (!this.menuOpen)
      return;
    this.menuOpen = false;
    this._clearOutsideClick();
    this._onTouched();
    if (restoreFocus) {
      setTimeout(() => this._triggerBtn?.nativeElement?.focus(), 0);
    }
    this._cdr.markForCheck();
  }
  onSearchInput(term) {
    this.searchTerm = term;
    this.filterApis();
  }
  filterApis() {
    this.filteredApis = this._computeFiltered();
    this._cdr.markForCheck();
  }
  toggleTypeFilter(typeValue) {
    const ix = this.selectedTypes.indexOf(typeValue);
    if (ix === -1) {
      this.selectedTypes = [...this.selectedTypes, typeValue];
    } else {
      this.selectedTypes = this.selectedTypes.filter((t) => t !== typeValue);
    }
    this.filterApis();
  }
  selectApi(api) {
    this._value = api.value;
    this._onChange(this._value);
    this.valueChange.emit(this._value);
    this.closeMenu(true);
  }
  clearSelection(ev) {
    ev?.stopPropagation();
    if (this.disabled)
      return;
    this._value = "";
    this._onChange("");
    this.valueChange.emit("");
    this._onTouched();
    this._cdr.markForCheck();
  }
  clearSearch() {
    this.searchTerm = "";
    this.filterApis();
  }
  badgeClass(type) {
    return `badge-type-${type}`;
  }
  chipActive(typeValue) {
    return this.selectedTypes.includes(typeValue);
  }
  endpointLine(api) {
    const e = api.endpoint?.trim();
    return e ?? null;
  }
  chipIconSvg(type) {
    switch (type) {
      case "identity":
        return "heroicons_outline:user";
      case "vehicle":
        return "heroicons_outline:truck";
      case "business":
        return "heroicons_outline:building-office-2";
      default:
        return "heroicons_outline:shield-check";
    }
  }
  _computeFiltered() {
    return filterSmartCheckApis(this.allApis, this.searchTerm, this.selectedTypes, (api) => this.displayTitle(api));
  }
  _clearOutsideClick() {
    this._outsideListenerCleanup?.();
    this._outsideListenerCleanup = null;
  }
  static {
    this.\u0275fac = function SupportTicketApiPickerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupportTicketApiPickerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SupportTicketApiPickerComponent, selectors: [["app-support-ticket-api-picker"]], viewQuery: function SupportTicketApiPickerComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._triggerBtn = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._searchInput = _t.first);
      }
    }, inputs: { value: "value", compact: "compact", showClear: "showClear", required: "required", hideLabel: "hideLabel" }, outputs: { valueChange: "valueChange" }, features: [\u0275\u0275ProvidersFeature([
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _SupportTicketApiPickerComponent),
        multi: true
      }
    ])], decls: 11, vars: 13, consts: [["triggerBtn", ""], ["searchInput", ""], [1, "api-picker-root", "w-full", 3, "click"], [1, "text-default", "mb-1.5", "block", "text-sm", "font-medium"], [1, "relative", "flex", "items-stretch", "gap-1.5"], ["type", "button", "role", "combobox", "aria-haspopup", "listbox", "data-testid", "support-api-picker-trigger", 1, "border-divider", "hover:bg-hover", "bg-card", "text-default", "flex", "w-full", "items-center", "justify-between", "rounded-xl", "border", "text-left", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-500", "disabled:opacity-50", 3, "click", "ngClass", "disabled"], [1, "min-w-0", "flex-1", "pr-2"], [1, "text-hint", "shrink-0", 3, "svgIcon"], ["type", "button", "data-testid", "support-api-picker-clear", 1, "border-divider", "bg-card", "text-hint", "hover:bg-hover", "hover:text-default", "inline-flex", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "px-2.5", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-500"], ["data-testid", "support-api-picker-menu", 1, "border-divider", "bg-card", "api-dropdown-enter", "mt-2", "flex", "flex-col", "overflow-hidden", "rounded-xl", "border", "shadow-lg", 3, "ngClass"], ["aria-hidden", "true", 1, "text-rose-500"], [1, "text-secondary", "block", "font-medium", 3, "ngClass"], [1, "text-hint", "mt-0.5", "block", "leading-tight", 3, "ngClass"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "truncate", "font-semibold", 3, "ngClass"], [1, "rounded-full", "px-2", "py-px", "text-[10px]", "font-bold", "uppercase", "tracking-wide", "badge-pill"], [1, "text-secondary", "mt-0.5", "block", "truncate", "font-mono", 3, "ngClass"], ["type", "button", "data-testid", "support-api-picker-clear", 1, "border-divider", "bg-card", "text-hint", "hover:bg-hover", "hover:text-default", "inline-flex", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "px-2.5", "transition", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-indigo-500", 3, "click"], ["svgIcon", "heroicons_outline:x-mark", 1, "icon-size-4"], [1, "border-divider", "border-b", 3, "ngClass"], [1, "border-divider", "bg-default", "flex", "items-center", "rounded-lg", "border", "px-2"], [1, "text-hint", "mr-1.5", "shrink-0", "icon-size-4", 3, "svgIcon"], ["type", "search", "autocomplete", "off", "data-testid", "support-api-picker-search", 1, "text-default", "placeholder:text-hint", "w-full", "min-w-0", "bg-transparent", "outline-none", 3, "ngModelChange", "ngClass", "placeholder", "ngModel"], ["type", "button", 1, "text-hint", "p-1"], [1, "flex", "flex-wrap", "gap-1.5", 3, "ngClass"], ["type", "button", 1, "filter-chip-chip", "inline-flex", "items-center", "gap-1", "rounded-full", "border", "font-medium", "leading-none", "transition", 3, "filter-chip-active", "ngClass"], [1, "border-divider", "text-secondary", "border-b", "px-3", "py-1.5", "text-[11px]", "font-medium"], ["role", "listbox", 1, "min-h-0", "flex-1", "overflow-y-auto", "overscroll-contain", 3, "id"], ["type", "button", "role", "option", 1, "hover:bg-hover", "border-divider", "flex", "w-full", "items-start", "gap-2.5", "border-b", "text-left", "transition", "last:border-b-0", 3, "ngClass", "api-list-row-selected"], ["type", "button", 1, "text-hint", "p-1", 3, "click"], [1, "icon-size-4", 3, "svgIcon"], ["type", "button", 1, "filter-chip-chip", "inline-flex", "items-center", "gap-1", "rounded-full", "border", "font-medium", "leading-none", "transition", 3, "click", "ngClass"], [1, "chip-type-icon", "shrink-0", "opacity-80", "icon-size-3.5", 3, "svgIcon"], [1, "truncate"], ["type", "button", "role", "option", 1, "hover:bg-hover", "border-divider", "flex", "w-full", "items-start", "gap-2.5", "border-b", "text-left", "transition", "last:border-b-0", 3, "click", "ngClass"], [1, "shrink-0", "rounded-lg", "ring-1", "ring-inset", "ring-transparent", "shell", 3, "ngClass"], [1, "block", 3, "svgIcon"], [1, "min-w-0", "flex-1"], [1, "text-default", "truncate", "font-semibold", 3, "ngClass"], [1, "rounded-full", "px-1.5", "py-px", "text-[10px]", "font-bold", "uppercase", "tracking-wide", "badge-pill-muted"], [1, "text-secondary", "mt-0.5", "truncate", "font-mono", 3, "ngClass"], [1, "text-secondary", "mt-0.5", "flex", "items-center", "gap-1", "text-[11px]"], [1, "icon-size-3.5", "inline", "shrink-0", 3, "svgIcon"]], template: function SupportTicketApiPickerComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 2);
        \u0275\u0275listener("click", function SupportTicketApiPickerComponent_Template_div_click_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView($event.stopPropagation());
        });
        \u0275\u0275template(1, SupportTicketApiPickerComponent_Conditional_1_Template, 4, 4, "label", 3);
        \u0275\u0275elementStart(2, "div", 4)(3, "button", 5, 0);
        \u0275\u0275listener("click", function SupportTicketApiPickerComponent_Template_button_click_3_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.toggleMenu());
        });
        \u0275\u0275elementStart(5, "div", 6);
        \u0275\u0275template(6, SupportTicketApiPickerComponent_Conditional_6_Template, 6, 8)(7, SupportTicketApiPickerComponent_Conditional_7_Template, 9, 7);
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "mat-icon", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, SupportTicketApiPickerComponent_Conditional_9_Template, 3, 3, "button", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275template(10, SupportTicketApiPickerComponent_Conditional_10_Template, 17, 17, "div", 9);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("api-picker-compact", ctx.compact);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.hideLabel ? 1 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.compact ? "min-h-11 px-2.5 py-1.5" : "min-h-14 px-3 py-2")("disabled", ctx.disabled);
        \u0275\u0275attribute("aria-expanded", ctx.menuOpen)("aria-controls", ctx.menuOpen ? ctx.listboxId : null);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.selected ? 6 : 7);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("icon-size-4", ctx.compact);
        \u0275\u0275property("svgIcon", ctx.menuOpen ? "heroicons_outline:chevron-up" : "heroicons_outline:chevron-down");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selected && ctx.showClear && !ctx.disabled ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.menuOpen ? 10 : -1);
      }
    }, dependencies: [CommonModule, NgClass, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatIconModule, MatIcon, TranslocoModule, TranslocoPipe], styles: ['@charset "UTF-8";\n\n\n\n@keyframes _ngcontent-%COMP%_apiDropdownEnter {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.api-dropdown-enter[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_apiDropdownEnter 0.2s ease-out;\n}\n.shell.badge-type-identity[_ngcontent-%COMP%] {\n  background-color: rgb(16 185 129 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(4 120 87 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(16 185 129 / 0.3);\n}\n.shell.badge-type-identity[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(110 231 183 / var(--tw-text-opacity, 1));\n}\n.shell.badge-type-vehicle[_ngcontent-%COMP%] {\n  background-color: rgb(14 165 233 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(3 105 161 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(14 165 233 / 0.3);\n}\n.shell.badge-type-vehicle[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(125 211 252 / var(--tw-text-opacity, 1));\n}\n.shell.badge-type-business[_ngcontent-%COMP%] {\n  background-color: rgb(139 92 246 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(109 40 217 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(139 92 246 / 0.3);\n}\n.shell.badge-type-business[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(196 181 253 / var(--tw-text-opacity, 1));\n}\n.shell.badge-type-background[_ngcontent-%COMP%] {\n  background-color: rgb(245 158 11 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(146 64 14 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(245 158 11 / 0.35);\n}\n.shell.badge-type-background[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(253 230 138 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-identity[_ngcontent-%COMP%] {\n  border-color: rgb(16 185 129 / 0.6);\n  background-color: rgb(16 185 129 / 0.1);\n  --tw-text-opacity: 1;\n  color: rgb(6 95 70 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-identity[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(167 243 208 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-vehicle[_ngcontent-%COMP%] {\n  border-color: rgb(14 165 233 / 0.6);\n  background-color: rgb(14 165 233 / 0.1);\n  --tw-text-opacity: 1;\n  color: rgb(7 89 133 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-vehicle[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(186 230 253 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-business[_ngcontent-%COMP%] {\n  border-color: rgb(139 92 246 / 0.6);\n  background-color: rgb(139 92 246 / 0.1);\n  --tw-text-opacity: 1;\n  color: rgb(91 33 182 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-business[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(221 214 254 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-background[_ngcontent-%COMP%] {\n  border-color: rgb(245 158 11 / 0.6);\n  background-color: rgb(245 158 11 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(120 53 15 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-background[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(254 243 199 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip[_ngcontent-%COMP%]:not(.filter-chip-active) {\n  color: rgba(var(--fuse-text-secondary-rgb), var(--tw-text-opacity));\n  border-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(203 213 225 / var(--tw-border-opacity, 1));\n  background-color: transparent;\n  --tw-text-opacity: 1;\n  color: rgb(var(--color-secondary) / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip[_ngcontent-%COMP%]:not(.filter-chip-active):where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.api-picker-root[_ngcontent-%COMP%]   .filter-chip-chip[_ngcontent-%COMP%]   .chip-type-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.api-picker-root[_ngcontent-%COMP%]   .badge-pill[_ngcontent-%COMP%] {\n  background-color: rgb(16 185 129 / 0.2);\n  --tw-text-opacity: 1;\n  color: rgb(6 95 70 / var(--tw-text-opacity, 1));\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n  --tw-ring-inset: inset;\n  --tw-ring-color: rgb(16 185 129 / 0.25);\n}\n.api-picker-root[_ngcontent-%COMP%]   .badge-pill[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(167 243 208 / var(--tw-text-opacity, 1));\n}\n.api-picker-root[_ngcontent-%COMP%]   .badge-pill-muted[_ngcontent-%COMP%] {\n  color: rgba(var(--fuse-text-secondary-rgb), var(--tw-text-opacity));\n  --tw-bg-opacity: 1;\n  background-color: rgb(248 250 252 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(var(--color-secondary) / var(--tw-text-opacity, 1));\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n  --tw-ring-inset: inset;\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(203 213 225 / var(--tw-ring-opacity, 1));\n}\n.api-picker-root[_ngcontent-%COMP%]   .badge-pill-muted[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(71 85 105 / var(--tw-ring-opacity, 1));\n}\n.api-picker-root[_ngcontent-%COMP%]   button.api-list-row-selected[_ngcontent-%COMP%] {\n  background-color: color-mix(in srgb, var(--fuse-primary-500) 14%, transparent);\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--fuse-primary-500) 28%, transparent);\n}\n.dark[_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   button.api-list-row-selected[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   button.api-list-row-selected[_ngcontent-%COMP%], \n.dark[_ngcontent-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   button.api-list-row-selected[_ngcontent-%COMP%] {\n  background-color: color-mix(in srgb, var(--fuse-primary-500) 22%, transparent);\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--fuse-primary-400, var(--fuse-primary-500)) 45%, transparent);\n}\n.api-picker-root[_ngcontent-%COMP%]   button.api-list-row-selected[_ngcontent-%COMP%]   .badge-pill-muted[_ngcontent-%COMP%]:where(.dark, .dark *) {\n  background-color: rgb(15 23 42 / 0.9);\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(51 65 85 / var(--tw-ring-opacity, 1));\n}\n.api-picker-root[_ngcontent-%COMP%]   .bg-card[_ngcontent-%COMP%] {\n  background-color: var(--fuse-bg-card, #ffffff);\n}\n.api-picker-root[_ngcontent-%COMP%]   .bg-default[_ngcontent-%COMP%] {\n  background-color: var(--fuse-bg-default, #f8fafc);\n}\n.api-picker-root[_ngcontent-%COMP%]   .border-divider[_ngcontent-%COMP%] {\n  border-color: var(--fuse-border, #e2e8f0);\n}\n.dark[_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   .bg-card[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   .bg-card[_ngcontent-%COMP%] {\n  background-color: var(--fuse-bg-card, #0f172a);\n}\n.dark[_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   .bg-default[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   .bg-default[_ngcontent-%COMP%] {\n  background-color: var(--fuse-bg-default, #1e293b);\n}\n.dark[_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   .border-divider[_ngcontent-%COMP%], .dark   [_nghost-%COMP%]   .api-picker-root[_ngcontent-%COMP%]   .border-divider[_ngcontent-%COMP%] {\n  border-color: var(--fuse-border, #334155);\n}\n/*# sourceMappingURL=support-ticket-api-picker.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupportTicketApiPickerComponent, [{
    type: Component,
    args: [{ selector: "app-support-ticket-api-picker", standalone: true, imports: [CommonModule, FormsModule, MatIconModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => SupportTicketApiPickerComponent),
        multi: true
      }
    ], template: `<div class="api-picker-root w-full" [class.api-picker-compact]="compact" (click)="$event.stopPropagation()">
    @if (!hideLabel) {
        <label class="text-default mb-1.5 block text-sm font-medium">
            {{ 'supportTickets.quickChat.createDialog.api.label' | transloco }}
            @if (required) {
                <span class="text-rose-500" aria-hidden="true">*</span>
            }
        </label>
    }

    <div class="relative flex items-stretch gap-1.5">
        <button
            #triggerBtn
            type="button"
            role="combobox"
            aria-haspopup="listbox"
            [attr.aria-expanded]="menuOpen"
            [attr.aria-controls]="menuOpen ? listboxId : null"
            class="border-divider hover:bg-hover bg-card text-default flex w-full items-center justify-between rounded-xl border text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50"
            [ngClass]="compact ? 'min-h-11 px-2.5 py-1.5' : 'min-h-14 px-3 py-2'"
            [disabled]="disabled"
            (click)="toggleMenu()"
            data-testid="support-api-picker-trigger"
        >
            <div class="min-w-0 flex-1 pr-2">
                @if (!selected) {
                    <span class="text-secondary block font-medium" [ngClass]="compact ? 'text-xs' : 'text-sm'">
                        {{ 'supportTickets.quickChat.createDialog.api.selectHeading' | transloco }}
                    </span>
                    <span class="text-hint mt-0.5 block leading-tight" [ngClass]="compact ? 'text-[11px]' : 'text-xs'">
                        {{ 'supportTickets.quickChat.createDialog.api.selectHint' | transloco }}
                    </span>
                } @else {
                    @let sel = selected;
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="truncate font-semibold" [ngClass]="compact ? 'text-xs' : 'text-sm'">
                            {{ displayTitle(sel!) }}
                        </span>
                        <span class="rounded-full px-2 py-px text-[10px] font-bold uppercase tracking-wide badge-pill">
                            {{ 'supportTickets.quickChat.createDialog.apiTypes.' + sel!.type | transloco }}
                        </span>
                    </div>
                    @let rowEp = endpointLine(sel!);
                    @if (rowEp) {
                        <span class="text-secondary mt-0.5 block truncate font-mono" [ngClass]="compact ? 'text-[11px]' : 'text-xs'">
                            {{ rowEp }}
                        </span>
                    }
                }
            </div>
            <mat-icon
                class="text-hint shrink-0"
                [class.icon-size-4]="compact"
                [svgIcon]="menuOpen ? 'heroicons_outline:chevron-up' : 'heroicons_outline:chevron-down'"
            ></mat-icon>
        </button>

        @if (selected && showClear && !disabled) {
            <button
                type="button"
                class="border-divider bg-card text-hint hover:bg-hover hover:text-default inline-flex shrink-0 items-center justify-center rounded-xl border px-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                [attr.aria-label]="'supportTickets.quickChat.createDialog.api.clearSearch' | transloco"
                (click)="clearSelection($event)"
                data-testid="support-api-picker-clear"
            >
                <mat-icon class="icon-size-4" svgIcon="heroicons_outline:x-mark"></mat-icon>
            </button>
        }
    </div>

    @if (menuOpen) {
        <div
            class="border-divider bg-card api-dropdown-enter mt-2 flex flex-col overflow-hidden rounded-xl border shadow-lg"
            [ngClass]="compact ? 'max-h-[min(300px,44vh)]' : 'max-h-[min(460px,62vh)]'"
            data-testid="support-api-picker-menu"
        >
            <div class="border-divider border-b" [ngClass]="compact ? 'p-2.5' : 'p-3'">
                <div class="border-divider bg-default flex items-center rounded-lg border px-2">
                    <mat-icon class="text-hint mr-1.5 shrink-0 icon-size-4" [svgIcon]="'heroicons_outline:magnifying-glass'"></mat-icon>
                    <input
                        #searchInput
                        type="search"
                        class="text-default placeholder:text-hint w-full min-w-0 bg-transparent outline-none"
                        [ngClass]="compact ? 'py-1.5 text-xs' : 'py-2 text-sm'"
                        autocomplete="off"
                        [placeholder]="'supportTickets.quickChat.createDialog.api.searchPlaceholder' | transloco"
                        [ngModel]="searchTerm"
                        (ngModelChange)="onSearchInput($event)"
                        data-testid="support-api-picker-search"
                    />
                    @if (searchTerm) {
                        <button
                            type="button"
                            class="text-hint p-1"
                            [attr.aria-label]="'supportTickets.quickChat.createDialog.api.clearSearch' | transloco"
                            (click)="clearSearch()"
                        >
                            <mat-icon class="icon-size-4" [svgIcon]="'heroicons_outline:x-mark'"></mat-icon>
                        </button>
                    }
                </div>

                <div class="flex flex-wrap gap-1.5" [ngClass]="compact ? 'mt-2' : 'mt-3 gap-2'">
                    @for (t of apiTypes; track t.value) {
                        <button
                            type="button"
                            class="filter-chip-chip inline-flex items-center gap-1 rounded-full border font-medium leading-none transition"
                            [class.filter-chip-active]="chipActive(t.value)"
                            [ngClass]="[badgeClass(t.value), compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs']"
                            [attr.aria-pressed]="chipActive(t.value)"
                            (click)="toggleTypeFilter(t.value)"
                        >
                            <mat-icon class="chip-type-icon shrink-0 opacity-80 icon-size-3.5" [svgIcon]="chipIconSvg(t.value)"></mat-icon>
                            <span class="truncate">{{ t.labelKey | transloco }}</span>
                            @if (chipActive(t.value)) {
                                <mat-icon class="chip-type-icon shrink-0 opacity-80 icon-size-3.5" [svgIcon]="'heroicons_outline:x-mark'"></mat-icon>
                            }
                        </button>
                    }
                </div>
            </div>

            <div class="border-divider text-secondary border-b px-3 py-1.5 text-[11px] font-medium">
                {{
                    ('supportTickets.quickChat.createDialog.api.apisFound' | transloco: { count: filteredApis.length })
                }}
            </div>

            <div
                [id]="listboxId"
                role="listbox"
                class="min-h-0 flex-1 overflow-y-auto overscroll-contain"
            >
                @for (api of filteredApis; track trackByApiValue($index, api)) {
                    <button
                        type="button"
                        role="option"
                        [attr.aria-selected]="selected?.value === api.value"
                        class="hover:bg-hover border-divider flex w-full items-start gap-2.5 border-b text-left transition last:border-b-0"
                        [ngClass]="compact ? 'px-2.5 py-2' : 'px-3 py-2.5 gap-3'"
                        [class.api-list-row-selected]="selected && selected!.value === api.value"
                        (click)="selectApi(api)"
                    >
                        <div class="shrink-0 rounded-lg ring-1 ring-inset ring-transparent shell" [ngClass]="[badgeClass(api.type), compact ? 'p-1.5' : 'p-2']">
                            <mat-icon class="block" [class.icon-size-4]="compact" [svgIcon]="chipIconSvg(api.type)" [class.opacity-75]="true"></mat-icon>
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-default truncate font-semibold" [ngClass]="compact ? 'text-xs' : 'text-sm'">
                                    {{ displayTitle(api) }}
                                </span>
                                <span class="rounded-full px-1.5 py-px text-[10px] font-bold uppercase tracking-wide badge-pill-muted">
                                    {{ 'supportTickets.quickChat.createDialog.apiTypes.' + api.type | transloco }}
                                </span>
                            </div>
                            @let line = endpointLine(api);
                            @if (line) {
                                <div class="text-secondary mt-0.5 truncate font-mono" [ngClass]="compact ? 'text-[11px]' : 'text-xs'">
                                    {{ line }}
                                </div>
                            }
                            @if (api.country) {
                                <div class="text-secondary mt-0.5 flex items-center gap-1 text-[11px]">
                                    <mat-icon class="icon-size-3.5 inline shrink-0" [svgIcon]="'heroicons_outline:globe-alt'"></mat-icon>
                                    <span>{{ api.country }}</span>
                                </div>
                            }
                        </div>
                    </button>
                }
            </div>
        </div>
    }
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/modules/support-tickets/api-picker/support-ticket-api-picker.component.scss */\n@keyframes apiDropdownEnter {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.api-dropdown-enter {\n  animation: apiDropdownEnter 0.2s ease-out;\n}\n.shell.badge-type-identity {\n  background-color: rgb(16 185 129 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(4 120 87 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(16 185 129 / 0.3);\n}\n.shell.badge-type-identity:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(110 231 183 / var(--tw-text-opacity, 1));\n}\n.shell.badge-type-vehicle {\n  background-color: rgb(14 165 233 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(3 105 161 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(14 165 233 / 0.3);\n}\n.shell.badge-type-vehicle:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(125 211 252 / var(--tw-text-opacity, 1));\n}\n.shell.badge-type-business {\n  background-color: rgb(139 92 246 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(109 40 217 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(139 92 246 / 0.3);\n}\n.shell.badge-type-business:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(196 181 253 / var(--tw-text-opacity, 1));\n}\n.shell.badge-type-background {\n  background-color: rgb(245 158 11 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(146 64 14 / var(--tw-text-opacity, 1));\n  --tw-ring-color: rgb(245 158 11 / 0.35);\n}\n.shell.badge-type-background:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(253 230 138 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-identity {\n  border-color: rgb(16 185 129 / 0.6);\n  background-color: rgb(16 185 129 / 0.1);\n  --tw-text-opacity: 1;\n  color: rgb(6 95 70 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-identity:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(167 243 208 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-vehicle {\n  border-color: rgb(14 165 233 / 0.6);\n  background-color: rgb(14 165 233 / 0.1);\n  --tw-text-opacity: 1;\n  color: rgb(7 89 133 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-vehicle:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(186 230 253 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-business {\n  border-color: rgb(139 92 246 / 0.6);\n  background-color: rgb(139 92 246 / 0.1);\n  --tw-text-opacity: 1;\n  color: rgb(91 33 182 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-business:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(221 214 254 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-background {\n  border-color: rgb(245 158 11 / 0.6);\n  background-color: rgb(245 158 11 / 0.15);\n  --tw-text-opacity: 1;\n  color: rgb(120 53 15 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip.filter-chip-active.badge-type-background:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(254 243 199 / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip:not(.filter-chip-active) {\n  color: rgba(var(--fuse-text-secondary-rgb), var(--tw-text-opacity));\n  border-width: 1px;\n  --tw-border-opacity: 1;\n  border-color: rgb(203 213 225 / var(--tw-border-opacity, 1));\n  background-color: transparent;\n  --tw-text-opacity: 1;\n  color: rgb(var(--color-secondary) / var(--tw-text-opacity, 1));\n}\n.filter-chip-chip:not(.filter-chip-active):where(.dark, .dark *) {\n  --tw-border-opacity: 1;\n  border-color: rgb(71 85 105 / var(--tw-border-opacity, 1));\n}\n.api-picker-root .filter-chip-chip .chip-type-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.api-picker-root .badge-pill {\n  background-color: rgb(16 185 129 / 0.2);\n  --tw-text-opacity: 1;\n  color: rgb(6 95 70 / var(--tw-text-opacity, 1));\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n  --tw-ring-inset: inset;\n  --tw-ring-color: rgb(16 185 129 / 0.25);\n}\n.api-picker-root .badge-pill:where(.dark, .dark *) {\n  --tw-text-opacity: 1;\n  color: rgb(167 243 208 / var(--tw-text-opacity, 1));\n}\n.api-picker-root .badge-pill-muted {\n  color: rgba(var(--fuse-text-secondary-rgb), var(--tw-text-opacity));\n  --tw-bg-opacity: 1;\n  background-color: rgb(248 250 252 / var(--tw-bg-opacity, 1));\n  --tw-text-opacity: 1;\n  color: rgb(var(--color-secondary) / var(--tw-text-opacity, 1));\n  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);\n  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);\n  box-shadow:\n    var(--tw-ring-offset-shadow),\n    var(--tw-ring-shadow),\n    var(--tw-shadow, 0 0 #0000);\n  --tw-ring-inset: inset;\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(203 213 225 / var(--tw-ring-opacity, 1));\n}\n.api-picker-root .badge-pill-muted:where(.dark, .dark *) {\n  --tw-bg-opacity: 1;\n  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(71 85 105 / var(--tw-ring-opacity, 1));\n}\n.api-picker-root button.api-list-row-selected {\n  background-color: color-mix(in srgb, var(--fuse-primary-500) 14%, transparent);\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--fuse-primary-500) 28%, transparent);\n}\n:host-context(.dark) .api-picker-root button.api-list-row-selected,\n.dark .api-picker-root button.api-list-row-selected {\n  background-color: color-mix(in srgb, var(--fuse-primary-500) 22%, transparent);\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--fuse-primary-400, var(--fuse-primary-500)) 45%, transparent);\n}\n.api-picker-root button.api-list-row-selected .badge-pill-muted:where(.dark, .dark *) {\n  background-color: rgb(15 23 42 / 0.9);\n  --tw-ring-opacity: 1;\n  --tw-ring-color: rgb(51 65 85 / var(--tw-ring-opacity, 1));\n}\n.api-picker-root .bg-card {\n  background-color: var(--fuse-bg-card, #ffffff);\n}\n.api-picker-root .bg-default {\n  background-color: var(--fuse-bg-default, #f8fafc);\n}\n.api-picker-root .border-divider {\n  border-color: var(--fuse-border, #e2e8f0);\n}\n:host-context(.dark) .api-picker-root .bg-card {\n  background-color: var(--fuse-bg-card, #0f172a);\n}\n:host-context(.dark) .api-picker-root .bg-default {\n  background-color: var(--fuse-bg-default, #1e293b);\n}\n:host-context(.dark) .api-picker-root .border-divider {\n  border-color: var(--fuse-border, #334155);\n}\n/*# sourceMappingURL=support-ticket-api-picker.component.css.map */\n'] }]
  }], null, { _triggerBtn: [{
    type: ViewChild,
    args: ["triggerBtn"]
  }], _searchInput: [{
    type: ViewChild,
    args: ["searchInput"]
  }], value: [{
    type: Input
  }], compact: [{
    type: Input
  }], showClear: [{
    type: Input
  }], required: [{
    type: Input
  }], hideLabel: [{
    type: Input
  }], valueChange: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SupportTicketApiPickerComponent, { className: "SupportTicketApiPickerComponent", filePath: "src/app/modules/support-tickets/api-picker/support-ticket-api-picker.component.ts", lineNumber: 50 });
})();

// src/app/modules/support-tickets/support-ticket.service.ts
var SupportTicketService = class _SupportTicketService {
  constructor() {
    this._http = inject(HttpWrapperService);
  }
  get _base() {
    return `${environment.apiUrl}/v2/support-tickets`;
  }
  getSupportTickets(filters = {}) {
    const params = this._buildQueryParams(filters);
    return this._http.sendRequest("get", this._base, params).pipe(map((response) => response), catchError((err) => throwError(() => err)));
  }
  /**
   * Backend MongoORM runs thread population only when `populates` is present on the query
   * (see verifik-backend `parseRelations`).
   */
  getSupportTicket(id) {
    const params = {
      populates: ["threads.attachments", "threads.client", "threads.superAdmin"],
      populateSelects: JSON.stringify({
        "threads.client": "_id name avatar email",
        "threads.superAdmin": "_id name email"
      })
    };
    return this._http.sendRequest("get", `${this._base}/${id}`, params).pipe(map((response) => response), catchError((err) => throwError(() => err)));
  }
  createSupportTicket(data) {
    const payload = __spreadValues({
      originApp: "smart_agent"
    }, data);
    return this._http.sendRequest("post", `${this._base}/insert`, payload).pipe(map((response) => response), catchError((err) => throwError(() => err)));
  }
  escalateTicket(ticketId, reason) {
    return this._http.sendRequest("post", `${this._base}/${ticketId}/escalate`, { reason: reason || "" }).pipe(map((response) => response), catchError((err) => throwError(() => err)));
  }
  createThread(ticketId, body) {
    return this._http.sendRequest("post", `${this._base}/${ticketId}/thread`, body).pipe(catchError((err) => throwError(() => err)));
  }
  markThreadsAsSeen(threadIds) {
    return this._http.sendRequest("put", `${this._base}/threads/seen`, { threadIds }).pipe(catchError((err) => throwError(() => err)));
  }
  _buildQueryParams(filters) {
    const params = {};
    if (filters.search?.trim()) {
      const searchTerm = filters.search.trim();
      if (!isNaN(Number(searchTerm))) {
        params["?like_number"] = searchTerm;
      } else {
        params["?like_title"] = searchTerm;
        params["?like_subject"] = searchTerm;
      }
    }
    if (filters.status) {
      if (Array.isArray(filters.status) && filters.status.length > 0) {
        params["?in_status"] = filters.status;
      } else if (typeof filters.status === "string" && filters.status.trim()) {
        params["?where_status"] = filters.status;
      }
    }
    if (filters.category?.trim()) {
      params["?where_category"] = filters.category.trim();
    }
    if (filters.page && filters.page > 0)
      params.page = filters.page;
    if (filters.limit && filters.limit > 0)
      params.limit = filters.limit;
    if (filters.sortBy?.trim()) {
      const sortDirection = filters.sortOrder === "asc" ? "" : "-";
      params.sort = `${sortDirection}${filters.sortBy.trim()}`;
    }
    params.countByStatus = true;
    params.populates = ["client", "assignee"];
    return params;
  }
  static {
    this.\u0275fac = function SupportTicketService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupportTicketService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SupportTicketService, factory: _SupportTicketService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupportTicketService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  SUPPORT_TICKET_TOPIC_OPTIONS,
  ticketCategoryUsesApiPicker,
  ticketSubjectSubtitle,
  resolveSmartCheckApiDisplayLabel,
  resolveSupportTicketEndpointPrefill,
  SupportTicketApiPickerComponent,
  SupportTicketService
};
//# sourceMappingURL=chunk-74RM3UWH.js.map
