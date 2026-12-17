import {
  FleetDialogBackdropTracker,
  syncModalDialog
} from "./chunk-Y7B2H23W.js";
import {
  buildColombiaVehicleReport
} from "./chunk-E4VTFNPA.js";
import {
  SmartFleetService
} from "./chunk-NAEJSNLZ.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-HJZ4SAGZ.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-ZHPFQEO4.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-HBAA5N5A.js";
import {
  TranslocoModule,
  TranslocoPipe,
  TranslocoService
} from "./chunk-6OLU52GS.js";
import {
  Router
} from "./chunk-7WWERYGF.js";
import {
  CommonModule,
  Component,
  EventEmitter,
  NgClass,
  NgForOf,
  NgIf,
  Output,
  ViewChild,
  ViewEncapsulation,
  computed,
  effect,
  firstValueFrom,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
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
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-fleet/fleet-country.util.ts
var FLEET_COUNTRY_ROADMAP = [
  { code: "mx", available: false },
  { code: "cl", available: false },
  { code: "pe", available: false }
];
var FLEET_COUNTRY_PLACEHOLDERS = {
  co: { plate: "ABC123", documentType: "CC" },
  mx: { plate: "ABC123A", documentType: "INE" },
  cl: { plate: "ABCD12", documentType: "RUT" },
  pe: { plate: "ABC123", documentType: "DNI" }
};
var COUNTRY_FLAGS = {
  co: "\u{1F1E8}\u{1F1F4}",
  mx: "\u{1F1F2}\u{1F1FD}",
  cl: "\u{1F1E8}\u{1F1F1}",
  pe: "\u{1F1F5}\u{1F1EA}",
  br: "\u{1F1E7}\u{1F1F7}",
  us: "\u{1F1FA}\u{1F1F8}"
};
var mergeFleetCountries = (supported = []) => {
  const byCode = /* @__PURE__ */ new Map();
  for (const entry of FLEET_COUNTRY_ROADMAP) {
    byCode.set(entry.code, __spreadValues({}, entry));
  }
  for (const entry of supported) {
    byCode.set(entry.code, { code: entry.code, available: entry.available !== false });
  }
  const live = [...byCode.values()].filter((entry) => entry.available);
  const soon = [...byCode.values()].filter((entry) => !entry.available);
  return [...live, ...soon];
};
var getFleetCountryFlag = (country) => {
  const key = String(country || "").trim().toLowerCase();
  return COUNTRY_FLAGS[key] ?? "\u{1F3F3}\uFE0F";
};
var getFleetCountryPlaceholders = (country) => {
  const key = String(country || "co").trim().toLowerCase();
  return FLEET_COUNTRY_PLACEHOLDERS[key] ?? FLEET_COUNTRY_PLACEHOLDERS.co;
};

// src/app/modules/smart-fleet/assets/fleet-asset-drawer.util.ts
var VEHICLE_IMPORT_HEADERS = [
  "plate",
  "vin",
  "nickname",
  "group",
  "documentType",
  "documentNumber"
];
var DRIVER_IMPORT_HEADERS = [
  "nickname",
  "documentType",
  "documentNumber",
  "licenseCategory",
  "assignedPlate",
  "group",
  "notes"
];
var DEFAULT_VEHICLE_CAPABILITIES = ["soat", "rtm", "comparendos", "claims"];
var DEFAULT_DRIVER_CAPABILITIES = ["driver_license", "driver_fines"];
function normalizeFleetPlate(raw) {
  if (!raw)
    return "";
  return String(raw).trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}
function normalizeFleetVin(raw) {
  if (!raw)
    return "";
  return String(raw).trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}
function normalizeDocumentNumber(raw) {
  if (!raw)
    return "";
  return String(raw).trim().replace(/[\s.-]/g, "");
}
function findDuplicatePlateAsset(plate, existingAssets, excludeId) {
  const normalized = normalizeFleetPlate(plate);
  if (!normalized)
    return null;
  return existingAssets.find((asset) => (asset.type || "vehicle") !== "driver" && asset._id !== excludeId && normalizeFleetPlate(asset.plate) === normalized) ?? null;
}
function findDuplicateDriverAsset(docType, docNumber, existingAssets, excludeId) {
  const normalizedType = String(docType || "").trim().toUpperCase();
  const normalizedNumber = normalizeDocumentNumber(docNumber);
  if (!normalizedType || !normalizedNumber)
    return null;
  return existingAssets.find((asset) => asset.type === "driver" && asset._id !== excludeId && String(asset.ownerDocumentType || "").trim().toUpperCase() === normalizedType && normalizeDocumentNumber(asset.ownerDocumentNumber) === normalizedNumber) ?? null;
}
function validateFleetAssetDraft(draft, options) {
  const errors = {};
  const existing = options.existingAssets ?? [];
  const editingId = options.editingAssetId ?? null;
  if (draft.type === "driver") {
    const nickname = draft.nickname?.trim() || "";
    const docType2 = draft.ownerDocumentType?.trim() || "";
    const docNumber2 = normalizeDocumentNumber(draft.ownerDocumentNumber);
    if (!nickname) {
      errors["nickname"] = "smartFleet.drawer.errorDriverNameRequired";
    }
    if (!docType2) {
      errors["ownerDocumentType"] = "smartFleet.drawer.errorDocumentTypeRequired";
    }
    if (docNumber2.length < 4) {
      errors["ownerDocumentNumber"] = "smartFleet.drawer.errorDocumentNumberMin";
    }
    const duplicateAsset2 = findDuplicateDriverAsset(docType2, docNumber2, existing, editingId);
    return {
      valid: Object.keys(errors).length === 0,
      errors,
      duplicateAsset: duplicateAsset2
    };
  }
  const plate = normalizeFleetPlate(draft.plate);
  const vin = normalizeFleetVin(draft.vin);
  const docType = draft.ownerDocumentType?.trim() || "";
  const docNumber = normalizeDocumentNumber(draft.ownerDocumentNumber);
  if (options.mode === "vin") {
    if (vin.length < 5) {
      errors["vin"] = "smartFleet.drawer.errorVinMin";
    }
  } else {
    if (plate.length < 4) {
      errors["plate"] = "smartFleet.drawer.errorPlateMin";
    }
    if (options.mode === "plate") {
      if (!docType) {
        errors["ownerDocumentType"] = "smartFleet.drawer.errorDocumentTypeRequired";
      }
      if (docNumber.length < 4) {
        errors["ownerDocumentNumber"] = "smartFleet.drawer.errorOwnerDocRequired";
      }
    }
  }
  const duplicateAsset = options.mode === "vin" ? null : findDuplicatePlateAsset(plate, existing, editingId);
  return {
    valid: Object.keys(errors).length === 0,
    errors,
    duplicateAsset
  };
}
function buildPlainCapabilityPreview(availableChecks, draft, mode) {
  const draftType = draft.type === "driver" ? "driver" : "vehicle";
  const plate = normalizeFleetPlate(draft.plate);
  const vin = normalizeFleetVin(draft.vin);
  const hasOwnerDoc = Boolean(draft.ownerDocumentType?.trim() && normalizeDocumentNumber(draft.ownerDocumentNumber).length >= 4);
  const hasPlateOnly = mode !== "vin" && plate.length >= 4;
  const hasPlateWithOwner = hasPlateOnly && hasOwnerDoc;
  const hasVin = mode === "vin" && vin.length >= 5;
  const matching = availableChecks.filter((check) => (check.assetType || "vehicle") === draftType);
  if (matching.length > 0) {
    return matching.map((check) => {
      const byPlateRequires = check.requiresByPlate?.length ? check.requiresByPlate : check.endpoints?.byPlate?.requires ?? [];
      const byVinRequires = check.requiresByVin?.length ? check.requiresByVin : check.endpoints?.byVin?.requires ?? [];
      const requires = check.requires ?? [];
      const needsOwnerOnPlate = byPlateRequires.includes("ownerDocumentNumber") || requires.includes("ownerDocumentNumber");
      let ready = false;
      if (draftType === "driver") {
        ready = hasOwnerDoc;
      } else if (byPlateRequires.length || byVinRequires.length) {
        const plateReady = byPlateRequires.length > 0 && (needsOwnerOnPlate ? hasPlateWithOwner : hasPlateOnly);
        const vinReady = byVinRequires.length > 0 && hasVin;
        ready = plateReady || vinReady;
      } else if (requires.length) {
        ready = requires.every((field) => {
          if (field === "plate")
            return hasPlateOnly;
          if (field === "vin")
            return hasVin;
          if (field === "ownerDocumentType" || field === "ownerDocumentNumber")
            return hasOwnerDoc;
          return true;
        });
      } else {
        ready = hasPlateOnly || hasVin;
      }
      return {
        checkType: check.checkType,
        labelKey: `smartFleet.checkType.${check.checkType}`,
        ready,
        requiresOwnerId: draftType === "vehicle" && !ready && needsOwnerOnPlate && hasPlateOnly,
        conditionKey: check.condition?.summaryKey
      };
    });
  }
  if (draftType === "driver") {
    return DEFAULT_DRIVER_CAPABILITIES.map((checkType) => ({
      checkType,
      labelKey: `smartFleet.checkType.${checkType}`,
      ready: hasOwnerDoc,
      requiresOwnerId: false
    }));
  }
  return DEFAULT_VEHICLE_CAPABILITIES.map((checkType) => {
    const needsOwner = checkType === "soat" || checkType === "rtm" || checkType === "claims";
    const ready = needsOwner ? hasPlateWithOwner || hasVin : hasPlateOnly || hasVin;
    return {
      checkType,
      labelKey: `smartFleet.checkType.${checkType}`,
      ready,
      requiresOwnerId: needsOwner && hasPlateOnly && !hasOwnerDoc
    };
  });
}
function filterAssignableVehicles(assets, query) {
  const vehicles = assets.filter((asset) => (asset.type || "vehicle") !== "driver" && Boolean(asset.plate?.trim()));
  const term = query.trim().toLowerCase();
  const normalizedPlateTerm = normalizeFleetPlate(query);
  if (!term)
    return vehicles.slice(0, 12);
  return vehicles.filter((vehicle) => {
    const plateNorm = normalizeFleetPlate(vehicle.plate);
    const nickname = (vehicle.nickname || "").toLowerCase();
    const group = (vehicle.group || "").toLowerCase();
    return normalizedPlateTerm && plateNorm.includes(normalizedPlateTerm) || nickname.includes(term) || group.includes(term);
  }).slice(0, 12);
}
function findDriversForVehicle(vehicle, assets) {
  const vehiclePlate = normalizeFleetPlate(vehicle?.plate);
  if (!vehiclePlate)
    return [];
  return assets.filter((asset) => {
    if (asset.type !== "driver")
      return false;
    const assigned = asset.metadata?.["assignedPlate"];
    return typeof assigned === "string" && normalizeFleetPlate(assigned) === vehiclePlate;
  });
}
function findVehicleForDriver(driver, assets) {
  const assigned = driver?.metadata?.["assignedPlate"];
  const normalized = typeof assigned === "string" ? normalizeFleetPlate(assigned) : "";
  if (!normalized)
    return null;
  return assets.find((asset) => (asset.type || "vehicle") !== "driver" && normalizeFleetPlate(asset.plate) === normalized) ?? null;
}
function buildImportTemplateCsv(entityType, placeholders = { plate: "ABC123", documentType: "CC" }) {
  if (entityType === "driver") {
    const sample2 = [
      "Carlos Mendez",
      placeholders.documentType,
      "1020745890",
      "C1",
      placeholders.plate,
      "north",
      "Night shift"
    ].join(",");
    return `${DRIVER_IMPORT_HEADERS.join(",")}\r
${sample2}`;
  }
  const sample = [
    placeholders.plate,
    "",
    "Truck 1",
    "north",
    placeholders.documentType,
    "1032386359"
  ].join(",");
  return `${VEHICLE_IMPORT_HEADERS.join(",")}\r
${sample}`;
}
function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (inQuotes) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        current += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      cells.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells;
}
function readRowField(record, keys) {
  for (const key of keys) {
    const value = record[key.toLowerCase()];
    if (value !== void 0 && value !== "")
      return value.trim();
  }
  return "";
}
function validateParsedRecord(record, rowIndex, entityType) {
  if (entityType === "driver") {
    const nickname2 = readRowField(record, ["nickname", "fullname", "full_name", "name", "nombre"]);
    const documentType2 = readRowField(record, [
      "documenttype",
      "ownerdocumenttype",
      "document_type",
      "tipodocumento"
    ]).toUpperCase();
    const documentNumber2 = normalizeDocumentNumber(readRowField(record, [
      "documentnumber",
      "ownerdocumentnumber",
      "document_number",
      "numerodocumento",
      "documento"
    ]));
    const licenseCategory = readRowField(record, ["licensecategory", "category", "categoria"]).toUpperCase();
    const assignedPlate = normalizeFleetPlate(readRowField(record, ["assignedplate", "plate", "placa", "assigned_plate"]));
    const group2 = readRowField(record, ["group", "grupo"]);
    const notes = readRowField(record, ["notes", "notas"]);
    let errorKey2 = null;
    if (!nickname2) {
      errorKey2 = "smartFleet.drawer.errorDriverNameRequired";
    } else if (!documentType2 || documentNumber2.length < 4) {
      errorKey2 = "smartFleet.drawer.errorDocumentNumberMin";
    }
    return {
      rowIndex,
      entityType: "driver",
      primaryId: documentType2 && documentNumber2 ? `${documentType2} ${documentNumber2}` : documentNumber2 || "-",
      secondaryLabel: nickname2 || "-",
      group: group2,
      valid: !errorKey2,
      errorKey: errorKey2,
      nickname: nickname2,
      documentType: documentType2,
      documentNumber: documentNumber2,
      licenseCategory,
      assignedPlate,
      groupName: void 0,
      notes
    };
  }
  const plate = normalizeFleetPlate(readRowField(record, ["plate", "placa"]));
  const vin = normalizeFleetVin(readRowField(record, ["vin", "chasis"]));
  const nickname = readRowField(record, ["nickname", "alias", "name", "nombre"]);
  const group = readRowField(record, ["group", "grupo"]);
  const documentType = readRowField(record, ["documenttype", "ownerdocumenttype", "document_type"]).toUpperCase();
  const documentNumber = normalizeDocumentNumber(readRowField(record, ["documentnumber", "ownerdocumentnumber", "document_number"]));
  let errorKey = null;
  if (!plate && !vin) {
    errorKey = "smartFleet.importModal.errorMissingPlateOrVin";
  } else if (plate && plate.length < 4) {
    errorKey = "smartFleet.drawer.errorPlateMin";
  } else if (!plate && vin && vin.length < 5) {
    errorKey = "smartFleet.drawer.errorVinMin";
  }
  return {
    rowIndex,
    entityType: "vehicle",
    primaryId: plate || vin || "-",
    secondaryLabel: nickname || (documentType && documentNumber ? `${documentType} ${documentNumber}` : "-"),
    group,
    valid: !errorKey,
    errorKey,
    plate: plate || void 0,
    vin: vin || void 0,
    nickname: nickname || void 0,
    documentType: documentType || void 0,
    documentNumber: documentNumber || void 0
  };
}
function parseBulkImportPreview(content, format, entityType, previewLimit = 5) {
  const clean = content.replace(/^\uFEFF/, "");
  const lines = clean.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
  if (!lines.length) {
    return { totalRows: 0, validCount: 0, invalidCount: 0, previewRows: [], parsedRows: [] };
  }
  const parsedRows = [];
  if (format === "jsonl") {
    lines.forEach((line, index) => {
      try {
        const raw = JSON.parse(line);
        const lowerRecord = {};
        for (const [key, val] of Object.entries(raw || {})) {
          if (val !== null && val !== void 0) {
            lowerRecord[key.toLowerCase()] = String(val);
          }
        }
        parsedRows.push(validateParsedRecord(lowerRecord, index, entityType));
      } catch {
        parsedRows.push({
          rowIndex: index,
          entityType,
          primaryId: "-",
          secondaryLabel: line.slice(0, 40),
          group: "",
          valid: false,
          errorKey: "smartFleet.importModal.errorInvalidJsonLine"
        });
      }
    });
  } else {
    const headers = parseCsvLine(lines[0]).map((header) => header.toLowerCase());
    for (let i = 1; i < lines.length; i += 1) {
      const values = parseCsvLine(lines[i]);
      const record = {};
      headers.forEach((header, colIndex) => {
        if (header)
          record[header] = values[colIndex] ?? "";
      });
      parsedRows.push(validateParsedRecord(record, i - 1, entityType));
    }
  }
  const validCount = parsedRows.filter((row) => row.valid).length;
  const invalidCount = parsedRows.length - validCount;
  return {
    totalRows: parsedRows.length,
    validCount,
    invalidCount,
    previewRows: parsedRows.slice(0, previewLimit),
    parsedRows
  };
}
function escapeCsvCell(value) {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
function buildFailedRowsCsv(rejections) {
  const header = "row,identifier,reason";
  const body = rejections.map((item) => {
    const rowNumber = String(item.rowIndex + 1);
    const identifier = item.plate || item.identifier || "";
    const reason = item.reason || "";
    return [rowNumber, identifier, reason].map(escapeCsvCell).join(",");
  });
  return [header, ...body].join("\r\n");
}

// src/app/modules/smart-fleet/assets/fleet-asset-drawer.component.ts
var _c0 = ["drawerDialog"];
var _c1 = (a0) => ({ plate: a0 });
var _c2 = (a0) => ({ countries: a0 });
var _c3 = (a0) => ({ name: a0 });
function FleetAssetDrawerComponent_form_2_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "button", 45);
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_div_18_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setEntityType("vehicle"));
    });
    \u0275\u0275elementStart(3, "mat-icon", 46);
    \u0275\u0275text(4, " directions_car ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 45);
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_div_18_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setEntityType("driver"));
    });
    \u0275\u0275elementStart(9, "mat-icon", 46);
    \u0275\u0275text(10, " badge ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 9, ctx_r2.drawerTitleKey()));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", !ctx_r2.isDriver() ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
    \u0275\u0275attribute("aria-checked", !ctx_r2.isDriver());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", !ctx_r2.isDriver() ? "!text-white dark:!text-zinc-900" : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 11, "smartFleet.assets.assetTypeVehicle"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.isDriver() ? "bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100");
    \u0275\u0275attribute("aria-checked", ctx_r2.isDriver());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.isDriver() ? "!text-white dark:!text-zinc-900" : "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 13, "smartFleet.assets.assetTypeDriver"));
  }
}
function FleetAssetDrawerComponent_form_2_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "mat-icon", 48);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 49);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const err_r5 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(err_r5);
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 71);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const norm_r8 = ctx.ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.drawer.normalizedPreview"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", norm_r8, " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 72)(1, "mat-icon", 73);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const errKey_r9 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, errKey_r9));
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74)(1, "mat-icon", 75);
    \u0275\u0275text(2, "warning_amber");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dup_r10 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "smartFleet.drawer.duplicatePlateWarning", \u0275\u0275pureFunction1(4, _c1, dup_r10.plate || "")), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 85);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r12 = ctx.$implicit;
    \u0275\u0275property("value", type_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "smartFleet.assets.docType." + type_r12), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_p_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 86)(1, "mat-icon", 73);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const errKey_r13 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, errKey_r13));
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "p", 77);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 78)(5, "div", 79)(6, "label", 80);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 25)(10, "select", 81);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.updateField("ownerDocumentType", $event));
    });
    \u0275\u0275template(11, FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_option_11_Template, 3, 4, "option", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-icon", 29);
    \u0275\u0275text(13, " expand_more ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 79)(15, "label", 82);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 83);
    \u0275\u0275pipe(19, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.updateField("ownerDocumentNumber", $event));
    })("blur", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_Template_input_blur_18_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.markTouched("ownerDocumentNumber"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_p_20_Template, 6, 3, "p", 84);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "smartFleet.drawer.ownerIdDisclosureHint"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 11, "smartFleet.assets.documentType"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.draft().ownerDocumentType || "CC");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.coDocumentTypes);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 13, "smartFleet.assets.documentNumber"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().ownerDocumentNumber)("placeholder", \u0275\u0275pipeBind1(19, 15, "smartFleet.drivers.documentNumberPlaceholder"));
    \u0275\u0275attribute("aria-invalid", ctx_r2.fieldError("ownerDocumentNumber") ? "true" : "false");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.fieldError("ownerDocumentNumber"));
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div")(2, "input", 60);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.updateField("plate", $event));
    })("blur", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_Template_input_blur_2_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.markTouched("plate"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_3_Template, 6, 4, "div", 61)(4, FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_p_4_Template, 6, 3, "p", 62)(5, FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_5_Template, 6, 6, "div", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 64)(7, "button", 65);
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.toggleOwnerDisclosure());
    });
    \u0275\u0275elementStart(8, "span", 66)(9, "mat-icon", 67);
    \u0275\u0275text(10, "verified_user");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "mat-icon", 68);
    \u0275\u0275text(15, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_div_16_Template, 21, 17, "div", 69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().plate)("placeholder", ctx_r2.placeholders().plate);
    \u0275\u0275attribute("aria-invalid", ctx_r2.fieldError("plate") ? "true" : "false")("aria-describedby", ctx_r2.fieldError("plate") ? "drawer-plate-error" : null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.normalizedPlatePreview());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fieldError("plate"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.validation().duplicateAsset);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-expanded", ctx_r2.ownerDisclosureOpen());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 12, "smartFleet.drawer.ownerIdDisclosureTitle"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("rotate-180", ctx_r2.ownerDisclosureOpen());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.ownerDisclosureOpen());
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 71);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const normVin_r15 = ctx.ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "smartFleet.drawer.normalizedPreview"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", normVin_r15, " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 89)(1, "mat-icon", 73);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const errKey_r16 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, errKey_r16));
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "input", 87);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.updateField("vin", $event));
    })("blur", function FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_Template_input_blur_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.markTouched("vin"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_div_2_Template, 6, 4, "div", 61)(3, FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_p_3_Template, 6, 3, "p", 88);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.draft().vin);
    \u0275\u0275attribute("aria-invalid", ctx_r2.fieldError("vin") ? "true" : "false");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.normalizedVinPreview());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fieldError("vin"));
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_option_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r17 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", option_r17.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r2.getCountryFlag(option_r17.code), " ", ctx_r2.countryLabel(option_r17.code), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_p_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.drawer.upcomingCountriesHint", \u0275\u0275pureFunction1(4, _c2, ctx_r2.upcomingCountryCodes().join(", "))), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 50)(2, "div", 21)(3, "label", 51);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementStart(6, "span", 52);
    \u0275\u0275text(7, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 53);
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_ng_container_21_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleVinMode());
    });
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, FleetAssetDrawerComponent_form_2_ng_container_21_ng_container_11_Template, 17, 14, "ng-container", 19)(12, FleetAssetDrawerComponent_form_2_ng_container_21_ng_template_12_Template, 4, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 54)(15, "div", 31)(16, "label", 55);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 56);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_container_21_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField("nickname", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 31)(21, "label", 57);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 25)(25, "select", 58);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_container_21_Template_select_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField("country", $event));
    });
    \u0275\u0275template(26, FleetAssetDrawerComponent_form_2_ng_container_21_option_26_Template, 2, 3, "option", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "mat-icon", 29);
    \u0275\u0275text(28, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(29, FleetAssetDrawerComponent_form_2_ng_container_21_p_29_Template, 3, 6, "p", 59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const vinInputBlock_r18 = \u0275\u0275reference(13);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("for", ctx_r2.identifierMode() === "vin" ? "drawer-vehicle-vin" : "drawer-vehicle-plate");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 11, ctx_r2.identifierMode() === "vin" ? "smartFleet.assets.vin" : "smartFleet.assets.plate"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 13, ctx_r2.identifierMode() === "vin" ? "smartFleet.drawer.usePlateInstead" : "smartFleet.drawer.useVinInstead"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.identifierMode() !== "vin")("ngIfElse", vinInputBlock_r18);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 15, "smartFleet.assets.nickname"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().nickname);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 17, "smartFleet.assets.country"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.draft().country || "co");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.liveCountries());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.upcomingCountryCodes().length);
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_p_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 111)(1, "mat-icon", 73);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const errKey_r20 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, errKey_r20));
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_option_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const type_r21 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", type_r21);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.driverDocTypeLabel(type_r21), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_p_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 111)(1, "mat-icon", 73);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const errKey_r22 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, errKey_r22));
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_div_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112)(1, "mat-icon", 75);
    \u0275\u0275text(2, "warning_amber");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dup_r23 = ctx.ngIf;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(5, 1, "smartFleet.drawer.duplicateDriverWarning", \u0275\u0275pureFunction1(4, _c3, dup_r23.nickname || dup_r23.ownerDocumentNumber || "")), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_option_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r24 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", option_r24.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r2.getCountryFlag(option_r24.code), " ", ctx_r2.countryLabel(option_r24.code), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_p_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "transloco");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, "smartFleet.drawer.upcomingCountriesHint", \u0275\u0275pureFunction1(4, _c2, ctx_r2.upcomingCountryCodes().join(", "))), " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_option_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r25 = ctx.$implicit;
    \u0275\u0275property("value", category_r25);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r25, " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_button_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 113);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275listener("mousedown", function FleetAssetDrawerComponent_form_2_ng_template_22_button_66_Template_button_mousedown_0_listener($event) {
      \u0275\u0275restoreView(_r26);
      return \u0275\u0275resetView($event.preventDefault());
    })("click", function FleetAssetDrawerComponent_form_2_ng_template_22_button_66_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.clearAssignedVehicle());
    });
    \u0275\u0275elementStart(2, "mat-icon", 24);
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 1, "smartFleet.cancel"));
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_div_67_button_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 121);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", vehicle_r28.nickname, " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_div_67_button_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 122);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", vehicle_r28.group, " ");
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_div_67_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 116);
    \u0275\u0275listener("mousedown", function FleetAssetDrawerComponent_form_2_ng_template_22_div_67_button_1_Template_button_mousedown_0_listener($event) {
      const vehicle_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r2.selectAssignedVehicle(vehicle_r28));
    });
    \u0275\u0275elementStart(1, "span", 117)(2, "span", 118);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FleetAssetDrawerComponent_form_2_ng_template_22_div_67_button_1_span_4_Template, 2, 1, "span", 119);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, FleetAssetDrawerComponent_form_2_ng_template_22_div_67_button_1_span_5_Template, 2, 1, "span", 120);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const vehicle_r28 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", vehicle_r28.plate, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", vehicle_r28.nickname);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", vehicle_r28.group);
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_div_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 114);
    \u0275\u0275template(1, FleetAssetDrawerComponent_form_2_ng_template_22_div_67_button_1_Template, 6, 3, "button", 115);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.assignableVehicles());
  }
}
function FleetAssetDrawerComponent_form_2_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 91)(1, "div", 31)(2, "label", 92);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "transloco");
    \u0275\u0275elementStart(5, "span", 52);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "input", 93);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField("nickname", $event));
    })("blur", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_blur_7_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.markTouched("nickname"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 94);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, FleetAssetDrawerComponent_form_2_ng_template_22_p_12_Template, 6, 3, "p", 95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 54)(14, "div", 31)(15, "label", 96);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "transloco");
    \u0275\u0275elementStart(18, "span", 52);
    \u0275\u0275text(19, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 25)(21, "select", 97);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_select_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField("ownerDocumentType", $event));
    });
    \u0275\u0275template(22, FleetAssetDrawerComponent_form_2_ng_template_22_option_22_Template, 2, 2, "option", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-icon", 29);
    \u0275\u0275text(24, " expand_more ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 31)(26, "label", 98);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementStart(29, "span", 52);
    \u0275\u0275text(30, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "input", 99);
    \u0275\u0275pipe(32, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField("ownerDocumentNumber", $event));
    })("blur", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_blur_31_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.markTouched("ownerDocumentNumber"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(33, FleetAssetDrawerComponent_form_2_ng_template_22_p_33_Template, 6, 3, "p", 95);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(34, FleetAssetDrawerComponent_form_2_ng_template_22_div_34_Template, 6, 6, "div", 100);
    \u0275\u0275elementStart(35, "div", 54)(36, "div", 31)(37, "label", 101);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 25)(41, "select", 102);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_select_ngModelChange_41_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateField("country", $event));
    });
    \u0275\u0275template(42, FleetAssetDrawerComponent_form_2_ng_template_22_option_42_Template, 2, 3, "option", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "mat-icon", 29);
    \u0275\u0275text(44, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(45, FleetAssetDrawerComponent_form_2_ng_template_22_p_45_Template, 3, 6, "p", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 31)(47, "label", 103);
    \u0275\u0275text(48);
    \u0275\u0275pipe(49, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "div", 25)(51, "select", 104);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_select_ngModelChange_51_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.updateMetadata("licenseCategory", $event));
    });
    \u0275\u0275elementStart(52, "option", 27);
    \u0275\u0275text(53, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275template(54, FleetAssetDrawerComponent_form_2_ng_template_22_option_54_Template, 2, 2, "option", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "mat-icon", 29);
    \u0275\u0275text(56, " expand_more ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(57, "div", 105)(58, "label", 106);
    \u0275\u0275text(59);
    \u0275\u0275pipe(60, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "div", 25)(62, "mat-icon", 107);
    \u0275\u0275text(63, " directions_car ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "input", 108);
    \u0275\u0275pipe(65, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_ngModelChange_64_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onVehicleComboInput($event));
    })("focus", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_focus_64_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onVehicleComboFocus());
    })("blur", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_blur_64_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onVehicleComboBlur());
    })("keydown", function FleetAssetDrawerComponent_form_2_ng_template_22_Template_input_keydown_64_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onVehicleComboKeydown($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(66, FleetAssetDrawerComponent_form_2_ng_template_22_button_66_Template, 4, 3, "button", 109);
    \u0275\u0275elementEnd();
    \u0275\u0275template(67, FleetAssetDrawerComponent_form_2_ng_template_22_div_67_Template, 2, 1, "div", 110);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 28, "smartFleet.drivers.fullName"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r2.draft().nickname)("placeholder", \u0275\u0275pipeBind1(8, 30, "smartFleet.drivers.fullNamePlaceholder"));
    \u0275\u0275attribute("aria-invalid", ctx_r2.fieldError("nickname") ? "true" : "false");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 32, "smartFleet.drawer.driverNameSyncHint"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.fieldError("nickname"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(17, 34, "smartFleet.drivers.documentType"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r2.draft().ownerDocumentType || "CC");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.driverDocumentTypes);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 36, "smartFleet.drivers.documentNumber"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r2.draft().ownerDocumentNumber)("placeholder", \u0275\u0275pipeBind1(32, 38, "smartFleet.drivers.documentNumberPlaceholder"));
    \u0275\u0275attribute("aria-invalid", ctx_r2.fieldError("ownerDocumentNumber") ? "true" : "false");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.fieldError("ownerDocumentNumber"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.validation().duplicateAsset);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(39, 40, "smartFleet.assets.country"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.draft().country || "co");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.liveCountries());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.upcomingCountryCodes().length);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(49, 42, "smartFleet.drivers.licenseCategory"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.metadataString("licenseCategory"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.driverLicenseCategories);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(60, 44, "smartFleet.drawer.assignedVehicle"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r2.vehicleComboQuery())("placeholder", \u0275\u0275pipeBind1(65, 46, "smartFleet.drawer.assignedVehiclePlaceholder"));
    \u0275\u0275attribute("aria-expanded", ctx_r2.vehicleComboOpen());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.vehicleComboQuery());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.vehicleComboOpen() && ctx_r2.assignableVehicles().length);
  }
}
function FleetAssetDrawerComponent_form_2_option_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 85);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r29 = ctx.$implicit;
    \u0275\u0275property("value", group_r29);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(group_r29);
  }
}
function FleetAssetDrawerComponent_form_2_div_43_mat_spinner_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 127);
  }
}
function FleetAssetDrawerComponent_form_2_div_43_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 128);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const err_r31 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", err_r31, " ");
  }
}
function FleetAssetDrawerComponent_form_2_div_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 123)(1, "div", 66)(2, "input", 124);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_div_43_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.newGroupName.set($event);
      return \u0275\u0275resetView(ctx_r2.newGroupError.set(null));
    })("keydown.enter", function FleetAssetDrawerComponent_form_2_div_43_Template_input_keydown_enter_2_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r2.createGroupInline());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 125);
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_div_43_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.createGroupInline());
    });
    \u0275\u0275template(5, FleetAssetDrawerComponent_form_2_div_43_mat_spinner_5_Template, 1, 0, "mat-spinner", 43);
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(9, FleetAssetDrawerComponent_form_2_div_43_p_9_Template, 2, 1, "p", 126);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.newGroupName())("placeholder", \u0275\u0275pipeBind1(3, 6, "smartFleet.groups.namePlaceholder"));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.newGroupName().trim() || ctx_r2.isCreatingGroup());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isCreatingGroup());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 8, "smartFleet.groups.addVehicle"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.newGroupError());
  }
}
function FleetAssetDrawerComponent_form_2_li_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 129)(1, "span", 130);
    \u0275\u0275element(2, "span", 131);
    \u0275\u0275elementStart(3, "span", 132);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 133);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r32 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", item_r32.ready ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-600");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 4, item_r32.labelKey));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", item_r32.ready ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60" : item_r32.requiresOwnerId ? "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60" : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 6, item_r32.ready ? "smartFleet.assets.checkReady" : item_r32.requiresOwnerId ? "smartFleet.drawer.addOwnerIdChip" : "smartFleet.assets.checkMissingIds"), " ");
  }
}
function FleetAssetDrawerComponent_form_2_label_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 134)(1, "input", 135);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_label_60_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r33);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.runInitialCheck.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 11)(3, "span", 136);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 137);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r2.runInitialCheck());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 3, "smartFleet.drawer.runInitialCheckLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 5, "smartFleet.drawer.runInitialCheckHint"), " ");
  }
}
function FleetAssetDrawerComponent_form_2_mat_spinner_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 127);
  }
}
function FleetAssetDrawerComponent_form_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 5);
    \u0275\u0275listener("submit", function FleetAssetDrawerComponent_form_2_Template_form_submit_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submit($event));
    });
    \u0275\u0275elementStart(1, "header", 6)(2, "div", 7)(3, "div", 8)(4, "span", 9)(5, "mat-icon", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 11)(8, "h1", 12);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 13);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "button", 14);
    \u0275\u0275pipe(15, "transloco");
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDrawer());
    });
    \u0275\u0275elementStart(16, "mat-icon", 15);
    \u0275\u0275text(17, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(18, FleetAssetDrawerComponent_form_2_div_18_Template, 14, 15, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 17);
    \u0275\u0275template(20, FleetAssetDrawerComponent_form_2_div_20_Template, 5, 1, "div", 18)(21, FleetAssetDrawerComponent_form_2_ng_container_21_Template, 30, 19, "ng-container", 19)(22, FleetAssetDrawerComponent_form_2_ng_template_22_Template, 68, 48, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(24, "div", 20)(25, "div", 21)(26, "label", 22);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 23);
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleInlineCreateGroup());
    });
    \u0275\u0275elementStart(30, "mat-icon", 24);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "span");
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "transloco");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 25)(36, "select", 26);
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_Template_select_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateField("group", $event));
    });
    \u0275\u0275elementStart(37, "option", 27);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275template(40, FleetAssetDrawerComponent_form_2_option_40_Template, 2, 2, "option", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "mat-icon", 29);
    \u0275\u0275text(42, " expand_more ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(43, FleetAssetDrawerComponent_form_2_div_43_Template, 10, 10, "div", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 31)(45, "label", 32);
    \u0275\u0275text(46);
    \u0275\u0275pipe(47, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 33);
    \u0275\u0275pipe(49, "transloco");
    \u0275\u0275listener("ngModelChange", function FleetAssetDrawerComponent_form_2_Template_input_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.updateField("notes", $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 34)(51, "div", 21)(52, "p", 35);
    \u0275\u0275text(53);
    \u0275\u0275pipe(54, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 36);
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "ul", 37);
    \u0275\u0275template(59, FleetAssetDrawerComponent_form_2_li_59_Template, 9, 8, "li", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(60, FleetAssetDrawerComponent_form_2_label_60_Template, 9, 7, "label", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "footer", 40)(62, "button", 41);
    \u0275\u0275listener("click", function FleetAssetDrawerComponent_form_2_Template_button_click_62_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDrawer());
    });
    \u0275\u0275text(63);
    \u0275\u0275pipe(64, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "button", 42);
    \u0275\u0275template(66, FleetAssetDrawerComponent_form_2_mat_spinner_66_Template, 1, 0, "mat-spinner", 43);
    \u0275\u0275elementStart(67, "span");
    \u0275\u0275text(68);
    \u0275\u0275pipe(69, "transloco");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const driverFormBody_r34 = \u0275\u0275reference(23);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isDriver() ? "badge" : "directions_car", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 28, ctx_r2.drawerTitleKey()), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 30, ctx_r2.isDriver() ? "smartFleet.drawer.driverSubtitle" : "smartFleet.drawer.vehicleSubtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isSaving());
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(15, 32, "smartFleet.cancel"));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r2.isEditMode());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.serverError());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isDriver())("ngIfElse", driverFormBody_r34);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(28, 34, "smartFleet.assets.group"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.creatingGroupOpen() ? "close" : "add");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(34, 36, "smartFleet.drawer.newGroupInline"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r2.draft().group || "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(39, 38, "smartFleet.assets.noGroup"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.allGroups());
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.creatingGroupOpen());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(47, 40, "smartFleet.assets.notes"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r2.draft().notes)("placeholder", \u0275\u0275pipeBind1(49, 42, "smartFleet.drawer.notesPlaceholder"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(54, 44, "smartFleet.drawer.capabilitiesTitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(57, 46, "smartFleet.drawer.officialNetworkLabel"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.capabilities());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isEditMode());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isSaving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(64, 48, "smartFleet.cancel"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isSaving());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isSaving());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(69, 50, "smartFleet.assets.save"));
  }
}
var CO_DOCUMENT_TYPES = ["CC", "NIT", "CE", "TI", "PA", "RC"];
var DRIVER_DOCUMENT_TYPES = ["CC", "CE", "PA", "PPT"];
var DRIVER_LICENSE_CATEGORIES = ["A2", "B1", "B2", "C1", "C2", "C3"];
var createEmptyDraft = (type) => ({
  country: "co",
  type,
  plate: "",
  vin: "",
  nickname: "",
  group: "",
  ownerDocumentType: type === "driver" ? "CC" : "CC",
  ownerDocumentNumber: "",
  notes: "",
  metadata: {}
});
var FleetAssetDrawerComponent = class _FleetAssetDrawerComponent {
  constructor() {
    this._fleetService = inject(SmartFleetService);
    this._transloco = inject(TranslocoService);
    this._snackBar = inject(MatSnackBar);
    this._router = inject(Router);
    this._backdrop = new FleetDialogBackdropTracker();
    this._viewReady = signal(false);
    this.open = input(false);
    this.initialType = input("vehicle");
    this.editingAsset = input(null);
    this.existingAssets = input([]);
    this.groups = input([]);
    this.countryOptions = input([]);
    this.availableChecks = input([]);
    this.closed = new EventEmitter();
    this.saved = new EventEmitter();
    this.groupCreated = new EventEmitter();
    this.coDocumentTypes = CO_DOCUMENT_TYPES;
    this.driverDocumentTypes = DRIVER_DOCUMENT_TYPES;
    this.driverLicenseCategories = DRIVER_LICENSE_CATEGORIES;
    this.draft = signal(createEmptyDraft("vehicle"));
    this.identifierMode = signal("plateOnly");
    this.ownerDisclosureOpen = signal(false);
    this.runInitialCheck = signal(false);
    this.isSaving = signal(false);
    this.submitAttempted = signal(false);
    this.touchedFields = signal({});
    this.serverError = signal(null);
    this.creatingGroupOpen = signal(false);
    this.newGroupName = signal("");
    this.isCreatingGroup = signal(false);
    this.newGroupError = signal(null);
    this.localCreatedGroups = signal([]);
    this.vehicleComboOpen = signal(false);
    this.vehicleComboQuery = signal("");
    this.isEditMode = computed(() => Boolean(this.editingAsset()?._id));
    this.isDriver = computed(() => this.draft().type === "driver");
    this.liveCountries = computed(() => {
      const list = this.countryOptions().filter((entry) => entry.available);
      return list.length ? list : [{ code: "co", available: true }];
    });
    this.upcomingCountryCodes = computed(() => this.countryOptions().filter((entry) => !entry.available).map((entry) => entry.code.toUpperCase()));
    this.allGroups = computed(() => {
      const merged = /* @__PURE__ */ new Set([...this.groups(), ...this.localCreatedGroups()]);
      const current = this.draft().group?.trim();
      if (current)
        merged.add(current);
      return [...merged].sort((left, right) => left.localeCompare(right));
    });
    this.placeholders = computed(() => getFleetCountryPlaceholders(this.draft().country));
    this.normalizedPlatePreview = computed(() => {
      const raw = this.draft().plate || "";
      const normalized = normalizeFleetPlate(raw);
      if (!raw.trim() || raw.trim() === normalized)
        return "";
      return normalized;
    });
    this.normalizedVinPreview = computed(() => {
      const raw = this.draft().vin || "";
      const normalized = normalizeFleetVin(raw);
      if (!raw.trim() || raw.trim() === normalized)
        return "";
      return normalized;
    });
    this.effectiveVehicleMode = computed(() => {
      if (this.identifierMode() === "vin")
        return "vin";
      const hasOwnerNumber = Boolean(this.draft().ownerDocumentNumber?.trim());
      if (this.ownerDisclosureOpen() && hasOwnerNumber)
        return "plate";
      if (this.identifierMode() === "plate" && hasOwnerNumber)
        return "plate";
      return "plateOnly";
    });
    this.validation = computed(() => validateFleetAssetDraft(this.draft(), {
      mode: this.effectiveVehicleMode(),
      existingAssets: this.existingAssets(),
      editingAssetId: this.editingAsset()?._id ?? null
    }));
    this.capabilities = computed(() => buildPlainCapabilityPreview(this.availableChecks(), this.draft(), this.effectiveVehicleMode()));
    this.assignableVehicles = computed(() => filterAssignableVehicles(this.existingAssets(), this.vehicleComboQuery()));
    this.drawerTitleKey = computed(() => {
      if (this.isEditMode()) {
        return this.isDriver() ? "smartFleet.drivers.editDriver" : "smartFleet.assets.editAsset";
      }
      return this.isDriver() ? "smartFleet.drivers.addDriver" : "smartFleet.assets.addAsset";
    });
    effect(() => {
      const isOpen = this.open();
      const editing = this.editingAsset();
      const type = this.initialType();
      if (isOpen) {
        this._hydrateFromInputs(editing, type);
      }
    });
    effect(() => {
      const ready = this._viewReady();
      const isOpen = this.open();
      if (!ready)
        return;
      syncModalDialog(this._drawerDialog?.nativeElement, isOpen);
    });
  }
  ngAfterViewInit() {
    this._viewReady.set(true);
  }
  _hydrateFromInputs(editing, initialType) {
    this.submitAttempted.set(false);
    this.touchedFields.set({});
    this.serverError.set(null);
    this.creatingGroupOpen.set(false);
    this.newGroupName.set("");
    this.newGroupError.set(null);
    this.vehicleComboOpen.set(false);
    this.runInitialCheck.set(false);
    if (editing && editing._id) {
      const isDriver = editing.type === "driver";
      const mode = !isDriver && editing.vin && !editing.plate ? "vin" : !isDriver && editing.ownerDocumentNumber ? "plate" : "plateOnly";
      this.identifierMode.set(mode);
      this.ownerDisclosureOpen.set(mode === "plate");
      this.draft.set({
        country: editing.country || "co",
        type: isDriver ? "driver" : "vehicle",
        plate: isDriver ? "" : editing.plate || "",
        vin: isDriver ? "" : editing.vin || "",
        nickname: editing.nickname || "",
        group: editing.group || "",
        ownerDocumentType: editing.ownerDocumentType || "CC",
        ownerDocumentNumber: editing.ownerDocumentNumber || "",
        notes: editing.notes || "",
        metadata: __spreadValues({}, editing.metadata ?? {})
      });
      this.vehicleComboQuery.set(typeof editing.metadata?.["assignedPlate"] === "string" ? editing.metadata["assignedPlate"] : "");
      return;
    }
    this.identifierMode.set("plateOnly");
    this.ownerDisclosureOpen.set(false);
    this.draft.set(createEmptyDraft(initialType));
    this.vehicleComboQuery.set("");
  }
  setEntityType(type) {
    if (this.isEditMode() || this.draft().type === type)
      return;
    this.submitAttempted.set(false);
    this.touchedFields.set({});
    this.serverError.set(null);
    this.vehicleComboOpen.set(false);
    this.draft.update((current) => {
      if (type === "driver") {
        const validDocType = current.ownerDocumentType && DRIVER_DOCUMENT_TYPES.includes(current.ownerDocumentType) ? current.ownerDocumentType : "CC";
        return __spreadProps(__spreadValues({}, current), {
          type: "driver",
          plate: "",
          vin: "",
          ownerDocumentType: validDocType,
          metadata: __spreadValues({}, current.metadata ?? {})
        });
      }
      return __spreadProps(__spreadValues({}, current), {
        type: "vehicle",
        ownerDocumentType: current.ownerDocumentType || "CC"
      });
    });
    if (type === "vehicle") {
      this.identifierMode.set("plateOnly");
      this.ownerDisclosureOpen.set(false);
    }
  }
  toggleVinMode() {
    const next = this.identifierMode() === "vin" ? this.ownerDisclosureOpen() ? "plate" : "plateOnly" : "vin";
    this.identifierMode.set(next);
    this.serverError.set(null);
    if (next === "vin") {
      this.ownerDisclosureOpen.set(false);
      this.draft.update((d) => __spreadProps(__spreadValues({}, d), {
        plate: "",
        ownerDocumentNumber: ""
      }));
    } else {
      this.draft.update((d) => __spreadProps(__spreadValues({}, d), { vin: "" }));
    }
  }
  toggleOwnerDisclosure() {
    const next = !this.ownerDisclosureOpen();
    this.ownerDisclosureOpen.set(next);
    if (this.identifierMode() !== "vin") {
      this.identifierMode.set(next ? "plate" : "plateOnly");
    }
    if (!next) {
      this.draft.update((d) => __spreadProps(__spreadValues({}, d), { ownerDocumentNumber: "" }));
    } else {
      this.draft.update((d) => __spreadProps(__spreadValues({}, d), {
        ownerDocumentType: d.ownerDocumentType || "CC"
      }));
    }
  }
  markTouched(field) {
    this.touchedFields.update((map) => __spreadProps(__spreadValues({}, map), { [field]: true }));
  }
  fieldError(field) {
    if (!this.submitAttempted() && !this.touchedFields()[field])
      return null;
    return this.validation().errors[field] ?? null;
  }
  updateField(field, value) {
    this.serverError.set(null);
    this.draft.update((current) => __spreadProps(__spreadValues({}, current), { [field]: value }));
  }
  metadataString(key) {
    const value = this.draft().metadata?.[key];
    return typeof value === "string" ? value : "";
  }
  updateMetadata(key, value) {
    this.serverError.set(null);
    this.draft.update((current) => {
      const nextMeta = __spreadValues({}, current.metadata ?? {});
      const cleaned = key === "assignedPlate" ? normalizeFleetPlate(value) : value.trim();
      if (cleaned)
        nextMeta[key] = cleaned;
      else
        delete nextMeta[key];
      return __spreadProps(__spreadValues({}, current), { metadata: nextMeta });
    });
  }
  // Searchable Assigned Vehicle Combobox handlers
  onVehicleComboInput(value) {
    this.vehicleComboQuery.set(value);
    this.vehicleComboOpen.set(true);
    this.updateMetadata("assignedPlate", value);
  }
  onVehicleComboFocus() {
    this.vehicleComboOpen.set(true);
  }
  onVehicleComboBlur() {
    setTimeout(() => this.vehicleComboOpen.set(false), 160);
  }
  onVehicleComboKeydown(event) {
    if (event.key === "Escape" && this.vehicleComboOpen()) {
      event.preventDefault();
      event.stopPropagation();
      this.vehicleComboOpen.set(false);
    }
  }
  selectAssignedVehicle(vehicle) {
    const plate = normalizeFleetPlate(vehicle.plate);
    this.vehicleComboQuery.set(plate);
    this.updateMetadata("assignedPlate", plate);
    this.vehicleComboOpen.set(false);
  }
  clearAssignedVehicle() {
    this.vehicleComboQuery.set("");
    this.updateMetadata("assignedPlate", "");
  }
  // Inline "+ Create group"
  toggleInlineCreateGroup() {
    this.creatingGroupOpen.update((open) => !open);
    this.newGroupError.set(null);
    if (!this.creatingGroupOpen()) {
      this.newGroupName.set("");
    }
  }
  createGroupInline() {
    return __async(this, null, function* () {
      const name = this.newGroupName().trim();
      if (!name || this.isCreatingGroup())
        return;
      const duplicate = this.allGroups().some((g) => g.toLowerCase() === name.toLowerCase());
      if (duplicate) {
        this.newGroupError.set(this._transloco.translate("smartFleet.groups.duplicate"));
        return;
      }
      this.isCreatingGroup.set(true);
      this.newGroupError.set(null);
      try {
        yield firstValueFrom(this._fleetService.createGroup(name));
        this.localCreatedGroups.update((list) => [...list, name]);
        this.draft.update((d) => __spreadProps(__spreadValues({}, d), { group: name }));
        this.newGroupName.set("");
        this.creatingGroupOpen.set(false);
        this.groupCreated.emit(name);
      } catch (err) {
        console.error("[SmartFleet] inline createGroup error", err);
        this.newGroupError.set(this._transloco.translate("smartFleet.groups.moveFailed"));
      } finally {
        this.isCreatingGroup.set(false);
      }
    });
  }
  getCountryFlag(code) {
    return getFleetCountryFlag(code);
  }
  countryLabel(code) {
    return this._transloco.translate(`smartFleet.countries.${code}`);
  }
  driverDocTypeLabel(type) {
    if (type === "PPT")
      return "PPT";
    return this._transloco.translate(`smartFleet.assets.docType.${type}`);
  }
  closeDrawer() {
    if (this.isSaving())
      return;
    this.closed.emit();
  }
  onNativeClose() {
    if (this.open()) {
      this.closed.emit();
    }
  }
  onPointerDown(event) {
    this._backdrop.onPointerDown(event, this._drawerDialog?.nativeElement);
  }
  onPointerUp(event) {
    if (this._backdrop.shouldDismissOnPointerUp(event, this._drawerDialog?.nativeElement)) {
      this.closeDrawer();
    }
  }
  submit(event) {
    return __async(this, null, function* () {
      event?.preventDefault();
      this.submitAttempted.set(true);
      this.serverError.set(null);
      const check = this.validation();
      if (!check.valid || this.isSaving())
        return;
      const draft = this.draft();
      const isDriver = draft.type === "driver";
      const editingId = this.editingAsset()?._id ?? null;
      const mode = this.effectiveVehicleMode();
      this.isSaving.set(true);
      const groupValue = draft.group?.trim() || (editingId ? null : void 0);
      const normalizedPlate = !isDriver && mode !== "vin" ? normalizeFleetPlate(draft.plate) : void 0;
      const normalizedVin = !isDriver && mode === "vin" ? normalizeFleetVin(draft.vin) : void 0;
      const ownerDocType = isDriver ? draft.ownerDocumentType?.trim() : mode === "plate" ? draft.ownerDocumentType?.trim() : editingId ? "" : void 0;
      const ownerDocNumber = isDriver ? normalizeDocumentNumber(draft.ownerDocumentNumber) : mode === "plate" ? normalizeDocumentNumber(draft.ownerDocumentNumber) : editingId ? "" : void 0;
      const payload = isDriver ? {
        type: "driver",
        country: draft.country || "co",
        nickname: draft.nickname?.trim(),
        group: groupValue,
        ownerDocumentType: ownerDocType,
        ownerDocumentNumber: ownerDocNumber,
        notes: draft.notes?.trim() || void 0,
        metadata: draft.metadata ?? {}
      } : __spreadProps(__spreadValues(__spreadValues(__spreadProps(__spreadValues(__spreadValues({
        type: "vehicle",
        country: draft.country || "co"
      }, normalizedPlate ? { plate: normalizedPlate } : {}), normalizedVin ? { vin: normalizedVin } : {}), {
        nickname: draft.nickname?.trim() || void 0,
        group: groupValue
      }), ownerDocType !== void 0 ? { ownerDocumentType: ownerDocType } : {}), ownerDocNumber !== void 0 ? { ownerDocumentNumber: ownerDocNumber } : {}), {
        notes: draft.notes?.trim() || void 0
      });
      try {
        const response = editingId ? yield firstValueFrom(this._fleetService.updateAsset(editingId, payload)) : yield firstValueFrom(this._fleetService.createAsset(payload));
        const savedAsset = response.data;
        const shouldCheck = !editingId && this.runInitialCheck() && Boolean(savedAsset?._id);
        this._snackBar.open(this._transloco.translate(isDriver ? editingId ? "smartFleet.drivers.updated" : "smartFleet.drivers.created" : editingId ? "smartFleet.assets.updated" : "smartFleet.assets.created"), void 0, { duration: 3e3 });
        if (shouldCheck && savedAsset?._id) {
          this._fleetService.checkAssetNow(savedAsset._id).subscribe({
            next: (checkRes) => {
              const count = checkRes.data?.checkTypes?.length ?? 0;
              if (checkRes.data?.settled) {
                this._snackBar.open(this._transloco.translate("smartFleet.assets.checkCompleted", { count }), void 0, { duration: 4e3 });
              }
            },
            error: () => {
            }
          });
        }
        this.saved.emit({
          asset: savedAsset,
          isEdit: Boolean(editingId),
          runInitialCheck: shouldCheck
        });
        this.closed.emit();
      } catch (err) {
        this._handleSaveError(err, Boolean(editingId));
      } finally {
        this.isSaving.set(false);
      }
    });
  }
  _handleSaveError(error, isEdit) {
    const detail = error?.error;
    const code = `${detail?.code || ""} ${detail?.message || ""}`;
    if (code.includes("fleet_asset_limit_reached")) {
      this.serverError.set(this._transloco.translate("smartFleet.assets.limitReached"));
      this._snackBar.open(this._transloco.translate("smartFleet.assets.limitReached"), this._transloco.translate("smartFleet.assets.limitReachedAction"), { duration: 8e3 }).onAction().subscribe(() => void this._router.navigate(["/subscription-plans"], {
        queryParams: { focus: "smart-fleet" }
      }));
      return;
    }
    if (code.includes("fleet_asset_already_exists") || code.includes("fleet_driver_already_exists")) {
      this.serverError.set(this._transloco.translate("smartFleet.drawer.duplicateExistsError"));
      return;
    }
    const fallback = this._transloco.translate(isEdit ? "smartFleet.assets.updateFailed" : "smartFleet.assets.createFailed");
    this.serverError.set(detail?.message ? `${fallback}: ${detail.message}` : fallback);
  }
  static {
    this.\u0275fac = function FleetAssetDrawerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FleetAssetDrawerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FleetAssetDrawerComponent, selectors: [["fleet-asset-drawer"]], viewQuery: function FleetAssetDrawerComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._drawerDialog = _t.first);
      }
    }, inputs: { open: [1, "open"], initialType: [1, "initialType"], editingAsset: [1, "editingAsset"], existingAssets: [1, "existingAssets"], groups: [1, "groups"], countryOptions: [1, "countryOptions"], availableChecks: [1, "availableChecks"] }, outputs: { closed: "closed", saved: "saved", groupCreated: "groupCreated" }, decls: 3, vars: 1, consts: [["drawerDialog", ""], ["driverFormBody", ""], ["vinInputBlock", ""], ["closedby", "any", "aria-labelledby", "fleet-asset-drawer-title", 1, "fleet-drawer-dialog", 3, "close", "pointerdown", "pointerup"], ["novalidate", "", "class", "flex h-full max-h-[100dvh] min-h-0 flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100", 3, "submit", 4, "ngIf"], ["novalidate", "", 1, "flex", "h-full", "max-h-[100dvh]", "min-h-0", "flex-col", "bg-white", "text-zinc-900", "dark:bg-zinc-950", "dark:text-zinc-100", 3, "submit"], [1, "shrink-0", "border-b", "border-zinc-200/85", "bg-white", "px-5", "py-4", "dark:border-zinc-800", "dark:bg-zinc-950"], [1, "flex", "items-start", "justify-between", "gap-3"], [1, "flex", "min-w-0", "items-center", "gap-3"], ["aria-hidden", "true", 1, "flex", "h-9", "w-9", "shrink-0", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50", "text-zinc-900", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-100"], [1, "!h-5", "!w-5", "!text-[20px]"], [1, "min-w-0"], ["id", "fleet-asset-drawer-title", 1, "truncate", "text-base", "font-semibold", "tracking-tight", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "text-zinc-500", "transition-colors", "hover:bg-zinc-100", "hover:text-zinc-900", "dark:border-zinc-800", "dark:bg-zinc-900", "dark:text-zinc-400", "dark:hover:bg-zinc-800", "dark:hover:text-white", 3, "click", "disabled"], [1, "!h-4.5", "!w-4.5", "!text-[18px]"], ["role", "radiogroup", "class", "mt-3.5 grid grid-cols-2 rounded-xl border border-zinc-200/90 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900", 4, "ngIf"], [1, "min-h-0", "flex-1", "space-y-5", "overflow-y-auto", "px-5", "py-5"], ["role", "alert", "class", "flex items-start gap-2.5 rounded-xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 p-3 text-xs font-medium text-rose-900 dark:border-rose-900/60 dark:from-rose-950/55 dark:via-zinc-900 dark:to-indigo-950/40 dark:text-rose-100", 4, "ngIf"], [4, "ngIf", "ngIfElse"], [1, "space-y-2"], [1, "flex", "items-center", "justify-between", "gap-2"], ["for", "drawer-asset-group", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:text-zinc-950", "dark:text-zinc-300", "dark:hover:text-white", 3, "click"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "relative"], ["id", "drawer-asset-group", "name", "group", 1, "fleet-drawer-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-3", "pr-8", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "fleet-drawer-select-chevron", "pointer-events-none", "absolute", "right-2.5", "top-1/2", "!h-4", "!w-4", "-translate-y-1/2", "!text-[16px]", "text-zinc-400"], ["class", "rounded-xl border border-zinc-200/90 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-900/70", 4, "ngIf"], [1, "flex", "flex-col", "gap-1.5"], ["for", "drawer-asset-notes", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-asset-notes", "type", "text", "name", "notes", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel", "placeholder"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/70", "p-3.5", "dark:border-zinc-800", "dark:bg-zinc-900/60"], [1, "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "text-[11px]", "font-medium", "text-zinc-500", "dark:text-zinc-400"], [1, "mt-2.5", "space-y-1.5"], ["class", "flex items-center justify-between gap-2 rounded-lg border border-zinc-200/70 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950/70", 4, "ngFor", "ngForOf"], ["class", "flex cursor-pointer items-start gap-2.5 rounded-xl border border-zinc-200/85 bg-white p-3 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-900", 4, "ngIf"], [1, "flex", "shrink-0", "items-center", "justify-end", "gap-2.5", "border-t", "border-zinc-200/85", "bg-zinc-50/80", "px-5", "py-3.5", "dark:border-zinc-800", "dark:bg-zinc-900/80"], ["type", "button", 1, "inline-flex", "min-h-[38px]", "items-center", "justify-center", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-zinc-700", "transition-colors", "hover:bg-zinc-50", "hover:text-zinc-900", "disabled:opacity-50", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-zinc-200", "dark:hover:bg-zinc-800", 3, "click", "disabled"], ["type", "submit", 1, "inline-flex", "min-h-[38px]", "items-center", "justify-center", "gap-1.5", "rounded-xl", "bg-zinc-900", "px-5", "py-2", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:cursor-not-allowed", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "disabled"], ["diameter", "14", 4, "ngIf"], ["role", "radiogroup", 1, "mt-3.5", "grid", "grid-cols-2", "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-100/80", "p-1", "dark:border-zinc-800", "dark:bg-zinc-900"], ["type", "button", "role", "radio", 1, "inline-flex", "items-center", "justify-center", "gap-1.5", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], [1, "!h-4", "!w-4", "!text-[16px]", 3, "ngClass"], ["role", "alert", 1, "flex", "items-start", "gap-2.5", "rounded-xl", "border", "border-rose-200/90", "bg-gradient-to-r", "from-rose-50", "via-white", "to-indigo-50/70", "p-3", "text-xs", "font-medium", "text-rose-900", "dark:border-rose-900/60", "dark:from-rose-950/55", "dark:via-zinc-900", "dark:to-indigo-950/40", "dark:text-rose-100"], [1, "!h-4", "!w-4", "shrink-0", "!text-[16px]", "text-rose-600", "dark:text-rose-400"], [1, "leading-relaxed"], [1, "space-y-3", "rounded-xl", "border", "border-zinc-200/85", "bg-zinc-50/50", "p-4", "dark:border-zinc-800", "dark:bg-zinc-900/50"], [1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-600", "dark:text-zinc-300", 3, "for"], ["aria-hidden", "true", 1, "text-rose-600"], ["type", "button", 1, "text-xs", "font-semibold", "text-zinc-600", "underline", "decoration-zinc-300", "underline-offset-4", "transition-colors", "hover:text-zinc-900", "dark:text-zinc-400", "dark:decoration-zinc-700", "dark:hover:text-white", 3, "click"], [1, "grid", "grid-cols-1", "gap-4", "sm:grid-cols-2"], ["for", "drawer-vehicle-nickname", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-vehicle-nickname", "type", "text", "name", "nickname", "placeholder", "Toyota Corolla 2024", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel"], ["for", "drawer-vehicle-country", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-vehicle-country", "name", "country", 1, "fleet-drawer-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-3", "pr-8", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel"], ["class", "text-[11px] text-zinc-400 dark:text-zinc-500", 4, "ngIf"], ["id", "drawer-vehicle-plate", "type", "text", "name", "plate", "required", "", "minlength", "4", "autofocus", "", "autocorrect", "off", "autocapitalize", "characters", "spellcheck", "false", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2.5", "font-mono", "text-base", "font-semibold", "uppercase", "tracking-wider", "text-zinc-900", "placeholder:font-normal", "placeholder:tracking-normal", "placeholder:text-zinc-400", "transition-colors", "focus:border-zinc-900", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "blur", "ngModel", "placeholder"], ["class", "mt-1.5 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400", 4, "ngIf"], ["id", "drawer-plate-error", "class", "mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400", 4, "ngIf"], ["role", "status", "class", "mt-2 flex items-start gap-2 rounded-lg border border-rose-200/90 bg-rose-50/80 px-3 py-2 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200", 4, "ngIf"], [1, "rounded-xl", "border", "border-zinc-200/85", "bg-white", "dark:border-zinc-800", "dark:bg-zinc-950/60"], ["type", "button", 1, "flex", "w-full", "items-center", "justify-between", "gap-2", "px-3.5", "py-2.5", "text-left", "text-xs", "font-semibold", "text-zinc-800", "transition-colors", "hover:bg-zinc-50", "dark:text-zinc-200", "dark:hover:bg-zinc-900/70", 3, "click"], [1, "flex", "items-center", "gap-2"], [1, "!h-4", "!w-4", "!text-[16px]", "text-zinc-500"], [1, "!h-4", "!w-4", "!text-[16px]", "text-zinc-400", "transition-transform"], ["class", "space-y-3 border-t border-zinc-100 px-3.5 py-3 dark:border-zinc-800", 4, "ngIf"], [1, "mt-1.5", "flex", "items-center", "gap-1.5", "text-xs", "text-zinc-500", "dark:text-zinc-400"], [1, "rounded-md", "bg-zinc-200/80", "px-1.5", "py-0.5", "font-mono", "font-semibold", "text-zinc-900", "dark:bg-zinc-800", "dark:text-zinc-100"], ["id", "drawer-plate-error", 1, "mt-1.5", "flex", "items-center", "gap-1", "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], ["aria-hidden", "true", 1, "!h-3.5", "!w-3.5", "!text-[14px]"], ["role", "status", 1, "mt-2", "flex", "items-start", "gap-2", "rounded-lg", "border", "border-rose-200/90", "bg-rose-50/80", "px-3", "py-2", "text-xs", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], [1, "!h-4", "!w-4", "shrink-0", "!text-[16px]"], [1, "space-y-3", "border-t", "border-zinc-100", "px-3.5", "py-3", "dark:border-zinc-800"], [1, "text-xs", "leading-relaxed", "text-zinc-500", "dark:text-zinc-400"], [1, "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "flex", "flex-col", "gap-1"], ["for", "drawer-owner-doc-type", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-owner-doc-type", "name", "ownerDocumentType", 1, "fleet-drawer-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-3", "pr-8", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel"], ["for", "drawer-owner-doc-number", 1, "text-[11px]", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-owner-doc-number", "type", "text", "name", "ownerDocumentNumber", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "blur", "ngModel", "placeholder"], ["class", "mt-0.5 flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400", 4, "ngIf"], [3, "value"], [1, "mt-0.5", "flex", "items-center", "gap-1", "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], ["id", "drawer-vehicle-vin", "type", "text", "name", "vin", "required", "", "minlength", "5", "autofocus", "", "autocorrect", "off", "autocapitalize", "characters", "spellcheck", "false", "placeholder", "1HGCM82633A004352", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2.5", "font-mono", "text-sm", "font-semibold", "uppercase", "tracking-wide", "text-zinc-900", "placeholder:font-normal", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "blur", "ngModel"], ["class", "mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400", 4, "ngIf"], [1, "mt-1.5", "flex", "items-center", "gap-1", "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], [1, "text-[11px]", "text-zinc-400", "dark:text-zinc-500"], [1, "space-y-4"], ["for", "drawer-driver-name", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-driver-name", "type", "text", "name", "driverNickname", "required", "", "autofocus", "", "autocomplete", "name", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3.5", "py-2.5", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "focus:ring-2", "focus:ring-zinc-900/10", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "blur", "ngModel", "placeholder"], [1, "text-[11px]", "text-zinc-500", "dark:text-zinc-400"], ["class", "flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400", 4, "ngIf"], ["for", "drawer-driver-doc-type", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-driver-doc-type", "name", "driverDocType", "required", "", 1, "fleet-drawer-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-3", "pr-8", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel"], ["for", "drawer-driver-doc-number", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-driver-doc-number", "type", "text", "name", "driverDocNumber", "required", "", "minlength", "4", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "px-3", "py-2", "text-sm", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "blur", "ngModel", "placeholder"], ["role", "status", "class", "flex items-start gap-2 rounded-lg border border-rose-200/90 bg-rose-50/80 px-3 py-2 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200", 4, "ngIf"], ["for", "drawer-driver-country", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-driver-country", "name", "driverCountry", 1, "fleet-drawer-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-3", "pr-8", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel"], ["for", "drawer-driver-license-category", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["id", "drawer-driver-license-category", "name", "driverLicenseCategory", 1, "fleet-drawer-select", "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-3", "pr-8", "text-sm", "text-zinc-900", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:focus:border-zinc-300", 3, "ngModelChange", "ngModel"], [1, "relative", "flex", "flex-col", "gap-1.5"], ["for", "drawer-driver-assigned-vehicle", 1, "text-xs", "font-semibold", "uppercase", "tracking-wider", "text-zinc-500", "dark:text-zinc-400"], ["aria-hidden", "true", 1, "pointer-events-none", "absolute", "left-3", "top-1/2", "!h-4", "!w-4", "-translate-y-1/2", "!text-[16px]", "text-zinc-400"], ["id", "drawer-driver-assigned-vehicle", "type", "text", "name", "assignedPlate", "role", "combobox", "autocomplete", "off", "autocorrect", "off", "autocapitalize", "characters", "spellcheck", "false", "aria-controls", "drawer-vehicle-combobox-list", 1, "w-full", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "py-2", "pl-9", "pr-8", "font-mono", "text-sm", "uppercase", "text-zinc-900", "placeholder:font-sans", "placeholder:normal-case", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-900", "dark:text-white", "dark:placeholder:text-zinc-500", "dark:focus:border-zinc-300", 3, "ngModelChange", "focus", "blur", "keydown", "ngModel", "placeholder"], ["type", "button", "class", "absolute right-2.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200", 3, "mousedown", "click", 4, "ngIf"], ["id", "drawer-vehicle-combobox-list", "role", "listbox", "class", "absolute left-0 right-0 top-[calc(100%+4px)] z-20 max-h-48 overflow-y-auto rounded-xl border border-zinc-200/90 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900", 4, "ngIf"], [1, "flex", "items-center", "gap-1", "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], ["role", "status", 1, "flex", "items-start", "gap-2", "rounded-lg", "border", "border-rose-200/90", "bg-rose-50/80", "px-3", "py-2", "text-xs", "text-rose-800", "dark:border-rose-900/60", "dark:bg-rose-950/40", "dark:text-rose-200"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "inline-flex", "h-5", "w-5", "-translate-y-1/2", "items-center", "justify-center", "rounded-full", "text-zinc-400", "hover:bg-zinc-100", "hover:text-zinc-700", "dark:hover:bg-zinc-800", "dark:hover:text-zinc-200", 3, "mousedown", "click"], ["id", "drawer-vehicle-combobox-list", "role", "listbox", 1, "absolute", "left-0", "right-0", "top-[calc(100%+4px)]", "z-20", "max-h-48", "overflow-y-auto", "rounded-xl", "border", "border-zinc-200/90", "bg-white", "p-1", "shadow-lg", "dark:border-zinc-700", "dark:bg-zinc-900"], ["type", "button", "role", "option", "class", "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800", 3, "mousedown", 4, "ngFor", "ngForOf"], ["type", "button", "role", "option", 1, "flex", "w-full", "items-center", "justify-between", "gap-2", "rounded-lg", "px-2.5", "py-2", "text-left", "text-xs", "transition-colors", "hover:bg-zinc-100", "dark:hover:bg-zinc-800", 3, "mousedown"], [1, "flex", "min-w-0", "items-center", "gap-2"], [1, "rounded-md", "bg-zinc-100", "px-1.5", "py-0.5", "font-mono", "font-semibold", "text-zinc-900", "dark:bg-zinc-800", "dark:text-zinc-100"], ["class", "truncate text-zinc-600 dark:text-zinc-300", 4, "ngIf"], ["class", "shrink-0 text-[11px] text-zinc-400 dark:text-zinc-500", 4, "ngIf"], [1, "truncate", "text-zinc-600", "dark:text-zinc-300"], [1, "shrink-0", "text-[11px]", "text-zinc-400", "dark:text-zinc-500"], [1, "rounded-xl", "border", "border-zinc-200/90", "bg-zinc-50/80", "p-3", "dark:border-zinc-800", "dark:bg-zinc-900/70"], ["type", "text", "name", "inlineGroupName", 1, "min-w-0", "flex-1", "rounded-lg", "border", "border-zinc-200/90", "bg-white", "px-3", "py-1.5", "text-xs", "text-zinc-900", "placeholder:text-zinc-400", "focus:border-zinc-900", "focus:outline-none", "dark:border-zinc-700", "dark:bg-zinc-950", "dark:text-white", 3, "ngModelChange", "keydown.enter", "ngModel", "placeholder"], ["type", "button", 1, "inline-flex", "min-h-[32px]", "shrink-0", "items-center", "gap-1", "rounded-lg", "bg-zinc-900", "px-3", "py-1.5", "text-xs", "font-semibold", "text-white", "transition-colors", "hover:bg-zinc-800", "disabled:opacity-50", "dark:bg-zinc-100", "dark:text-zinc-900", "dark:hover:bg-white", 3, "click", "disabled"], ["class", "mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400", 4, "ngIf"], ["diameter", "14"], [1, "mt-1.5", "text-xs", "font-medium", "text-rose-600", "dark:text-rose-400"], [1, "flex", "items-center", "justify-between", "gap-2", "rounded-lg", "border", "border-zinc-200/70", "bg-white", "px-3", "py-2", "text-xs", "dark:border-zinc-800", "dark:bg-zinc-950/70"], [1, "flex", "min-w-0", "items-center", "gap-2", "font-medium", "text-zinc-800", "dark:text-zinc-200"], ["aria-hidden", "true", 1, "h-1.5", "w-1.5", "shrink-0", "rounded-full", 3, "ngClass"], [1, "truncate"], [1, "shrink-0", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-semibold", 3, "ngClass"], [1, "flex", "cursor-pointer", "items-start", "gap-2.5", "rounded-xl", "border", "border-zinc-200/85", "bg-white", "p-3", "transition-colors", "hover:bg-zinc-50", "dark:border-zinc-800", "dark:bg-zinc-900/70", "dark:hover:bg-zinc-900"], ["type", "checkbox", "name", "runInitialCheck", 1, "fleet-drawer-checkbox", "mt-0.5", "h-4", "w-4", "shrink-0", "rounded", "border-zinc-300", "dark:border-zinc-600", 3, "ngModelChange", "ngModel"], [1, "block", "text-xs", "font-semibold", "text-zinc-900", "dark:text-white"], [1, "mt-0.5", "block", "text-[11px]", "text-zinc-500", "dark:text-zinc-400"]], template: function FleetAssetDrawerComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "dialog", 3, 0);
        \u0275\u0275listener("close", function FleetAssetDrawerComponent_Template_dialog_close_0_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onNativeClose());
        })("pointerdown", function FleetAssetDrawerComponent_Template_dialog_pointerdown_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onPointerDown($event));
        })("pointerup", function FleetAssetDrawerComponent_Template_dialog_pointerup_0_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onPointerUp($event));
        });
        \u0275\u0275template(2, FleetAssetDrawerComponent_form_2_Template, 70, 52, "form", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.open());
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, NgModel, NgForm, TranslocoModule, TranslocoPipe, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, MatSnackBarModule], styles: ["/* src/app/modules/smart-fleet/assets/fleet-asset-drawer.component.scss */\ndialog.fleet-drawer-dialog {\n  margin: 0;\n  margin-inline-start: auto;\n  padding: 0;\n  border: 0;\n  border-inline-start: 1px solid rgba(228, 228, 231, 0.9);\n  width: min(100vw, 520px);\n  max-width: 100vw;\n  height: 100dvh;\n  max-height: 100dvh;\n  background: transparent;\n  box-shadow: -20px 0 48px -12px rgba(9, 9, 11, 0.25);\n}\ndialog.fleet-drawer-dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog.fleet-drawer-dialog::backdrop {\n  background-color: rgba(9, 9, 11, 0.48);\n  backdrop-filter: blur(3px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\ndialog.fleet-drawer-dialog[open] {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.dark dialog.fleet-drawer-dialog {\n  border-inline-start-color: rgb(39, 39, 42);\n  box-shadow: -20px 0 48px -12px rgba(0, 0, 0, 0.6);\n}\ninput.fleet-drawer-checkbox {\n  accent-color: #18181b;\n  color-scheme: light;\n}\n.dark input.fleet-drawer-checkbox {\n  accent-color: #f4f4f5;\n  color-scheme: dark;\n}\nselect.fleet-drawer-select {\n  appearance: none !important;\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  background-image: none !important;\n}\nselect.fleet-drawer-select::-ms-expand {\n  display: none;\n}\n@supports (appearance: base-select) {\n  select.fleet-drawer-select,\n  select.fleet-drawer-select::picker(select) {\n    appearance: base-select !important;\n  }\n  select.fleet-drawer-select {\n    display: inline-flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    padding-inline-end: 0.75rem !important;\n  }\n  select.fleet-drawer-select::picker-icon {\n    color: rgb(113, 113, 122);\n    font-size: 0.7rem;\n    margin-inline-start: auto;\n    transition: transform 150ms ease;\n  }\n  select.fleet-drawer-select:open::picker-icon {\n    transform: rotate(180deg);\n  }\n  select.fleet-drawer-select::picker(select) {\n    margin-block-start: 0.375rem;\n    padding: 0.35rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgb(228, 228, 231);\n    background-color: #ffffff;\n    color: rgb(24, 24, 27);\n    box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.16);\n  }\n  select.fleet-drawer-select option {\n    padding: 0.45rem 0.65rem;\n    border-radius: 0.5rem;\n    font-size: 0.8125rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  select.fleet-drawer-select option:hover,\n  select.fleet-drawer-select option:checked {\n    background-color: rgb(244, 244, 245);\n    color: rgb(24, 24, 27);\n  }\n  select.fleet-drawer-select option::checkmark {\n    color: #18181b;\n    font-size: 0.75rem;\n  }\n  .fleet-drawer-select-chevron {\n    display: none !important;\n  }\n  .dark select.fleet-drawer-select::picker(select) {\n    border-color: rgb(63, 63, 70);\n    background-color: rgb(24, 24, 27);\n    color: rgb(250, 250, 250);\n    box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.55);\n  }\n  .dark select.fleet-drawer-select option:hover,\n  .dark select.fleet-drawer-select option:checked {\n    background-color: rgb(39, 39, 42);\n    color: rgb(250, 250, 250);\n  }\n  .dark select.fleet-drawer-select::picker-icon {\n    color: rgb(161, 161, 170);\n  }\n}\n/*# sourceMappingURL=fleet-asset-drawer.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FleetAssetDrawerComponent, [{
    type: Component,
    args: [{ selector: "fleet-asset-drawer", standalone: true, imports: [
      CommonModule,
      FormsModule,
      TranslocoModule,
      MatIconModule,
      MatProgressSpinnerModule,
      MatSnackBarModule
    ], encapsulation: ViewEncapsulation.None, template: `<dialog
    #drawerDialog
    closedby="any"
    class="fleet-drawer-dialog"
    aria-labelledby="fleet-asset-drawer-title"
    (close)="onNativeClose()"
    (pointerdown)="onPointerDown($event)"
    (pointerup)="onPointerUp($event)"
>
    <form
        *ngIf="open()"
        novalidate
        (submit)="submit($event)"
        class="flex h-full max-h-[100dvh] min-h-0 flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
        <!-- Sticky Drawer Header -->
        <header class="shrink-0 border-b border-zinc-200/85 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div class="flex items-start justify-between gap-3">
                <div class="flex min-w-0 items-center gap-3">
                    <span
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                        aria-hidden="true"
                    >
                        <mat-icon class="!h-5 !w-5 !text-[20px]">
                            {{ isDriver() ? 'badge' : 'directions_car' }}
                        </mat-icon>
                    </span>
                    <div class="min-w-0">
                        <h1
                            id="fleet-asset-drawer-title"
                            class="truncate text-base font-semibold tracking-tight text-zinc-900 dark:text-white"
                        >
                            {{ drawerTitleKey() | transloco }}
                        </h1>
                        <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {{
                                (isDriver()
                                    ? 'smartFleet.drawer.driverSubtitle'
                                    : 'smartFleet.drawer.vehicleSubtitle'
                                ) | transloco
                            }}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    (click)="closeDrawer()"
                    [disabled]="isSaving()"
                    [attr.aria-label]="'smartFleet.cancel' | transloco"
                    class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                    <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">close</mat-icon>
                </button>
            </div>

            <!-- Create Mode Entity Segmented Switcher -->
            <div
                *ngIf="!isEditMode()"
                role="radiogroup"
                [attr.aria-label]="drawerTitleKey() | transloco"
                class="mt-3.5 grid grid-cols-2 rounded-xl border border-zinc-200/90 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
            >
                <button
                    type="button"
                    role="radio"
                    [attr.aria-checked]="!isDriver()"
                    (click)="setEntityType('vehicle')"
                    class="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                    [ngClass]="
                        !isDriver()
                            ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    "
                >
                    <mat-icon
                        class="!h-4 !w-4 !text-[16px]"
                        [ngClass]="!isDriver() ? '!text-white dark:!text-zinc-900' : ''"
                    >
                        directions_car
                    </mat-icon>
                    <span>{{ 'smartFleet.assets.assetTypeVehicle' | transloco }}</span>
                </button>
                <button
                    type="button"
                    role="radio"
                    [attr.aria-checked]="isDriver()"
                    (click)="setEntityType('driver')"
                    class="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                    [ngClass]="
                        isDriver()
                            ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    "
                >
                    <mat-icon
                        class="!h-4 !w-4 !text-[16px]"
                        [ngClass]="isDriver() ? '!text-white dark:!text-zinc-900' : ''"
                    >
                        badge
                    </mat-icon>
                    <span>{{ 'smartFleet.assets.assetTypeDriver' | transloco }}</span>
                </button>
            </div>
        </header>

        <!-- Scrollable Drawer Body -->
        <div class="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5">
            <!-- Server Error Banner -->
            <div
                *ngIf="serverError() as err"
                role="alert"
                class="flex items-start gap-2.5 rounded-xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 p-3 text-xs font-medium text-rose-900 dark:border-rose-900/60 dark:from-rose-950/55 dark:via-zinc-900 dark:to-indigo-950/40 dark:text-rose-100"
            >
                <mat-icon class="!h-4 !w-4 shrink-0 !text-[16px] text-rose-600 dark:text-rose-400">error_outline</mat-icon>
                <span class="leading-relaxed">{{ err }}</span>
            </div>

            <!-- VEHICLE FORM -->
            <ng-container *ngIf="!isDriver(); else driverFormBody">
                <!-- Primary Identifier: Plate-First Quick Add (or VIN Toggle) -->
                <div class="space-y-3 rounded-xl border border-zinc-200/85 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <div class="flex items-center justify-between gap-2">
                        <label
                            [for]="identifierMode() === 'vin' ? 'drawer-vehicle-vin' : 'drawer-vehicle-plate'"
                            class="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
                        >
                            {{
                                (identifierMode() === 'vin'
                                    ? 'smartFleet.assets.vin'
                                    : 'smartFleet.assets.plate'
                                ) | transloco
                            }}
                            <span class="text-rose-600" aria-hidden="true">*</span>
                        </label>
                        <button
                            type="button"
                            (click)="toggleVinMode()"
                            class="text-xs font-semibold text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-white"
                        >
                            {{
                                (identifierMode() === 'vin'
                                    ? 'smartFleet.drawer.usePlateInstead'
                                    : 'smartFleet.drawer.useVinInstead'
                                ) | transloco
                            }}
                        </button>
                    </div>

                    <!-- Plate Input -->
                    <ng-container *ngIf="identifierMode() !== 'vin'; else vinInputBlock">
                        <div>
                            <input
                                id="drawer-vehicle-plate"
                                type="text"
                                name="plate"
                                required
                                minlength="4"
                                autofocus
                                autocorrect="off"
                                autocapitalize="characters"
                                spellcheck="false"
                                [ngModel]="draft().plate"
                                (ngModelChange)="updateField('plate', $event)"
                                (blur)="markTouched('plate')"
                                [attr.aria-invalid]="fieldError('plate') ? 'true' : 'false'"
                                [attr.aria-describedby]="fieldError('plate') ? 'drawer-plate-error' : null"
                                [placeholder]="placeholders().plate"
                                class="w-full rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 font-mono text-base font-semibold uppercase tracking-wider text-zinc-900 placeholder:font-normal placeholder:tracking-normal placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                            />
                            <!-- Live Normalization Preview -->
                            <div *ngIf="normalizedPlatePreview() as norm" class="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                                <span>{{ 'smartFleet.drawer.normalizedPreview' | transloco }}</span>
                                <span class="rounded-md bg-zinc-200/80 px-1.5 py-0.5 font-mono font-semibold text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                                    {{ norm }}
                                </span>
                            </div>
                            <!-- Inline Validation Error -->
                            <p
                                *ngIf="fieldError('plate') as errKey"
                                id="drawer-plate-error"
                                class="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">error_outline</mat-icon>
                                <span>{{ errKey | transloco }}</span>
                            </p>
                            <!-- Duplicate Plate Warning -->
                            <div
                                *ngIf="validation().duplicateAsset as dup"
                                role="status"
                                class="mt-2 flex items-start gap-2 rounded-lg border border-rose-200/90 bg-rose-50/80 px-3 py-2 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                            >
                                <mat-icon class="!h-4 !w-4 shrink-0 !text-[16px]">warning_amber</mat-icon>
                                <span>
                                    {{
                                        'smartFleet.drawer.duplicatePlateWarning'
                                            | transloco: { plate: dup.plate || '' }
                                    }}
                                </span>
                            </div>
                        </div>

                        <!-- Expandable Owner ID Disclosure (Full SOAT / RTM / Claims Coverage) -->
                        <div class="rounded-xl border border-zinc-200/85 bg-white dark:border-zinc-800 dark:bg-zinc-950/60">
                            <button
                                type="button"
                                (click)="toggleOwnerDisclosure()"
                                [attr.aria-expanded]="ownerDisclosureOpen()"
                                class="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900/70"
                            >
                                <span class="flex items-center gap-2">
                                    <mat-icon class="!h-4 !w-4 !text-[16px] text-zinc-500">verified_user</mat-icon>
                                    <span>{{ 'smartFleet.drawer.ownerIdDisclosureTitle' | transloco }}</span>
                                </span>
                                <mat-icon
                                    class="!h-4 !w-4 !text-[16px] text-zinc-400 transition-transform"
                                    [class.rotate-180]="ownerDisclosureOpen()"
                                >
                                    expand_more
                                </mat-icon>
                            </button>

                            <div *ngIf="ownerDisclosureOpen()" class="space-y-3 border-t border-zinc-100 px-3.5 py-3 dark:border-zinc-800">
                                <p class="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                    {{ 'smartFleet.drawer.ownerIdDisclosureHint' | transloco }}
                                </p>
                                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div class="flex flex-col gap-1">
                                        <label
                                            for="drawer-owner-doc-type"
                                            class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ 'smartFleet.assets.documentType' | transloco }}
                                        </label>
                                        <div class="relative">
                                            <select
                                                id="drawer-owner-doc-type"
                                                name="ownerDocumentType"
                                                [ngModel]="draft().ownerDocumentType || 'CC'"
                                                (ngModelChange)="updateField('ownerDocumentType', $event)"
                                                class="fleet-drawer-select w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-3 pr-8 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-300"
                                            >
                                                <option *ngFor="let type of coDocumentTypes" [value]="type">
                                                    {{ 'smartFleet.assets.docType.' + type | transloco }}
                                                </option>
                                            </select>
                                            <mat-icon class="fleet-drawer-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400">
                                                expand_more
                                            </mat-icon>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <label
                                            for="drawer-owner-doc-number"
                                            class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                        >
                                            {{ 'smartFleet.assets.documentNumber' | transloco }}
                                        </label>
                                        <input
                                            id="drawer-owner-doc-number"
                                            type="text"
                                            name="ownerDocumentNumber"
                                            autocorrect="off"
                                            autocapitalize="none"
                                            spellcheck="false"
                                            [ngModel]="draft().ownerDocumentNumber"
                                            (ngModelChange)="updateField('ownerDocumentNumber', $event)"
                                            (blur)="markTouched('ownerDocumentNumber')"
                                            [attr.aria-invalid]="fieldError('ownerDocumentNumber') ? 'true' : 'false'"
                                            [placeholder]="'smartFleet.drivers.documentNumberPlaceholder' | transloco"
                                            class="w-full rounded-xl border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                                        />
                                        <p
                                            *ngIf="fieldError('ownerDocumentNumber') as errKey"
                                            class="mt-0.5 flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                                        >
                                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">error_outline</mat-icon>
                                            <span>{{ errKey | transloco }}</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ng-container>

                    <!-- VIN Input Block -->
                    <ng-template #vinInputBlock>
                        <div>
                            <input
                                id="drawer-vehicle-vin"
                                type="text"
                                name="vin"
                                required
                                minlength="5"
                                autofocus
                                autocorrect="off"
                                autocapitalize="characters"
                                spellcheck="false"
                                [ngModel]="draft().vin"
                                (ngModelChange)="updateField('vin', $event)"
                                (blur)="markTouched('vin')"
                                [attr.aria-invalid]="fieldError('vin') ? 'true' : 'false'"
                                placeholder="1HGCM82633A004352"
                                class="w-full rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 font-mono text-sm font-semibold uppercase tracking-wide text-zinc-900 placeholder:font-normal placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                            />
                            <div *ngIf="normalizedVinPreview() as normVin" class="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                                <span>{{ 'smartFleet.drawer.normalizedPreview' | transloco }}</span>
                                <span class="rounded-md bg-zinc-200/80 px-1.5 py-0.5 font-mono font-semibold text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                                    {{ normVin }}
                                </span>
                            </div>
                            <p
                                *ngIf="fieldError('vin') as errKey"
                                class="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">error_outline</mat-icon>
                                <span>{{ errKey | transloco }}</span>
                            </p>
                        </div>
                    </ng-template>
                </div>

                <!-- Vehicle Details Grid: Nickname & Country -->
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div class="flex flex-col gap-1.5">
                        <label
                            for="drawer-vehicle-nickname"
                            class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'smartFleet.assets.nickname' | transloco }}
                        </label>
                        <input
                            id="drawer-vehicle-nickname"
                            type="text"
                            name="nickname"
                            [ngModel]="draft().nickname"
                            (ngModelChange)="updateField('nickname', $event)"
                            placeholder="Toyota Corolla 2024"
                            class="w-full rounded-xl border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                        />
                    </div>

                    <div class="flex flex-col gap-1.5">
                        <label
                            for="drawer-vehicle-country"
                            class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'smartFleet.assets.country' | transloco }}
                        </label>
                        <div class="relative">
                            <select
                                id="drawer-vehicle-country"
                                name="country"
                                [ngModel]="draft().country || 'co'"
                                (ngModelChange)="updateField('country', $event)"
                                class="fleet-drawer-select w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-3 pr-8 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-300"
                            >
                                <option *ngFor="let option of liveCountries()" [value]="option.code">
                                    {{ getCountryFlag(option.code) }} {{ countryLabel(option.code) }}
                                </option>
                            </select>
                            <mat-icon class="fleet-drawer-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400">
                                expand_more
                            </mat-icon>
                        </div>
                        <p *ngIf="upcomingCountryCodes().length" class="text-[11px] text-zinc-400 dark:text-zinc-500">
                            {{
                                'smartFleet.drawer.upcomingCountriesHint'
                                    | transloco: { countries: upcomingCountryCodes().join(', ') }
                            }}
                        </p>
                    </div>
                </div>
            </ng-container>

            <!-- DRIVER FORM -->
            <ng-template #driverFormBody>
                <div class="space-y-4">
                    <!-- Driver Full Name -->
                    <div class="flex flex-col gap-1.5">
                        <label
                            for="drawer-driver-name"
                            class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'smartFleet.drivers.fullName' | transloco }}
                            <span class="text-rose-600" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="drawer-driver-name"
                            type="text"
                            name="driverNickname"
                            required
                            autofocus
                            autocomplete="name"
                            [ngModel]="draft().nickname"
                            (ngModelChange)="updateField('nickname', $event)"
                            (blur)="markTouched('nickname')"
                            [attr.aria-invalid]="fieldError('nickname') ? 'true' : 'false'"
                            [placeholder]="'smartFleet.drivers.fullNamePlaceholder' | transloco"
                            class="w-full rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                        />
                        <p class="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {{ 'smartFleet.drawer.driverNameSyncHint' | transloco }}
                        </p>
                        <p
                            *ngIf="fieldError('nickname') as errKey"
                            class="flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                            <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">error_outline</mat-icon>
                            <span>{{ errKey | transloco }}</span>
                        </p>
                    </div>

                    <!-- Driver Identity Document -->
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div class="flex flex-col gap-1.5">
                            <label
                                for="drawer-driver-doc-type"
                                class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            >
                                {{ 'smartFleet.drivers.documentType' | transloco }}
                                <span class="text-rose-600" aria-hidden="true">*</span>
                            </label>
                            <div class="relative">
                                <select
                                    id="drawer-driver-doc-type"
                                    name="driverDocType"
                                    required
                                    [ngModel]="draft().ownerDocumentType || 'CC'"
                                    (ngModelChange)="updateField('ownerDocumentType', $event)"
                                    class="fleet-drawer-select w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-3 pr-8 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-300"
                                >
                                    <option *ngFor="let type of driverDocumentTypes" [value]="type">
                                        {{ driverDocTypeLabel(type) }}
                                    </option>
                                </select>
                                <mat-icon class="fleet-drawer-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400">
                                    expand_more
                                </mat-icon>
                            </div>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <label
                                for="drawer-driver-doc-number"
                                class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            >
                                {{ 'smartFleet.drivers.documentNumber' | transloco }}
                                <span class="text-rose-600" aria-hidden="true">*</span>
                            </label>
                            <input
                                id="drawer-driver-doc-number"
                                type="text"
                                name="driverDocNumber"
                                required
                                minlength="4"
                                autocorrect="off"
                                autocapitalize="none"
                                spellcheck="false"
                                [ngModel]="draft().ownerDocumentNumber"
                                (ngModelChange)="updateField('ownerDocumentNumber', $event)"
                                (blur)="markTouched('ownerDocumentNumber')"
                                [attr.aria-invalid]="fieldError('ownerDocumentNumber') ? 'true' : 'false'"
                                [placeholder]="'smartFleet.drivers.documentNumberPlaceholder' | transloco"
                                class="w-full rounded-xl border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                            />
                            <p
                                *ngIf="fieldError('ownerDocumentNumber') as errKey"
                                class="flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]" aria-hidden="true">error_outline</mat-icon>
                                <span>{{ errKey | transloco }}</span>
                            </p>
                        </div>
                    </div>

                    <!-- Duplicate Driver Warning -->
                    <div
                        *ngIf="validation().duplicateAsset as dup"
                        role="status"
                        class="flex items-start gap-2 rounded-lg border border-rose-200/90 bg-rose-50/80 px-3 py-2 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                    >
                        <mat-icon class="!h-4 !w-4 shrink-0 !text-[16px]">warning_amber</mat-icon>
                        <span>
                            {{
                                'smartFleet.drawer.duplicateDriverWarning'
                                    | transloco: { name: dup.nickname || dup.ownerDocumentNumber || '' }
                            }}
                        </span>
                    </div>

                    <!-- Country & License Category (Aligned 2-Column Row) -->
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div class="flex flex-col gap-1.5">
                            <label
                                for="drawer-driver-country"
                                class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            >
                                {{ 'smartFleet.assets.country' | transloco }}
                            </label>
                            <div class="relative">
                                <select
                                    id="drawer-driver-country"
                                    name="driverCountry"
                                    [ngModel]="draft().country || 'co'"
                                    (ngModelChange)="updateField('country', $event)"
                                    class="fleet-drawer-select w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-3 pr-8 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-300"
                                >
                                    <option *ngFor="let option of liveCountries()" [value]="option.code">
                                        {{ getCountryFlag(option.code) }} {{ countryLabel(option.code) }}
                                    </option>
                                </select>
                                <mat-icon class="fleet-drawer-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400">
                                    expand_more
                                </mat-icon>
                            </div>
                            <p *ngIf="upcomingCountryCodes().length" class="text-[11px] text-zinc-400 dark:text-zinc-500">
                                {{
                                    'smartFleet.drawer.upcomingCountriesHint'
                                        | transloco: { countries: upcomingCountryCodes().join(', ') }
                                }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <label
                                for="drawer-driver-license-category"
                                class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            >
                                {{ 'smartFleet.drivers.licenseCategory' | transloco }}
                            </label>
                            <div class="relative">
                                <select
                                    id="drawer-driver-license-category"
                                    name="driverLicenseCategory"
                                    [ngModel]="metadataString('licenseCategory')"
                                    (ngModelChange)="updateMetadata('licenseCategory', $event)"
                                    class="fleet-drawer-select w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-3 pr-8 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-300"
                                >
                                    <option value="">-</option>
                                    <option *ngFor="let category of driverLicenseCategories" [value]="category">
                                        {{ category }}
                                    </option>
                                </select>
                                <mat-icon class="fleet-drawer-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400">
                                    expand_more
                                </mat-icon>
                            </div>
                        </div>
                    </div>

                    <!-- Searchable Assigned Vehicle Combobox -->
                    <div class="relative flex flex-col gap-1.5">
                        <label
                            for="drawer-driver-assigned-vehicle"
                            class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                        >
                            {{ 'smartFleet.drawer.assignedVehicle' | transloco }}
                        </label>
                        <div class="relative">
                            <mat-icon
                                class="pointer-events-none absolute left-3 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400"
                                aria-hidden="true"
                            >
                                directions_car
                            </mat-icon>
                            <input
                                id="drawer-driver-assigned-vehicle"
                                type="text"
                                name="assignedPlate"
                                role="combobox"
                                autocomplete="off"
                                autocorrect="off"
                                autocapitalize="characters"
                                spellcheck="false"
                                [attr.aria-expanded]="vehicleComboOpen()"
                                aria-controls="drawer-vehicle-combobox-list"
                                [ngModel]="vehicleComboQuery()"
                                (ngModelChange)="onVehicleComboInput($event)"
                                (focus)="onVehicleComboFocus()"
                                (blur)="onVehicleComboBlur()"
                                (keydown)="onVehicleComboKeydown($event)"
                                [placeholder]="'smartFleet.drawer.assignedVehiclePlaceholder' | transloco"
                                class="w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-9 pr-8 font-mono text-sm uppercase text-zinc-900 placeholder:font-sans placeholder:normal-case placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                            />
                            <button
                                *ngIf="vehicleComboQuery()"
                                type="button"
                                (mousedown)="$event.preventDefault()"
                                (click)="clearAssignedVehicle()"
                                [attr.aria-label]="'smartFleet.cancel' | transloco"
                                class="absolute right-2.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                            >
                                <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">close</mat-icon>
                            </button>
                        </div>

                        <!-- Combobox Suggestions Dropdown -->
                        <div
                            *ngIf="vehicleComboOpen() && assignableVehicles().length"
                            id="drawer-vehicle-combobox-list"
                            role="listbox"
                            class="absolute left-0 right-0 top-[calc(100%+4px)] z-20 max-h-48 overflow-y-auto rounded-xl border border-zinc-200/90 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
                        >
                            <button
                                *ngFor="let vehicle of assignableVehicles()"
                                type="button"
                                role="option"
                                (mousedown)="$event.preventDefault(); selectAssignedVehicle(vehicle)"
                                class="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            >
                                <span class="flex min-w-0 items-center gap-2">
                                    <span class="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono font-semibold text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                                        {{ vehicle.plate }}
                                    </span>
                                    <span *ngIf="vehicle.nickname" class="truncate text-zinc-600 dark:text-zinc-300">
                                        {{ vehicle.nickname }}
                                    </span>
                                </span>
                                <span *ngIf="vehicle.group" class="shrink-0 text-[11px] text-zinc-400 dark:text-zinc-500">
                                    {{ vehicle.group }}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </ng-template>

            <!-- SHARED: Group Selector with Inline "+ Create group" -->
            <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                    <label
                        for="drawer-asset-group"
                        class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                    >
                        {{ 'smartFleet.assets.group' | transloco }}
                    </label>
                    <button
                        type="button"
                        (click)="toggleInlineCreateGroup()"
                        class="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">{{ creatingGroupOpen() ? 'close' : 'add' }}</mat-icon>
                        <span>{{ 'smartFleet.drawer.newGroupInline' | transloco }}</span>
                    </button>
                </div>

                <div class="relative">
                    <select
                        id="drawer-asset-group"
                        name="group"
                        [ngModel]="draft().group || ''"
                        (ngModelChange)="updateField('group', $event)"
                        class="fleet-drawer-select w-full rounded-xl border border-zinc-200/90 bg-white py-2 pl-3 pr-8 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-300"
                    >
                        <option value="">{{ 'smartFleet.assets.noGroup' | transloco }}</option>
                        <option *ngFor="let group of allGroups()" [value]="group">{{ group }}</option>
                    </select>
                    <mat-icon class="fleet-drawer-select-chevron pointer-events-none absolute right-2.5 top-1/2 !h-4 !w-4 -translate-y-1/2 !text-[16px] text-zinc-400">
                        expand_more
                    </mat-icon>
                </div>

                <!-- Inline Create Group Bar -->
                <div
                    *ngIf="creatingGroupOpen()"
                    class="rounded-xl border border-zinc-200/90 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-900/70"
                >
                    <div class="flex items-center gap-2">
                        <input
                            type="text"
                            name="inlineGroupName"
                            [ngModel]="newGroupName()"
                            (ngModelChange)="newGroupName.set($event); newGroupError.set(null)"
                            (keydown.enter)="$event.preventDefault(); createGroupInline()"
                            [placeholder]="'smartFleet.groups.namePlaceholder' | transloco"
                            class="min-w-0 flex-1 rounded-lg border border-zinc-200/90 bg-white px-3 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                        />
                        <button
                            type="button"
                            [disabled]="!newGroupName().trim() || isCreatingGroup()"
                            (click)="createGroupInline()"
                            class="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                        >
                            <mat-spinner *ngIf="isCreatingGroup()" diameter="14"></mat-spinner>
                            <span>{{ 'smartFleet.groups.addVehicle' | transloco }}</span>
                        </button>
                    </div>
                    <p *ngIf="newGroupError() as err" class="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {{ err }}
                    </p>
                </div>
            </div>

            <!-- SHARED: Notes -->
            <div class="flex flex-col gap-1.5">
                <label
                    for="drawer-asset-notes"
                    class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                >
                    {{ 'smartFleet.assets.notes' | transloco }}
                </label>
                <input
                    id="drawer-asset-notes"
                    type="text"
                    name="notes"
                    [ngModel]="draft().notes"
                    (ngModelChange)="updateField('notes', $event)"
                    [placeholder]="'smartFleet.drawer.notesPlaceholder' | transloco"
                    class="w-full rounded-xl border border-zinc-200/90 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
                />
            </div>

            <!-- Plain-English Monitoring Capabilities Preview (ZERO raw API routes or upstream vendor names) -->
            <div class="rounded-xl border border-zinc-200/85 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/60">
                <div class="flex items-center justify-between gap-2">
                    <p class="text-xs font-semibold text-zinc-900 dark:text-white">
                        {{ 'smartFleet.drawer.capabilitiesTitle' | transloco }}
                    </p>
                    <span class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                        {{ 'smartFleet.drawer.officialNetworkLabel' | transloco }}
                    </span>
                </div>
                <ul class="mt-2.5 space-y-1.5">
                    <li
                        *ngFor="let item of capabilities()"
                        class="flex items-center justify-between gap-2 rounded-lg border border-zinc-200/70 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950/70"
                    >
                        <span class="flex min-w-0 items-center gap-2 font-medium text-zinc-800 dark:text-zinc-200">
                            <span
                                class="h-1.5 w-1.5 shrink-0 rounded-full"
                                [ngClass]="item.ready ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-600'"
                                aria-hidden="true"
                            ></span>
                            <span class="truncate">{{ item.labelKey | transloco }}</span>
                        </span>
                        <span
                            class="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold"
                            [ngClass]="
                                item.ready
                                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60'
                                    : item.requiresOwnerId
                                      ? 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-800/60'
                                      : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                            "
                        >
                            {{
                                (item.ready
                                    ? 'smartFleet.assets.checkReady'
                                    : item.requiresOwnerId
                                      ? 'smartFleet.drawer.addOwnerIdChip'
                                      : 'smartFleet.assets.checkMissingIds'
                                ) | transloco
                            }}
                        </span>
                    </li>
                </ul>
            </div>

            <!-- Optional Run Initial Check Immediately (Create Mode) -->
            <label
                *ngIf="!isEditMode()"
                class="flex cursor-pointer items-start gap-2.5 rounded-xl border border-zinc-200/85 bg-white p-3 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-900"
            >
                <input
                    type="checkbox"
                    name="runInitialCheck"
                    [ngModel]="runInitialCheck()"
                    (ngModelChange)="runInitialCheck.set($event)"
                    class="fleet-drawer-checkbox mt-0.5 h-4 w-4 shrink-0 rounded border-zinc-300 dark:border-zinc-600"
                />
                <span class="min-w-0">
                    <span class="block text-xs font-semibold text-zinc-900 dark:text-white">
                        {{ 'smartFleet.drawer.runInitialCheckLabel' | transloco }}
                    </span>
                    <span class="mt-0.5 block text-[11px] text-zinc-500 dark:text-zinc-400">
                        {{ 'smartFleet.drawer.runInitialCheckHint' | transloco }}
                    </span>
                </span>
            </label>
        </div>

        <!-- Sticky Drawer Footer -->
        <footer class="flex shrink-0 items-center justify-end gap-2.5 border-t border-zinc-200/85 bg-zinc-50/80 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/80">
            <button
                type="button"
                (click)="closeDrawer()"
                [disabled]="isSaving()"
                class="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
                {{ 'smartFleet.cancel' | transloco }}
            </button>
            <button
                type="submit"
                [disabled]="isSaving()"
                class="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
                <mat-spinner *ngIf="isSaving()" diameter="14"></mat-spinner>
                <span>{{ 'smartFleet.assets.save' | transloco }}</span>
            </button>
        </footer>
    </form>
</dialog>
`, styles: ["/* src/app/modules/smart-fleet/assets/fleet-asset-drawer.component.scss */\ndialog.fleet-drawer-dialog {\n  margin: 0;\n  margin-inline-start: auto;\n  padding: 0;\n  border: 0;\n  border-inline-start: 1px solid rgba(228, 228, 231, 0.9);\n  width: min(100vw, 520px);\n  max-width: 100vw;\n  height: 100dvh;\n  max-height: 100dvh;\n  background: transparent;\n  box-shadow: -20px 0 48px -12px rgba(9, 9, 11, 0.25);\n}\ndialog.fleet-drawer-dialog:modal {\n  overscroll-behavior: contain;\n}\ndialog.fleet-drawer-dialog::backdrop {\n  background-color: rgba(9, 9, 11, 0.48);\n  backdrop-filter: blur(3px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\ndialog.fleet-drawer-dialog[open] {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.dark dialog.fleet-drawer-dialog {\n  border-inline-start-color: rgb(39, 39, 42);\n  box-shadow: -20px 0 48px -12px rgba(0, 0, 0, 0.6);\n}\ninput.fleet-drawer-checkbox {\n  accent-color: #18181b;\n  color-scheme: light;\n}\n.dark input.fleet-drawer-checkbox {\n  accent-color: #f4f4f5;\n  color-scheme: dark;\n}\nselect.fleet-drawer-select {\n  appearance: none !important;\n  -webkit-appearance: none !important;\n  -moz-appearance: none !important;\n  background-image: none !important;\n}\nselect.fleet-drawer-select::-ms-expand {\n  display: none;\n}\n@supports (appearance: base-select) {\n  select.fleet-drawer-select,\n  select.fleet-drawer-select::picker(select) {\n    appearance: base-select !important;\n  }\n  select.fleet-drawer-select {\n    display: inline-flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    padding-inline-end: 0.75rem !important;\n  }\n  select.fleet-drawer-select::picker-icon {\n    color: rgb(113, 113, 122);\n    font-size: 0.7rem;\n    margin-inline-start: auto;\n    transition: transform 150ms ease;\n  }\n  select.fleet-drawer-select:open::picker-icon {\n    transform: rotate(180deg);\n  }\n  select.fleet-drawer-select::picker(select) {\n    margin-block-start: 0.375rem;\n    padding: 0.35rem;\n    border-radius: 0.875rem;\n    border: 1px solid rgb(228, 228, 231);\n    background-color: #ffffff;\n    color: rgb(24, 24, 27);\n    box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.16);\n  }\n  select.fleet-drawer-select option {\n    padding: 0.45rem 0.65rem;\n    border-radius: 0.5rem;\n    font-size: 0.8125rem;\n    font-weight: 500;\n    cursor: pointer;\n  }\n  select.fleet-drawer-select option:hover,\n  select.fleet-drawer-select option:checked {\n    background-color: rgb(244, 244, 245);\n    color: rgb(24, 24, 27);\n  }\n  select.fleet-drawer-select option::checkmark {\n    color: #18181b;\n    font-size: 0.75rem;\n  }\n  .fleet-drawer-select-chevron {\n    display: none !important;\n  }\n  .dark select.fleet-drawer-select::picker(select) {\n    border-color: rgb(63, 63, 70);\n    background-color: rgb(24, 24, 27);\n    color: rgb(250, 250, 250);\n    box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.55);\n  }\n  .dark select.fleet-drawer-select option:hover,\n  .dark select.fleet-drawer-select option:checked {\n    background-color: rgb(39, 39, 42);\n    color: rgb(250, 250, 250);\n  }\n  .dark select.fleet-drawer-select::picker-icon {\n    color: rgb(161, 161, 170);\n  }\n}\n/*# sourceMappingURL=fleet-asset-drawer.component.css.map */\n"] }]
  }], () => [], { _drawerDialog: [{
    type: ViewChild,
    args: ["drawerDialog"]
  }], closed: [{
    type: Output
  }], saved: [{
    type: Output
  }], groupCreated: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FleetAssetDrawerComponent, { className: "FleetAssetDrawerComponent", filePath: "src/app/modules/smart-fleet/assets/fleet-asset-drawer.component.ts", lineNumber: 82 });
})();

