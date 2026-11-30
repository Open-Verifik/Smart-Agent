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
});
