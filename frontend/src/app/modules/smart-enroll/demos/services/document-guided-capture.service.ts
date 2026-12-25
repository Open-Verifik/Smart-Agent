import type { Rect } from './face-guided-capture.service';

/** Width over height of an ID card (ISO ID-1). A passport page is close enough to fit the same guide. */
export const ID_CARD_ASPECT_RATIO = 85.6 / 53.98;

export const DOCUMENT_GUIDE = {
    /** Largest share of the viewfinder the guide may take. */
    maxWidthRatio: 0.86,
    maxHeightRatio: 0.66,
    /** Room kept around the guide in the photo. The API looks for screen bezels and paper margins there. */
    cropMarginRatio: 0.18,
    /** Width, in pixels, of the guide area when a frame is analyzed. */
    analysisWidth: 480,
    /** How far from the guide a document edge may sit, as a share of the guide height. */
    edgeBandRatio: 0.12,
    edgeSegments: 8,
    minEdgeSegments: 6,
    minEdgeContrast: 10,
    /** Fingers or a similar background can hide one of the four edges. */
    minSides: 3,
    minBrightness: 45,
    /**
     * Movement is compared on the average of small blocks of pixels, so the tremor of a hand, which
     * shifts fine print by a pixel or two, is not counted. A document that slides is.
     */
    motionBlock: 8,
    /** Mean change per block between two frames. */
    maxMotion: 9,
    /** Time the document must be well framed, added up, before the photo is taken. */
    holdMs: 650,
    /** How long the document may be lost before the time already added up is dropped. */
    lostGraceMs: 1200,
    minSharpness: 0.012,
    /** Share of blown out pixels. Above the maximum it is a white document, not a reflection. */
    minGlareRatio: 0.03,
    maxGlareRatio: 0.35,
} as const;

/** Grayscale pixels, row by row. */
export type GrayFrame = { data: Uint8ClampedArray; width: number; height: number };

export type DocumentVerdict = 'searching' | 'dark' | 'glare' | 'moving' | 'blurry' | 'ok';

/** Places the guide in the middle of a viewfinder of the given size. */
export const documentGuideRect = (viewWidth: number, viewHeight: number): Rect => {
    const width = Math.min(
        viewWidth * DOCUMENT_GUIDE.maxWidthRatio,
        viewHeight * DOCUMENT_GUIDE.maxHeightRatio * ID_CARD_ASPECT_RATIO
    );
    const height = width / ID_CARD_ASPECT_RATIO;
    return { x: (viewWidth - width) / 2, y: (viewHeight - height) / 2, width, height };
};

/** Grows a rectangle by a share of its size on every side, without leaving the image. */
export const expandRect = (rect: Rect, ratio: number, imageWidth: number, imageHeight: number): Rect => {
    const x = Math.max(0, Math.round(rect.x - rect.width * ratio));
    const y = Math.max(0, Math.round(rect.y - rect.height * ratio));
    const right = Math.min(imageWidth, Math.round(rect.x + rect.width * (1 + ratio)));
    const bottom = Math.min(imageHeight, Math.round(rect.y + rect.height * (1 + ratio)));
    return { x, y, width: Math.max(1, right - x), height: Math.max(1, bottom - y) };
};

export const toGrayFrame = (image: ImageData): GrayFrame => {
    const { data, width, height } = image;
    const gray = new Uint8ClampedArray(width * height);
    for (let i = 0, p = 0; i < gray.length; i += 1, p += 4) {
        gray[i] = (data[p] * 77 + data[p + 1] * 150 + data[p + 2] * 29) >> 8;
    }
    return { data: gray, width, height };
};

type Side = 'top' | 'right' | 'bottom' | 'left';

/**
 * Looks for one straight document edge next to a side of the guide.
 *
 * The side is cut into segments and the strongest brightness step is taken in each. A document edge
 * puts those steps on one line, tilted or not; a busy background leaves them scattered.
 */
const hasStraightEdge = (frame: GrayFrame, guide: Rect, side: Side): boolean => {
    const horizontal = side === 'top' || side === 'bottom';
    const { edgeSegments, minEdgeSegments, minEdgeContrast } = DOCUMENT_GUIDE;
    const band = guide.height * DOCUMENT_GUIDE.edgeBandRatio;
    const expected = {
        top: guide.y,
        bottom: guide.y + guide.height,
        left: guide.x,
        right: guide.x + guide.width,
    }[side];

    // The rounded corners are left out.
    const length = horizontal ? guide.width : guide.height;
    const start = (horizontal ? guide.x : guide.y) + length * 0.1;
    const segmentLength = (length * 0.8) / edgeSegments;
    const acrossLimit = horizontal ? frame.height : frame.width;
    const alongLimit = horizontal ? frame.width : frame.height;
    const from = Math.max(2, Math.floor(expected - band));
    const to = Math.min(acrossLimit - 3, Math.ceil(expected + band));
    const pixel = (along: number, across: number): number =>
        horizontal ? frame.data[across * frame.width + along] : frame.data[along * frame.width + across];

    const points: { along: number; across: number }[] = [];
    for (let s = 0; s < edgeSegments; s += 1) {
        const a0 = Math.max(0, Math.round(start + s * segmentLength));
        const a1 = Math.min(alongLimit, Math.round(start + (s + 1) * segmentLength));
        if (a1 <= a0) continue;
        let best = 0;
        let bestAt = -1;
        for (let across = from; across <= to; across += 1) {
            let step = 0;
            for (let along = a0; along < a1; along += 1) {
                step += pixel(along, across + 2) - pixel(along, across - 2);
            }
            const strength = Math.abs(step) / (a1 - a0);
            if (strength > best) {
                best = strength;
                bestAt = across;
            }
        }
        if (best >= minEdgeContrast) points.push({ along: (a0 + a1) / 2, across: bestAt });
    }

    if (points.length < minEdgeSegments) return false;

    for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
            const slope = (points[j].across - points[i].across) / (points[j].along - points[i].along);
            if (Math.abs(slope) > 0.12) continue;
            const onLine = points.filter(
                (p) => Math.abs(points[i].across + slope * (p.along - points[i].along) - p.across) <= 2.5
            ).length;
            if (onLine >= minEdgeSegments) return true;
        }
    }
    return false;
};

