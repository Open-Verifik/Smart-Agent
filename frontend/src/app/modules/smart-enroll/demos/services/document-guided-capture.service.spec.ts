import { describe, expect, it } from 'vitest';
import {
    DOCUMENT_GUIDE,
    ID_CARD_ASPECT_RATIO,
    advanceHold,
    countDocumentSides,
    documentGuideRect,
    evaluateDocumentFrame,
    expandRect,
    measureDocumentFrame,
    type DocumentVerdict,
    type GrayFrame,
} from './document-guided-capture.service';
import type { Rect } from './face-guided-capture.service';

const guide: Rect = { x: 86, y: 54, width: 480, height: 480 / ID_CARD_ASPECT_RATIO };
const WIDTH = 652;
const HEIGHT = 411;

type Scene = { card?: Rect | null; tilt?: number; background?: number; paper?: number; detail?: boolean; glare?: boolean };

/** Draws a light card with lines of "text" on a plain table. */
const scene = ({ card = guide, tilt = 0, background = 70, paper = 190, detail = true, glare = false }: Scene = {}): GrayFrame => {
    const data = new Uint8ClampedArray(WIDTH * HEIGHT);
    for (let y = 0; y < HEIGHT; y += 1) {
        for (let x = 0; x < WIDTH; x += 1) {
            let value = background;
            if (card) {
                const cx = x - (card.x + card.width / 2);
                const cy = y - (card.y + card.height / 2);
                const u = cx + tilt * cy + card.width / 2;
                const v = cy - tilt * cx + card.height / 2;
                if (u >= 0 && u < card.width && v >= 0 && v < card.height) {
                    value = paper;
                    const inText = u > 200 && u < card.width - 40 && v > 60 && v < card.height - 60;
                    if (detail && inText && Math.floor(v / 12) % 2 === 0 && Math.floor(u / 3) % 2 === 0) value = 60;
                    if (glare && u > 60 && u < 180 && v > 80 && v < 200) value = 255;
                }
            }
            data[y * WIDTH + x] = value;
        }
    }
    return { data, width: WIDTH, height: HEIGHT };
};

const verdict = (frame: GrayFrame, previous: GrayFrame | null = frame) => evaluateDocumentFrame(frame, guide, previous);

describe('evaluateDocumentFrame', () => {
    it('accepts a still, sharp card that fills the guide', () => {
        expect(verdict(scene())).toBe('ok');
    });

    it('accepts a card that is slightly tilted, smaller or off center', () => {
        expect(verdict(scene({ tilt: 0.04 }))).toBe('ok');
        const small = { x: guide.x + 18, y: guide.y + 12, width: guide.width - 36, height: guide.height - 24 };
        expect(verdict(scene({ card: small }))).toBe('ok');
        expect(verdict(scene({ card: { ...guide, x: guide.x + 20, y: guide.y - 15 } }))).toBe('ok');
    });

    it('accepts a dark document on a light table', () => {
        expect(verdict(scene({ background: 220, paper: 120 }))).toBe('ok');
    });

    it('keeps searching when there is no document or it is far away', () => {
        expect(verdict(scene({ card: null }))).toBe('searching');
        const far = { x: guide.x + 140, y: guide.y + 90, width: 200, height: 126 };
        expect(verdict(scene({ card: far }))).toBe('searching');
    });

    it('does not take a busy background for a document', () => {
        const noise = scene({ card: null });
        let seed = 7;
        for (let i = 0; i < noise.data.length; i += 1) {
            // Blocks of 9 pixels, so the averages per segment still have strong steps.
            const block = Math.floor((i % WIDTH) / 9) * 31 + Math.floor(Math.floor(i / WIDTH) / 9) * 17;
            seed = (block * 1103515245 + 12345) & 0x7fffffff;
            noise.data[i] = 60 + ((seed >> 8) % 150);
        }
        expect(countDocumentSides(noise, guide)).toBeLessThan(DOCUMENT_GUIDE.minSides);
    });

    it('tolerates the tremor of a hand', () => {
        for (const [dx, dy] of [[2, 0], [0, 2], [3, -2], [-4, 3]]) {
            const shaken = scene({ card: { ...guide, x: guide.x + dx, y: guide.y + dy } });
            expect(verdict(scene(), shaken), `${dx},${dy}`).toBe('ok');
        }
    });

    it('waits for a document that slides to stop', () => {
        const moved = scene({ card: { ...guide, x: guide.x + 20, y: guide.y + 14 } });
        expect(verdict(scene(), moved)).toBe('moving');
        expect(verdict(scene(), null)).toBe('moving');
    });
});

describe('advanceHold', () => {
    const run = (verdicts: DocumentVerdict[], tick = 130) =>
        verdicts.reduce((state, next) => advanceHold(state, next, tick), { heldMs: 0, lostMs: 0 });

    it('adds up the good frames', () => {
        expect(run(['ok', 'ok', 'ok']).heldMs).toBe(390);
    });

    it('pauses, and does not start over, when the hand moves or the focus hunts', () => {
        expect(run(['ok', 'ok', 'moving', 'blurry', 'moving', 'ok']).heldMs).toBe(390);
    });

    it('keeps the count when the document is lost for a moment', () => {
        expect(run(['ok', 'ok', 'searching', 'glare', 'ok']).heldMs).toBe(390);
    });

    it('starts over when the document has gone', () => {
        const gone = Array<DocumentVerdict>(Math.ceil(DOCUMENT_GUIDE.lostGraceMs / 130)).fill('searching');
        expect(run(['ok', 'ok', ...gone]).heldMs).toBe(0);
        expect(run(['ok', 'ok', ...gone, 'ok']).heldMs).toBe(130);
    });
});

describe('measureDocumentFrame', () => {
    it('scores a sharp frame above a blurred one', () => {
        const sharp = scene();
        const blurred: GrayFrame = { ...sharp, data: new Uint8ClampedArray(sharp.data) };
        for (let pass = 0; pass < 4; pass += 1) {
            const source = new Uint8ClampedArray(blurred.data);
            for (let i = WIDTH + 1; i < source.length - WIDTH - 1; i += 1) {
                blurred.data[i] = (source[i] * 2 + source[i - 1] + source[i + 1] + source[i - WIDTH] + source[i + WIDTH]) / 6;
            }
        }
        expect(measureDocumentFrame(sharp, guide, null).sharpness).toBeGreaterThan(
            measureDocumentFrame(blurred, guide, null).sharpness * 3
        );
    });
});

describe('guide geometry', () => {
    it('keeps the card shape and fits portrait and landscape viewfinders', () => {
        for (const [width, height] of [
            [340, 453],
            [720, 540],
            [900, 400],
        ]) {
            const rect = documentGuideRect(width, height);
            expect(rect.width / rect.height).toBeCloseTo(ID_CARD_ASPECT_RATIO, 5);
            expect(rect.width).toBeLessThanOrEqual(width * DOCUMENT_GUIDE.maxWidthRatio + 0.001);
            expect(rect.height).toBeLessThanOrEqual(height * DOCUMENT_GUIDE.maxHeightRatio + 0.001);
        }
    });

    it('never crops outside the photo', () => {
        expect(expandRect({ x: 10, y: 10, width: 80, height: 50 }, 0.2, 100, 70)).toEqual({ x: 0, y: 0, width: 100, height: 70 });
    });
});
