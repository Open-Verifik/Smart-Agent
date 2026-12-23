import { describe, expect, it } from 'vitest';
import { CANONICAL_FACE_POSITIONS } from './canonical-face.data';
import { type Point2, depthParallax, headPoseFromMatrix } from './head-pose.util';
import {
    LIVENESS_RULES,
    type LivenessFrame,
    type LivenessMode,
    type LivenessState,
    Liveness3dEngine,
} from './liveness-3d.engine';

/** Projects the neutral 3D face, turned by `yaw` degrees. `flat` turns a picture of it instead. */
function view(yaw: number, { flat = false, size = 0.03, shift = 0 } = {}): Point2[] {
    const a = (yaw * Math.PI) / 180;
    const camera = 50;
    const points: Point2[] = [];
    for (let i = 0; i < CANONICAL_FACE_POSITIONS.length; i += 3) {
        const x = CANONICAL_FACE_POSITIONS[i];
        const y = CANONICAL_FACE_POSITIONS[i + 1];
        const z = flat ? 0 : CANONICAL_FACE_POSITIONS[i + 2];
        const scale = (size * camera) / (camera - (z * Math.cos(a) - x * Math.sin(a)));
        points.push({
            x: 0.5 + shift + (x * Math.cos(a) + z * Math.sin(a)) * scale,
            y: 0.5 - y * scale,
        });
    }
    return points;
}

class Session {
    time = 0;
    yaw = 0;
    last!: LivenessState;
    readonly engine: Liveness3dEngine;

    constructor(random = 0, mode: LivenessMode = '3d') {
        this.engine = new Liveness3dEngine(() => random, mode);
    }

    frame(patch: Partial<LivenessFrame> = {}, ms = 50): LivenessState {
        this.time += ms;
        this.last = this.engine.update({
            timeMs: this.time,
            faceCount: 1,
            points: view(this.yaw),
            yaw: this.yaw,
            pitch: 0,
            brightness: 120,
            ...patch,
        });
        return this.last;
    }

    hold(ms: number, patch: Partial<LivenessFrame> = {}): LivenessState {
        for (let t = 0; t < ms && this.last?.status !== 'failed'; t += 50) this.frame(patch);
        return this.last;
    }

    turnTo(yaw: number, flat = false): LivenessState {
        const step = Math.sign(yaw - this.yaw) * 5;
        while (this.yaw !== yaw) {
            this.yaw = Math.abs(yaw - this.yaw) < 5 ? yaw : this.yaw + step;
            this.frame({ points: view(this.yaw, { flat }) });
        }
        return this.last;
    }
}

describe('Liveness3dEngine', () => {
    it('passes a head that looks ahead, then turns to each side', () => {
        const s = new Session();
        s.hold(900);
        expect(s.last.captured).toEqual(['center']);
        expect(s.last.pose).toBe('left');
        s.turnTo(32);
        s.hold(300);
        expect(s.last.captured).toEqual(['center', 'left']);
        s.turnTo(-32);
        s.hold(300);
        expect(s.last.status).toBe('passed');
        expect(s.engine.metrics.leftDeg).toBeGreaterThanOrEqual(LIVENESS_RULES.turnDeg);
        expect(s.engine.metrics.depth).toBeGreaterThan(LIVENESS_RULES.minDepth);
    });

    it('passes on the front pose alone in 2D mode', () => {
        const s = new Session(0, '2d');
        s.hold(600);
        expect(s.last.status).toBe('running');
        s.hold(300);
        expect(s.last.status).toBe('passed');
        expect(s.last.captured).toEqual(['center']);
    });

    it('asks for the turns in a random order', () => {
        for (const [random, pose] of [
            [0.1, 'left'],
            [0.9, 'right'],
        ] as const) {
            const s = new Session(random);
            expect(s.hold(900).pose).toBe(pose);
        }
    });

    it('does not count a turn to the wrong side', () => {
        const s = new Session();
        s.hold(900);
        s.turnTo(-35);
        s.hold(1000);
        expect(s.last.captured).toEqual(['center']);
        expect(s.last.progress).toBe(0);
    });

    it('rejects a flat picture even when its reported angle is large enough', () => {
        const s = new Session();
        s.hold(900);
        s.turnTo(32, true);
        s.hold(300, { points: view(32, { flat: true }) });
        expect(s.last.status).toBe('failed');
        expect(s.last.failure).toBe('flat');
    });

    it('fails when the head never turns', () => {
        const s = new Session();
        s.hold(900);
        s.hold(LIVENESS_RULES.stepTimeoutMs + 1000);
        expect(s.last.failure).toBe('timeout');
    });

    it('starts over when the face leaves, a second face appears or the pose jumps', () => {
        const lost = new Session();
        lost.hold(900);
        lost.hold(500, { faceCount: 0, points: [] });
        expect(lost.last.captured).toEqual(['center']);
        lost.hold(200, { faceCount: 0, points: [] });
        expect(lost.last.captured).toEqual([]);

        const crowd = new Session();
        crowd.hold(900);
        expect(crowd.frame({ faceCount: 2 }).restarted).toBe(true);
        expect(crowd.last.hint).toBe('multipleFaces');

        const jump = new Session();
        jump.hold(900);
        jump.yaw = 32;
        expect(jump.frame().restarted).toBe(true);
        expect(jump.last.hint).toBe('slower');

        const paused = new Session();
        paused.hold(900);
        expect(paused.frame({}, 5000).restarted).toBe(true);
    });

    it('guides framing before the first pose', () => {
        const s = new Session();
        expect(s.frame({ points: view(0, { size: 0.015 }) }).hint).toBe('moveCloser');
        expect(s.frame({ points: view(0, { size: 0.06 }) }).hint).toBe('moveBack');
        expect(s.frame({ points: view(0, { shift: 0.25 }) }).hint).toBe('centerFace');
        expect(s.frame({ brightness: 10 }).hint).toBe('tooDark');
        expect(s.frame({ faceSidePx: 200 }).hint).toBe('moveCloser');
        expect(s.frame({ faceSidePx: 240 }).hint).toBe('hold');
        expect(s.frame({ yaw: 15 }).hint).toBe('faceCamera');
        expect(s.frame({ pitch: 30 }).hint).toBe('lookStraight');
        expect(s.last.captured).toEqual([]);
    });
});

describe('head pose', () => {
    it('reads a turn to the person own left as positive', () => {
        const a = (30 * Math.PI) / 180;
        const m = [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0];
        expect(headPoseFromMatrix(m).yaw).toBeCloseTo(30);
        expect(headPoseFromMatrix(m).pitch).toBeCloseTo(0);
    });

    it('finds depth in a turned head and almost none in a turned picture', () => {
        const real = depthParallax(view(0), view(30));
        const flat = depthParallax(view(0, { flat: true }), view(30, { flat: true }));
        expect(real).toBeGreaterThan(LIVENESS_RULES.minDepth);
        expect(flat).toBeLessThan(LIVENESS_RULES.minDepth / 2);
    });
});
