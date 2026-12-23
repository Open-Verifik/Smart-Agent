import type { NormalizedLandmark } from '@mediapipe/tasks-vision';
import { CANONICAL_FACE_POSITIONS, FACE_TRIANGLES } from './canonical-face.data';

/** Points are centred on the head and scaled so the face is about 2 units tall. y is up. */
export interface FaceMesh {
    positions: Float32Array;
    /** r, g, b per triangle. Without it the mesh is drawn as a tinted guide. */
    colors?: Uint8ClampedArray;
}

const POINT_COUNT = CANONICAL_FACE_POSITIONS.length / 3;
/** Moves the turning axis from the middle of the face back towards the neck. */
const AXIS_OFFSET = 0.35;

function normalise(raw: ArrayLike<number>): Float32Array {
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < raw.length; i++) {
        min[i % 3] = Math.min(min[i % 3], raw[i]);
        max[i % 3] = Math.max(max[i % 3], raw[i]);
    }
    const scale = 2 / (max[1] - min[1]);
    const out = new Float32Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
        const axis = i % 3;
        out[i] = (raw[i] - (min[axis] + max[axis]) / 2) * scale + (axis === 2 ? AXIS_OFFSET : 0);
    }
    return out;
}

export const GUIDE_FACE: FaceMesh = { positions: normalise(CANONICAL_FACE_POSITIONS) };

/** Builds a mesh of the person's own face, coloured from the camera frame, seen as in a mirror. */
export function meshFromLandmarks(
    landmarks: readonly NormalizedLandmark[],
    frame: ImageData
): FaceMesh {
    const { width, height, data } = frame;
    const raw = new Float32Array(POINT_COUNT * 3);
    for (let i = 0; i < POINT_COUNT; i++) {
        raw[i * 3] = -landmarks[i].x * width;
        raw[i * 3 + 1] = -landmarks[i].y * height;
        raw[i * 3 + 2] = -landmarks[i].z * width;
    }
    const colors = new Uint8ClampedArray(FACE_TRIANGLES.length);
    for (let t = 0; t < FACE_TRIANGLES.length; t += 3) {
        let x = 0;
        let y = 0;
        for (let k = 0; k < 3; k++) {
            x += (landmarks[FACE_TRIANGLES[t + k]].x * width) / 3;
            y += (landmarks[FACE_TRIANGLES[t + k]].y * height) / 3;
        }
        const px = Math.max(0, Math.min(width - 1, Math.round(x)));
        const py = Math.max(0, Math.min(height - 1, Math.round(y)));
        const at = (py * width + px) * 4;
        colors[t] = data[at];
        colors[t + 1] = data[at + 1];
        colors[t + 2] = data[at + 2];
    }
    return { positions: normalise(raw), colors };
}

/** Resizes the canvas for the screen's pixel density and returns a context in CSS pixels. */
export function prepareCanvas(canvas: HTMLCanvasElement): {
    ctx: CanvasRenderingContext2D;
    width: number;
    height: number;
} {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
    }
    const ctx = canvas.getContext('2d')!;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return { ctx, width, height };
}

/** Draws the mesh turned by `yaw` and `pitch` radians. Positive yaw turns it to the right. */
export function drawFaceMesh(
    canvas: HTMLCanvasElement,
    mesh: FaceMesh,
    yaw: number,
    pitch: number,
    tint: readonly [number, number, number]
): void {
    const { ctx, width, height } = prepareCanvas(canvas);
    const size = Math.min(width, height) * 0.42;
    const camera = 6;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const view = new Float32Array(mesh.positions.length);
    for (let i = 0; i < view.length; i += 3) {
        const x = mesh.positions[i] * cy + mesh.positions[i + 2] * sy;
        const depth = mesh.positions[i + 2] * cy - mesh.positions[i] * sy;
        view[i] = x;
        view[i + 1] = mesh.positions[i + 1] * cp - depth * sp;
        view[i + 2] = mesh.positions[i + 1] * sp + depth * cp;
    }

    const faces: { depth: number; t: number; light: number }[] = [];
    for (let t = 0; t < FACE_TRIANGLES.length; t += 3) {
        const a = FACE_TRIANGLES[t] * 3;
        const b = FACE_TRIANGLES[t + 1] * 3;
        const c = FACE_TRIANGLES[t + 2] * 3;
        const ux = view[b] - view[a];
        const uy = view[b + 1] - view[a + 1];
        const uz = view[b + 2] - view[a + 2];
        const vx = view[c] - view[a];
        const vy = view[c + 1] - view[a + 1];
        const vz = view[c + 2] - view[a + 2];
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const length = Math.hypot(nx, ny, nz) || 1;
        // A mirrored mesh has its triangles wound the other way.
        const facing = (mesh.colors ? -1 : 1) / length;
        if (nz * facing <= 0) continue;
        faces.push({
            depth: view[a + 2] + view[b + 2] + view[c + 2],
            t,
            light: Math.max(0, (nx * -0.35 + ny * 0.45 + nz * 0.82) * facing),
        });
    }
    faces.sort((p, q) => p.depth - q.depth);

    ctx.lineJoin = 'round';
    for (const { t, light } of faces) {
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
            const i = FACE_TRIANGLES[t + k] * 3;
            const scale = (size * camera) / (camera - view[i + 2]);
            const x = width / 2 + view[i] * scale;
            const y = height / 2 - view[i + 1] * scale;
            if (k) ctx.lineTo(x, y);
            else ctx.moveTo(x, y);
        }
        ctx.closePath();
        if (mesh.colors) {
            const shade = 0.55 + light * 0.6;
            ctx.fillStyle = `rgb(${mesh.colors[t] * shade}, ${mesh.colors[t + 1] * shade}, ${mesh.colors[t + 2] * shade})`;
            ctx.strokeStyle = ctx.fillStyle;
            ctx.lineWidth = 0.8;
        } else {
            const mix = 0.12 + light * 0.75;
            const [r, g, b] = tint.map((v) => v + (255 - v) * mix);
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            ctx.strokeStyle = `rgba(${tint.join(', ')}, 0.28)`;
            ctx.lineWidth = 0.5;
        }
        ctx.fill();
        ctx.stroke();
    }
}
