import { describe, expect, it } from 'vitest';
import * as XLSX from 'xlsx';
import { sanitizeMatrix } from 'app/core/utils/spreadsheet-sanitize.util';

describe('SheetJS spreadsheet import', () => {
    it('reads a workbook the same way SmartBatch import does', () => {
        const workbook = XLSX.utils.book_new();
        const sheet = XLSX.utils.aoa_to_sheet([
            ['documentNumber', 'fullName'],
            ['123456', 'Ada Lovelace'],
            ['', ''],
            ['987654', 'Alan Turing'],
        ]);
        XLSX.utils.book_append_sheet(workbook, sheet, 'Rows');

        const buffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
        const parsed = XLSX.read(buffer, { type: 'array' });
        const firstSheet = parsed.Sheets[parsed.SheetNames[0]];
        const matrix = XLSX.utils.sheet_to_json(firstSheet, {
            header: 1,
            defval: '',
        }) as unknown[][];
        const { rows: grid } = sanitizeMatrix(matrix);

        expect(parsed.SheetNames[0]).toBe('Rows');
        expect(grid[0]).toEqual(['documentNumber', 'fullName']);
        expect(grid[1]).toEqual(['123456', 'Ada Lovelace']);
        expect(grid[2]).toEqual(['987654', 'Alan Turing']);
    });

    it('is running a SheetJS build that includes the prototype-pollution fix', () => {
        expect(XLSX.version.startsWith('0.20.')).toBe(true);
    });
});
