import * as XLSX from 'xlsx';
import type { ApiRequest } from './history.service';

export type HistoryExportFormat = 'csv' | 'json' | 'xlsx';

const INPUT_KEYS = ['documentType', 'documentNumber', 'plate', 'vin', 'business', 'fullName'];

/** What a screen shows for a row, so the file says the same. */
export interface HistoryExportWords {
    /** A text of the page by its key. */
    text: (key: string) => string;
    status: (row: ApiRequest) => string;
    service: (row: ApiRequest) => string;
    document: (row: ApiRequest) => string;
    date: (row: ApiRequest) => string;
    cost: (row: ApiRequest) => string;
}

const input = (row: ApiRequest, key: string): string => {
    const value = row.params && typeof row.params === 'object' ? row.params[key] : null;
    return value == null || typeof value === 'object' ? '' : String(value);
};

const jsonRow = (row: ApiRequest, words: HistoryExportWords): Record<string, unknown> => ({
    status: words.status(row),
    statusCode: row.statusCode ?? null,
    service: words.service(row),
    code: row.code ?? '',
    endpoint: row.endpoint ?? '',
    document: words.document(row),
    ...Object.fromEntries(
        INPUT_KEYS.map((key) => [key, input(row, key)]).filter(([, value]) => value)
    ),
    createdAt: row.createdAt ?? '',
    cost: words.cost(row),
    params: Object.fromEntries(
        Object.entries(row.params && typeof row.params === 'object' ? row.params : {}).filter(
            ([key]) => !key.startsWith('_')
        )
    ),
});

const sheetRow = (
    row: ApiRequest,
    words: HistoryExportWords,
    inputKeys: string[]
): Record<string, string | number> => {
    const column = (key: string): string => words.text(`history.table.${key}`);
    return {
        [column('status')]: words.status(row),
        [column('statusCode')]: row.statusCode ?? '',
        [column('service')]: words.service(row),
        [column('code')]: row.code ?? '',
        [column('endpoint')]: row.endpoint ?? '',
        [column('document')]: words.document(row),
        ...Object.fromEntries(inputKeys.map((key) => [column(key), input(row, key)])),
        [column('date')]: words.date(row),
        [column('cost')]: words.cost(row),
    };
};

const save = (blob: Blob, fileName: string): void => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
};

/** Saves the rows as Excel, CSV or JSON. */
export const writeHistoryExport = (
    format: HistoryExportFormat,
    rows: ApiRequest[],
    fileName: string,
    words: HistoryExportWords
): void => {
    if (format === 'json') {
        const text = JSON.stringify(
            rows.map((row) => jsonRow(row, words)),
            null,
            2
        );
        save(new Blob([text], { type: 'application/json;charset=utf-8;' }), fileName);
        return;
    }
    const inputKeys = INPUT_KEYS.filter((key) => rows.some((row) => input(row, key)));
    const sheet = XLSX.utils.json_to_sheet(rows.map((row) => sheetRow(row, words, inputKeys)));
    if (format === 'csv') {
        const text = `\uFEFF${XLSX.utils.sheet_to_csv(sheet)}`;
        save(new Blob([text], { type: 'text/csv;charset=utf-8;' }), fileName);
        return;
    }
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'History');
    XLSX.writeFile(workbook, fileName);
};
