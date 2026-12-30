const COLORS = ['#2642ff', '#6b84ff', '#00c2d1', '#ffc933', '#ff5c8a', '#8b5cf6'];
const GRAVITY = 900;
const LIFETIME_MS = 6500;
const FADE_MS = 1200;

interface Piece {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    angle: number;
    spin: number;
    flip: number;
    flipSpeed: number;
    delay: number;
    color: string;
    shape: 'paper' | 'dot' | 'year';
}

const between = (min: number, max: number): number => min + Math.random() * (max - min);

/** Pieces shot upwards from both bottom corners, in two rounds. */
const createPieces = (width: number, height: number): Piece[] => {
    const count = width < 640 ? 90 : 190;
    // Speed needed to reach about four fifths of the screen before falling back.
    const lift = Math.sqrt(2 * GRAVITY * height * 0.8);

    return Array.from({ length: count }, (_, index) => {
        const fromLeft = index % 2 === 0;
        const isYear = index % 16 < 2;
        return {
            x: fromLeft ? -10 : width + 10,
            y: height * between(0.85, 1),
            vx: (fromLeft ? 1 : -1) * between(0.08, 0.95) * width * 0.6,
            vy: -lift * between(0.55, 1.1),
            size: isYear ? between(15, 22) : between(7, 12),
            angle: isYear ? between(-0.4, 0.4) : between(0, Math.PI * 2),
            spin: isYear ? between(-0.6, 0.6) : between(-5, 5),
            flip: between(0, Math.PI * 2),
            flipSpeed: between(4, 10),
            delay: index % 5 < 3 ? 0 : 0.6,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            shape: isYear ? 'year' : index % 5 === 0 ? 'dot' : 'paper',
        };
    });
};

/**
 * Throws one round of confetti over the whole window and cleans up after itself.
 * Never captures the pointer. Returns a function that ends it early.
 */
export const throwConfetti = (doc: Document, year: number, onEnd: () => void): (() => void) => {
    const win = doc.defaultView;
    const canvas = doc.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!win || !ctx) {
        onEnd();
        return () => undefined;
    }

    const width = win.innerWidth;
    const height = win.innerHeight;
    const dpr = Math.min(win.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText =
        'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';
    ctx.scale(dpr, dpr);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    doc.body.appendChild(canvas);

    const pieces = createPieces(width, height);
    const label = String(year);
    let frame = 0;
    let startedAt = 0;
    let previous = 0;
    let ended = false;

    const stop = (): void => {
        if (ended) return;
        ended = true;
        win.cancelAnimationFrame(frame);
        canvas.remove();
        onEnd();
    };

    const draw = (now: number): void => {
        startedAt ||= now;
        const elapsed = now - startedAt;
        // A tab that was in the background comes back with one huge step: cap it.
        const dt = Math.min((now - (previous || now)) / 1000, 0.05);
        previous = now;

        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = Math.max(0, Math.min(1, (LIFETIME_MS - elapsed) / FADE_MS));

        let inPlay = false;
        for (const piece of pieces) {
            if (elapsed / 1000 < piece.delay) {
                inPlay = true;
                continue;
            }
            piece.vx *= 1 - 0.7 * dt;
            // Paper falls slowly: past the top, it drifts down at a steady speed.
            piece.vy = Math.min(piece.vy + GRAVITY * dt, 190 + piece.size * 6);
            piece.x += (piece.vx + Math.sin(piece.flip * 0.5) * 30) * dt;
            piece.y += piece.vy * dt;
            piece.angle += piece.spin * dt;
            piece.flip += piece.flipSpeed * dt;
            if (piece.y > height + 30 && piece.vy > 0) continue;
            inPlay = true;

            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.angle);
            ctx.fillStyle = piece.color;
            if (piece.shape === 'year') {
                ctx.font = `800 ${piece.size}px Inter, system-ui, sans-serif`;
                ctx.fillText(label, 0, 0);
            } else if (piece.shape === 'dot') {
                ctx.beginPath();
                ctx.arc(0, 0, piece.size * 0.4, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.scale(1, Math.cos(piece.flip));
                ctx.fillRect(-piece.size / 2, -piece.size * 0.3, piece.size, piece.size * 0.6);
            }
            ctx.restore();
        }

        if (!inPlay || elapsed >= LIFETIME_MS) {
            stop();
            return;
        }
        frame = win.requestAnimationFrame(draw);
    };

    frame = win.requestAnimationFrame(draw);
    return stop;
};
