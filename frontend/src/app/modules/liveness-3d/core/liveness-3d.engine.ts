import { type Point2, depthParallax } from './head-pose.util';

/** `3d` asks for a turn to each side after the front pose. `2d` stops at the front pose. */
export type LivenessMode = '3d' | '2d';
export type LivenessPose = 'center' | 'left' | 'right';
export type LivenessHint =
    | 'noFace'
    | 'multipleFaces'
    | 'tooDark'
    | 'moveCloser'
    | 'moveBack'
    | 'centerFace'
    | 'faceCamera'
    | 'lookStraight'
    | 'slower'
    | 'hold';
export type LivenessFailure = 'timeout' | 'flat';

/** One analysed camera frame. Points are in the square preview: 0..1, not mirrored. */
export interface LivenessFrame {
    timeMs: number;
    faceCount: number;
    points: readonly Point2[];
    yaw: number;
    pitch: number;
    /** Average brightness, 0..255. */
    brightness: number;
    /** Shorter side of the face in camera pixels, when known. */
    faceSidePx?: number;
}

export interface LivenessState {
    status: 'running' | 'passed' | 'failed';
    pose: LivenessPose;
    hint: LivenessHint | null;
    /** 0..1 towards the current pose. */
    progress: number;
    captured: readonly LivenessPose[];
    /** Set only on the frame that completes a pose. */
    justCaptured: LivenessPose | null;
    /** True only on the frame where the check went back to the first pose. */
    restarted: boolean;
    failure: LivenessFailure | null;
}

export interface LivenessMetrics {
    leftDeg: number;
    rightDeg: number;
    /** Weakest depth reading of the two turns. */
    depth: number;
    durationMs: number;
}

export const LIVENESS_RULES = {
    /** Head turn needed on each side, relative to the person's own straight-ahead pose. */
    turnDeg: 25,
    centerMaxYaw: 9,
    centerMaxPitch: 22,
    minFaceHeight: 0.36,
    maxFaceHeight: 0.86,
    centerTolerance: 0.16,
    turnTolerance: 0.28,
    minBrightness: 38,
    /** The face comparison on the server will not read a face under 224 pixels. */
    minFaceSidePx: 222,
    centerHoldMs: 700,
    turnHoldMs: 220,
    /** A larger change between two frames means the face was swapped or tracking slipped. */
    maxYawJump: 22,
    faceLostMs: 600,
    stepTimeoutMs: 15_000,
    /**
     * Minimum depth reading. In tests at a full turn, a 3D head reads about 0.07 to 0.10
     * and a tilted flat photo stays under 0.02.
     */
    minDepth: 0.045,
} as const;

/** Decides, frame by frame, whether a real head followed the requested turns. */
export class Liveness3dEngine {
    private _steps: LivenessPose[] = [];
    private _captured: LivenessPose[] = [];
    private _front: readonly Point2[] = [];
    private _frontYaw = 0;
    private _lastYaw: number | null = null;
    private _lastTime: number | null = null;
    private _lastFaceTime = 0;
    private _holdMs = 0;
    private _stepMs = 0;
    private _slowUntil = 0;
    private _status: LivenessState['status'] = 'running';
    private _failure: LivenessFailure | null = null;
    private _startedAt = 0;
    private _turn = { left: 0, right: 0 };
    private _depth = Infinity;

    constructor(
        private readonly _random: () => number = Math.random,
        private readonly _mode: LivenessMode = '3d'
    ) {
        this._reset();
    }

    get metrics(): LivenessMetrics {
        return {
            leftDeg: Math.round(this._turn.left),
            rightDeg: Math.round(this._turn.right),
            depth: Number.isFinite(this._depth) ? this._depth : 0,
            durationMs: Math.max(0, (this._lastTime ?? 0) - this._startedAt),
        };
    }

    update(frame: LivenessFrame): LivenessState {
        if (this._status !== 'running') return this._state();

        const gap = this._lastTime === null ? 0 : frame.timeMs - this._lastTime;
        if (this._lastTime === null) {
            this._startedAt = frame.timeMs;
            this._lastFaceTime = frame.timeMs;
        }
        this._lastTime = frame.timeMs;

        // Anyone could step in while the face is out of view, so start over.
        if (frame.faceCount !== 1 || gap > LIVENESS_RULES.faceLostMs) {
            this._holdMs = 0;
            this._lastYaw = null;
            const lost = frame.timeMs - this._lastFaceTime > LIVENESS_RULES.faceLostMs;
            const restarted =
                this._captured.length > 0 &&
                (frame.faceCount > 1 || lost || gap > LIVENESS_RULES.faceLostMs);
            if (restarted) this._reset();
            if (frame.faceCount === 1) this._lastFaceTime = frame.timeMs;
            const hint = frame.faceCount > 1 ? 'multipleFaces' : 'noFace';
            return this._state({ hint, restarted });
        }
        this._lastFaceTime = frame.timeMs;

        const jumped =
            this._lastYaw !== null &&
            Math.abs(frame.yaw - this._lastYaw) > LIVENESS_RULES.maxYawJump;
        this._lastYaw = frame.yaw;
        if (jumped && this._captured.length > 0) {
            this._reset();
            this._slowUntil = frame.timeMs + 1500;
            return this._state({ hint: 'slower', restarted: true });
        }

        return this._pose === 'center' ? this._center(frame, gap) : this._turnStep(frame, gap);
    }

