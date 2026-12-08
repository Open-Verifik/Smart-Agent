import {
    POSTMAN_HISTORY_PREFILL_STORAGE_KEY,
    PostmanHistoryPrefillPayload,
} from '../../postman/postman-history-prefill';

export { POSTMAN_HISTORY_PREFILL_STORAGE_KEY };

export type ResultStatusTone = 'verified' | 'warning' | 'error' | 'neutral';

export interface ResultSummaryField {
    key: string;
    label: string;
    value: string;
    monospace: boolean;
}

export interface ResultSummaryCard {
    statusTone: ResultStatusTone;
    statusLabelKey: string;
    primaryTitle: string;
    subtitle: string;
    fields: ResultSummaryField[];
    rawJson: string;
}

const KEY_LABELS: Record<string, string> = {
    fullName: 'Full Name',
    firstName: 'First Name',
    lastName: 'Last Name',
    businessName: 'Business Name',
    razonSocial: 'Business Name',
    documentType: 'Document Type',
    documentNumber: 'Document Number',
    curp: 'CURP',
    rfc: 'RFC',
    nit: 'NIT',
    cpf: 'CPF',
    cnpj: 'CNPJ',
    plate: 'Plate',
    placa: 'Plate',
    vin: 'VIN',
    status: 'Status',
    estado: 'Status',
    vigencia: 'Validity',
    situation: 'Situation',
    dateOfBirth: 'Date of Birth',
    birthDate: 'Date of Birth',
    expirationDate: 'Expiration Date',
    issueDate: 'Issue Date',
    nationality: 'Nationality',
    country: 'Country',
    city: 'City',
    department: 'Department',
    address: 'Address',
    gender: 'Gender',
    sexo: 'Gender',
    liveness: 'Liveness',
    score: 'Score',
    match: 'Match',
};

const PRIORITY_KEYS = [
    'fullName',
    'name',
    'businessName',
    'razonSocial',
    'documentType',
    'documentNumber',
    'curp',
    'rfc',
    'nit',
    'cpf',
    'cnpj',
    'plate',
    'placa',
    'vin',
    'status',
    'estado',
    'vigencia',
    'situation',
    'dateOfBirth',
    'birthDate',
    'expirationDate',
    'issueDate',
    'gender',
    'sexo',
    'nationality',
    'country',
    'city',
];

const MONO_KEYS = new Set([
    'documentNumber',
    'documentType',
    'curp',
    'rfc',
    'nit',
    'cpf',
    'cnpj',
    'plate',
    'placa',
    'vin',
    'id',
    '_id',
    'code',
    'requestHash',
    'txHash',
]);

const SKIP_KEYS = new Set(['data', 'signature', 'image', 'photo', 'front', 'back', 'backImage', 'faceBase64']);

/**
 * Formats camelCase / snake_case keys into human-readable summary labels.
 */
