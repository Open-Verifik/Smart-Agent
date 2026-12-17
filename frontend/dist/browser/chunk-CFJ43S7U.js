import {
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/report-param-entries.util.ts
var sortByKeyOrder = (items, keyOrder, getKey) => {
  if (!keyOrder?.length || items.length < 2)
    return items;
  const rank = new Map(keyOrder.map((key, index) => [key, index]));
  return items.map((item, index) => ({ item, index, rank: rank.get(getKey(item)) })).sort((left, right) => {
    const leftRank = left.rank ?? keyOrder.length + left.index;
    const rightRank = right.rank ?? keyOrder.length + right.index;
    return leftRank - rightRank || left.index - right.index;
  }).map((entry) => entry.item);
};
var mergeLayoutKeyOrder = (existing, discovered) => {
  if (!discovered.length)
    return existing?.length ? [...existing] : [];
  if (!existing?.length)
    return [...discovered];
  const present = new Set(discovered);
  const merged = existing.filter((key) => present.has(key));
  for (const key of discovered) {
    if (!merged.includes(key))
      merged.push(key);
  }
  return merged;
};
var applyVisibleKeyReorder = (fullOrder, visibleOrdered) => {
  const visibleSet = new Set(visibleOrdered);
  let visibleIndex = 0;
  const next = fullOrder.map((key) => {
    if (!visibleSet.has(key))
      return key;
    return visibleOrdered[visibleIndex++] ?? key;
  });
  for (const key of visibleOrdered) {
    if (!next.includes(key))
      next.push(key);
  }
  return next;
};
var collectLayoutSheetItems = (value, options) => {
  const hiddenKeys = options?.hiddenKeys;
  const fields = collectScalarParams(value, {
    hiddenKeys,
    skipObjectArrays: true,
    maxDepth: 8,
    maxItems: 400
  }).map((entry) => ({
    kind: "field",
    key: entry.key,
    label: entry.label,
    entry
  }));
  const tables = collectObjectTables(value, {
    hiddenKeys,
    keyOrder: options?.keyOrder,
    keyOverrides: options?.keyOverrides
  }).map((table) => ({
    kind: "table",
    key: table.key,
    label: table.label,
    table
  }));
  return sortByKeyOrder([...fields, ...tables], options?.keyOrder, (item) => item.key);
};
var chunkLayoutSheetItems = (items) => {
  const chunks = [];
  for (const item of items) {
    if (item.kind === "table") {
      chunks.push({ kind: "table", table: item.table });
      continue;
    }
    const last = chunks[chunks.length - 1];
    if (last?.kind === "fields")
      last.entries.push(item.entry);
    else
      chunks.push({ kind: "fields", entries: [item.entry] });
  }
  return chunks;
};
var BLOB_KEY_PATTERN = /base64|pdfbytes|pdfdata/i;
var ROOT_TABLE_KEY = "__list";
var DEFAULT_PARAM_LABELS = {
  tipoTarifa: "Tipo de tarifa",
  soat: "SOAT",
  consultStats: "Estad\xEDsticas de consultas",
  successPercent: "Porcentaje de \xE9xito",
  foundPercent: "Porcentaje encontradas",
  failedPercent: "Porcentaje de fallos",
  arrayName: "Nombres desglosados",
  fullName: "Nombre completo",
  firstName: "Nombres",
  lastName: "Apellidos",
  firstSurname: "Primer apellido",
  secondSurname: "Segundo apellido",
  lastSurname: "Segundo apellido",
  consultedSubject: "Sujeto consultado",
  foundInFbi: "Hallazgo en FBI",
  foundInDea: "Hallazgo en DEA",
  foundInOnu: "Hallazgo en ONU",
  foundInOfac: "Hallazgo en OFAC",
  foundInInterpol: "Hallazgo en Interpol",
  details: "Resultado de la consulta",
  legend: "Nota legal",
  records: "Registros asociados",
  code: "Estado",
  message: "Detalle",
  status: "Estado",
  hasRecords: "Posee registros",
  hasAntecedentes: "Posee registros",
  hasMatches: "Posee registros",
  documentNumber: "N\xFAmero de documento",
  documentType: "Tipo de documento"
};
var PARAM_KEY_LABELS = __spreadValues({}, DEFAULT_PARAM_LABELS);
var PARAM_FIELD_I18N_KEY = {
  arrayName: "visitaGuide.arrayName",
  fullName: "visitaGuide.fullName",
  firstName: "visitaGuide.firstName",
  lastName: "visitaGuide.lastName",
  firstSurname: "visitaGuide.firstSurname",
  secondSurname: "visitaGuide.secondSurname",
  lastSurname: "visitaGuide.lastSurname",
  consultedSubject: "visitaGuide.consultedSubject",
  foundInFbi: "visitaGuide.foundInFbi",
  foundInDea: "visitaGuide.foundInDea",
  foundInOnu: "visitaGuide.foundInOnu",
  foundInOfac: "visitaGuide.foundInOfac",
  foundInInterpol: "visitaGuide.foundInInterpol",
  details: "visitaGuide.details",
  legend: "visitaGuide.legend",
  records: "visitaGuide.records",
  code: "visitaGuide.code",
  message: "visitaGuide.message",
  status: "visitaGuide.status",
  hasRecords: "visitaGuide.hasRecords",
  hasAntecedentes: "visitaGuide.hasAntecedentes",
  hasMatches: "visitaGuide.hasMatches",
  documentNumber: "visitaGuide.documentNumber",
  documentType: "visitaGuide.documentType"
};
var lookupNormalizedKey = (map, key) => {
  if (map[key] !== void 0)
    return map[key];
  const leaf = paramKeyLeaf(key);
  if (map[leaf] !== void 0)
    return map[leaf];
  const normalized = leaf.toLowerCase().replace(/[-_\s]+/g, "");
  for (const [k, v] of Object.entries(map)) {
    if (k.toLowerCase().replace(/[-_\s]+/g, "") === normalized) {
      return v;
    }
  }
  return void 0;
};
var translateParamField = (field, translate) => {
  const leaf = paramKeyLeaf(field);
  const i18nKey = lookupNormalizedKey(PARAM_FIELD_I18N_KEY, leaf);
  if (translate && i18nKey) {
    const translated = translate(i18nKey);
    if (translated && translated !== i18nKey) {
      return translated;
    }
  }
  const defaultLabel = lookupNormalizedKey(DEFAULT_PARAM_LABELS, leaf);
  if (defaultLabel) {
    return defaultLabel;
  }
  return humanizeParamKey(field);
};
var formatParamDisplayValue = (key, value, options) => {
  const lang = options?.lang ?? "es";
  const leaf = paramKeyLeaf(key);
  const isBool = typeof value === "boolean" || typeof value === "string" && (value.trim().toLowerCase() === "true" || value.trim().toLowerCase() === "false");
  if (isBool) {
    const boolVal = typeof value === "boolean" ? value : value.trim().toLowerCase() === "true";
    if (/^(foundIn|isFound|hasMatch|hasRecord|hasAntecedentes|hasMatches|hasAlert|hasSanction|isPep|pep)/i.test(leaf)) {
      if (lang === "en") {
        return boolVal ? "Match found" : "No matches found";
      }
      return boolVal ? "Con hallazgos" : "Sin hallazgos";
    }
    if (lang === "en") {
      return boolVal ? "Yes" : "No";
    }
    return boolVal ? "S\xED" : "No";
  }
  if (value == null)
    return "\u2014";
  return String(value);
};
var isNotFoundPayload = (node) => {
  if (!node || typeof node !== "object" || Array.isArray(node))
    return false;
  const rec = node;
  const code = rec.code != null ? String(rec.code).trim() : "";
  const message = rec.message != null ? String(rec.message).trim() : "";
  if (!/^not_?found$/i.test(code))
    return false;
  if (!/^record not found/i.test(message))
    return false;
  const allowed = /* @__PURE__ */ new Set(["code", "message", "status", "error", "statuscode", "httpstatus"]);
  return Object.keys(rec).every((k) => allowed.has(k.toLowerCase()));
};
var getParamSemanticPriority = (rawKey) => {
  const leaf = paramKeyLeaf(rawKey);
  const norm = leaf.toLowerCase().replace(/[-_\s]+/g, "");
  if (/^foundin/i.test(leaf) || /^isfound/i.test(leaf) || /^hasmatch/i.test(leaf) || /^hasrecord/i.test(leaf) || /^hasantecedentes/i.test(leaf) || /^hasmatches/i.test(leaf) || /^hasalert/i.test(leaf) || /^hassanction/i.test(leaf) || /^ispep/i.test(leaf) || /^pep/i.test(leaf)) {
    return { group: 1, subRank: 10, leaf };
  }
  if (norm === "status")
    return { group: 1, subRank: 20, leaf };
  if (norm === "result" || norm === "resultado")
    return { group: 1, subRank: 30, leaf };
  if (norm === "estado")
    return { group: 1, subRank: 40, leaf };
  if (norm === "details" || norm === "detalle")
    return { group: 1, subRank: 50, leaf };
  if (norm === "summary" || norm === "resumen")
    return { group: 1, subRank: 60, leaf };
  if (norm === "code")
    return { group: 1, subRank: 70, leaf };
  if (norm === "records")
    return { group: 4, subRank: 10, leaf };
  if (norm === "message" || norm === "mensaje")
    return { group: 4, subRank: 20, leaf };
  if (norm === "observations" || norm === "observaciones")
    return { group: 4, subRank: 30, leaf };
  if (norm === "notes" || norm === "notas")
    return { group: 4, subRank: 40, leaf };
  if (norm === "legend" || norm === "leyenda")
    return { group: 4, subRank: 50, leaf };
  if (norm === "fullname" || norm === "nombrecompleto")
    return { group: 3, subRank: 10, leaf };
  if (norm === "firstname" || norm === "nombres")
    return { group: 3, subRank: 20, leaf };
  if (norm === "lastname" || norm === "apellidos")
    return { group: 3, subRank: 30, leaf };
  if (norm === "firstsurname" || norm === "primerapellido")
    return { group: 3, subRank: 40, leaf };
  if (norm === "secondsurname" || norm === "segundoapellido" || norm === "lastsurname")
    return { group: 3, subRank: 50, leaf };
  if (norm === "documenttype" || norm === "tipodocumento")
    return { group: 3, subRank: 60, leaf };
  if (norm === "documentnumber" || norm === "numerodocumento")
    return { group: 3, subRank: 70, leaf };
  if (norm === "consultedsubject" || norm === "sujetoconsultado")
    return { group: 3, subRank: 80, leaf };
  if (norm === "arrayname" || norm === "nombresdesglosados")
    return { group: 3, subRank: 90, leaf };
  return { group: 2, subRank: 0, leaf };
};
var sortScalarParamEntries = (entries) => {
  return [...entries].sort((a, b) => {
    const prioA = getParamSemanticPriority(a.key);
    const prioB = getParamSemanticPriority(b.key);
    if (prioA.group !== prioB.group) {
      return prioA.group - prioB.group;
    }
    if (prioA.group === 1 || prioA.group === 3 || prioA.group === 4) {
      if (prioA.subRank !== prioB.subRank) {
        return prioA.subRank - prioB.subRank;
      }
      return prioA.leaf.localeCompare(prioB.leaf);
    }
    return a.key.localeCompare(b.key, void 0, { numeric: true });
  });
};
var splitParamSegment = (segment) => segment.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^./, (letter) => letter.toUpperCase()).trim();
var humanizeSegment = (segment) => {
  if (/^\d+$/.test(segment))
    return String(Number(segment) + 1);
  return PARAM_KEY_LABELS[segment] ?? splitParamSegment(segment);
};
var paramKeyLeaf = (key) => key.split(".").filter((part) => part && part !== ROOT_TABLE_KEY).pop() || key;
var AUTO_OMITTED_PARAM_LEAVES = /* @__PURE__ */ new Set(["tipoTarifa"]);
var isAutoOmittedParamKey = (key) => AUTO_OMITTED_PARAM_LEAVES.has(paramKeyLeaf(key));
var sameLabel = (left, right) => left.localeCompare(right, "es", { sensitivity: "accent" }) === 0 || left.toLocaleLowerCase("es").trim() === right.toLocaleLowerCase("es").trim();
var humanizeParamKey = (key) => key.split(".").filter((part) => part && part !== ROOT_TABLE_KEY).map(humanizeSegment).join(" \xB7 ") || key;
var tableDataName = (key) => {
  const parts = String(key || "").split(".").filter((part) => part && part !== ROOT_TABLE_KEY).map((part) => humanizeSegment(part));
  return parts.reverse().join(" \xB7 ");
};
var displayParamLabel = (key, fallback) => {
  const base = layoutTableRulesKey(key);
  const leaf = paramKeyLeaf(base);
  const mapped = PARAM_KEY_LABELS[leaf];
  const naive = splitParamSegment(leaf);
  const autoFull = humanizeParamKey(base);
  if (fallback && !sameLabel(fallback, base) && !sameLabel(fallback, leaf) && !sameLabel(fallback, naive) && !sameLabel(fallback, autoFull) && !(mapped && sameLabel(fallback, mapped))) {
    return fallback;
  }
  return mapped || naive || fallback || leaf;
};
var isScalar = (value) => value != null && typeof value !== "object";
var PERIOD_OBJECT_KEYS = /* @__PURE__ */ new Set([
  "days",
  "dias",
  "months",
  "meses",
  "years",
  "anios",
  "anos",
  "a\xF1os"
]);
var isPeriodObject = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return false;
  const keys = Object.keys(value);
  if (!keys.length || keys.length > PERIOD_OBJECT_KEYS.size)
    return false;
  if (!keys.every((key) => PERIOD_OBJECT_KEYS.has(key)))
    return false;
  return keys.some((key) => value[key] != null && value[key] !== "");
};
var formatPeriodObject = (value) => {
  const years = value.years ?? value.anios ?? value.a\u00F1os ?? value.anos;
  const months = value.months ?? value.meses;
  const days = value.days ?? value.dias;
  const parts = [];
  const push = (raw, singular, plural) => {
    if (raw == null || raw === "")
      return;
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 0)
      return;
    if (num === 0)
      return;
    parts.push(num === 1 ? `1 ${singular}` : `${num} ${plural}`);
  };
  push(years, "a\xF1o", "a\xF1os");
  push(months, "mes", "meses");
  push(days, "d\xEDa", "d\xEDas");
  return parts.length ? parts.join(", ") : "\u2014";
};
var isCodeDescriptionObject = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return false;
  const item = value;
  const code = item.code ?? item.codigo ?? item.Code;
  const desc = item.description ?? item.descripcion ?? item.Description;
  return (typeof code === "string" || typeof code === "number") && typeof desc === "string";
};
var formatCodeDescriptionLine = (item) => {
  const code = item.code ?? item.codigo ?? item.Code;
  const desc = item.description ?? item.descripcion ?? item.Description;
  const codeText = code != null ? String(code) : "";
  const descText = desc != null ? String(desc) : "";
  if (codeText && descText)
    return `${codeText} \u2014 ${descText}`;
  return codeText || descText || "\u2014";
};
var joinReportDataPath = (base, key) => {
  const left = (base || "").replace(/\.+$/, "");
  const right = (key || "").replace(/^\.+/, "");
  if (!left)
    return right;
  if (!right)
    return left;
  return `${left}.${right}`;
};
var LAYOUT_HOST_SECTION_TYPES = /* @__PURE__ */ new Set(["keyValueGrid", "card", "table"]);
var relativeLayoutItemKey = (sourcePath, targetPath, key) => {
  const full = joinReportDataPath(sourcePath, key);
  if (!full)
    return null;
  const prefix = (targetPath || "").replace(/\.+$/, "");
  if (!prefix)
    return full;
  if (full === prefix)
    return "";
  if (full.startsWith(`${prefix}.`))
    return full.slice(prefix.length + 1);
  return null;
};
var remapLayoutOverrideKey = (storedKey, fromKey, toKey) => {
  if (storedKey === fromKey)
    return toKey;
  if (storedKey.startsWith(`${fromKey}.`) || storedKey.startsWith(`${fromKey}#`)) {
    return `${toKey}${storedKey.slice(fromKey.length)}`;
  }
  return storedKey;
};
var PATH_KEY_ALIASES = {
  cilidraje: ["cilindraje"],
  cilindraje: ["cilidraje"]
};
var readPathKey = (current, part) => {
  if (current == null || typeof current !== "object")
    return void 0;
  const record = current;
  if (Object.prototype.hasOwnProperty.call(record, part) || record[part] !== void 0) {
    return record[part];
  }
  if (/^\d+$/.test(part)) {
    const index = Number(part);
    if (Number.isInteger(index) && record[index] !== void 0)
      return record[index];
  }
  for (const alias of PATH_KEY_ALIASES[part] ?? []) {
    if (record[alias] !== void 0)
      return record[alias];
  }
  const nested = record["data"];
  if (nested && typeof nested === "object" && nested !== current) {
    return readPathKey(nested, part);
  }
  return void 0;
};
var walkDataPath = (root, parts) => {
  let current = root;
  for (const part of parts) {
    if (current == null || typeof current !== "object")
      return void 0;
    current = readPathKey(current, part);
  }
  return current;
};
var valueAtDataPath = (root, dataPath) => {
  if (!dataPath)
    return root;
  const parts = dataPath.split(".").filter(Boolean);
  const direct = walkDataPath(root, parts);
  if (direct !== void 0)
    return direct;
  if (parts[0] === "results" && parts.length > 2) {
    const results = root?.results;
    if (!results || typeof results !== "object")
      return null;
    const addressed = String(parts[1]);
    const rest = parts.slice(2);
    const hits = [];
    for (const [key, payload] of Object.entries(results)) {
      if (String(key) === addressed)
        continue;
      const found = walkDataPath(payload, rest);
      if (found !== void 0)
        hits.push(found);
    }
    if (hits.length === 1)
      return hits[0];
  }
  return null;
};
var isHiddenParamKey = (key, hiddenKeys) => {
  if (!hiddenKeys?.length)
    return false;
  for (const hidden of hiddenKeys) {
    if (!hidden)
      continue;
    if (key === hidden || key.startsWith(`${hidden}.`))
      return true;
  }
  return false;
};
var isObjectRecordArray = (value) => Array.isArray(value) && value.length > 0 && value.every((item) => item && typeof item === "object" && !Array.isArray(item)) && !value.every((item) => isCodeDescriptionObject(item));
var formatReportCellValue = (value) => {
  if (value == null)
    return "\u2014";
  if (isScalar(value))
    return String(value);
  if (isCodeDescriptionObject(value))
    return formatCodeDescriptionLine(value);
  if (isPeriodObject(value))
    return formatPeriodObject(value);
  const nested = collectScalarParams(value, { maxItems: 12, maxDepth: 4, skipObjectArrays: false });
  if (!nested.length)
    return "\u2014";
  return nested.map((entry) => `${entry.label}: ${entry.value}`).join("; ");
};
var cellText = formatReportCellValue;
var collectScalarParams = (value, options) => {
  const hidden = options?.hiddenKeys ?? [];
  const maxDepth = options?.maxDepth ?? 8;
  const maxItems = options?.maxItems ?? 200;
  const skipObjectArrays = options?.skipObjectArrays === true;
  const rows = [];
  const seen = /* @__PURE__ */ new WeakSet();
  const isNotFoundRoot = isNotFoundPayload(value) || value != null && typeof value === "object" && "data" in value && isNotFoundPayload(value.data);
  const push = (key, rawVal, inNotFoundNode) => {
    if (isAutoOmittedParamKey(key) || isHiddenParamKey(key, hidden) || rows.length >= maxItems)
      return;
    const leaf = paramKeyLeaf(key);
    let text;
    const inNotFound = inNotFoundNode || isNotFoundRoot;
    if (inNotFound && leaf.toLowerCase() === "code" && /^not_?found$/i.test(String(rawVal ?? ""))) {
      text = "Sin registros";
    } else if (inNotFound && leaf.toLowerCase() === "message" && /^record not found/i.test(String(rawVal ?? ""))) {
      text = "No se encontraron registros en la fuente oficial.";
    } else {
      text = formatParamDisplayValue(key, rawVal, { lang: options?.lang });
    }
    rows.push({ key, label: translateParamField(key, options?.translate), value: text });
  };
  const walk = (node, prefix, depth) => {
    if (rows.length >= maxItems || node == null)
      return;
    const inNotFoundNode = isNotFoundPayload(node);
    if (isScalar(node)) {
      if (!prefix)
        return;
      push(prefix, node, inNotFoundNode);
      return;
    }
    if (typeof node !== "object")
      return;
    if (seen.has(node))
      return;
    seen.add(node);
    if (depth > maxDepth) {
      if (prefix)
        push(prefix, "\u2026", inNotFoundNode);
      return;
    }
    if (Array.isArray(node)) {
      if (node.length === 0) {
        if (prefix)
          push(prefix, "\u2014", inNotFoundNode);
        return;
      }
      if (skipObjectArrays && isObjectRecordArray(node))
        return;
      if (node.every((item) => isCodeDescriptionObject(item))) {
        node.forEach((item, index) => {
          const key = prefix ? `${prefix}.${index}` : String(index);
          push(key, formatCodeDescriptionLine(item), inNotFoundNode);
        });
        return;
      }
      if (node.every((item) => item == null || isScalar(item))) {
        push(prefix || "items", node.map((item) => item == null ? "\u2014" : String(item)).join(", "), inNotFoundNode);
        return;
      }
      node.forEach((item, index) => {
        const next = prefix ? `${prefix}.${index}` : String(index);
        walk(item, next, depth + 1);
      });
      return;
    }
    const record = node;
    const keys = Object.keys(record);
    if (keys.length === 0) {
      if (prefix)
        push(prefix, "\u2014", inNotFoundNode);
      return;
    }
    for (const rawKey of keys) {
      if (rows.length >= maxItems)
        return;
      const key = prefix ? `${prefix}.${rawKey}` : rawKey;
      if (BLOB_KEY_PATTERN.test(rawKey) || isHiddenParamKey(key, hidden))
        continue;
      const entry = record[rawKey];
      if (isScalar(entry)) {
        push(key, entry, inNotFoundNode);
        continue;
      }
      walk(entry, key, depth + 1);
    }
  };
  walk(value, "", 1);
  return options?.keyOrder?.length ? sortByKeyOrder(rows, options.keyOrder, (r) => r.key) : sortScalarParamEntries(rows);
};
var tableColumnPath = (tableKey, column) => !tableKey || tableKey === ROOT_TABLE_KEY ? column : `${tableKey}.${column}`;
var layoutTableRulesKey = (key) => {
  const hash = key.lastIndexOf("#");
  if (hash <= 0)
    return key;
  const row = key.slice(hash + 1);
  return /^\d+$/.test(row) ? key.slice(0, hash) : key;
};
var columnLeafForTable = (tableKey, rawKey) => {
  const key = layoutTableRulesKey(rawKey);
  if (!key)
    return null;
  if (!tableKey || tableKey === ROOT_TABLE_KEY) {
    return key.includes(".") ? null : key;
  }
  if (key === tableKey)
    return null;
  if (!key.startsWith(`${tableKey}.`))
    return null;
  return key.slice(tableKey.length + 1).split(".")[0] || null;
};
var designedTableColumns = (tableKey, available, options) => {
  const designed = [];
  for (const ref of options?.keyOrder ?? []) {
    const leaf = columnLeafForTable(tableKey, ref);
    if (leaf && available.includes(leaf) && !isAutoOmittedParamKey(leaf) && !designed.includes(leaf)) {
      designed.push(leaf);
    }
  }
  return designed.length ? designed : null;
};
var orderColumnKeys = (columnKeys, tableKey, options) => {
  const usable = columnKeys.filter((column) => !isAutoOmittedParamKey(column));
  const designed = designedTableColumns(tableKey, usable, options);
  if (designed?.length) {
    const rest = usable.filter((column) => !designed.includes(column));
    return [...designed, ...rest].filter((column) => !isHiddenParamKey(tableColumnPath(tableKey, column), options?.hiddenKeys));
  }
  const keyOrder = options?.keyOrder;
  if (!keyOrder?.length || usable.length < 2)
    return usable;
  const rank = new Map(keyOrder.map((key, index) => [key, index]));
  return usable.map((column, index) => ({ column, index })).sort((left, right) => {
    const leftRank = rank.get(tableColumnPath(tableKey, left.column)) ?? rank.get(left.column) ?? keyOrder.length + left.index;
    const rightRank = rank.get(tableColumnPath(tableKey, right.column)) ?? rank.get(right.column) ?? keyOrder.length + right.index;
    return leftRank - rightRank || left.index - right.index;
  }).map((entry) => entry.column);
};
var tableFromRecords = (records, key, options) => {
  const tableKey = key || ROOT_TABLE_KEY;
  const columnKeys = [];
  for (const record of records) {
    for (const column of Object.keys(record)) {
      if (BLOB_KEY_PATTERN.test(column) || isAutoOmittedParamKey(column))
        continue;
      if (!columnKeys.includes(column))
        columnKeys.push(column);
    }
  }
  const ordered = orderColumnKeys(columnKeys, tableKey, options);
  if (!ordered.length)
    return null;
  return {
    key: tableKey,
    label: humanizeParamKey(tableKey),
    columns: ordered.map((column) => ({ key: column, label: humanizeParamKey(column) })),
    rows: records.map((record) => {
      const row = {};
      for (const column of ordered) {
        row[column] = cellText(record[column]);
      }
      return row;
    })
  };
};
var withVisibleColumns = (table, hiddenKeys) => {
  if (isHiddenParamKey(table.key, hiddenKeys))
    return null;
  const columns = table.columns.filter((column) => !isHiddenParamKey(tableColumnPath(table.key, column.key), hiddenKeys));
  if (!columns.length)
    return null;
  const keys = columns.map((column) => column.key);
  return __spreadProps(__spreadValues({}, table), {
    columns,
    rows: table.rows.map((row) => {
      const next = {};
      for (const key of keys)
        next[key] = row[key] ?? "\u2014";
      return next;
    })
  });
};
var collectObjectTables = (value, options) => {
  const hidden = options?.hiddenKeys ?? [];
  const maxTables = options?.maxTables ?? 12;
  const hideColumns = options?.hideColumns !== false;
  const keyOrder = options?.keyOrder;
  const tables = [];
  const seen = /* @__PURE__ */ new WeakSet();
  const absorb = (records, key, depth) => {
    if (tables.length >= maxTables || depth > 8)
      return;
    const nestedColumns = [];
    for (const record of records) {
      for (const [column, entry] of Object.entries(record)) {
        if (isObjectRecordArray(entry) && !nestedColumns.includes(column))
          nestedColumns.push(column);
      }
    }
    const flatRecords = records.map((record) => {
      if (!nestedColumns.length)
        return record;
      const copy = __spreadValues({}, record);
      for (const column of nestedColumns)
        delete copy[column];
      return copy;
    });
    const table = tableFromRecords(flatRecords, key, {
      keyOrder,
      hiddenKeys: hidden,
      keyOverrides: options?.keyOverrides
    });
    const visible = table ? hideColumns ? withVisibleColumns(table, hidden) : table : null;
    if (visible && !isHiddenParamKey(visible.key, hidden))
      tables.push(visible);
    for (const column of nestedColumns) {
      if (tables.length >= maxTables)
        return;
      const childKey = key ? `${key}.${column}` : column;
      if (isHiddenParamKey(childKey, hidden))
        continue;
      const merged = [];
      records.forEach((record, index) => {
        const child = record[column];
        if (!isObjectRecordArray(child))
          return;
        for (const item of child)
          merged.push(__spreadValues({ row: index + 1 }, item));
      });
      if (merged.length)
        absorb(merged, childKey, depth + 1);
    }
  };
  const walk = (node, prefix, depth) => {
    if (tables.length >= maxTables || node == null || typeof node !== "object")
      return;
    if (seen.has(node))
      return;
    seen.add(node);
    if (depth > 8)
      return;
    if (isObjectRecordArray(node)) {
      absorb(node, prefix, depth);
      return;
    }
    if (Array.isArray(node))
      return;
    for (const [rawKey, entry] of Object.entries(node)) {
      if (BLOB_KEY_PATTERN.test(rawKey))
        continue;
      const key = prefix ? `${prefix}.${rawKey}` : rawKey;
      if (isHiddenParamKey(key, hidden))
        continue;
      walk(entry, key, depth + 1);
    }
  };
  walk(value, "", 1);
  return tables;
};
var extractedTableColumns = (value, tableKey, options) => {
  const table = collectObjectTables(value, {
    hiddenKeys: [],
    hideColumns: false,
    keyOrder: options?.keyOrder,
    keyOverrides: options?.keyOverrides
  }).find((item) => item.key === tableKey);
  const columns = (table?.columns ?? []).map((column) => ({
    key: column.key,
    label: options?.keyOverrides?.[tableColumnPath(tableKey, column.key)]?.label || column.label
  }));
  const known = new Set(columns.map((column) => column.key));
  const hiddenKeys = [];
  for (const stored of options?.hiddenKeys ?? []) {
    const leaf = !tableKey || tableKey === ROOT_TABLE_KEY ? stored : stored.startsWith(`${tableKey}.`) ? stored.slice(tableKey.length + 1) : "";
    if (!leaf || leaf.includes(".") || leaf.includes("#") || !known.has(leaf) || hiddenKeys.includes(leaf)) {
      continue;
    }
    hiddenKeys.push(leaf);
  }
  return { columns, hiddenKeys };
};
var setHiddenParamKey = (hiddenKeys, key, visible) => {
  const hidden = new Set(hiddenKeys ?? []);
  if (visible) {
    for (const item of [...hidden]) {
      if (item === key || item.startsWith(`${key}.`) || key.startsWith(`${item}.`)) {
        hidden.delete(item);
      }
    }
  } else {
    hidden.add(key);
    for (const item of [...hidden]) {
      if (item !== key && item.startsWith(`${key}.`))
        hidden.delete(item);
    }
  }
  return [...hidden];
};
var layoutParamGroups = (value, hiddenKeys) => {
  const groups = collectObjectTables(value, { hiddenKeys }).map((table) => ({
    key: table.key,
    label: table.label,
    kind: "table",
    keys: [table.key]
  }));
  const scalars = collectScalarParams(value, {
    hiddenKeys,
    skipObjectArrays: true,
    maxDepth: 8,
    maxItems: 400
  });
  const byPrefix = /* @__PURE__ */ new Map();
  for (const entry of scalars) {
    const prefix = entry.key.includes(".") ? entry.key.split(".")[0] : entry.key;
    byPrefix.set(prefix, [...byPrefix.get(prefix) ?? [], entry]);
  }
  for (const [prefix, entries] of byPrefix) {
    groups.push({
      key: prefix,
      label: humanizeParamKey(prefix),
      kind: "fields",
      keys: entries.map((entry) => entry.key)
    });
  }
  return groups.filter((group) => group.keys.length > 0);
};

