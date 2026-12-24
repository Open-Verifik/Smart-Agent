import { describe, expect, it } from 'vitest';
import {
    DOCUMENT_GUIDE,
    ID_CARD_ASPECT_RATIO,
    countDocumentSides,
    documentGuideRect,
    evaluateDocumentFrame,
    expandRect,
    measureDocumentFrame,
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

    it('waits for the document to stop moving', () => {
        const moved = scene({ card: { ...guide, x: guide.x + 5 } });
        expect(verdict(scene(), moved)).toBe('moving');
        expect(verdict(scene(), null)).toBe('moving');
    });

    it('names the light, reflection and focus problems', () => {
        expect(verdict(scene({ background: 5, paper: 40 }))).toBe('dark');
        expect(verdict(scene({ glare: true }))).toBe('glare');
        expect(verdict(scene({ detail: false }))).toBe('blurry');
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
