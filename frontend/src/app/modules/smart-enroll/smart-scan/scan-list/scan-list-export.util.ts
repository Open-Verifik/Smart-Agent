import {
    normalizeLivenessPercent,
    resolveDocumentLivenessObject,
} from '../document-liveness/document-liveness-forensics.util';
import { isEphemeral, isNoStorage, isPurged } from '../smart-scan-retention.util';
import type { DocumentValidation } from '../smart-scan.types';
import { normalizeCountryLabel, resolveScanName } from './scan-list.util';

const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

export function sanitizeCsvCell(value: unknown): string {
    if (value === null || value === undefined) return '';
    let str = String(value);
    if (FORMULA_PREFIX_RE.test(str)) {
        str = `'${str}`;
    }
    if (/[",\r\n]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

export function buildScansCsv(scans: DocumentValidation[]): string {
    const headers = [
        'Scan ID',
        'Document Type',
        'Document Number',
        'Name',
        'Country',
        'Status',
        'Method',
        'Document Liveness',
        'Liveness Score (%)',
        'Retention',
        'Created At',
    ];

    const lines = [headers.map(sanitizeCsvCell).join(',')];

    for (const scan of scans) {
        const liv = resolveDocumentLivenessObject(scan.documentLiveness);
        const livenessVerdict = liv ? (liv.isLive ? 'LIVE' : 'SPOOF') : 'NOT_RUN';
        const livenessScore = liv ? String(normalizeLivenessPercent(liv.aggregatedScore)) : '';

        let retentionLabel = 'STANDARD';
        if (isPurged(scan.retention)) retentionLabel = 'PURGED';
        else if (isNoStorage(scan.retention)) retentionLabel = 'NO_STORAGE';
        else if (isEphemeral(scan.retention)) retentionLabel = 'EPHEMERAL';

        const row = [
            scan._id ?? '',
            scan.documentType ?? '',
            scan.documentNumber ?? '',
            resolveScanName(scan),
            normalizeCountryLabel(scan.country),
            scan.status ?? '',
            scan.validationMethod ?? '',
            livenessVerdict,
            livenessScore,
            retentionLabel,
            scan.createdAt ?? '',
        ];

        lines.push(row.map(sanitizeCsvCell).join(','));
    }

    return `\uFEFF${lines.join('\r\n')}`;
}

export function buildScansCsvFilename(isBusinessMode: boolean): string {
    const dateStamp = new Date().toISOString().slice(0, 10);
    const prefix = isBusinessMode ? 'smart-business-scans' : 'smart-scan-history';
    return `${prefix}-${dateStamp}.csv`;
}
