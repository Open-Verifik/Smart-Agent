import {
    VERIFY_STYLES,
    type VerifyStyleId,
} from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-style';

export interface ClassicPreviewBranding {
    backgroundColor?: string | null;
    backgroundStyle?: string | null;
    buttonColor?: string | null;
    buttonTextColor?: string | null;
    image?: string | null;
    imageBackgroundColor?: string | null;
    logo?: string | null;
    rightImage?: string | null;
    textColor?: string | null;
    titleColor?: string | null;
}

/** Sizes of the hosted page. The shared looks carry smaller ones, made for the enrollment preview. */
const PAGE_SIZES: Record<VerifyStyleId, { headline: string; label: string; line: string }> = {
    a: { headline: '36px', label: '14px', line: '1.05' },
    b: { headline: '36px', label: '12px', line: '0.9' },
    c: { headline: '32px', label: '14px', line: '1.1' },
    d: { headline: '36px', label: '12px', line: '1.05' },
    e: { headline: '36px', label: '14px', line: '1.15' },
    f: { headline: '36px', label: '14px', line: '0.9' },
};

const luminance = (color: string): number | null => {
    let hex = color.trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(hex)) hex = [...hex].map((digit) => digit + digit).join('');
    if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
    const [r, g, b] = [0, 2, 4].map((at) => {
        const channel = parseInt(hex.slice(at, at + 2), 16) / 255;
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (one: string, other: string): number => {
    const a = luminance(one);
    const b = luminance(other);
    if (a === null || b === null) return 0;
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

/** The colors and sizes the hosted sign-in page ends up with for a look and a project's branding. */
export const classicPreviewVars = (styleId: VerifyStyleId, branding: ClassicPreviewBranding): Record<string, string> => {
    const look = VERIFY_STYLES[styleId].variables;
    const size = PAGE_SIZES[styleId];
    const vars: Record<string, string> = {
        ...look,
        '--style-headline': size.headline,
        '--style-label-size': size.label,
        '--style-display-line': size.line,
    };
    const { backgroundColor, buttonColor, buttonTextColor, textColor, titleColor } = branding;

    if (backgroundColor) vars['--style-page'] = backgroundColor;
    if (buttonTextColor) vars['--style-cta-text'] = buttonTextColor;
    if (textColor) vars['--style-body'] = textColor;
    if (titleColor) vars['--style-ink'] = titleColor;
    if (!buttonColor) return vars;

    vars['--style-cta'] = buttonColor;
    // A button color too pale to read on the card stays on the button and leaves the links alone
    if (contrast(buttonColor, look['--style-card']) >= 3) {
        vars['--accent'] = buttonColor;
        vars['--style-mark'] = buttonColor;
    }
    if (styleId === 'c') {
        if (contrast(buttonColor, look['--style-segment-on']) >= 4.5) vars['--style-segment-on-text'] = buttonColor;
        if (buttonColor.toLowerCase() !== '#0d111b') vars['--style-cta-shadow'] = '0 8px 20px -8px rgba(15, 23, 42, 0.28)';
    }
    return vars;
};
