export interface Point2 {
    x: number;
    y: number;
}

export interface HeadPose {
    /** Degrees. Positive when the person turns towards their own left. */
    yaw: number;
    /** Degrees. Positive when the person looks down. */
    pitch: number;
}

const DEG = 180 / Math.PI;

/** Outer cheek points, used as the width of the face. */
const RIGHT_CHEEK = 234;
const LEFT_CHEEK = 454;

/** Reads the head direction from a column-major 4x4 face transformation matrix. */
export function headPoseFromMatrix(m: ArrayLike<number>): HeadPose {
    return {
        yaw: Math.atan2(m[8], m[10]) * DEG,
        pitch: Math.asin(Math.max(-1, Math.min(1, -m[9]))) * DEG,
    };
}

/**
 * How much two views of a face differ in a way that only depth can explain.
 *
 * Tilting a flat photo or a screen moves its points by (nearly) one affine transform.
 * On a real head the nose moves further than the cheeks, which no affine transform can
 * reproduce. This fits the best transform from `front` to `turned` and returns what is
 * left over, as a fraction of the face width.
 */
export function depthParallax(front: readonly Point2[], turned: readonly Point2[]): number {
    const n = Math.min(front.length, turned.length);
    if (n < 4) return 0;

    let fx = 0;
    let fy = 0;
    let tx = 0;
    let ty = 0;
    for (let i = 0; i < n; i++) {
        fx += front[i].x / n;
        fy += front[i].y / n;
        tx += turned[i].x / n;
        ty += turned[i].y / n;
    }

    let xx = 0;
    let xy = 0;
    let yy = 0;
    let ux = 0;
    let uy = 0;
    let vx = 0;
    let vy = 0;
    for (let i = 0; i < n; i++) {
        const x = front[i].x - fx;
        const y = front[i].y - fy;
        const u = turned[i].x - tx;
        const v = turned[i].y - ty;
        xx += x * x;
        xy += x * y;
        yy += y * y;
        ux += u * x;
        uy += u * y;
        vx += v * x;
        vy += v * y;
    }
    const det = xx * yy - xy * xy;
    if (Math.abs(det) < 1e-12) return 0;

    const a = (ux * yy - uy * xy) / det;
    const b = (uy * xx - ux * xy) / det;
    const c = (vx * yy - vy * xy) / det;
    const d = (vy * xx - vx * xy) / det;

    let sum = 0;
    for (let i = 0; i < n; i++) {
        const x = front[i].x - fx;
        const y = front[i].y - fy;
        sum += (turned[i].x - tx - a * x - b * y) ** 2 + (turned[i].y - ty - c * x - d * y) ** 2;
    }

    const left = front[LEFT_CHEEK] ?? front[0];
    const right = front[RIGHT_CHEEK] ?? front[n - 1];
    const width = Math.hypot(left.x - right.x, left.y - right.y);
    return width > 0 ? Math.sqrt(sum / n) / width : 0;
}