export const countDocumentSides = (frame: GrayFrame, guide: Rect): number =>
    (['top', 'right', 'bottom', 'left'] as const).filter((side) => hasStraightEdge(frame, guide, side)).length;

/** Average brightness of each block of the area, row by row. */
const blockMeans = (frame: GrayFrame, x0: number, y0: number, x1: number, y1: number): number[] => {
    const size = DOCUMENT_GUIDE.motionBlock;
    const means: number[] = [];
    for (let by = y0; by + size <= y1; by += size) {
        for (let bx = x0; bx + size <= x1; bx += size) {
            let sum = 0;
            for (let y = by; y < by + size; y += 1) {
                const row = y * frame.width;
                for (let x = bx; x < bx + size; x += 1) sum += frame.data[row + x];
            }
            means.push(sum / (size * size));
        }
    }
    return means;
};

/** Brightness, glare, focus and movement inside the guide. */
export const measureDocumentFrame = (
    frame: GrayFrame,
    guide: Rect,
    previous: GrayFrame | null
): { brightness: number; glare: number; sharpness: number; motion: number } => {
    const { data, width } = frame;
    const x0 = Math.max(1, Math.round(guide.x + guide.width * 0.06));
    const x1 = Math.min(width - 1, Math.round(guide.x + guide.width * 0.94));
    const y0 = Math.max(1, Math.round(guide.y + guide.height * 0.06));
    const y1 = Math.min(frame.height - 1, Math.round(guide.y + guide.height * 0.94));
    const comparable = previous !== null && previous.width === width && previous.height === frame.height ? previous : null;

    let count = 0;
    let sum = 0;
    let squares = 0;
    let blown = 0;
    let laplacianSquares = 0;
    for (let y = y0; y < y1; y += 1) {
        for (let x = x0; x < x1; x += 1) {
            const i = y * width + x;
            const value = data[i];
            const laplacian = 4 * value - data[i - 1] - data[i + 1] - data[i - width] - data[i + width];
            count += 1;
            sum += value;
            squares += value * value;
            laplacianSquares += laplacian * laplacian;
            if (value >= 252) blown += 1;
        }
    }
    if (!count) return { brightness: 0, glare: 0, sharpness: 0, motion: Infinity };

    let motion = Infinity;
    if (comparable) {
        const now = blockMeans(frame, x0, y0, x1, y1);
        const before = blockMeans(comparable, x0, y0, x1, y1);
        motion = now.length ? now.reduce((total, mean, i) => total + Math.abs(mean - before[i]), 0) / now.length : Infinity;
    }

    const brightness = sum / count;
    const variance = Math.max(1, squares / count - brightness * brightness);
    return {
        brightness,
        glare: blown / count,
        // Fine detail relative to the overall contrast, so it does not depend on the light.
        sharpness: laplacianSquares / count / variance,
        motion,
    };
};

/** The verdict on a frame, and how sharp it is, to keep the best of the good frames. */
export const inspectDocumentFrame = (
    frame: GrayFrame,
    guide: Rect,
    previous: GrayFrame | null
): { verdict: DocumentVerdict; sharpness: number } => {
    const measured = measureDocumentFrame(frame, guide, previous);
    const verdict = ((): DocumentVerdict => {
        if (measured.brightness < DOCUMENT_GUIDE.minBrightness) return 'dark';
        if (countDocumentSides(frame, guide) < DOCUMENT_GUIDE.minSides) return 'searching';
        if (measured.glare > DOCUMENT_GUIDE.minGlareRatio && measured.glare < DOCUMENT_GUIDE.maxGlareRatio) return 'glare';
        if (measured.motion > DOCUMENT_GUIDE.maxMotion) return 'moving';
        if (measured.sharpness < DOCUMENT_GUIDE.minSharpness) return 'blurry';
        return 'ok';
    })();

    return { verdict, sharpness: measured.sharpness };
};

/** Decides whether the frame shows a whole, still and readable document, and if not, what to fix first. */
export const evaluateDocumentFrame = (frame: GrayFrame, guide: Rect, previous: GrayFrame | null): DocumentVerdict =>
    inspectDocumentFrame(frame, guide, previous).verdict;

/** Good time added up so far, and how long the document has been out of the frame. */
export type HoldState = { heldMs: number; lostMs: number };

/**
 * Adds up the time a document is well framed. A hand never holds a card perfectly still, so one frame
 * that moves or loses focus only pauses the count. The count starts over when the document has
 * really gone: out of the guide, in the dark or under a reflection for longer than the grace time.
 */
export const advanceHold = (state: HoldState, verdict: DocumentVerdict, elapsedMs: number): HoldState => {
    if (verdict === 'ok') return { heldMs: state.heldMs + elapsedMs, lostMs: 0 };
    if (verdict === 'moving' || verdict === 'blurry') return { heldMs: state.heldMs, lostMs: 0 };
    const lostMs = state.lostMs + elapsedMs;

    return { heldMs: lostMs >= DOCUMENT_GUIDE.lostGraceMs ? 0 : state.heldMs, lostMs };
};
