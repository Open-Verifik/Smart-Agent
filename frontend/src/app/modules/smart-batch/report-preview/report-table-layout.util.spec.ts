import { describe, expect, it } from 'vitest';
import { computeAutoColumnWidths, computeTableDensity } from './report-table-layout.util';

describe('report-table-layout.util (#1201)', () => {
    it('computes proportional column widths summing to ~100% with wide > status/date > short code', () => {
        const columns = [
            { key: 'code', label: 'ID' },
            { key: 'status', label: 'Status' },
            { key: 'exp', label: 'Expiration Date' },
            { key: 'notes', label: 'Substratum Description' },
        ];
        const rows = [
            {
                code: '12',
                status: 'APROBADA',
                exp: '23/09/2026',
                notes: 'Trámite certificado ante organismo de tránsito con verificación completa',
            },
            {
                code: '13',
                status: 'ACTIVO',
                exp: '11/10/2026',
                notes: 'Renovación ordinaria registrada en el sistema nacional',
            },
        ];

        const widths = computeAutoColumnWidths(columns, rows);
        expect(widths.length).toBe(4);
        const numeric = widths.map((w) => parseFloat(w));
        const sum = numeric.reduce((a, b) => a + b, 0);
        expect(sum).toBeCloseTo(100, 1);

        // Wide notes column > expiration date >= status > tiny ID code
        expect(numeric[3]).toBeGreaterThan(numeric[2]);
        expect(numeric[2]).toBeGreaterThan(numeric[0]);
        expect(numeric[1]).toBeGreaterThan(numeric[0]);
    });

    it('adapts font size and horizontal cell padding as column count increases', () => {
        expect(computeTableDensity(4, 10)).toEqual({ fontSize: 10, padX: 8, padY: 5 });
        expect(computeTableDensity(6, 10)).toEqual({ fontSize: 9.5, padX: 4, padY: 4 });
        expect(computeTableDensity(8, 10)).toEqual({ fontSize: 8.5, padX: 4, padY: 4 });
        expect(computeTableDensity(11, 10)).toEqual({ fontSize: 7.8, padX: 3, padY: 3.5 });
        expect(computeTableDensity(12, 10)).toEqual({ fontSize: 7.2, padX: 2.5, padY: 3 });
    });

    it('gives single-word headers like Severity at least 8% width alongside long Url/Snippet columns', () => {
        const columns = [
            { key: 'title', label: 'Title' },
            { key: 'snippet', label: 'Snippet' },
            { key: 'url', label: 'Url' },
            { key: 'source', label: 'Source' },
            { key: 'publishedAt', label: 'Published At' },
            { key: 'keywords', label: 'Matched Keywords' },
            { key: 'severity', label: 'Severity' },
        ];
        const rows = [
            {
                title: 'NOTICIA JUDICIAL COLOMBIA',
                snippet: 'No tiene asuntos pendientes con las autoridades judiciales',
                url: 'https://news.google.com/rss/articles/CBMisAFBVV95cUxN...',
                source: 'AS Colombia',
                publishedAt: '2017-09-22T07:00:00.000Z',
                keywords: '—',
                severity: 'LOW',
            },
        ];
        const widths = computeAutoColumnWidths(columns, rows).map((w) => parseFloat(w));
        expect(widths[6]).toBeGreaterThanOrEqual(8);
    });
});