export function humanizeFieldKey(key: string): string {
    if (KEY_LABELS[key]) return KEY_LABELS[key];
    return key
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/[_-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
}

function unwrapPayload(data: unknown): Record<string, unknown> | null {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    const obj = data as Record<string, unknown>;
    if (obj['data'] && typeof obj['data'] === 'object' && !Array.isArray(obj['data'])) {
        return obj['data'] as Record<string, unknown>;
    }
    return obj;
}

function formatScalarValue(val: unknown): string | null {
    if (val === null || val === undefined) return null;
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    if (typeof val === 'number') return String(val);
    if (typeof val === 'string') {
        const trimmed = val.trim();
        if (!trimmed || trimmed === '[Image attachment]' || trimmed.startsWith('data:image/')) return null;
        return trimmed.length > 140 ? `${trimmed.slice(0, 137)}...` : trimmed;
    }
    return null;
}

/**
 * Classifies status tone and picks key verification fields + pretty JSON for a tool result card.
 */
export function extractResultSummaryCard(
    data: unknown,
    toolCall?: { tool?: string; args?: Record<string, unknown> },
    toolName?: string,
): ResultSummaryCard {
    const rawJson = JSON.stringify(data ?? {}, null, 2);
    const payload = unwrapPayload(data);

    if (!payload) {
        return {
            statusTone: Array.isArray(data) ? 'verified' : 'neutral',
            statusLabelKey: 'chat.result.statusCompleted',
            primaryTitle: toolName || toolCall?.tool || 'Verification Result',
            subtitle: Array.isArray(data) ? `${data.length} record(s)` : '',
            fields: [],
            rawJson,
        };
    }

    const rawMatches = payload['matches'];
    const rawStatus =
        payload['status'] ?? payload['estado'] ?? payload['vigencia'] ?? payload['situation'] ?? '';
    const statusText = typeof rawStatus === 'string' ? rawStatus : '';

    let statusTone: ResultStatusTone = 'verified';
    let statusLabelKey = 'chat.result.statusVerified';

    if (payload['error'] === true || /\b(error|failed|not[_ ]?found)\b/i.test(statusText)) {
        statusTone = 'error';
        statusLabelKey = 'chat.result.statusError';
    } else if (
        (Array.isArray(rawMatches) && rawMatches.length > 0) ||
        /\b(warning|alert|sanction|suspend|expired|anulada|fallecid|invalid|blocked|canceled|cancelada)\b/i.test(
            statusText,
        )
    ) {
        statusTone = 'warning';
        statusLabelKey = 'chat.result.statusWarning';
    }

    const firstName = typeof payload['firstName'] === 'string' ? payload['firstName'].trim() : '';
    const lastName = typeof payload['lastName'] === 'string' ? payload['lastName'].trim() : '';
    const combinedName = [firstName, lastName].filter(Boolean).join(' ');

    const primaryTitle = String(
        payload['fullName'] ||
            payload['businessName'] ||
            payload['razonSocial'] ||
            payload['name'] ||
            combinedName ||
            payload['documentNumber'] ||
            toolCall?.args?.['documentNumber'] ||
            toolName ||
            toolCall?.tool ||
            'Verification Result',
    );

    const subtitleParts: string[] = [];
    const docType = payload['documentType'] || toolCall?.args?.['documentType'];
    const docNum = payload['documentNumber'] || toolCall?.args?.['documentNumber'];
    if (docNum) subtitleParts.push(docType ? `${docType} ${docNum}` : String(docNum));
    if (toolCall?.tool) subtitleParts.push(toolCall.tool);

    const fields: ResultSummaryField[] = [];
    const usedKeys = new Set<string>();

    const tryPushField = (k: string, val: unknown) => {
        if (usedKeys.has(k) || SKIP_KEYS.has(k) || fields.length >= 10) return;
        const formatted = formatScalarValue(val);
        if (!formatted) return;
        usedKeys.add(k);
        fields.push({
            key: k,
            label: humanizeFieldKey(k),
            value: formatted,
            monospace: MONO_KEYS.has(k) || k.toLowerCase().includes('number') || k.toLowerCase().includes('id'),
        });
    };

    for (const key of PRIORITY_KEYS) {
        if (key in payload) tryPushField(key, payload[key]);
    }
    for (const [key, val] of Object.entries(payload)) {
        tryPushField(key, val);
    }

    if (Array.isArray(rawMatches)) {
        usedKeys.add('matches');
        fields.push({
            key: 'matches',
            label: 'Matches',
            value: String(rawMatches.length),
            monospace: true,
        });
    }

    return {
        statusTone,
        statusLabelKey,
        primaryTitle,
        subtitle: subtitleParts.join(' · '),
        fields,
        rawJson,
    };
}

/**
 * Builds a Postman Studio handoff payload from an executed chat tool call.
 */
export function buildPostmanPrefillFromChat(
    toolCall?: { tool?: string; args?: Record<string, unknown> },
    mode: 'x402' | 'credits' = 'x402',
): PostmanHistoryPrefillPayload | null {
    if (!toolCall?.tool) return null;
    const paramValues: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(toolCall.args || {})) {
        if (val === undefined || val === null || val === '[Image attachment]') continue;
        if (typeof val === 'string' && val.length > 500) continue;
        paramValues[key] = val;
    }

    return {
        v: 1,
        source: 'history',
        code: toolCall.tool,
        paramValues,
        paymentMode: mode,
    };
}
