import { describe, expect, it } from 'vitest';
import { evaluateGuidedFrame, faceCenteredCrop, getCenterAndRadius, type Rect } from './face-guided-capture.service';

const WIDTH = 1280;
const HEIGHT = 720;
const oval = getCenterAndRadius(HEIGHT, WIDTH);

/** A face box of the given size whose center sits `dx`, `dy` pixels from the middle of the frame. */
const faceAt = (dx: number, dy: number, width = 360, height = 420): Rect => ({
    x: WIDTH / 2 + dx - width / 2,
    y: HEIGHT / 2 + dy - height / 2,
    width,
    height,
});

describe('evaluateGuidedFrame', () => {
    it('accepts a face in the middle of the oval', () => {
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(0, 0) })).toEqual({ state: 'ok' });
    });

    it('accepts a face that is a little off center', () => {
        // 70px in a 1280px frame is where the old rule (about 31px) kept refusing to capture.
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(70, 40) })).toEqual({ state: 'ok' });
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(-70, -40) })).toEqual({ state: 'ok' });
    });

    it('says which way to move when the face is well off center', () => {
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(160, 0) })).toEqual({ state: 'center', moveX: 'left', moveY: null });
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(-160, 0) })).toEqual({ state: 'center', moveX: 'right', moveY: null });
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(0, 140) })).toEqual({ state: 'center', moveX: null, moveY: 'up' });
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(0, -140) })).toEqual({ state: 'center', moveX: null, moveY: 'down' });
    });

    it('asks the person to come closer or move back', () => {
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(0, 0, 180, 200) })).toEqual({ state: 'closer' });
        expect(evaluateGuidedFrame({ oval, faceBox: faceAt(0, 0, 560, 660) })).toEqual({ state: 'farther' });
    });

    it('reports a missing face', () => {
        expect(evaluateGuidedFrame({ oval, faceBox: null })).toEqual({ state: 'no_face' });
    });
});

describe('faceCenteredCrop', () => {
    it('keeps the face in the middle of the photo with room on every side', () => {
        const face = faceAt(70, 0, 300, 340);
        const crop = faceCenteredCrop(face, WIDTH, HEIGHT);

        expect(crop.x + crop.width / 2).toBeCloseTo(face.x + face.width / 2, 0);
        expect(crop.y + crop.height / 2).toBeCloseTo(face.y + face.height / 2, 0);
        expect(crop.width).toBe(600);
        expect(crop.height).toBe(680);
    });

    it('stays inside the frame and still centers the face near an edge', () => {
        const face: Rect = { x: 40, y: 100, width: 300, height: 340 };
        const crop = faceCenteredCrop(face, WIDTH, HEIGHT);

        expect(crop.x).toBeGreaterThanOrEqual(0);
        expect(crop.y).toBeGreaterThanOrEqual(0);
        expect(crop.x + crop.width).toBeLessThanOrEqual(WIDTH);
        expect(crop.y + crop.height).toBeLessThanOrEqual(HEIGHT);
        expect(crop.x + crop.width / 2).toBeCloseTo(face.x + face.width / 2, 0);
    });
});
