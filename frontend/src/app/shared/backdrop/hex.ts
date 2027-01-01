export const WCAG_AA_MIN_CONTRAST = 4.5;

export const parseHexRgb = (color?: string | null): [number, number, number] | null => {
    const raw = `${color ?? ''}`.trim().replace(/^#/, '');
    const hex = /^[0-9a-f]{3}$/i.test(raw) ? [...raw].map((digit) => digit + digit).join('') : raw;

    if (!/^[0-9a-f]{6}$/i.test(hex)) return null;

    return [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16)) as [number, number, number];
};

const luminance = (color: string): number | null => {
    const shares = parseHexRgb(color)?.map((channel) => {
        const share = channel / 255;

        return share <= 0.03928 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });

    return shares ? 0.2126 * shares[0] + 0.7152 * shares[1] + 0.0722 * shares[2] : null;
};

export const contrastRatio = (a: string, b: string): number | null => {
    const [first, second] = [luminance(a), luminance(b)];

    if (first === null || second === null) return null;

    return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};
