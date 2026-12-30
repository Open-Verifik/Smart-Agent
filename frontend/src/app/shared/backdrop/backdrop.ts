/** Copied from the hosted pages (web-sdk `auth/backdrop`). Change both together, so the preview stays true. */
import { contrastRatio, parseHexRgb, WCAG_AA_MIN_CONTRAST } from './hex';

/** What a project can have behind its pages. All of them are worked out from its one brand color. */
export const BACKDROPS = ['solid', 'frost', 'night', 'crystal', 'aurora', 'silk'] as const;

export type Backdrop = (typeof BACKDROPS)[number];

export type Tone = [lightness: number, chroma: number, hue: number];

const INK = '#0c0a08';
const WHITE = '#ffffff';

/** The noise and the shades drawn over a tone take a little of its contrast, so it starts above the limit. */
const SPARE = 0.3;

/** Anything else that is saved, or nothing, is the plain color the pages always had. */
export const backdropOf = (saved?: string | null): Backdrop => BACKDROPS.find((backdrop) => backdrop === saved) || 'solid';

/** What only the six SmartEnroll looks draw. Kept as it is saved, so another page's setup doesn't erase it. */
const LOOK_BACKGROUNDS = ['scene', 'picture', 'plain'];

export const savedBackgroundOf = (saved?: string | null): string => LOOK_BACKGROUNDS.find((id) => id === saved) || backdropOf(saved);

const toLinear = (value: number): number => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
const toGamma = (value: number): number => (value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055);

/** OKLCH: here the same lightness looks as light in every hue, so tones can be moved without surprises. */
export const toTone = (hex: string): Tone => {
    const [r, g, b] = (parseHexRgb(hex) || [0, 0, 0]).map((channel) => toLinear(channel / 255));
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(x, y), ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360];
};

