import type { AppRegistrationRow, ProjectDataRetentionOverride } from '../smart-enroll-projects.types';
import {
    computeVerificationChecks,
    extractRiskSignals,
    resolveEnrolleeDocumentTag,
    resolveEnrolleeEmail,
    resolveEnrolleeName,
    resolveEnrolleePhone,
} from './project-records.util';

const FORMULA_LEADING_CHARS = /^[=+\-@\t\r]/;

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) and applies RFC-4180 CSV quoting.
 */
export function sanitizeCsvCell(value: unknown): string {
    if (value === null || value === undefined) return '';
    let str = String(value).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    if (FORMULA_LEADING_CHARS.test(str)) {
        str = `'${str}`;
    }
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

const CSV_HEADERS = [
    'Record ID',
    'Name',
    'Email',
    'Phone',
    'Document Type',
    'Document Number',
    'Country',
    'Status',
    'Step',
    'Progress %',
    'Liveness',
    'Face Match %',
    'HumanID Issued',
    'Signals',
    'Created At',
    'Notes',
] as const;

export function buildRecordsCsv(
    rows: AppRegistrationRow[],
    projectRetention?: ProjectDataRetentionOverride | null
): string {
    const lines: string[] = [CSV_HEADERS.map(sanitizeCsvCell).join(',')];

    for (const row of rows) {
        const checks = computeVerificationChecks(row, projectRetention);
        const docTag = resolveEnrolleeDocumentTag(row);
        const signals = extractRiskSignals(row, checks)
            .map((s) => s.code)
            .join('; ');

        const cells = [
            row._id ?? '',
            resolveEnrolleeName(row) ?? '',
            resolveEnrolleeEmail(row) ?? '',
            resolveEnrolleePhone(row) ?? '',
            docTag?.docType ?? '',
            docTag?.docNumber ?? '',
            docTag?.country ?? '',
            row.status ?? '',
            row.currentStep ?? '',
            `${checks.progressPercent}%`,
            checks.liveness === null ? '' : checks.liveness === 'passed' ? 'Passed' : 'Failed',
            checks.comparePercent !== null ? `${checks.comparePercent}%` : '',
            checks.humanIdIssued ? 'Yes' : 'No',
            signals,
            row.createdAt ?? '',
            row.notes ?? '',
        ];
        lines.push(cells.map(sanitizeCsvCell).join(','));
    }

    // Prefix UTF-8 BOM so Excel opens accented Latin names cleanly.
    return `\uFEFF${lines.join('\r\n')}\r\n`;
}

export function buildRecordsCsvFilename(projectName?: string | null, dateIso?: string): string {
    const slug = (projectName || 'smart-enroll')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48);
    const stamp = (dateIso || new Date().toISOString()).slice(0, 10);
    return `${slug || 'smart-enroll'}-records-${stamp}.csv`;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.rel = 'noopener';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