// src/app/modules/smart-batch/report-blocks-preview.util.ts
var blockStatusVariant = (status) => {
  if (status === "ok")
    return "success";
  if (status === "error")
    return "danger";
  if (status === "skipped")
    return "warning";
  return "neutral";
};
var formatCell = (value) => {
  if (value == null)
    return "\u2014";
  if (typeof value === "object")
    return formatReportCellValue(value);
  return String(value);
};
var valueAtPath = (data, path) => {
  let current = data;
  for (const part of path.split(".")) {
    if (current == null || typeof current !== "object")
      return void 0;
    const record = current;
    if (Object.prototype.hasOwnProperty.call(record, part)) {
      current = record[part];
      continue;
    }
    if (/^\d+$/.test(part) && record[Number(part)] !== void 0) {
      current = record[Number(part)];
      continue;
    }
    return void 0;
  }
  return current;
};
var resolveReportBlocksSection = (section, previewData) => {
  const path = section.dataPath || "report";
  const model = valueAtPath(previewData, path);
  if (!model?.blocks || typeof model.blocks !== "object")
    return null;
  const order = Array.isArray(model.blockOrder) && model.blockOrder.length > 0 ? model.blockOrder : Object.keys(model.blocks);
  const only = Array.isArray(section.blockIds) && section.blockIds.length > 0 ? section.blockIds : null;
  const blocks = [];
  for (const blockId of order) {
    if (only && !only.includes(blockId))
      continue;
    const block = model.blocks[blockId];
    if (!block || typeof block !== "object")
      continue;
    const featureCode = block["featureCode"];
    if (typeof featureCode !== "string" || !featureCode)
      continue;
    const displayRows = Array.isArray(block["displayRows"]) ? block["displayRows"].filter((row) => row && typeof row === "object").map((row) => ({
      label: String(row.label ?? ""),
      value: formatCell(row.value)
    })) : [];
    const tables = Array.isArray(block["tables"]) ? block["tables"].map((table, index) => {
      const columns = Array.isArray(table["columns"]) ? table["columns"].map((col) => ({
        key: String(col.key ?? ""),
        label: String(col.label ?? col.key ?? "")
      })) : [];
      const rawRows = Array.isArray(table["rows"]) ? table["rows"] : [];
      return {
        id: String(table["id"] ?? `table-${index}`),
        title: String(table["title"] ?? ""),
        columns,
        rows: rawRows.map((row) => columns.map((col) => formatCell(row[col.key])))
      };
    }) : [];
    blocks.push({
      blockId,
      title: String(block["title"] ?? featureCode),
      status: String(block["status"] ?? "neutral"),
      statusVariant: blockStatusVariant(String(block["status"] ?? "")),
      errorMessage: block["errorMessage"] != null ? String(block["errorMessage"]) : void 0,
      skipMessage: block["skipMessage"] != null ? String(block["skipMessage"]) : void 0,
      displayRows,
      tables
    });
  }
  if (!blocks.length)
    return null;
  return {
    summary: model.summary && typeof model.summary === "object" ? model.summary : {},
    blocks,
    showDisplayRows: section.showDisplayRows !== false
  };
};
var reportModelHasBlocks = (report) => !!report && typeof report === "object" && !!report["blocks"] && typeof report["blocks"] === "object" && Object.keys(report["blocks"]).length > 0;
var reportModelHasRenderableContent = (report) => {
  if (!reportModelHasBlocks(report))
    return false;
  const blocks = report["blocks"];
  return Object.values(blocks).some((block) => {
    if (!block || typeof block !== "object")
      return false;
    const displayRows = block["displayRows"];
    if (Array.isArray(displayRows) && displayRows.length > 0)
      return true;
    const tables = block["tables"];
    if (!Array.isArray(tables))
      return false;
    return tables.some((table) => table && typeof table === "object" && Array.isArray(table["rows"]) && table["rows"].length > 0);
  });
};

export {
  sortByKeyOrder,
  mergeLayoutKeyOrder,
  applyVisibleKeyReorder,
  collectLayoutSheetItems,
  chunkLayoutSheetItems,
  isAutoOmittedParamKey,
  humanizeParamKey,
  tableDataName,
  displayParamLabel,
  joinReportDataPath,
  LAYOUT_HOST_SECTION_TYPES,
  relativeLayoutItemKey,
  remapLayoutOverrideKey,
  valueAtDataPath,
  isHiddenParamKey,
  formatReportCellValue,
  tableColumnPath,
  layoutTableRulesKey,
  collectObjectTables,
  extractedTableColumns,
  setHiddenParamKey,
  layoutParamGroups,
  resolveReportBlocksSection,
  reportModelHasBlocks,
  reportModelHasRenderableContent
};
//# sourceMappingURL=chunk-CFJ43S7U.js.map
