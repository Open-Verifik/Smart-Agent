type Rgb = [number, number, number];

const INK = '#0c0a08';
const WHITE = '#ffffff';
const FALLBACK: Rgb = [38, 66, 255];

/** Below this the white door can't be told apart from the page. */
const MIN_FIELD_CONTRAST = 1.25;
const READABLE = 4.5;

const parseHex = (value: unknown): Rgb | null => {
    const raw = `${value ?? ''}`.trim().replace(/^#/, '');
    const hex = /^[0-9a-f]{3}$/i.test(raw) ? [...raw].map((digit) => digit + digit).join('') : raw;

    return /^[0-9a-f]{6}$/i.test(hex) ? ([0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb) : null;
};

const toHex = (color: Rgb): string =>
    `#${color.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`;

const mix = (color: Rgb, target: number, amount: number): Rgb =>
    color.map((channel) => channel + (target - channel) * amount) as Rgb;

const luminance = (hex: string): number => {
    const [r, g, b] = (parseHex(hex) as Rgb).map((channel) => {
        const share = channel / 255;

        return share <= 0.03928 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a: string, b: string): number => {
    const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);

    return (light + 0.05) / (dark + 0.05);
};

const readableOn = (background: string): string => (contrast(WHITE, background) >= READABLE ? WHITE : INK);

/** On a phone the text is on a sheet in front of the door, in a shade of the page. */
const solidSheet = (field: Rgb, on: string): string => {
    if (on !== WHITE) return toHex(mix(field, 255, 0.5));

    const lighter = toHex(mix(field, 255, 0.12));

    return contrast(WHITE, lighter) >= READABLE ? lighter : toHex(mix(field, 0, 0.14));
};

/** Over a backdrop the same sheet is glass. */
export const glassSheet = (backdrop: string, on: string): string => {
    if (on !== WHITE) return 'rgb(255 255 255 / 0.5)';

    return backdrop === 'night' ? 'rgb(255 255 255 / 0.12)' : 'rgb(0 0 0 / 0.24)';
};

/** The same colors the hosted page works out from the button color, so the preview tells the truth. */
export const doorPalette = (buttonColor: unknown): Record<string, string> => {
    const saved = parseHex(buttonColor);
    const rgb = saved && contrast(toHex(saved), WHITE) >= MIN_FIELD_CONTRAST ? saved : FALLBACK;
    const field = toHex(rgb);
    // The door frame has to show on black too, so there it is lighter.
    const deep = toHex(contrast(field, '#000000') < 1.5 ? mix(rgb, 255, 0.24) : mix(rgb, 0, 0.26));

    const on = readableOn(field);

    return {
        '--field': field,
        '--on': on,
        '--deep': deep,
        '--on-deep': readableOn(deep),
        '--btn': on,
        '--btn-text': on === WHITE ? INK : WHITE,
        '--sheet': solidSheet(rgb, on),
    };
};
