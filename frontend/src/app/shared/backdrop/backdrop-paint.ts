/** Copied from the hosted pages (web-sdk `auth/backdrop`). Change both together, so the preview stays true. */
import { parseHexRgb } from './hex';

/** Draws a backdrop that styles alone can't. The tones are the ground and the three lights over it. */
export type Paint = (canvas: HTMLCanvasElement, tones: string[], isDark: boolean) => void;

type Noise = (x: number, y?: number) => number;

const smooth = (part: number): number => part * part * (3 - 2 * part);

/** The same every time, so a page looks the same after a reload. */
const randoms = (seed: number): Float32Array => {
    const values = new Float32Array(4096);
    let last = seed;

    for (let i = 0; i < values.length; i++) values[i] = (last = (last * 16807) % 2147483647) / 2147483647;

    return values;
};

const noiseFrom = (values: Float32Array): Noise => {
    const at = (column: number, row: number) => values[(column * 57 + row * 131) & 4095];

    return (x, y = 0) => {
        const column = Math.floor(x);
        const row = Math.floor(y);
        const across = smooth(x - column);
        const down = smooth(y - row);
        const top = at(column, row) * (1 - across) + at(column + 1, row) * across;
        const bottom = at(column, row + 1) * (1 - across) + at(column + 1, row + 1) * across;

        return top * (1 - down) + bottom * down;
    };
};

const channels = (tone: string): number[] => parseHexRgb(tone) || [255, 255, 255];

/** Fluted glass: a soft picture seen through ribs, each one bending what is behind it. */
export const paintCrystal: Paint = (canvas, [ground, second, third, fourth], isDark) => {
    const { height, width } = canvas;
    const picture = Object.assign(document.createElement('canvas'), { height, width });
    const behind = picture.getContext('2d');
    const front = canvas.getContext('2d');

    if (!behind || !front) return;

    const light = (x: number, y: number, radius: number, tone: string, solid: number) => {
        const glow = behind.createRadialGradient(x * width, y * height, 0, x * width, y * height, radius * Math.max(width, height));

        glow.addColorStop(solid, tone);
        glow.addColorStop(1, `${tone}00`);
        behind.fillStyle = glow;
        behind.fillRect(0, 0, width, height);
    };

    behind.fillStyle = ground;
    behind.fillRect(0, 0, width, height);
    light(0.05, 1, 0.6, third, 0.3);
    light(0.95, 0.95, 0.5, third, 0.2);
    light(0.78, 0.02, 0.42, second, 0.3);
    light(0.2, 0.18, 0.4, fourth, 0.3);
    light(0.6, 0.66, 0.2, second, 0.35);
    light(0.36, 0.5, 0.16, third, 0.3);

    const rib = width < 600 ? 44 : 84;
    const seen = Math.min(width, rib * 3.4);
    // The shade of a rib goes away from the color of the text, never towards it.
    const shade = isDark ? '0, 0, 0' : '255, 255, 255';
    const shades = isDark ? [0.26, 0.1, 0, 0, 0.12] : [0.6, 0.3, 0.04, 0, 0.3];

    for (let x = 0; x < width; x += rib) {
        const from = Math.max(0, Math.min(width - seen, x + rib / 2 - seen / 2));
        const edge = front.createLinearGradient(x, 0, x + rib, 0);

        front.drawImage(picture, from, 0, seen, height, x, 0, rib + 1, height);
        [0, 0.04, 0.28, 0.72, 1].forEach((at, index) => edge.addColorStop(at, `rgba(${shade}, ${shades[index]})`));
        front.fillStyle = edge;
        front.fillRect(x, 0, rib, height);
    }
};

