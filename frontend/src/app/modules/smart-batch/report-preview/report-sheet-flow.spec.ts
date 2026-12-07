import { describe, expect, it } from 'vitest';
import { placeSheetFlow } from './report-sheet-flow';

describe('placeSheetFlow continuation chrome (#1200)', () => {
    it('reserves only continuationChrome on continuation sheets instead of repeating page-1 KV chrome', () => {
        const pageHeight = 1123;
        const contentEnd = 1043;
        const inset = 32;
        // Simulate a keyValueGrid section with 620px header+KV chrome on page 1,
        // 48px nested-table header chrome on continuation pages, and 20 rows of 45px each.
        const rowHeights = Array.from({ length: 20 }, () => 45);

        const slices = placeSheetFlow(
            [
                {
                    sectionId: 'consulta-1',
                    authoredPage: 0,
                    authoredY: 96,
                    top: 96,
                    height: 420,
                    natural: 620 + 20 * 45,
                    growable: true,
                    left: 32,
                    width: 730,
                    chrome: 620,
                    continuationChrome: 48,
                    rowHeights,
                },
            ],
            pageHeight,
            contentEnd,
            inset
        );

        expect(slices.length).toBe(2);
        // Page 0: y=96, chrome=620 => 716px used => 327px remaining => fits 7 rows (7*45=315).
        expect(slices[0].continuation).toBe(false);
        expect(slices[0].rowStart).toBe(0);
        expect(slices[0].rowEnd).toBe(7);

        // Page 1 (continuation): uses 48px continuationChrome (NOT 620px),
        // leaving 963px => all remaining 13 rows fit on page 1 without spawning a 3rd page.
        expect(slices[1].continuation).toBe(true);
        expect(slices[1].rowStart).toBe(7);
        expect(slices[1].rowEnd).toBe(20);
        expect(slices[1].height).toBe(48 + 13 * 45);
    });

    it('pushes subsequent blocks below a multi-page continuation table with zero overlap', () => {
        const pageHeight = 1123;
        const contentEnd = 1043;
        const inset = 32;
        const slices = placeSheetFlow(
            [
                {
                    sectionId: 'consulta-1',
                    authoredPage: 0,
                    authoredY: 96,
                    top: 96,
                    height: 420,
                    natural: 500 + 18 * 140,
                    growable: true,
                    left: 32,
                    width: 730,
                    chrome: 420,
                    continuationChrome: 56,
                    rowHeights: Array.from({ length: 18 }, () => 140),
                },
                {
                    sectionId: 'consulta-2',
                    authoredPage: 0,
                    authoredY: 351,
                    top: 351,
                    height: 420,
                    natural: 420,
                    growable: false,
                    left: 87,
                    width: 620,
                    chrome: 0,
                    rowHeights: [],
                },
                {
                    sectionId: 'consulta-3',
                    authoredPage: 0,
                    authoredY: 351,
                    top: 351,
                    height: 420,
                    natural: 420,
                    growable: false,
                    left: 87,
                    width: 620,
                    chrome: 0,
                    rowHeights: [],
                },
            ],
            pageHeight,
            contentEnd,
            inset
        );

        const consulta1Last = slices.filter((s) => s.sectionId === 'consulta-1').pop()!;
        const consulta2 = slices.find((s) => s.sectionId === 'consulta-2')!;
        const consulta3 = slices.find((s) => s.sectionId === 'consulta-3')!;

        expect(consulta1Last).toBeDefined();
        expect(consulta2).toBeDefined();
        expect(consulta3).toBeDefined();

        const globalEnd1 = consulta1Last.page * pageHeight + consulta1Last.y + consulta1Last.height;
        const globalStart2 = consulta2.page * pageHeight + consulta2.y;
        const globalEnd2 = globalStart2 + consulta2.height;
        const globalStart3 = consulta3.page * pageHeight + consulta3.y;

        expect(globalStart2).toBeGreaterThanOrEqual(globalEnd1 + 16);
        expect(globalStart3).toBeGreaterThanOrEqual(globalEnd2 + 16);
    });

    it('prevents two KV-only blocks from overlapping when the first grows past its authored box', () => {
        const pageHeight = 1123;
        const contentEnd = 1043;
        const inset = 32;
        const slices = placeSheetFlow(
            [
                {
                    sectionId: 'kv-1',
                    authoredPage: 0,
                    authoredY: 96,
                    top: 96,
                    height: 420,
                    natural: 720,
                    growable: true,
                    left: 32,
                    width: 730,
                    chrome: 0,
                    rowHeights: [],
                },
                {
                    sectionId: 'kv-2',
                    authoredPage: 0,
                    authoredY: 540,
                    top: 540,
                    height: 360,
                    natural: 360,
                    growable: false,
                    left: 32,
                    width: 730,
                    chrome: 0,
                    rowHeights: [],
                },
            ],
            pageHeight,
            contentEnd,
            inset
        );

        const kv1 = slices.find((s) => s.sectionId === 'kv-1')!;
        const kv2 = slices.find((s) => s.sectionId === 'kv-2')!;
        expect(kv1.height).toBe(720);
        expect(kv2.page * pageHeight + kv2.y).toBeGreaterThanOrEqual(kv1.page * pageHeight + kv1.y + kv1.height + 16);
    });
});
