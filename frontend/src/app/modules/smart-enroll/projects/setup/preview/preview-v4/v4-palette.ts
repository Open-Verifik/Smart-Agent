/** Copied from the sign-up pages (web-sdk `verify-v4`). Change both together, so the preview stays true. */

const WCAG_AA_MIN_CONTRAST = 4.5;

const parseHexRgb = (color: string | null | undefined): [number, number, number] | null => {
    const raw = String(color ?? '').trim().replace(/^#/, '');
    if (!raw) return null;
    if (/^[0-9a-f]{3}$/i.test(raw)) {
        return [
            parseInt(raw[0] + raw[0], 16),
            parseInt(raw[1] + raw[1], 16),
            parseInt(raw[2] + raw[2], 16),
        ];
    }
    if (/^[0-9a-f]{6}$/i.test(raw)) {
        return [
            parseInt(raw.slice(0, 2), 16),
            parseInt(raw.slice(2, 4), 16),
            parseInt(raw.slice(4, 6), 16),
        ];
    }
    return null;
};

const relativeLuminance = (color: string | null | undefined): number | null => {
    const rgb = parseHexRgb(color);
    if (!rgb) return null;
    const [r, g, b] = rgb.map((channel) => {
        const c = channel / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrastRatio = (fg: string | null | undefined, bg: string | null | undefined): number | null => {
    const l1 = relativeLuminance(fg);
    const l2 = relativeLuminance(bg);
    if (l1 === null || l2 === null) return null;
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
};

/** A text color that can be read on the background: the preferred one when it can. */
const resolveAccessibleTextColor = (
    background: string,
    preferred?: string | null,
    fallback?: string | null,
): string => {
    const pref = String(preferred ?? '').trim();
    if (pref && parseHexRgb(pref)) {
        const ratio = contrastRatio(pref, background);
        if (ratio !== null && ratio >= WCAG_AA_MIN_CONTRAST) return pref;
    }

    const fb = String(fallback ?? '').trim();
    if (fb && parseHexRgb(fb)) {
        const ratio = contrastRatio(fb, background);
        if (ratio !== null && ratio >= WCAG_AA_MIN_CONTRAST) return fb;
    }

    const slate = '#0f172a';
    const white = '#ffffff';
    const slateRatio = contrastRatio(slate, background) ?? 0;
    const whiteRatio = contrastRatio(white, background) ?? 0;
    if (Math.max(slateRatio, whiteRatio) >= WCAG_AA_MIN_CONTRAST) {
        return slateRatio >= whiteRatio ? slate : white;
    }

    const black = '#000000';
    const blackRatio = contrastRatio(black, background) ?? 0;
    return blackRatio >= whiteRatio ? black : white;
};

/** Verifik's own blue, for a project without a usable color. */
export const V4_DEFAULT_FIELD = '#2642ff';

/** Below this a color can't be told apart from the white page beside it. */
const MIN_FIELD_CONTRAST = 1.25;

type Rgb = [number, number, number];

const BLACK: Rgb = [0, 0, 0];
const WHITE: Rgb = [255, 255, 255];

const toHex = (color: Rgb): string => `#${color.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`;

const mix = (color: Rgb, other: Rgb, amount: number): Rgb =>
    color.map((channel, index) => channel + (other[index] - channel) * amount) as Rgb;

const darkenUntilReadable = (color: Rgb, background: string): string => {
    for (let step = 0; step < 100; step += 2) {
        const candidate = toHex(mix(color, BLACK, step / 100));

        if ((contrastRatio(candidate, background) ?? 0) >= WCAG_AA_MIN_CONTRAST) return candidate;
    }

    return '#000000';
};

/**
 * Everything the v4 pages need, worked out from the project's button color: the color itself for the big field and the
 * buttons, and a darker shade of it where it has to be read on white.
 */
export const v4Palette = (buttonColor?: string | null, buttonTextColor?: string | null): Record<string, string> => {
    const saved = parseHexRgb(buttonColor);
    const isVisible = saved && (contrastRatio(toHex(saved), '#ffffff') ?? 0) >= MIN_FIELD_CONTRAST;
    const rgb = (isVisible ? saved : parseHexRgb(V4_DEFAULT_FIELD)) as Rgb;
    const field = toHex(rgb);
    const isNearBlack = (contrastRatio(field, '#000000') ?? 21) < 1.5;
    const soft = toHex(mix(WHITE, rgb, 0.11));

    return {
        '--field': field,
        '--on-field': resolveAccessibleTextColor(field, isVisible ? buttonTextColor : '#ffffff', '#ffffff'),
        // The strap and the shadow have to show on black too, so there they are lighter.
        '--field-deep': toHex(isNearBlack ? mix(rgb, WHITE, 0.2) : mix(rgb, BLACK, 0.24)),
        '--accent': darkenUntilReadable(rgb, soft),
        '--accent-soft': soft,
    };
};
