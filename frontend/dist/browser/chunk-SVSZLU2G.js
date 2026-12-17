import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  StaffPermissionService
} from "./chunk-PIXJR42P.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import {
  TranslocoDirective,
  TranslocoModule
} from "./chunk-6OLU52GS.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  NgClass,
  ViewChildren,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-H6CGBOPK.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-F5M2C4EZ.js";

// src/app/modules/smart-batch/agent-kit/smart-report-kit-builders.util.ts
var DEFAULT_API_URL = "https://api.verifik.co";
var DEFAULT_MCP_URL = "https://ai.verifik.co/mcp";
var DEFAULT_DOCS_URL = "https://docs.verifik.co";
var normalizeBaseUrl = (url, fallbackUrl) => {
  const trimmedUrl = (url || "").trim().replace(/\/+$/, "");
  if (!trimmedUrl || trimmedUrl.includes("localhost"))
    return fallbackUrl;
  return trimmedUrl;
};
var exampleValueForKitField = (inputField) => {
  if (inputField.example && String(inputField.example).trim()) {
    return String(inputField.example).trim();
  }
  if (inputField.enumValues?.length)
    return inputField.enumValues[0];
  const fieldToken = inputField.field.replace(/[^a-z0-9]/gi, "").toLowerCase();
  if (fieldToken.includes("documenttype") || fieldToken === "doctype")
    return "CC";
  if (fieldToken.includes("documentnumber") || fieldToken.includes("cedula") || fieldToken === "nit") {
    return "123456789";
  }
  if (fieldToken.includes("plate") || fieldToken.includes("placa"))
    return "ABC123";
  if (fieldToken.includes("email"))
    return "john.doe@example.com";
  if (fieldToken.includes("phone") || fieldToken.includes("celular"))
    return "3001234567";
  if (fieldToken.includes("date") || fieldToken.includes("fecha") || fieldToken.includes("birth")) {
    return "1990-01-15";
  }
  if (fieldToken.includes("name") || fieldToken.includes("nombre"))
    return "John Doe";
  return `<${inputField.field}>`;
};
var buildExampleInputObject = (requiredInputs) => {
  const validInputFields = (requiredInputs ?? []).filter((inputField) => inputField && inputField.field);
  if (validInputFields.length === 0) {
    return {
      documentType: "CC",
      documentNumber: "123456789"
    };
  }
  const exampleInputs = {};
  for (const inputField of validInputFields) {
    if (inputField.required === false && Object.keys(exampleInputs).length > 0)
      continue;
    exampleInputs[inputField.field] = exampleValueForKitField(inputField);
  }
  if (Object.keys(exampleInputs).length === 0) {
    for (const inputField of validInputFields.slice(0, 2)) {
      exampleInputs[inputField.field] = exampleValueForKitField(inputField);
    }
  }
  return exampleInputs;
};
var targetBodyFragment = (kitContext) => {
  const exampleInputs = buildExampleInputObject(kitContext.requiredInputs);
  const requestBody = {};
  if (kitContext.configId) {
    requestBody["batchConfigurationId"] = kitContext.configId;
  } else if (kitContext.systemKey) {
    requestBody["systemKey"] = kitContext.systemKey;
  } else {
    requestBody["batchConfigurationId"] = "<BATCH_CONFIGURATION_ID>";
  }
  if (kitContext.templateId && !kitContext.systemKey) {
    requestBody["templateId"] = kitContext.templateId;
  }
  requestBody["inputs"] = exampleInputs;
  requestBody["mode"] = "sync";
  requestBody["generatePdf"] = true;
  if (kitContext.webhookUrl) {
    requestBody["webhookUrl"] = kitContext.webhookUrl;
  }
  return requestBody;
};
var buildDiscoveryEndpointLine = (apiBaseUrl, kitContext) => {
  if (kitContext.configId) {
    return `   GET ${apiBaseUrl}/v2/batch-configurations/${kitContext.configId}/input-schema`;
  }
  if (kitContext.systemKey) {
    return `   GET ${apiBaseUrl}/v2/smart-batch-presets (preset key: "${kitContext.systemKey}")`;
  }
  return `   GET ${apiBaseUrl}/v2/batch-configurations/<CONFIG_ID>/input-schema`;
};
var buildRetrievalPromptLines = (apiBaseUrl, kitContext) => {
  if (kitContext.reportId) {
    const rowSuffix = kitContext.rowIndex != null ? `?rowIndex=${kitContext.rowIndex}` : "";
    return [
      "",
      "3. Active report retrieval & delivery:",
      `   - Download PDF: GET ${apiBaseUrl}/v2/smart-reports/${kitContext.reportId}/download${rowSuffix}`,
      `   - Structured HTML + score: GET ${apiBaseUrl}/v2/smart-reports/${kitContext.reportId}/html${rowSuffix}`,
      `   - Send via email: POST ${apiBaseUrl}/v2/smart-reports/${kitContext.reportId}/send-email { "recipients": ["client@example.com"] }`
    ];
  }
  return [
    "",
    "3. Download, inspect HTML, or email any report:",
    `   - PDF binary: GET ${apiBaseUrl}/v2/smart-reports/<REPORT_ID>/download`,
    `   - HTML + Verification Score JSON: GET ${apiBaseUrl}/v2/smart-reports/<REPORT_ID>/html`,
    `   - Email delivery: POST ${apiBaseUrl}/v2/smart-reports/<REPORT_ID>/send-email`
  ];
};
var buildSecurityPromptLines = (mcpBaseUrl, docsBaseUrl) => [
  "",
  "4. Webhooks & MCP security rules:",
  "   - Webhook events: smart_batch_report_generated, smart_batch_report_generation_failed, smart_batch_report_sent, smart_batch_report_delivery_failed, smart_batch_batch_completed, smart_batch_row_completed.",
  '   - Pass "externalRefId": "<ORDER_OR_CASE_ID>" and optional "webhookUrl" per run to correlate callbacks.',
  `   - MCP server endpoint: ${mcpBaseUrl} (tool name: "smart_report_run").`,
  "   - Never expose VERIFIK_JWT in browser code; run API and MCP calls from your backend server.",
  `   - Docs: ${docsBaseUrl}/smart-reports & ${docsBaseUrl}/resources/smart-reports-webhooks`
];
var buildSmartReportAiPrompt = (kitContext) => {
  const apiBaseUrl = normalizeBaseUrl(kitContext.apiUrl, DEFAULT_API_URL);
  const mcpBaseUrl = normalizeBaseUrl(kitContext.mcpUrl, DEFAULT_MCP_URL);
  const docsBaseUrl = normalizeBaseUrl(kitContext.docsBaseUrl, DEFAULT_DOCS_URL);
  const reportTitle = kitContext.configName || kitContext.templateName || "SmartReport Verification";
  const exampleJson = JSON.stringify(targetBodyFragment(kitContext), null, 2).split("\n").map((jsonLine, lineIndex) => lineIndex === 0 ? jsonLine : `   ${jsonLine}`).join("\n");
  return [
    `Integrate Verifik SmartReports ("${reportTitle}") into my application or AI agent (100% headless, no UI required):`,
    "",
    "1. Discover required inputs before running (optional when fixed):",
    buildDiscoveryEndpointLine(apiBaseUrl, kitContext),
    "",
    "2. Run verification + generate PDF report in one headless call:",
    `   POST ${apiBaseUrl}/v2/smart-reports/run`,
    "   Header: Authorization: Bearer <VERIFIK_JWT>",
    kitContext.costCenter ? `   Header: x-cost-center: ${kitContext.costCenter}` : "   Header (optional): x-cost-center: <COST_CENTER_CODE>",
    `   Body: ${exampleJson}`,
    "   Returns { data: { mode, report: { _id, verificationScoreSummary }, batch, verificationScore, pdf: { size, downloadUrl, htmlUrl } } }.",
    '   - Use "mode": "sync" for 1-5 records or "mode": "async" (returns 202) for larger CSV/array batches.',
    '   - Add "emailTo": ["user@example.com"] to automatically email the finished PDF.',
    ...buildRetrievalPromptLines(apiBaseUrl, kitContext),
    ...buildSecurityPromptLines(mcpBaseUrl, docsBaseUrl)
  ].join("\n");
};
var buildSmartReportMcpSnippet = (kitContext) => {
  const mcpBaseUrl = normalizeBaseUrl(kitContext.mcpUrl, DEFAULT_MCP_URL);
  const toolArguments = __spreadProps(__spreadValues(__spreadValues({}, targetBodyFragment(kitContext)), kitContext.costCenter ? { costCenter: kitContext.costCenter } : {}), {
    externalRefId: "case-12345"
  });
  const mcpClientConfig = {
    mcpServers: {
      verifik: {
        url: mcpBaseUrl,
        headers: {
          Authorization: "Bearer <VERIFIK_JWT>"
        }
      }
    },
    sampleToolCall: {
      tool: "smart_report_run",
      arguments: toolArguments
    }
  };
  if (kitContext.reportId) {
    const optionalRowParam = kitContext.rowIndex != null ? { rowIndex: kitContext.rowIndex } : {};
    mcpClientConfig["followUpTools"] = [
      { tool: "smart_report_get", arguments: { id: kitContext.reportId } },
      { tool: "smart_report_get_html", arguments: __spreadValues({ id: kitContext.reportId }, optionalRowParam) },
      { tool: "smart_report_download_pdf", arguments: __spreadValues({ id: kitContext.reportId }, optionalRowParam) }
    ];
  }
  return JSON.stringify(mcpClientConfig, null, 2);
};
var objectUrlExample = (reportId) => reportId ? `/v2/smart-reports/${reportId}/download` : "/v2/smart-reports/<REPORT_ID>/download";
var buildSmartReportWebhookSnippet = (kitContext) => {
  const apiBaseUrl = normalizeBaseUrl(kitContext.apiUrl, DEFAULT_API_URL);
  const webhookNote = kitContext.webhookUrl ? `// Linked configuration webhook URL: ${kitContext.webhookUrl}` : '// Set notification.webhookUrl on BatchConfiguration or pass "webhookUrl" in POST /v2/smart-reports/run';
  return [
    webhookNote,
    '// Envelope: { "type": "<event_name>", "object": { ... } }',
    "// Respond with HTTP 200 within 5s (retries follow 60, 60, 120, 120, 360, 720 min backoff).",
    "",
    "import express from 'express';",
    "const app = express();",
    "app.use(express.json());",
    "",
    "app.post('/webhooks/verifik-reports', async (req, res) => {",
    "  const { type, object } = req.body ?? {};",
    "  // Return 200 quickly before heavy PDF downloads or DB writes",
    "  res.status(200).json({ received: true });",
    "",
    "  switch (type) {",
    "    case 'smart_batch_report_generated':",
    "      console.log('PDF ready:', object.reportId, object.externalRefId, object.downloadUrl);",
    `      // Download PDF with your Bearer VERIFIK_JWT -> ${apiBaseUrl}${objectUrlExample(kitContext.reportId)}`,
    "      break;",
    "    case 'smart_batch_report_generation_failed':",
    "      console.error('PDF failed:', object.reportId, object.error);",
    "      break;",
    "    case 'smart_batch_report_sent':",
    "      console.log('Email delivered:', object.reportId, object.recipients);",
    "      break;",
    "    case 'smart_batch_report_delivery_failed':",
    "      console.error('Email delivery failed:', object.reportId, object.error);",
    "      break;",
    "    case 'smart_batch_batch_completed':",
    "      console.log('Batch settled:', object.batchId, object.status, object.stats);",
    "      break;",
    "    case 'smart_batch_row_completed':",
    "      console.log('Row finished:', object.batchId, object.rowIndex, object.status);",
    "      break;",
    "  }",
    "});"
  ].join("\n");
};
var escapePosixSingleQuotes = (rawText) => rawText.replace(/'/g, "'\\''");
var buildSmartReportCurlSnippet = (kitContext) => {
  const apiBaseUrl = normalizeBaseUrl(kitContext.apiUrl, DEFAULT_API_URL);
  const jsonPayload = JSON.stringify(__spreadProps(__spreadValues({}, targetBodyFragment(kitContext)), {
    externalRefId: "case-12345"
  }));
  const shellSafePayload = escapePosixSingleQuotes(jsonPayload);
  const reportPlaceholder = kitContext.reportId || "<REPORT_ID>";
  const rowQuerySuffix = kitContext.rowIndex != null ? `?rowIndex=${kitContext.rowIndex}` : "";
  const commandLines = [];
  if (kitContext.configId) {
    commandLines.push("# 1) Inspect required inputs for this configuration", `curl -s "${apiBaseUrl}/v2/batch-configurations/${kitContext.configId}/input-schema" \\`, '  -H "Authorization: Bearer $VERIFIK_JWT"', "");
  }
  const costCenterHeaderLine = kitContext.costCenter ? `  -H "x-cost-center: ${kitContext.costCenter}" \\` : '  # Optional Cost Center override: -H "x-cost-center: <COST_CENTER_CODE>" \\';
  commandLines.push(`# ${kitContext.configId ? "2" : "1"}) Run verification + generate report PDF headlessly`, `curl -X POST "${apiBaseUrl}/v2/smart-reports/run" \\`, '  -H "Authorization: Bearer $VERIFIK_JWT" \\', costCenterHeaderLine, '  -H "Content-Type: application/json" \\', `  -d '${shellSafePayload}'`, "", `# ${kitContext.configId ? "3" : "2"}) Download generated PDF file`, `curl -L "${apiBaseUrl}/v2/smart-reports/${reportPlaceholder}/download${rowQuerySuffix}" \\`, '  -H "Authorization: Bearer $VERIFIK_JWT" \\', "  --output smart-report.pdf", "", `# ${kitContext.configId ? "4" : "3"}) Email the report PDF to recipients`, `curl -X POST "${apiBaseUrl}/v2/smart-reports/${reportPlaceholder}/send-email" \\`, '  -H "Authorization: Bearer $VERIFIK_JWT" \\', '  -H "Content-Type: application/json" \\', `  -d '{"recipients":["client@example.com"],"language":"es"}'`);
  return commandLines.join("\n");
};
var buildSmartReportJsSnippet = (kitContext) => {
  const apiBaseUrl = normalizeBaseUrl(kitContext.apiUrl, DEFAULT_API_URL);
  const body = __spreadProps(__spreadValues({}, targetBodyFragment(kitContext)), {
    externalRefId: "case-12345"
  });
  const costCenterHeader = kitContext.costCenter ? `  'x-cost-center': ${JSON.stringify(kitContext.costCenter)},` : "  // 'x-cost-center': '<COST_CENTER_CODE>', // Optional CECO override";
  return [
    "// Run headless verification + PDF generation with a Workspace or Team API Key (VERIFIK_JWT)",
    `const response = await fetch('${apiBaseUrl}/v2/smart-reports/run', {`,
    "  method: 'POST',",
    "  headers: {",
    "    Authorization: `Bearer ${process.env.VERIFIK_JWT}`, // Accepts user JWT or Team API Key",
    costCenterHeader,
    "    'Content-Type': 'application/json',",
    "  },",
    `  body: JSON.stringify(${JSON.stringify(body, null, 2)}),`,
    "});",
    "",
    "if (!response.ok) {",
    "  throw new Error(`SmartReport request failed (${response.status}): ${await response.text()}`);",
    "}",
    "const result = await response.json();",
    "console.log(result.data?.reportId, result.data?.pdfUrl);"
  ].join("\n");
};
var buildSmartReportPythonSnippet = (kitContext) => {
  const apiBaseUrl = normalizeBaseUrl(kitContext.apiUrl, DEFAULT_API_URL);
  const body = __spreadProps(__spreadValues({}, targetBodyFragment(kitContext)), {
    externalRefId: "case-12345"
  });
  const costCenterLine = kitContext.costCenter ? `        "x-cost-center": ${JSON.stringify(kitContext.costCenter)},` : '        # "x-cost-center": "<COST_CENTER_CODE>",  # Optional CECO override';
  return [
    "import os",
    "import requests",
    "",
    "# Run headless verification + PDF generation with a Workspace or Team API Key (VERIFIK_JWT)",
    "response = requests.post(",
    `    "${apiBaseUrl}/v2/smart-reports/run",`,
    "    headers={",
    `        "Authorization": f"Bearer {os.environ['VERIFIK_JWT']}",  # Accepts user JWT or Team API Key`,
    costCenterLine,
    '        "Content-Type": "application/json",',
    "    },",
    `    json=${JSON.stringify(body, null, 4)},`,
    "    timeout=120,",
    ")",
    "response.raise_for_status()",
    'print(response.json()["data"])'
  ].join("\n");
};

// src/app/modules/smart-batch/agent-kit/smart-report-agent-kit.component.ts
var _c0 = ["tabButton"];
var _forTrack0 = ($index, $item) => $item.id;
function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_1_Template_button_click_0_listener() {
      const configId_r3 = \u0275\u0275restoreView(_r2);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.copyValue("configId", configId_r3));
    });
    \u0275\u0275elementStart(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", t_r5("smartReportKit.configIdLabel"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "configId" ? "check" : "content_copy", " ");
  }
}
function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_2_Template_button_click_0_listener() {
      const templateId_r7 = \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.copyValue("templateId", templateId_r7));
    });
    \u0275\u0275elementStart(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", t_r5("smartReportKit.templateIdLabel"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "templateId" ? "check" : "content_copy", " ");
  }
}
function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_3_Template_button_click_0_listener() {
      const systemKey_r9 = \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.copyValue("systemKey", systemKey_r9));
    });
    \u0275\u0275elementStart(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", t_r5("smartReportKit.systemKeyLabel"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "systemKey" ? "check" : "content_copy", " ");
  }
}
function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_4_Template_button_click_0_listener() {
      const reportId_r11 = \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.copyValue("reportId", reportId_r11));
    });
    \u0275\u0275elementStart(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", t_r5("smartReportKit.reportIdLabel"), ":");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "reportId" ? "check" : "content_copy", " ");
  }
}
function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_5_Template_button_click_0_listener() {
      const costCenter_r13 = \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.copyValue("costCenter", costCenter_r13));
    });
    \u0275\u0275elementStart(1, "span", 27);
    \u0275\u0275text(2, "CECO:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "code", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "costCenter" ? "check" : "content_copy", " ");
  }
}
function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_6_Template_button_click_0_listener() {
      const webhookUrl_r15 = \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.copyValue("webhookUrl", webhookUrl_r15));
    });
    \u0275\u0275elementStart(1, "mat-icon", 10);
    \u0275\u0275text(2, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "webhookUrl" ? "check" : "content_copy", " ");
  }
}
function SmartReportAgentKitComponent_ng_container_0_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_1_Template, 7, 3, "button", 19)(2, SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_2_Template, 7, 3, "button", 19)(3, SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_3_Template, 7, 3, "button", 19)(4, SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_4_Template, 7, 3, "button", 19)(5, SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_5_Template, 7, 2, "button", 20)(6, SmartReportAgentKitComponent_ng_container_0_Conditional_21_Conditional_6_Template, 7, 2, "button", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_7_0;
    let tmp_8_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_3_0 = ctx_r3.context().configId) ? 1 : -1, tmp_3_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_4_0 = ctx_r3.context().templateId) ? 2 : -1, tmp_4_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r3.context().systemKey) ? 3 : -1, tmp_5_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r3.context().reportId) ? 4 : -1, tmp_6_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_7_0 = ctx_r3.effectiveContext().costCenter) ? 5 : -1, tmp_7_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_8_0 = ctx_r3.context().webhookUrl) ? 6 : -1, tmp_8_0);
  }
}
function SmartReportAgentKitComponent_ng_container_0_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30, 0);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_For_25_Template_button_click_0_listener() {
      const tab_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const tabButton_r18 = \u0275\u0275reference(1);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selectTab(tab_r17.id, tabButton_r18));
    })("keydown", function SmartReportAgentKitComponent_ng_container_0_For_25_Template_button_keydown_0_listener($event) {
      const \u0275$index_117_r19 = \u0275\u0275restoreView(_r16).$index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onTabKeydown($event, \u0275$index_117_r19));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r17 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("id", ctx_r3.instanceId + "-tab-" + tab_r17.id)("tabindex", ctx_r3.activeTab() === tab_r17.id ? 0 : -1)("ngClass", ctx_r3.activeTab() === tab_r17.id ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900" : "bg-stone-100 text-stone-600 hover:bg-stone-200/80 dark:bg-gray-800 dark:text-stone-300 dark:hover:bg-gray-700");
    \u0275\u0275attribute("aria-selected", ctx_r3.activeTab() === tab_r17.id ? "true" : "false");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", tab_r17.labelKey ? t_r5(tab_r17.labelKey) : tab_r17.label, " ");
  }
}
function SmartReportAgentKitComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "section", 2)(2, "div", 3)(3, "div", 4)(4, "span", 5);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 6);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 7);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 8)(11, "a", 9)(12, "mat-icon", 10);
    \u0275\u0275text(13, "menu_book");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "a", 9)(17, "mat-icon", 10);
    \u0275\u0275text(18, "webhook");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(21, SmartReportAgentKitComponent_ng_container_0_Conditional_21_Template, 7, 6, "div", 11);
    \u0275\u0275elementStart(22, "div", 12)(23, "div", 13);
    \u0275\u0275repeaterCreate(24, SmartReportAgentKitComponent_ng_container_0_For_25_Template, 3, 5, "button", 14, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 15);
    \u0275\u0275listener("click", function SmartReportAgentKitComponent_ng_container_0_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.copyValue("snippet", ctx_r3.activeSnippet()));
    });
    \u0275\u0275elementStart(27, "mat-icon", 16);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 17)(32, "pre", 18)(33, "code");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.compact() ? "p-4" : "p-6 shadow-sm");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5("smartReportKit.eyebrow"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartReportKit.title"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5("smartReportKit.subtitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("href", ctx_r3.docsBaseUrl() + "/smart-reports", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartReportKit.apiDocsLink"));
    \u0275\u0275advance();
    \u0275\u0275property("href", ctx_r3.docsBaseUrl() + "/resources/smart-reports-webhooks", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5("smartReportKit.webhooksDocsLink"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.context().configId || ctx_r3.context().templateId || ctx_r3.context().systemKey || ctx_r3.context().reportId || ctx_r3.context().webhookUrl || ctx_r3.effectiveContext().costCenter ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", t_r5("smartReportKit.tablistLabel"));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.tabs);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "snippet" ? "check" : "content_copy", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.copiedKey() === "snippet" ? t_r5("smartReportKit.copied") : t_r5("smartReportKit.copySnippet"), " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-labelledby", ctx_r3.activeTabDomId());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.activeSnippet());
  }
}
var TAB_ORDER = ["prompt", "mcp", "webhook", "curl", "js", "python"];
var SmartReportAgentKitComponent = class _SmartReportAgentKitComponent {
  constructor() {
    this._permService = inject(StaffPermissionService);
    this.instanceId = `sr-kit-${++_SmartReportAgentKitComponent._nextInstanceId}`;
    this.context = input.required();
    this.compact = input(false);
    this.activeTab = signal("prompt");
    this.copiedKey = signal(null);
    this.tabs = [
      { id: "prompt", labelKey: "smartReportKit.tabPrompt" },
      { id: "mcp", labelKey: "smartReportKit.tabMcp" },
      { id: "webhook", labelKey: "smartReportKit.tabWebhook" },
      { id: "curl", labelKey: "smartReportKit.tabCurl" },
      { id: "js", label: "JavaScript" },
      { id: "python", label: "Python" }
    ];
    this.effectiveContext = computed(() => {
      const ctx = this.context();
      if (ctx.costCenter)
        return ctx;
      const teamDefault = this._permService.team()?.defaultCostCenter;
      const derivedCeco = typeof teamDefault === "object" && teamDefault ? teamDefault.code || null : typeof teamDefault === "string" && teamDefault ? teamDefault : null;
      return derivedCeco ? __spreadProps(__spreadValues({}, ctx), { costCenter: derivedCeco }) : ctx;
    });
    this.activeTabDomId = computed(() => `${this.instanceId}-tab-${this.activeTab()}`);
    this.activeSnippet = computed(() => {
      const kitContext = this.effectiveContext();
      switch (this.activeTab()) {
        case "prompt":
          return buildSmartReportAiPrompt(kitContext);
        case "mcp":
          return buildSmartReportMcpSnippet(kitContext);
        case "webhook":
          return buildSmartReportWebhookSnippet(kitContext);
        case "curl":
          return buildSmartReportCurlSnippet(kitContext);
        case "js":
          return buildSmartReportJsSnippet(kitContext);
        case "python":
          return buildSmartReportPythonSnippet(kitContext);
      }
    });
    this.docsBaseUrl = computed(() => (this.context().docsBaseUrl || "https://docs.verifik.co").replace(/\/+$/, ""));
  }
  static {
    this._nextInstanceId = 0;
  }
  selectTab(tab, element) {
    this.activeTab.set(tab);
    element?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  onTabKeydown(event, currentIndex) {
    let nextIndex = null;
    if (event.key === "ArrowRight")
      nextIndex = (currentIndex + 1) % TAB_ORDER.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    else if (event.key === "Home")
      nextIndex = 0;
    else if (event.key === "End")
      nextIndex = TAB_ORDER.length - 1;
    if (nextIndex === null)
      return;
    event.preventDefault();
    const nextTab = TAB_ORDER[nextIndex];
    this.activeTab.set(nextTab);
    const tabButtonElement = this.tabButtons?.get(nextIndex)?.nativeElement;
    if (tabButtonElement) {
      tabButtonElement.focus();
      tabButtonElement.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  copyValue(key, value) {
    return __async(this, null, function* () {
      if (!value || typeof navigator === "undefined" || !navigator.clipboard)
        return;
      try {
        yield navigator.clipboard.writeText(value);
        this.copiedKey.set(key);
        setTimeout(() => {
          if (this.copiedKey() === key) {
            this.copiedKey.set(null);
          }
        }, 2e3);
      } catch {
      }
    });
  }
  static {
    this.\u0275fac = function SmartReportAgentKitComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartReportAgentKitComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartReportAgentKitComponent, selectors: [["smart-report-agent-kit"]], viewQuery: function SmartReportAgentKitComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.tabButtons = _t);
      }
    }, inputs: { context: [1, "context"], compact: [1, "compact"] }, decls: 1, vars: 0, consts: [["tabButton", ""], [4, "transloco"], [1, "rounded-2xl", "border", "border-stone-200/90", "bg-white", "dark:border-gray-800", "dark:bg-gray-900", 3, "ngClass"], [1, "flex", "flex-wrap", "items-start", "justify-between", "gap-3"], [1, "min-w-0"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-[0.14em]", "text-stone-400", "dark:text-stone-500"], [1, "mt-0.5", "text-lg", "font-semibold", "tracking-tight", "text-stone-950", "dark:text-white"], [1, "mt-1", "text-sm", "text-stone-500", "dark:text-stone-400"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-flex", "items-center", "gap-1.5", "rounded-xl", "border", "border-stone-200", "bg-stone-50", "px-3", "py-1.5", "text-xs", "font-medium", "text-stone-700", "transition", "hover:border-stone-400", "hover:text-stone-950", "dark:border-gray-700", "dark:bg-gray-800/70", "dark:text-stone-200", "dark:hover:border-gray-500", 3, "href"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "mt-4", "flex", "flex-wrap", "items-center", "gap-2"], [1, "mt-4", "flex", "flex-wrap", "items-center", "justify-between", "gap-3"], ["role", "tablist", 1, "sr-kit-tablist", "flex", "flex-nowrap", "items-center", "gap-1.5", "overflow-x-auto", "pb-1"], ["type", "button", "role", "tab", 1, "sr-kit-tab", "shrink-0", "whitespace-nowrap", "rounded-full", "px-3.5", "py-1.5", "text-xs", "font-semibold", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-stone-950", "dark:focus-visible:ring-white", 3, "id", "tabindex", "ngClass"], ["mat-flat-button", "", "color", "primary", "type", "button", 1, "!rounded-full", 3, "click"], [1, "!h-4", "!w-4", "mr-1.5"], ["role", "tabpanel", "tabindex", "0", 1, "mt-3", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-stone-950", "dark:focus-visible:ring-white", "rounded-2xl"], [1, "sr-kit-code"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1", "text-xs", "text-stone-700", "transition", "hover:border-stone-400", "dark:border-gray-700", "dark:bg-gray-800/60", "dark:text-stone-200"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-indigo-200", "bg-indigo-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-indigo-800", "transition", "hover:border-indigo-400", "dark:border-indigo-900/50", "dark:bg-indigo-950/30", "dark:text-indigo-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-emerald-200", "bg-emerald-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-emerald-800", "transition", "hover:border-emerald-400", "dark:border-emerald-900/50", "dark:bg-emerald-950/30", "dark:text-emerald-300"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-stone-200", "bg-stone-50", "px-2.5", "py-1", "text-xs", "text-stone-700", "transition", "hover:border-stone-400", "dark:border-gray-700", "dark:bg-gray-800/60", "dark:text-stone-200", 3, "click"], [1, "font-medium", "text-stone-400"], [1, "font-mono", "text-[11px]"], [1, "!h-3.5", "!w-3.5", "!text-[14px]", "text-stone-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-indigo-200", "bg-indigo-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-indigo-800", "transition", "hover:border-indigo-400", "dark:border-indigo-900/50", "dark:bg-indigo-950/30", "dark:text-indigo-300", 3, "click"], [1, "font-medium", "text-indigo-500", "dark:text-indigo-400"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-lg", "border", "border-emerald-200", "bg-emerald-50", "px-2.5", "py-1", "text-xs", "font-medium", "text-emerald-800", "transition", "hover:border-emerald-400", "dark:border-emerald-900/50", "dark:bg-emerald-950/30", "dark:text-emerald-300", 3, "click"], [1, "max-w-[220px]", "truncate"], ["type", "button", "role", "tab", 1, "sr-kit-tab", "shrink-0", "whitespace-nowrap", "rounded-full", "px-3.5", "py-1.5", "text-xs", "font-semibold", "transition-colors", "focus-visible:outline-none", "focus-visible:ring-2", "focus-visible:ring-stone-950", "dark:focus-visible:ring-white", 3, "click", "keydown", "id", "tabindex", "ngClass"]], template: function SmartReportAgentKitComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartReportAgentKitComponent_ng_container_0_Template, 35, 14, "ng-container", 1);
      }
    }, dependencies: [CommonModule, NgClass, MatButtonModule, MatButton, MatIconModule, MatIcon, TranslocoModule, TranslocoDirective], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.sr-kit-tablist[_ngcontent-%COMP%] {\n  scrollbar-width: none;\n}\n.sr-kit-tablist[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.sr-kit-tab[_ngcontent-%COMP%] {\n  position: relative;\n}\n.sr-kit-tab[aria-selected=true][_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.75rem;\n  inset-block-end: -0.25rem;\n  border-block-end: 2px solid currentColor;\n}\n.sr-kit-code[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1rem 1.25rem;\n  border-radius: 0.9rem;\n  border: 1px solid #1e293b;\n  background: #0f172a;\n  color: #e2e8f0;\n  color-scheme: dark;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  overflow-x: auto;\n  max-height: 28rem;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n/*# sourceMappingURL=smart-report-agent-kit.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartReportAgentKitComponent, [{
    type: Component,
    args: [{ selector: "smart-report-agent-kit", standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, TranslocoModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<ng-container *transloco="let t">
    <section
        class="rounded-2xl border border-stone-200/90 bg-white dark:border-gray-800 dark:bg-gray-900"
        [ngClass]="compact() ? 'p-4' : 'p-6 shadow-sm'"
    >
        <!-- Header & documentation links -->
        <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0">
                <span
                    class="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500"
                >
                    {{ t('smartReportKit.eyebrow') }}
                </span>
                <h2 class="mt-0.5 text-lg font-semibold tracking-tight text-stone-950 dark:text-white">
                    {{ t('smartReportKit.title') }}
                </h2>
                <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">
                    {{ t('smartReportKit.subtitle') }}
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
                <a
                    [href]="docsBaseUrl() + '/smart-reports'"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-400 hover:text-stone-950 dark:border-gray-700 dark:bg-gray-800/70 dark:text-stone-200 dark:hover:border-gray-500"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">menu_book</mat-icon>
                    <span>{{ t('smartReportKit.apiDocsLink') }}</span>
                </a>
                <a
                    [href]="docsBaseUrl() + '/resources/smart-reports-webhooks'"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-400 hover:text-stone-950 dark:border-gray-700 dark:bg-gray-800/70 dark:text-stone-200 dark:hover:border-gray-500"
                >
                    <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">webhook</mat-icon>
                    <span>{{ t('smartReportKit.webhooksDocsLink') }}</span>
                </a>
            </div>
        </div>

        <!-- Copyable identifiers + webhook badge -->
        @if (context().configId || context().templateId || context().systemKey || context().reportId || context().webhookUrl || effectiveContext().costCenter) {
            <div class="mt-4 flex flex-wrap items-center gap-2">
                @if (context().configId; as configId) {
                    <button
                        type="button"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs text-stone-700 transition hover:border-stone-400 dark:border-gray-700 dark:bg-gray-800/60 dark:text-stone-200"
                        (click)="copyValue('configId', configId)"
                    >
                        <span class="font-medium text-stone-400">{{ t('smartReportKit.configIdLabel') }}:</span>
                        <code class="font-mono text-[11px]">{{ configId }}</code>
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-stone-400">
                            {{ copiedKey() === 'configId' ? 'check' : 'content_copy' }}
                        </mat-icon>
                    </button>
                }

                @if (context().templateId; as templateId) {
                    <button
                        type="button"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs text-stone-700 transition hover:border-stone-400 dark:border-gray-700 dark:bg-gray-800/60 dark:text-stone-200"
                        (click)="copyValue('templateId', templateId)"
                    >
                        <span class="font-medium text-stone-400">{{ t('smartReportKit.templateIdLabel') }}:</span>
                        <code class="font-mono text-[11px]">{{ templateId }}</code>
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-stone-400">
                            {{ copiedKey() === 'templateId' ? 'check' : 'content_copy' }}
                        </mat-icon>
                    </button>
                }

                @if (context().systemKey; as systemKey) {
                    <button
                        type="button"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs text-stone-700 transition hover:border-stone-400 dark:border-gray-700 dark:bg-gray-800/60 dark:text-stone-200"
                        (click)="copyValue('systemKey', systemKey)"
                    >
                        <span class="font-medium text-stone-400">{{ t('smartReportKit.systemKeyLabel') }}:</span>
                        <code class="font-mono text-[11px]">{{ systemKey }}</code>
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-stone-400">
                            {{ copiedKey() === 'systemKey' ? 'check' : 'content_copy' }}
                        </mat-icon>
                    </button>
                }

                @if (context().reportId; as reportId) {
                    <button
                        type="button"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs text-stone-700 transition hover:border-stone-400 dark:border-gray-700 dark:bg-gray-800/60 dark:text-stone-200"
                        (click)="copyValue('reportId', reportId)"
                    >
                        <span class="font-medium text-stone-400">{{ t('smartReportKit.reportIdLabel') }}:</span>
                        <code class="font-mono text-[11px]">{{ reportId }}</code>
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px] text-stone-400">
                            {{ copiedKey() === 'reportId' ? 'check' : 'content_copy' }}
                        </mat-icon>
                    </button>
                }

                @if (effectiveContext().costCenter; as costCenter) {
                    <button
                        type="button"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-800 transition hover:border-indigo-400 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-300"
                        (click)="copyValue('costCenter', costCenter)"
                    >
                        <span class="font-medium text-indigo-500 dark:text-indigo-400">CECO:</span>
                        <code class="font-mono text-[11px]">{{ costCenter }}</code>
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                            {{ copiedKey() === 'costCenter' ? 'check' : 'content_copy' }}
                        </mat-icon>
                    </button>
                }

                @if (context().webhookUrl; as webhookUrl) {
                    <button
                        type="button"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 transition hover:border-emerald-400 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300"
                        (click)="copyValue('webhookUrl', webhookUrl)"
                    >
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">link</mat-icon>
                        <span class="max-w-[220px] truncate">{{ webhookUrl }}</span>
                        <mat-icon class="!h-3.5 !w-3.5 !text-[14px]">
                            {{ copiedKey() === 'webhookUrl' ? 'check' : 'content_copy' }}
                        </mat-icon>
                    </button>
                }
            </div>
        }

        <!-- Tablist + Copy Snippet button -->
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div
                role="tablist"
                [attr.aria-label]="t('smartReportKit.tablistLabel')"
                class="sr-kit-tablist flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1"
            >
                @for (tab of tabs; track tab.id; let tabIndex = $index) {
                    <button
                        #tabButton
                        type="button"
                        role="tab"
                        [id]="instanceId + '-tab-' + tab.id"
                        [attr.aria-selected]="activeTab() === tab.id ? 'true' : 'false'"
                        [tabindex]="activeTab() === tab.id ? 0 : -1"
                        class="sr-kit-tab shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 dark:focus-visible:ring-white"
                        [ngClass]="
                            activeTab() === tab.id
                                ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200/80 dark:bg-gray-800 dark:text-stone-300 dark:hover:bg-gray-700'
                        "
                        (click)="selectTab(tab.id, tabButton)"
                        (keydown)="onTabKeydown($event, tabIndex)"
                    >
                        {{ tab.labelKey ? t(tab.labelKey) : tab.label }}
                    </button>
                }
            </div>

            <button
                mat-flat-button
                color="primary"
                type="button"
                class="!rounded-full"
                (click)="copyValue('snippet', activeSnippet())"
            >
                <mat-icon class="!h-4 !w-4 mr-1.5">
                    {{ copiedKey() === 'snippet' ? 'check' : 'content_copy' }}
                </mat-icon>
                <span>
                    {{ copiedKey() === 'snippet' ? t('smartReportKit.copied') : t('smartReportKit.copySnippet') }}
                </span>
            </button>
        </div>

        <!-- Active snippet panel -->
        <div
            role="tabpanel"
            [attr.aria-labelledby]="activeTabDomId()"
            tabindex="0"
            class="mt-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 dark:focus-visible:ring-white rounded-2xl"
        >
            <pre class="sr-kit-code"><code>{{ activeSnippet() }}</code></pre>
        </div>
    </section>
</ng-container>
`, styles: ['/* src/app/modules/smart-batch/agent-kit/smart-report-agent-kit.component.scss */\n:host {\n  display: block;\n}\n.sr-kit-tablist {\n  scrollbar-width: none;\n}\n.sr-kit-tablist::-webkit-scrollbar {\n  display: none;\n}\n.sr-kit-tab {\n  position: relative;\n}\n.sr-kit-tab[aria-selected=true]::after {\n  content: "";\n  position: absolute;\n  inset-inline: 0.75rem;\n  inset-block-end: -0.25rem;\n  border-block-end: 2px solid currentColor;\n}\n.sr-kit-code {\n  margin: 0;\n  padding: 1rem 1.25rem;\n  border-radius: 0.9rem;\n  border: 1px solid #1e293b;\n  background: #0f172a;\n  color: #e2e8f0;\n  color-scheme: dark;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    Monaco,\n    Consolas,\n    monospace;\n  font-size: 0.78rem;\n  line-height: 1.55;\n  overflow-x: auto;\n  max-height: 28rem;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n/*# sourceMappingURL=smart-report-agent-kit.component.css.map */\n'] }]
  }], null, { tabButtons: [{
    type: ViewChildren,
    args: ["tabButton"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartReportAgentKitComponent, { className: "SmartReportAgentKitComponent", filePath: "src/app/modules/smart-batch/agent-kit/smart-report-agent-kit.component.ts", lineNumber: 39 });
})();

export {
  SmartReportAgentKitComponent
};
//# sourceMappingURL=chunk-SVSZLU2G.js.map
