import {
  computeVerificationChecks,
  extractRiskSignals,
  resolveEnrolleeDocumentTag,
  resolveEnrolleeEmail,
  resolveEnrolleeName,
  resolveEnrolleePhone
} from "./chunk-PJRWUVSE.js";

// src/app/modules/smart-enroll/projects/project-records/project-records-export.util.ts
var FORMULA_LEADING_CHARS = /^[=+\-@\t\r]/;
function sanitizeCsvCell(value) {
  if (value === null || value === void 0)
    return "";
  let str = String(value).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (FORMULA_LEADING_CHARS.test(str)) {
    str = `'${str}`;
  }
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
var CSV_HEADERS = [
  "Record ID",
  "Name",
  "Email",
  "Phone",
  "Document Type",
  "Document Number",
  "Country",
  "Status",
  "Step",
  "Progress %",
  "Liveness %",
  "Face Match %",
  "HumanID Issued",
  "Signals",
  "Created At",
  "Notes"
];
function buildRecordsCsv(rows) {
  const lines = [CSV_HEADERS.map(sanitizeCsvCell).join(",")];
  for (const row of rows) {
    const checks = computeVerificationChecks(row);
    const docTag = resolveEnrolleeDocumentTag(row);
    const signals = extractRiskSignals(row, checks).map((s) => s.code).join("; ");
    const cells = [
      row._id ?? "",
      resolveEnrolleeName(row) ?? "",
      resolveEnrolleeEmail(row) ?? "",
      resolveEnrolleePhone(row) ?? "",
      docTag?.docType ?? "",
      docTag?.docNumber ?? "",
      docTag?.country ?? "",
      row.status ?? "",
      row.currentStep ?? "",
      `${checks.progressPercent}%`,
      checks.livenessPercent !== null ? `${checks.livenessPercent}%` : "",
      checks.comparePercent !== null ? `${checks.comparePercent}%` : "",
      checks.humanIdIssued ? "Yes" : "No",
      signals,
      row.createdAt ?? "",
      row.notes ?? ""
    ];
    lines.push(cells.map(sanitizeCsvCell).join(","));
  }
  return `\uFEFF${lines.join("\r\n")}\r
`;
}
function buildRecordsCsvFilename(projectName, dateIso) {
  const slug = (projectName || "smart-enroll").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  const stamp = (dateIso || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 10);
  return `${slug || "smart-enroll"}-records-${stamp}.csv`;
}
function triggerBlobDownload(blob, filename) {
  if (typeof document === "undefined" || typeof URL === "undefined")
    return;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}

export {
  buildRecordsCsv,
  buildRecordsCsvFilename,
  triggerBlobDownload
};
//# sourceMappingURL=chunk-E27USCCI.js.map