const toChannels = ([lightness, chroma, hue]: Tone): number[] => {
    const x = chroma * Math.cos((hue * Math.PI) / 180);
    const y = chroma * Math.sin((hue * Math.PI) / 180);
    const l = (lightness + 0.3963377774 * x + 0.2158037573 * y) ** 3;
    const m = (lightness - 0.1055613458 * x - 0.0638541728 * y) ** 3;
    const s = (lightness - 0.0894841775 * x - 1.291485548 * y) ** 3;

    return [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
};

/** The nearest color a screen can show: it loses strength, never its hue. */
export const toHex = ([lightness, chroma, hue]: Tone): string => {
    let left = chroma;
    let channels = toChannels([lightness, left, hue]);

    while (left > 0 && channels.some((channel) => channel < -0.002 || channel > 1.002)) {
        left = Math.max(0, left - 0.006);
        channels = toChannels([lightness, left, hue]);
    }

    return `#${channels
        .map((channel) => Math.round(toGamma(Math.min(1, Math.max(0, channel))) * 255))
        .map((channel) => channel.toString(16).padStart(2, '0'))
        .join('')}`;
};

/** The same tone, darker under white text or lighter under dark text until it can be read. */
const readable = ([lightness, chroma, hue]: Tone, text: string): string => {
    const step = text === WHITE ? -0.01 : 0.01;

    for (let light = lightness; light >= 0 && light <= 1; light += step) {
        const hex = toHex([light, chroma, hue]);

        if ((contrastRatio(hex, text) ?? 0) >= WCAG_AA_MIN_CONTRAST + SPARE) return hex;
    }

    return text === WHITE ? '#000000' : WHITE;
};

const textOn = (color: string): string => ((contrastRatio(WHITE, color) ?? 0) >= WCAG_AA_MIN_CONTRAST ? WHITE : INK);

interface Look {
    text: string;
    /** The ground, and the three lights over it. */
    tones: [string, string, string, string];
}

/** The pages ask for it each time they are checked, nearly always for the same one. */
let last = { key: '', look: null as Look | null };

const lookOf = (backdrop: Exclude<Backdrop, 'solid'>, brand: string): Look => {
    const key = `${backdrop} ${brand}`;

    if (last.key !== key || !last.look) last = { key, look: findLook(backdrop, brand) };

    return last.look as Look;
};

const findLook = (backdrop: Exclude<Backdrop, 'solid'>, brand: string): Look => {
    const [light, strength, ownHue] = toTone(brand);
    const isGray = strength < 0.03;
    // Black, white and gray have no hue, so their light is a cool steel.
    const chroma = isGray ? 0.055 : strength;
    const hue = isGray ? 265 : ownHue;
    const isWarm = hue < 115 || hue > 345;
    const text = backdrop === 'night' ? WHITE : backdrop === 'crystal' ? textOn(brand) : INK;
    const isDark = text === WHITE;

    /** Dark yellows turn to mud, and light ones to lime. Where a turn leads there, it goes the other way. */
    const turn = (by: number): number => {
        const to = (hue + by + 360) % 360;

        return to > (isDark ? 58 : 92) && to < 142 ? hue - by : hue + by;
    };

    if (backdrop === 'crystal') {
        const tone = (at: number, amount: number, by: number) => readable([at, chroma * amount, by ? turn(by) : hue], text);

        return {
            text,
            tones: isDark
                ? [tone(light, 1, 0), tone(light + 0.16, 0.85, -34), tone(0.27, 1, 10), tone(light + 0.08, 1, 26)]
                : [tone(light, 1, 0), tone(0.97, 0.85, -34), tone(0.72, 1, -20), tone(0.86, 1, 26)],
        };
    }
    if (backdrop === 'frost') {
        return {
            text,
            tones: [
                toHex([0.93, Math.min(chroma, 0.05), hue]),
                toHex([0.74, isGray ? 0.03 : 0.16, turn(-24)]),
                toHex(isGray ? [0.6, 0.03, hue] : [Math.max(0.6, Math.min(light, 0.8)), 0.2, hue]),
                toHex([0.84, isGray ? 0.02 : 0.12, turn(62)]),
            ],
        };
    }
    if (backdrop === 'night') {
        return {
            text,
            tones: [
                toHex([0.15, Math.min(chroma, 0.045), hue]),
                toHex([0.52, isGray ? 0.05 : 0.2, turn(-24)]),
                toHex(isGray ? [0.46, 0.05, hue] : [0.5, 0.22, hue]),
                toHex([0.54, isGray ? 0.05 : 0.18, turn(50)]),
            ],
        };
    }
    if (backdrop === 'aurora') {
        const [near, far] = isGray ? [-40, 45] : isWarm ? [-38, -80] : [-48, 52];

        return {
            text,
            tones: [
                WHITE,
                toHex([0.72, Math.min(chroma, 0.17), hue]),
                toHex([0.8, Math.min(chroma, 0.14), hue + near]),
                toHex([0.78, Math.min(chroma, 0.16), hue + far]),
            ],
        };
    }

    // Silk. Cool brands run through pink into orange, warm ones into pink and violet.
    const [middle, seam, end] = isGray ? [-30, 0, 40] : isWarm ? [-42, 16, -88] : [60, 104, 128];

    return {
        text,
        tones: [
            readable([isGray ? 0.74 : Math.max(0.72, Math.min(light, 0.8)), chroma * 0.85, hue], text),
            readable([0.77, chroma * 0.7, hue + middle], text),
            readable([0.92, chroma * 0.5, hue + seam], text),
            readable([0.79, chroma * 0.78, hue + end], text),
        ],
    };
};

/** What stands on the backdrop and has no color of its own: the door's frame and the floor it is on. */
const standOf = (backdrop: Backdrop, isDark: boolean): string => {
    if (backdrop === 'night') return 'rgb(255 255 255 / 0.13)';
    if (backdrop === 'frost') return 'rgb(255 255 255 / 0.34)';
    if (backdrop === 'aurora') return 'rgb(var(--bd-2) / 0.26)';

    return isDark ? 'rgb(0 0 0 / 0.24)' : 'rgb(255 255 255 / 0.38)';
};

/** The tones of the backdrop, from the page's own field color. */
export const backdropTones = (backdrop: Backdrop, field: string): string[] => (backdrop === 'solid' ? [field] : lookOf(backdrop, field).tones);

/**
 * What changes on a page with a backdrop. It goes over the page's own palette, so buttons, seals and everything on white
 * keep the brand color as it is. A plain color changes nothing.
 */
export const backdropPalette = (backdrop: Backdrop, palette: Record<string, string>): Record<string, string> => {
    if (backdrop === 'solid') return {};

    const field = palette['--field'];
    const { text, tones } = lookOf(backdrop, field);
    const isDark = text === WHITE;

    return {
        ...Object.fromEntries(tones.map((tone, index) => [`--bd-${index + 1}`, (parseHexRgb(tone) || []).join(' ')])),
        '--btn': text,
        '--btn-text': isDark ? INK : WHITE,
        '--button': field,
        '--button-deep': palette['--field-deep'] || field,
        '--deep': standOf(backdrop, isDark),
        '--on': text,
        // What the page wrote on its field, it now writes on buttons of that color.
        '--on-button': palette['--on-field'] || textOn(field),
        '--on-deep': text,
        '--on-field': text,
    };
};