    private get _pose(): LivenessPose {
        return this._steps[Math.min(this._captured.length, this._steps.length - 1)];
    }

    private _center(frame: LivenessFrame, gap: number): LivenessState {
        const hint =
            this._framingHint(frame, LIVENESS_RULES.centerTolerance) ??
            (Math.abs(frame.yaw) > LIVENESS_RULES.centerMaxYaw
                ? 'faceCamera'
                : Math.abs(frame.pitch) > LIVENESS_RULES.centerMaxPitch
                  ? 'lookStraight'
                  : null);
        if (hint) {
            this._holdMs = 0;
            return this._state({ hint: frame.timeMs < this._slowUntil ? 'slower' : hint });
        }

        this._holdMs += gap;
        if (this._holdMs >= LIVENESS_RULES.centerHoldMs) {
            this._front = frame.points.map((p) => ({ x: p.x, y: p.y }));
            this._frontYaw = frame.yaw;
            return this._capture('center');
        }
        return this._state({
            hint: 'hold',
            progress: this._holdMs / LIVENESS_RULES.centerHoldMs,
        });
    }

    private _turnStep(frame: LivenessFrame, gap: number): LivenessState {
        const pose = this._pose as 'left' | 'right';
        this._stepMs += gap;
        const turn = (frame.yaw - this._frontYaw) * (pose === 'left' ? 1 : -1);
        const progress = Math.max(0, Math.min(1, turn / LIVENESS_RULES.turnDeg));

        if (progress >= 1) {
            this._holdMs += gap;
            if (this._holdMs >= LIVENESS_RULES.turnHoldMs) {
                const depth = depthParallax(this._front, frame.points);
                this._turn[pose] = turn;
                this._depth = Math.min(this._depth, depth);
                if (depth < LIVENESS_RULES.minDepth) return this._fail('flat');
                return this._capture(pose);
            }
            return this._state({ hint: 'hold', progress });
        }

        this._holdMs = 0;
        if (this._stepMs > LIVENESS_RULES.stepTimeoutMs) return this._fail('timeout');
        return this._state({
            hint: this._framingHint(frame, LIVENESS_RULES.turnTolerance),
            progress,
        });
    }

    private _framingHint(frame: LivenessFrame, tolerance: number): LivenessHint | null {
        if (frame.brightness < LIVENESS_RULES.minBrightness) return 'tooDark';
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        for (const p of frame.points) {
            minX = Math.min(minX, p.x);
            maxX = Math.max(maxX, p.x);
            minY = Math.min(minY, p.y);
            maxY = Math.max(maxY, p.y);
        }
        const height = maxY - minY;
        const tooFewPixels =
            frame.faceSidePx !== undefined && frame.faceSidePx < LIVENESS_RULES.minFaceSidePx;
        if (height < LIVENESS_RULES.minFaceHeight || tooFewPixels) return 'moveCloser';
        if (height > LIVENESS_RULES.maxFaceHeight) return 'moveBack';
        const offset = Math.hypot((minX + maxX) / 2 - 0.5, (minY + maxY) / 2 - 0.5);
        return offset > tolerance ? 'centerFace' : null;
    }

    private _capture(pose: LivenessPose): LivenessState {
        this._captured = [...this._captured, pose];
        this._holdMs = 0;
        this._stepMs = 0;
        if (this._captured.length === this._steps.length) this._status = 'passed';
        return this._state({ justCaptured: pose, progress: this._status === 'passed' ? 1 : 0 });
    }

    private _fail(failure: LivenessFailure): LivenessState {
        this._status = 'failed';
        this._failure = failure;
        return this._state();
    }

    /** Picks a new random turn order each time, so a recording can't know what comes next. */
    private _reset(): void {
        if (this._mode === '2d') this._steps = ['center'];
        else if (this._random() < 0.5) this._steps = ['center', 'left', 'right'];
        else this._steps = ['center', 'right', 'left'];
        this._captured = [];
        this._front = [];
        this._holdMs = 0;
        this._stepMs = 0;
        this._turn = { left: 0, right: 0 };
        this._depth = Infinity;
    }

    private _state(patch: Partial<LivenessState> = {}): LivenessState {
        return {
            status: this._status,
            pose: this._pose,
            hint: null,
            progress: 0,
            captured: this._captured,
            justCaptured: null,
            restarted: false,
            failure: this._failure,
            ...patch,
        };
    }
}