// src/app/modules/smart-fleet/assets/fleet-vehicle-report.util.ts
var REPORT_FEATURE_ALIAS = {
  colombia_api_vehicle_complete_by_vin: "colombia_api_vehicle_complete_by_plate"
};
function featureCodeOfStep(step) {
  if (step.featureCode)
    return step.featureCode;
  const feature = step.appFeature;
  if (feature && typeof feature === "object" && "code" in feature && feature.code)
    return feature.code;
  return "";
}
function snapshotError(snapshot) {
  if (snapshot.isSuccessful !== false)
    return null;
  const error = snapshot.error;
  if (!error)
    return { message: "check_failed", code: "check_failed" };
  if (typeof error === "string")
    return { message: error, code: "check_failed" };
  return {
    message: error.message || "check_failed",
    code: error.code || "check_failed"
  };
}
function latestByFeature(snapshots) {
  const latest = /* @__PURE__ */ new Map();
  for (const snapshot of snapshots) {
    const code = snapshot.featureCode;
    if (!code || latest.has(code))
      continue;
    latest.set(code, snapshot);
    const alias = REPORT_FEATURE_ALIAS[code];
    if (alias && !latest.has(alias))
      latest.set(alias, snapshot);
  }
  return latest;
}
var FEATURE_PAYLOAD_KEYS = ["informacionGeneral", "soat", "tecnoMecanica", "multas", "sinister", "totalGeneral", "pazSalvo"];
function payloadOf(snapshot) {
  const raw = snapshot.raw;
  if (!raw || typeof raw !== "object")
    return null;
  const nested = raw["data"];
  const source = nested && typeof nested === "object" && !Array.isArray(nested) && FEATURE_PAYLOAD_KEYS.some((key) => key in nested) ? nested : raw;
  if (!Object.keys(source).length)
    return null;
  return source;
}
function uniqueSnapshots(byCode) {
  const seen = /* @__PURE__ */ new Set();
  const list = [];
  for (const snapshot of byCode.values()) {
    if (seen.has(snapshot))
      continue;
    seen.add(snapshot);
    list.push(snapshot);
  }
  return list;
}
function stepsFromSnapshots(snapshots) {
  return snapshots.filter((snapshot) => snapshot.featureCode).map((snapshot, index) => ({
    sequence: index + 1,
    enabled: true,
    appFeature: {
      code: REPORT_FEATURE_ALIAS[snapshot.featureCode || ""] || snapshot.featureCode
    }
  }));
}
function buildFleetVehicleSample(asset, snapshots, configuredSteps = []) {
  const byCode = latestByFeature(snapshots);
  const fromTemplate = configuredSteps.filter((step) => step.enabled !== false && featureCodeOfStep(step));
  const steps = fromTemplate.length ? fromTemplate : stepsFromSnapshots(uniqueSnapshots(byCode));
  const results = {};
  const errors = [];
  for (const step of steps) {
    const snapshot = byCode.get(featureCodeOfStep(step));
    if (!snapshot)
      continue;
    const failure = snapshotError(snapshot);
    if (failure) {
      errors.push(__spreadValues({ step: step.sequence }, failure));
      continue;
    }
    const payload = payloadOf(snapshot);
    if (payload)
      results[step.sequence] = payload;
  }
  const inputData = {
    plate: asset.plate || "",
    documentType: asset.ownerDocumentType || "",
    documentNumber: asset.ownerDocumentNumber || "",
    vin: asset.vin || ""
  };
  const batchName = asset.nickname || asset.plate || asset.vin || "Veh\xEDculo";
  const composerSteps = steps.map((step) => ({
    sequence: step.sequence,
    enabled: true,
    appFeature: { code: featureCodeOfStep(step) }
  }));
  const report = buildColombiaVehicleReport({ rowIndex: 0, inputData, results, errors }, composerSteps, {
    batchName
  });
  return {
    batchName,
    rowIndex: 0,
    inputData,
    results,
    errors,
    report,
    steps: composerSteps.map((step) => ({
      sequence: step.sequence,
      enabled: true,
      featureCode: featureCodeOfStep(step),
      appFeature: { code: featureCodeOfStep(step) }
    }))
  };
}
function fleetReportFileName(asset, templateName) {
  const plate = (asset.plate || asset.vin || "vehiculo").replace(/[^\w.-]+/g, "_");
  const template = (templateName || "reporte").replace(/[^\w.-]+/g, "_");
  return `${template}_${plate}.pdf`;
}
function blobIsPdf(blob) {
  return __async(this, null, function* () {
    const bytes = new Uint8Array(yield blob.slice(0, 5).arrayBuffer());
    return bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70;
  });
}
function pdfBlobFromResponse(blob) {
  return __async(this, null, function* () {
    if (yield blobIsPdf(blob))
      return blob;
    try {
      const parsed = JSON.parse(yield blob.text());
      const keys = Object.keys(parsed).filter((key) => /^\d+$/.test(key));
      if (!keys.length) {
        if (typeof parsed.message === "string" && parsed.message)
          throw new Error(parsed.message);
        return null;
      }
      keys.sort((left, right) => Number(left) - Number(right));
      const bytes = new Uint8Array(keys.length);
      keys.forEach((key, index) => {
        bytes[index] = Number(parsed[key]) & 255;
      });
      if (bytes[0] !== 37 || bytes[1] !== 80 || bytes[2] !== 68 || bytes[3] !== 70)
        return null;
      return new Blob([bytes], { type: "application/pdf" });
    } catch {
      return null;
    }
  });
}

export {
  mergeFleetCountries,
  getFleetCountryFlag,
  getFleetCountryPlaceholders,
  findDriversForVehicle,
  findVehicleForDriver,
  buildImportTemplateCsv,
  parseBulkImportPreview,
  buildFailedRowsCsv,
  FleetAssetDrawerComponent,
  buildFleetVehicleSample,
  fleetReportFileName,
  pdfBlobFromResponse
};
//# sourceMappingURL=chunk-QYTEAN6A.js.map