/** Northern lights on white: curtains of fine rays, bright at the hem and clear at the top. */
export const paintAurora: Paint = (canvas, [, ...lights]) => {
    const { height, width } = canvas;
    const context = canvas.getContext('2d');

    if (!context) return;

    const image = context.createImageData(width, height);
    const { data } = image;
    const noise = noiseFrom(randoms(11));
    const tones = lights.map(channels);
    const curtains = [
        { from: 1, hem: 0.3, phase: 0.4, strength: 0.62, swing: 0.13, tall: 0.42, to: 0 },
        { from: 0, hem: 0.52, phase: 2.1, strength: 0.6, swing: 0.16, tall: 0.36, to: 2 },
        { from: 2, hem: 0.98, phase: 4.4, strength: 0.62, swing: 0.12, tall: 0.44, to: 0 },
    ];

    data.fill(255);

    for (const { from, hem, phase, strength, swing, tall, to } of curtains) {
        for (let x = 0; x < width; x++) {
            const part = x / width;
            const fold = part * 6.3 + phase;
            const low = hem + swing * Math.sin(fold) + swing * 0.35 * Math.sin(fold * 2.3 + 1);
            const rays = 0.5 + 0.3 * noise(x / 26 + phase * 90) + 0.2 * noise(x / 7 + phase * 170);
            const body = 0.35 + 0.65 * noise(part * 5 + phase * 31);
            const reach = tall * (0.7 + 0.6 * noise(x / 60 + phase * 50));
            const mix = noise(part * 3 + phase * 13);
            const tone = tones[from].map((channel, index) => channel + (tones[to][index] - channel) * mix);
            const first = Math.max(0, Math.floor((low - reach) * height));
            const last = Math.min(height, Math.ceil((low + reach * 0.3) * height));

            for (let y = first; y < last; y++) {
                const up = (low - y / height) / reach;
                const fade = up < 0 ? Math.max(0, 1 + up / 0.3) ** 2 : Math.max(0, 1 - up) ** 1.7;
                const amount = strength * fade * rays * body;
                const at = (y * width + x) * 4;

                for (let index = 0; index < 3; index++) data[at + index] += (tone[index] - data[at + index]) * amount;
            }
        }
    }

    context.putImageData(image, 0, 0);
};

/** Brushed silk: the brand color runs across the page into its neighbours, along fine strokes. */
export const paintSilk: Paint = (canvas, [own, middle, seam, end]) => {
    const { height, width } = canvas;
    const context = canvas.getContext('2d');

    if (!context) return;

    const image = context.createImageData(width, height);
    const { data } = image;
    const values = randoms(7);
    const noise = noiseFrom(values);
    const places = [0, 0.18, 0.46, 0.62, 0.78, 1.05];
    const tones = [own, own, middle, seam, end, end].map(channels);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const right = x / width;
            const down = y / height;
            // Along and across the strokes, which bend a little on their way down.
            const across = x * 0.62 - y * 0.78 + Math.sin(down * 2.2 + right * 1.3) * 60;
            const along = x * 0.78 + y * 0.62;
            const wide = noise(across / 70 + 200, along / 900 + 9) - 0.5;
            const fine = noise(across / 5 + 900, along / 150 + 5) - 0.5;
            const hair = noise(across / 1.7 + 1800, along / 60 + 3) - 0.5;
            const cloud = noise(right * 2 + 40, down * 2 + 40) - 0.5;
            const place = Math.min(1, Math.max(0, 0.15 + right * 0.95 - down * 0.24 + wide * 0.13 + fine * 0.025 + cloud * 0.16));
            const grain = values[(x * 13 + y * 1097) & 4095] - 0.5;
            const light = wide * 20 + fine * 11 + hair * 9 + grain * 15;
            const at = (y * width + x) * 4;
            let next = 1;

            while (places[next] < place) next++;

            const part = smooth((place - places[next - 1]) / (places[next] - places[next - 1]));

            for (let index = 0; index < 3; index++) {
                const before = tones[next - 1][index];

                data[at + index] = before + (tones[next][index] - before) * part + light;
            }
            data[at + 3] = 255;
        }
    }

    context.putImageData(image, 0, 0);
};
