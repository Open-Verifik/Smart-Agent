/** Copied from the hosted pages (web-sdk `auth/verify-company`). Change both together, so the preview stays true. */
import { Backdrop, toHex, toTone } from 'app/shared/backdrop/backdrop';
import {
    VerifyBackground,
    verifyBackgroundOf,
} from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-scene';

/** What a project can have around the company's file: our street, its picture, its plain color, or a gradient. */
export type CompanyBackground = VerifyBackground;

/** The gradients belong to the whole page, so the side doesn't draw them. */
export type SideBackground = Exclude<CompanyBackground, Backdrop>;

/** The same names mean the same as in SmartEnroll. 'My picture' without a picture is the street. */
export const companyBackgroundOf = (saved?: string | null, picture = ''): CompanyBackground => {
    const background = verifyBackgroundOf(saved, !!picture);

    return background === 'picture' && !picture ? 'scene' : background;
};

/** Each next shade is further from the text, so whatever could be read on the project's color can be read on them too. */
export const streetColors = (field: string, text: string): Record<string, string> => {
    const [lightness, strength, hue] = toTone(field);
    const isDark = text === '#ffffff';
    // Black has nothing darker, and white text is easy to read on every shade near it.
    const away = isDark && lightness > 0.3 ? -1 : 1;
    const shade = (by: number) => toHex([Math.min(0.99, Math.max(0, lightness + away * by)), strength * 0.88, hue]);

    return { '--street-far': shade(0.035), '--street-near': shade(0.075), '--street-ground': shade(0.12) };
};

export interface Pane {
    /** Which of the four parts of the check turns its light on. */
    part: number;
    x: number;
    y: number;
}

/** The windows of one front. Their lights are spread over it, always in the same places. */
export const panesOf = (x: number, y: number, columns: number, rows: number, gap = 24): Pane[] =>
    Array.from({ length: columns * rows }, (_, index) => ({
        part: (index * 7 + Math.floor(index / columns) * 3 + columns) % 4,
        x: x + (index % columns) * gap,
        y: y + Math.floor(index / columns) * (gap + 8),
    }));
