import { describe, expect, it } from 'vitest';
import type { DocumentValidation } from '../smart-scan.types';
import { buildScansCsv, sanitizeCsvCell } from './scan-list-export.util';

describe('scan-list-export.util', () => {
    it('neutralizes CSV spreadsheet formula prefixes', () => {
        expect(sanitizeCsvCell('=CMD()')).toBe("'=CMD()");
        expect(sanitizeCsvCell('+1234')).toBe("'+1234");
        expect(sanitizeCsvCell('@evil')).toBe("'@evil");
        expect(sanitizeCsvCell('Normal, Name')).toBe('"Normal, Name"');
    });

    it('builds UTF-8 BOM CSV including normalized country, liveness verdict, and retention', () => {
        const scans: DocumentValidation[] = [
            {
                _id: 'scan1',
                documentType: 'CC',
                documentNumber: '1020729123',
                country: 'CO',
                status: 'ACTIVE',
                validationMethod: 'SCAN_AGENT',
                createdAt: '2026-12-16T00:00:00.000Z',
                OCRExtraction: { fullName: 'Camila Vargas' },
                documentLiveness: { isLive: true, aggregatedScore: 0.96 },
                retention: { mode: 'ephemeral' },
            },
        ];

        const csv = buildScansCsv(scans);
        expect(csv.startsWith('\uFEFFScan ID,Document Type')).toBe(true);
        expect(csv).toContain('scan1,CC,1020729123,Camila Vargas,Colombia,ACTIVE,SCAN_AGENT,LIVE,96,EPHEMERAL,2026-12-16T00:00:00.000Z');
    });
});
